/* Public program feed, including the user-authorized participant list. */
const GuildEvents = (() => {
  const endpoint = 'https://docs.google.com/spreadsheets/d/1hsjCzkUuXfGeiYc5u4Gl9PJebVFk4YoYOtkpNCI-0oE/gviz/tq';
  function table(text) {
    const match = text.match(/google\.visualization\.Query\.setResponse\(([\s\S]*)\);?\s*$/);
    if (!match) throw new Error('Invalid sheet response');
    const result = JSON.parse(match[1]);
    if (result.status !== 'ok' || !Array.isArray(result.table?.rows)) throw new Error('Sheet unavailable');
    return result.table;
  }
  function parse(text) {
    const data = table(text);
    const labels = data.cols.map(c => c.label);
    if (!labels.includes('프로그램') || !labels.includes('여는 사람')) throw new Error('Sheet columns changed');
    return data.rows.map(row => {
      const cells = row.c || [];
      const value = label => { const i=labels.indexOf(label); return String(cells[i]?.f ?? cells[i]?.v ?? '').trim(); };
      const type = value('구분'), name = value('프로그램'), host = value('여는 사람'), desc = value('비고');
      const rawDate = value('시작날짜') || value('날짜') || value('가능한 날짜');
      const date = rawDate.match(/(\d{4})\s*[.\/-]\s*(\d{1,2})\s*[.\/-]\s*(\d{1,2})/);
      const day = date ? date[1]+'-'+date[2].padStart(2,'0')+'-'+date[3].padStart(2,'0') : 'pending';
      const period = desc.match(/시간대:\s*(오전|오후)/)?.[1];
      const stamp = (date, clock, missing) => {
        if (!date && !clock) return missing;
        const parsed = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
        const dateText = parsed ? parsed[2]+'/'+parsed[3]+'('+'일월화수목금토'[new Date(date+'T12:00:00Z').getUTCDay()]+')' : '날짜 미정';
        return dateText+' '+(clock || '시각 미정');
      };
      const clock = value('시작시각') || value('시각') || value('시간') || (period && period+' · 시각 미정');
      const time = stamp(day==='pending'?'':day,clock,'시작 미정')+' ~ '+stamp(value('종료날짜'),value('종료시각'),'종료 미정');
      const participants = [...new Set(value('같이 하고 싶어요').split(/[,，\r\n]+/).map(s=>s.trim()).filter(Boolean))];
      return {id:'sheet-'+encodeURIComponent(name+'|'+host), name, camp:host || '진행자 미정',
        cacheId: value('이벤트 ID'), participants, startClock: value('시작시각') || value('시각'),
        startAt: Date.parse(day+'T'+(value('시작시각') || value('시각'))+':00+09:00'),
        endAt: Date.parse(value('종료날짜')+'T'+value('종료시각')+':00+09:00'),
        endDay: value('종료날짜'),
        day, time:time || '일정 미정', desc,
        type};
    }).filter(event => event.name);
  }
  async function read(gid, range, query) {
    const params = new URLSearchParams({gid, range, headers:'1', tq:query, tqx:'out:json', refresh:String(Date.now())});
    const response = await fetch(endpoint+'?'+params, {signal:AbortSignal.timeout(15000), credentials:'omit'});
    if (!response.ok) throw new Error('HTTP '+response.status);
    return response.text();
  }
  // Keep only translation text and its source, never participant data.
  const recentKey = 'ihkg-recent-event-translations-v1';
  const reuseMs = 5 * 60 * 1000;
  const retryMs = 15 * 1000;
  let recent = new Map();
  try {
    recent = new Map(JSON.parse(sessionStorage.getItem(recentKey) || '[]'));
  } catch {}
  function sourceKey(event) {
    return JSON.stringify([event.id, event.name, event.desc]);
  }
  function pruneRecent() {
    for (const [key, entry] of recent) {
      if (!(entry?.until > Date.now())) recent.delete(key);
    }
  }
  let pendingRefresh;
  function refreshTranslations() {
    if (!pendingRefresh) {
      pendingRefresh = fetch(window.IHKG_SIGNUP_URL, {
        method:'POST', credentials:'omit', signal:AbortSignal.timeout(30000),
        headers:{'Content-Type':'text/plain;charset=UTF-8'},
        body:JSON.stringify({action:'refreshEventTranslations'})
      }).then(response=>response.json()).then(result=>{
        if (!result.ok || !Array.isArray(result.translations)) return [];
        return result.translations;
      }).catch(()=>[]).finally(()=>{pendingRefresh = null;});
    }
    return pendingRefresh;
  }
  async function load(onTranslations) {
    const [events, translations] = await Promise.all([
      read('115898339','A2:J','select * where B is not null').then(parse),
      read('1280946528','A1:E','select * where A is not null').then(table).catch(()=>null)
    ]);
    const cache = new Map((translations?.rows || []).map(row=>{
      const values = row.c.map(cell=>String(cell?.v ?? '').trim());
      return [values[0], values];
    }));
    pruneRecent();
    const missing = [];
    for (const event of events) {
      const match = cache.get(event.cacheId);
      event.nameEn = match && match[1]===event.name ? match[2] || '' : '';
      event.descEn = match && match[3]===event.desc ? match[4] || '' : '';
      const entry = recent.get(sourceKey(event));
      if (entry && (!event.cacheId || !entry.cacheId || event.cacheId===entry.cacheId)) {
        event.nameEn ||= entry.nameEn || '';
        event.descEn ||= entry.descEn || '';
        continue;
      }
      if (!event.cacheId || !event.nameEn || (event.desc && !event.descEn) ||
          (match && (match[3] || '') !== event.desc)) missing.push(event);
    }
    if (onTranslations && window.IHKG_SIGNUP_URL && missing.length) {
      refreshTranslations().then(rows=>{
        const byId = new Map(rows.map(row=>[row.id,row]));
        for (const event of missing) {
          const row = byId.get(event.id);
          const sameSource = row && row.name===event.name && row.desc===event.desc;
          if (sameSource) {
            event.nameEn ||= row.nameEn || '';
            event.descEn ||= row.descEn || '';
          }
          const complete = sameSource && event.nameEn && (!event.desc || event.descEn);
          recent.set(sourceKey(event), {
            cacheId:event.cacheId, nameEn:event.nameEn, descEn:event.descEn,
            until:Date.now() + (complete ? reuseMs : retryMs)
          });
        }
        try { sessionStorage.setItem(recentKey, JSON.stringify([...recent])); } catch {}
        if (rows.length) onTranslations(events);
      });
    }
    return events;
  }
  return {load, parse};
})();
