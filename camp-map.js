/* iHKG field guide. Geometry follows the supplied site layout, not GPS. */
window.GuildMap = (() => {
  const scriptBase = new URL('.', document.currentScript.src);
  // Abstract zones preserve the source plan's left/right orientation, not scale.
  const camps = [
    {id:'tree',description:'농장에 들어서면 생명의 나무를 찾아보세요. 일행에게 “나무 앞에서 만나!” 하고 알려주기 좋은 길잡이예요.',en:'TREE OF LIFE',name:'진입로 · 생명의 나무',x:120,y:755,source:['tree','entrance'],symbol:'✳'},
    {id:'fire',description:'해가 기울면 모닥불 곁에 동그랗게 모여 앉아요. 불꽃을 바라보며 쉬어도 좋고, 옆 사람과 오늘의 이야기를 나눠도 좋아요.',en:'FIRE CIRCLE',name:'캠프파이어',x:492,y:384,source:[],symbol:'♨'},
    {id:'plunge',en:'COLD PLUNGE',name:'콜드플런지',x:386,y:384,source:[]},
    {id:'main',en:'Center Camp HKG',name:'먹고 · 마시고 · 함께',x:422,y:222,source:['drinking','music','indoor'],symbol:'◉'},
    {id:'free',en:'INDOOR CAMP',name:'캠핑 존',x:365,y:208,source:['sauna','house'],symbol:'△'},
    {id:'hut',en:'CABIN 1',name:'캐빈 1',x:257,y:204,source:[],symbol:'⌂'},
    {id:'hut2',en:'CABIN 2',name:'캐빈 2',x:185,y:204,source:[]},
    {id:'caravan',description:'카라반은 센터캠프 건너편에 있어요. 농장을 한 바퀴 돌다가 지금 어디쯤인지 궁금할 때 눈여겨볼 만한 이정표예요.',en:'CARAVAN',name:'카라반',x:105,y:204,source:['caravan'],symbol:'🚐'},
  ];
  const address='경기도 고양시 일산서구 대화동 1667-4';
  const parking=[{name:'대화농업체험공원 주차장',url:'https://naver.me/5T4pEsah',address:'경기도 고양시 일산서구 대수길 31-3',note:'공원 이용객과 함께 사용하는 주차장입니다. 요금과 개방 구역은 현장 안내를 확인해주세요.'},{name:'고양종합운동장 부설주차장',url:'https://naver.me/xFLsIsxD',address:'경기도 고양시 일산서구 중앙로 1601',note:'유료 주차장입니다. 경기·공연일에는 진입 구역과 주차 운영이 달라질 수 있습니다.'}];
  const naver=q=>'https://map.naver.com/p/search/'+encodeURIComponent(q);
  function pictogram(id){
    const art={
      tree:`<path d="M-6 13C-29 17-38-7-24-20C-27-34-9-44 1-34C14-43 31-31 27-18C40-5 29 17 7 13" fill="currentColor" fill-opacity=".10"/><path d="M0-25V19M0 4L-17-12M-10-5L-21-5M-10-5L-11-20M0-4L17-20M10-14L22-14M0 12L15 1M0 19L-9 28L-23 33M-9 28L-10 37M0 19L9 28L23 33M9 28L10 37M0 19V36"/>`,
      plunge:`<ellipse cx="0" cy="-5" rx="27" ry="9"/><path d="M-27-5l4 20q21 13 46 0l4-20M-13-5q5-4 11 0t12 0"/>`,
      fire:`<path d="M0-25C8-10 19-5 16 9C12 24-12 24-17 9C-21-3-9-10-9-18C-7-12-5-9-2-6C3-13 3-18 0-25Z" fill="currentColor" fill-opacity=".18"/><path d="M0 0C7 8 7 16 0 19C-8 16-7 9 0 0ZM-19 28L19 34M19 28L-19 34"/>`,
      hut:`<path d="M-28-6L0-29L28-6M-23-10V26H23V-10M10-21V-31H18V-15"/><path d="M-4 26V7H7V26M-17-3H-8V7H-17ZM12-3H20V5H12Z"/><path d="M-28 29H28"/>`,
      caravan:`<path d="M-29 15V-13Q-29-24-18-24H18Q27-24 29-13L32 15ZM32 12H43L47 17M-20-16H-5V-4H-20ZM5 15V-16H19V15"/><circle cx="-14" cy="17" r="6" fill="#e8e0d8"/><circle cx="-14" cy="17" r="2"/><path d="M14-1H15M25 20V25"/>`,
      toilet:`<g fill="currentColor" stroke="none"><circle cx="-16" cy="-24" r="5"/><circle cx="16" cy="-24" r="5"/><path d="M-23-15Q-23-18-20-18H-12Q-9-18-9-15V2H-12V26H-16V7H-18V26H-22V2H-25V-12Q-25-15-23-15Z"/><path d="M12-17H20L29 6H23L19-5L25 13H20V26H16V13H13V26H9V13H4L10-5L6 6H1L10-15Q10-17 12-17Z"/></g><path d="M0-30V30" stroke-width="1.5" opacity=".45"/>`,
      free:`<path d="M-38 24L0-30L38 24ZM0-30V24M-15 24L0-7L15 24M-38 24H-49M38 24H49M-49 24L-19-3M49 24L19-3"/><path d="M0-30V-39L12-35L0-31"/>`,
      main:`<g stroke="#71503b" stroke-width="1.55">
        <path d="M-65-4L-77 43H77L65-4" fill="none"/>
        <path d="M-57-3H57V43H-57Z" fill="#f1d6a2"/>
        <path d="M-57 0H57V7H-57Z" fill="#ddbb82" stroke="none"/>
        <path d="M-15 43V20Q0 3 15 20V43Z" fill="#526755"/>
        <path d="M-42 13H-29V27H-42ZM29 13H42V27H29Z" fill="#f9bc5d"/>
        <path d="M-35.5 13V27M35.5 13V27" stroke-width="1"/>
        <path d="M-65-4Q-37-13-23-42Q0-14 23-42Q37-13 65-4Q55 8 44-4Q33 8 22-4Q11 8 0-4Q-10 8-21-4Q-32 8-43-4Q-54 8-65-4Z" fill="#bb694d"/>
        <path d="M-23-42Q-27-17-43-4Q-32 8-21-4Q-16-24-23-42ZM23-42Q17-21 22-4Q33 8 44-4Q28-18 23-42Z" fill="#f6ddad" stroke="none"/>
        <path d="M-65-4Q-37-13-23-42Q0-14 23-42Q37-13 65-4Q55 8 44-4Q33 8 22-4Q11 8 0-4Q-10 8-21-4Q-32 8-43-4Q-54 8-65-4Z" fill="none"/>
        <path d="M-23-42V-57M23-42V-57"/>
        <g transform="translate(-23 -57)"><path class="camp-pennant" d="M0 0Q7 -2 16 5Q8 4 0 10Z" fill="#d6a34e"/></g><g transform="translate(23 -57)"><path class="camp-pennant" d="M0 0Q7 -2 16 5Q8 4 0 10Z" fill="#d6a34e"/></g>
      </g>`
    };
    return `<g class="camp-pictogram" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${art[id]||''}</g>`;
  }
  function marker(p){
    if(p.id==='tree')return `<g class="zone-marker tree-marker" data-camp="tree" role="button" tabindex="0" aria-label="Tree of Life details" transform="translate(${p.x} ${p.y})"><rect x="-48" y="-44" width="96" height="96" fill="transparent"/>${pictogram('tree')}<text class="tree-caption" y="50" text-anchor="middle">tree of life</text></g>`;
    if(p.id==='hut'||p.id==='hut2')return `<g class="zone-marker" aria-hidden="true" pointer-events="none" transform="translate(${p.x} ${p.y}) scale(.78)">${pictogram('hut')}</g>`;
    const centerCamp=p.id==='main';
    const scale=centerCamp ? '1.51 1.76' : .78;
    const caption=p.id==='toilet'?'W/C':p.en;
    const hitWidth=centerCamp?236:p.id==='plunge'?100:68;
    return `<g class="zone-marker" data-camp="${p.id}" role="button" tabindex="0" aria-label="${p.name}" transform="translate(${p.x} ${p.y})">
      <rect x="${-hitWidth/2}" y="${centerCamp?-103:-40}" width="${hitWidth}" height="${centerCamp?238:88}" fill="transparent"/>
      <g transform="scale(${scale})">${p.id==='caravan'?'<path d="M-29 15V-13Q-29-24-18-24H18Q27-24 29-13L32 15Z" fill="#dae2cf"/><path d="M-20-16H-5V-4H-20Z" fill="#c5dadd"/>':''}${pictogram(p.id)}</g>
      <text class="facility-caption" y="${centerCamp?93:44}" text-anchor="middle">${caption}</text>
      ${centerCamp?'<g transform="translate(0 118) rotate(-5)" aria-hidden="true"><g class="camp-click-hint"><path d="M-27-10Q-30-10-30-5V6Q-30 12-23 12H23Q30 12 30 6V-4Q30-10 24-10H5L1-15L-4-10Z" fill="#fff2d5" stroke="#a57c55" stroke-width="1.3"/><text y="6" text-anchor="middle" fill="#875537" style="font:italic bold 17px Georgia,serif">enter!</text></g></g>':''}</g>`;
  }
  function terrain(){
    function grove(xs,ys){
      const trees=ys.flatMap(y=>xs.map(x=>`<use href="#wild-tree" transform="translate(${x} ${y}) scale(.95)"/>`)).join('');
      return `<g class="zone-marker grove" data-camp="wild" role="button" tabindex="0" aria-label="나무 지역 사진">
        <rect x="${xs[0]-28}" y="${ys[0]-32}" width="${xs.at(-1)-xs[0]+56}" height="${ys.at(-1)-ys[0]+64}" fill="transparent"/>
        ${trees}</g>`;
    }
    const bridgeDeck = 'M-22 7Q0-4 22 7L22 12Q0 2-22 12Z';
    return `<svg viewBox="-3 72 606 694" preserveAspectRatio="xMidYMid meet" class="camp-terrain" aria-label="Camp map with perimeter roads and three entrances.">
      
      <defs><g id="wild-tree" fill="none" stroke="#7a8976" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M-5 5C-20 9-24-7-15-14C-18-24-6-29 0-24C8-30 21-22 17-13C27-5 19 9 5 5" fill="#a6b19b" fill-opacity=".22"/><path d="M0-17V19M0 0L-9-9M0-3L9-12M-5 19H5"/></g></defs>
      <g class="map-roads" fill="none" stroke="#afafaf" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="57" y="120" width="486" height="575" rx="28"/>
        <path d="M300 120V695"/>
      </g>
      <g transform="translate(198 716) scale(.55)" color="#82796a" aria-hidden="true" pointer-events="none">${pictogram('caravan')}</g>
      <g class="garden-art" fill="none" stroke="#82796a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" pointer-events="none">
        <g transform="translate(88 470)" aria-label="비닐하우스">
          <path d="M-20 14Q0-12 20 14V181Q0 155-20 181Z" fill="#c4d3c7" fill-opacity=".38"/>
          <path d="M-20 181V190H20V181M-20 14V24M20 14V24M0 2V168" opacity=".7"/>
          <path d="M-20 52Q0 26 20 52M-20 90Q0 64 20 90M-20 128Q0 102 20 128M-20 166Q0 140 20 166"/>
        </g>
        <g transform="translate(490 722) scale(.9)" aria-label="오리"><g class="camp-walker duck">
          <path d="M-24 1Q-20 7-8 4Q-2 3 0-4Q-3-17 9-18Q21-19 21-7Q22 0 16 3Q18 18 0 20Q-18 22-24 1Z" fill="#eee2bc"/>
          <path d="M21-8L30-5L21-2Z" fill="#ce9a67"/><circle cx="14" cy="-10" r="2" fill="#534d43" stroke="none"/>
          <path d="M-13 8Q-8 15 1 10M-4 21l-3 4m13-5 2 4"/>
        </g></g>
        <g transform="translate(428 722) scale(.9)" class="zone-marker" data-camp="chicken" role="button" tabindex="0" pointer-events="all" aria-label="닭 사진"><g class="camp-walker hen"><rect x="-37" y="-37" width="74" height="74" fill="transparent" stroke="none"/>
          <path d="M-11 2Q-20-12-24-9L-21 4L-28-1Q-24 12-14 13" fill="#beaa8c"/>
          <path d="M-15 6Q-11-1-4 0Q0-2 0-9Q0-19 11-18Q22-16 18-5Q21 6 14 14Q3 24-10 16Q-16 12-15 6Z" fill="#ece0ca"/>
          <path d="M2-17Q-2-25 4-23L7-19Q7-28 12-24L13-19Q19-24 19-18L16-15" fill="#b98479"/>
          <path d="M19-10L25-7L18-5Z" fill="#ce9a67"/><circle cx="13" cy="-10" r="1.9" fill="#534d43" stroke="none"/>
          <path d="M-8 7Q-3 14 4 7M-3 19v6l-4 2m13-9 1 7 4 2"/>
        </g></g>
      </g>
      ${grove([349,423,497],[480,556,632])}
      ${grove([167,248],[480,556,632])}
      ${grove([105,180,255],[307])}
      ${grove([105],[392])}
      <g class="zone-marker" data-camp="outdoor" role="button" tabindex="0" aria-label="OUTDOOR CAMP" transform="translate(217.5 392)">
        <rect x="-69" y="-37" width="138" height="88" fill="transparent"/>
        <g transform="scale(1.55)" stroke="#725d48" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M-31 12L-10-19L12 12Z" fill="#ddbc81"/><path d="M-10-19L9-22L32 9L12 12Z" fill="#a2ae8b"/>
          <path d="M-18 12L-10-4L-4 12Z" fill="#725d48"/><path d="M-33 14L-22-2M32 9L37 13" fill="none"/>
        </g>
        <text class="facility-caption" y="44" text-anchor="middle">OUTDOOR CAMP</text>
      </g>
      <g>
        <g class="zone-marker" data-camp="upper-entry" role="button" tabindex="0" aria-label="킨텍스/한강 방면 입구 사진">
          <rect x="29" y="674" width="68" height="66" fill="transparent"/>
          <rect x="41" y="692.5" width="44" height="5" rx="1" fill="#efb48a" stroke="#ad4a29" stroke-width="2.4"/>
          <text class="facility-caption entry-caption" x="63" y="718" text-anchor="middle">ENTRY</text>
        </g>
        <g class="zone-marker" data-camp="lower-entry" role="button" tabindex="0" aria-label="대화역 방면 오르막 입구 사진">
          <rect x="29" y="79" width="68" height="66" fill="transparent"/>
          <rect x="41" y="117.5" width="44" height="5" rx="1" fill="#efb48a" stroke="#ad4a29" stroke-width="2.4"/>
          <text class="facility-caption entry-caption" x="63" y="108" text-anchor="middle">ENTRY</text>
        </g>
      </g>
      ${camps.filter(p=>p.id!=='free').map(marker).join('')}
      <g class="zone-marker" data-camp="bridge" role="button" tabindex="0" aria-label="Center Camp HKG 다리 입구 사진" transform="translate(561 216)">
        <rect x="-37" y="-41" width="74" height="79" fill="transparent"/>
        <g fill="none" stroke="#ad4a29" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <path d="${bridgeDeck}" fill="#efb48a"/>
          <path d="M-22 5V-8M-11 1V-13M0 0V-15M11 1V-13M22 5V-8M-22-6Q0-19 22-6"/>
        </g>
        <text class="facility-caption entry-caption" x="0" y="31" text-anchor="middle">ENTRY</text>
      </g>
      <g class="map-leaves" aria-hidden="true" pointer-events="none">
        ${[[35,19,-7,.33],[185,24,-19,.40],[340,20,-3,.30],[470,23,-13,.36]].map(([x,seconds,delay,scale],i)=>
          `<g transform="translate(${x} 76)" color="${i%2?'#a3583e':'#b48141'}">
            <g class="map-leaf-fall" style="--fall:${seconds}s;--offset:${delay}s"><g transform="scale(${scale})">
              <g class="map-leaf-turn"><use href="guildhouse-logo.svg#leaf"/></g>
            </g></g>
          </g>`).join('')}
      </g>
    </svg>`;
  }
  function parkingLinks(){return `<div class="parking-simple location-parking">${parking.map((p,i)=>`<a href="${p.url||naver(p.name)}" target="_blank" rel="noopener"><span>주차 위치 ${i?'B':'A'} <small>(${p.name})</small></span><span aria-hidden="true">↗</span></a>`).join('')}</div>`;}
  function shortcutButtons(){
    const shortcuts=[
      ['notices','길하 공지사항','길하 공지사항','<path d="M5 13h7l13-7v20l-13-7H5z" fill="#bb694d" stroke="#71503b"/><path d="m8 19 2 8h4l-2-8M12 13v6M28 12l2-1m-2 6h2"/>'],
      ['location','오시는 길','오시는 길','<path d="M3 7L11 3L21 7L29 3V25L21 29L11 25L3 29ZM11 3V25M21 7V29" fill="#e2d5c7"/><circle cx="16" cy="14" r="3"/><path d="M16 17V21"/>'],
      ['nearby','주변 놀거리','주변 놀거리','<circle cx="16" cy="16" r="13" fill="#e2d5c7"/><path d="m22 10-4 8-8 4 4-8Z"/>'],
      ['dining','주변 맛집','주변 맛집','<path d="M3 16h26c-1 8-6 11-13 11S4 24 3 16Z" fill="#e2d5c7"/><path d="M11 28h10M12 14 24 4m-7 10 11-8M7 12c-3-3 3-4 0-7"/>']
    ];
    return shortcuts.map(([id,label,title,icon])=>
      `<button class="offsite-parking" data-guide="${id}" aria-label="${title}" aria-haspopup="dialog" title="${title}"><svg viewBox="0 0 32 32" aria-hidden="true">${icon}</svg><span>${label}</span></button>`
    ).join('');
  }
  function render(){return `<section class="field-guide abstract-guide"><div class="field-heading map-heading"><h1 class="guild-wordmark"><img src="guildhouse-logo.svg" alt="2026 HKG Guild House" width="120" height="80"></h1></div><div class="map-shortcuts">${shortcutButtons()}</div><div class="abstract-map">${terrain()}</div></section>`;}

  function modal(content){
    let d=document.querySelector('#campDialog');
    if(!d){d=document.createElement('dialog');d.id='campDialog';d.className='camp-dialog';document.querySelector('#app').append(d);d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',()=>{if(d.open)return;d.querySelectorAll('video').forEach(v=>{v.pause();v.removeAttribute('src');v.load()});d.replaceChildren()});}
    d.querySelectorAll('video').forEach(v=>v.pause());
    d.innerHTML=`<button class="sheet-close" aria-label="닫기">×</button>${content}`;
    const heading=d.querySelector('h2');
    if(heading){heading.id='camp-dialog-title';d.setAttribute('aria-labelledby',heading.id);}
    d.querySelector('.sheet-close').onclick=()=>d.close(); if(!d.open)d.showModal(); return d;
  }
  let assetPromise;
  function assets(){if(window.GUILD_ASSETS)return Promise.resolve();if(!assetPromise)assetPromise=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=new URL('site-assets.js?v=20261117-photos1',scriptBase);s.onload=resolve;s.onerror=()=>{assetPromise=null;s.remove();reject(Error('자료를 불러오지 못했습니다.'))};document.head.append(s)});return assetPromise;}

  // Relative positions follow the site-visit plan; furniture is symbolic.
  const insideSpaces=[
    {id:'kitchen',description:'함께 한 끼를 만드는 길드하우스의 부엌이에요. 메뉴를 고른 사람, 재료를 써는 사람, 맛을 보는 사람까지 한 팀이 되어 밥상을 차려봐요.',title:'주방/식당',shape:'M14 48H89V357H14Z',x:52,y:212,icon:'kitchen',files:['kitchen-dining-tidy.webp']},
    {id:'prep',description:'여럿이 요리할 때 든든한 옆 부엌이에요. 메인 주방에서 한창 불을 쓰고 있다면 여기서 채소를 다듬거나 다음 접시를 준비해 주세요.',title:'보조주방',shape:'M89 48H147V141H89Z',x:118,y:100,icon:'pot',files:['kitchen-clean.webp']},
    {id:'wc1',description:'숙소 컨테이너와 보조주방 사이에 화장실 두 칸이 나란히 있어요. 한쪽이 사용 중이면 바로 옆 칸을 이용해 주세요.',title:'화장실 1',shape:'M147 48H204V141H147Z',x:175,y:100,icon:'wc',files:[]},
    {id:'wc2',description:'숙소 컨테이너와 보조주방 사이에 화장실 두 칸이 나란히 있어요. 한쪽이 사용 중이면 바로 옆 칸을 이용해 주세요.',title:'화장실 2',shape:'M204 48H261V141H204Z',x:232,y:100,icon:'wc',files:[]},
    ...[4,3,2,1].map((n,i)=>({id:'sleep'+n,title:'침실 컨테이너 '+n,label:'침실 '+n,
      shape:`M${261+i*54} 48h54v93h-54Z`,x:288+i*54,y:100,icon:'bed',group:'sleep',files:['sleep-container-dec.webp?v=two-beds'],preview:true,description:'하루를 마치고 편히 쉴 수 있는 숙소예요. 3×6m 컨테이너마다 창문 쪽으로 더블 에어침대 두 대를 나란히 놓을 예정이에요. 발치에는 짐을 두고 오갈 수 있도록 약 1m를 비워둡니다.'})),
    {id:'lounge',description:'파티의 중심은 라운지의 큰 테이블이에요. 아는 얼굴 옆에 한 자리, 처음 본 길드원 옆에 한 자리. 의자를 당겨 앉아 오늘 가장 재미있었던 이야기를 들려주세요.',title:'라운지',shape:'M89 183H261V357H89Z',x:175,y:270,icon:'music',files:['lounge-plan.webp?v=4'],preview:true},
    {id:'retreat',title:'조용한 쉼터',shape:'M347 183H477V357H347Z',x:412,y:268,icon:'chair',files:[],description:'잠깐 속도를 늦추고 싶은 분을 위한 공간이에요. 조용히 쉬거나 작은 목소리로 담소를 나누세요. 노트북을 펴고 밀린 일을 마무리해도 좋아요.'},
    {id:'indoor',title:'캠핑 존',shape:'M537 48H603V357H477V141H537Z',x:540,y:268,icon:'tent',files:['camp-zone-dec.webp','tent-interior-reference.png'],preview:true,description:'단열재 마감을 마친 100평 남짓의 넓고 쾌적한 무료 실내 캠핑장이에요. 비가 와도 지붕 아래에서 캠핑을 즐길 수 있어요. 텐트 가져오셔도 됩니다!'}
  ];
  function insideIcon(id){
    const icons={
      table:'<rect x="-20" y="-48" width="40" height="96" rx="5"/><path d="M-32-33V-13M-32 13V33M32-33V-13M32 13V33M-10-60H10M-10 60H10"/>',
      kitchen:'<g stroke="#945735"><path class="dining-fork" d="M-27-30V-9Q-27 3-17 3Q-7 3-7-9V-30M-17-30V-8M-17 3V32" stroke-width="4"/><path class="dining-knife" d="M15 32V-30Q30-17 27 7H15" fill="#e3b47f" stroke-width="3"/></g>',
      pot:'<g stroke="#885139"><path d="M-24-3H24V14Q24 24 14 24H-14Q-24 24-24 14Z" fill="#dfa07d"/><path d="M-29-4H29M-24 2H-32V9H-24M24 2H32V9H24M-22-8Q0-23 22-8Z" fill="#e9bb92"/><path d="M-5-16Q0-25 5-16" stroke-width="3"/></g>',
      wc:'<g stroke="#477981"><rect x="-23" y="-26" width="14" height="30" rx="3" fill="#9ec9cc"/><path d="M-16 3H27Q25 19 9 20L13 28H-7L-4 17Q-15 13-16 3Z" fill="#d2e7e5"/><path d="M-10 0H27" stroke-width="4"/></g>',
      bed:'<g stroke="#68557c"><path d="M-34-19V23M34-2V23M-34 13H34" stroke-width="4"/><rect x="-28" y="-12" width="17" height="13" rx="4" fill="#f1e7ed"/><path d="M-8-10H24Q33-10 33-2V8H-32V1H-8Z" fill="#b8a7ce"/></g>',
      chair:'<g stroke="#776a58"><path d="M-21 4l-4-22q-1-6 5-6H0q5 0 6 5l4 19" fill="#cebfab"/><path d="M-21 0H21q6 0 6 6v7h-48Z" fill="#dfd2bf"/><path d="M-16 13l-4 13m38-13 4 13" stroke-width="3"/></g>',
      stove:'<g stroke="#574c42"><path d="M8-12V-35h7v23" fill="#756c62"/><rect x="-20" y="-13" width="41" height="31" rx="3" fill="#60594f"/><rect x="-14" y="-8" width="24" height="19" rx="2" fill="#382f28"/><path class="stove-flame" d="M-10 8q-4-5 3-12 0 5 3 5l3-7q8 12 0 15Z" fill="#e9a45d" stroke="none"/><path d="M14-3v6m-28 15-2 6m30-6 2 6" stroke-width="3"/></g>',
      tent:'<g stroke="#526b4f"><path d="M-38 28L0-32L38 28Z" fill="#a6bc8c"/><path d="M-16 28L0-6L16 28Z" fill="#eaedd3"/><path d="M0-32V-6M-44 28H44"/></g>',
      music:`<g class="lounge-notes" stroke="#845337" fill="#cf9253"><path d="M-13 18V-23L27-31V10M-13-12L27-20V-31L-13-23Z" stroke-width="3"/><ellipse cx="-22" cy="20" rx="10" ry="7"/><ellipse cx="18" cy="13" rx="10" ry="7"/></g>
        ${[-1,1].map(direction=>`<g transform="translate(${direction<0?-55:30} ${direction<0?0:-6})"><g class="lounge-little-note" style="--note-delay:${direction<0?0:2.1}s;--drift-x:${direction<0?-14:17}px" opacity="0" stroke="#845337" fill="#cf9253"><ellipse cx="11" cy="-17" rx="5" ry="3.5"/><path d="M15-18v-13l6 3" fill="none" stroke-width="2.5"/></g></g>`).join('')}`
    };
    return `<g class="inside-furniture" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[id]}</g>`;
  }
  function insideDoor(x, y, label, horizontal=false, width=36){
    return `<path transform="translate(${x} ${y})" d="${horizontal?'M1 0h'+width:'M0 1v'+width}" stroke="#f1ece3" stroke-width="5" pointer-events="none" role="img" aria-label="${label}"/>`;
  }
  function interiorPlan(){
    return `<svg class="inside-plan" viewBox="0 0 620 379" aria-label="Center Camp HKG 시설 배치도">
      <g transform="rotate(180 308.5 202.5)">
      <rect class="inside-outline" x="14" y="48" width="589" height="309"/>
      <rect x="477" y="48" width="60" height="93" fill="#cbc8c3" stroke="#a79c8b" role="img" aria-label="사용할 수 없는 공간"/>
      <rect x="261" y="183" width="86" height="174" fill="#cbc8c3" stroke="#a79c8b" role="img" aria-label="사용할 수 없는 공간"/>
      ${insideSpaces.map(p=>`<g class="inside-space" data-inside="${p.id}" role="button" tabindex="0" aria-label="${p.title}" aria-pressed="false">
        <path class="floor-zone" d="${p.shape}"/>
        ${p.id==='indoor'?`<g transform="translate(570 83) rotate(180) scale(.72)" role="img" aria-label="철제 화목난로">${insideIcon('stove')}</g>`:''}
        <g transform="rotate(180 ${p.x} ${p.y})">
        ${p.icon?`<g transform="translate(${p.x} ${p.y-23}) scale(.6)">${insideIcon(p.icon)}</g>`:''}
        <text x="${p.x}" y="${p.y+(p.icon?16:0)}" text-anchor="middle">${p.label||p.title}</text></g></g>`).join('')}
      ${insideDoor(196,183,'복도에서 라운지로 통하는 문',true)}
      ${insideDoor(477,143,'복도 왼쪽 캠핑 존 쪽 문')}
      ${insideDoor(40,48,'주방/식당 하단 문',true)}
      ${insideDoor(89,246,'라운지와 주방/식당 사이 문',false,72)}
      ${insideDoor(477,250,'캠핑 존과 쉼터 사이 문')}
      ${insideDoor(371,183,'복도에서 쉼터로 통하는 문',true)}
      ${insideDoor(603,234,'캠핑 존 왼쪽 문',false,72)}
      </g>
      </svg>`;
  }
  function openInterior(initialSpace){
    const d=modal(`<section class="camp-interior"><button class="inside-back" aria-label="Back to camp map">← MAP</button><div class="inside-heading"><span class="eyebrow">INSIDE THE CAMP</span><h2>Center Camp HKG</h2></div>${interiorPlan()}<p class="inside-hint">지도에서 궁금한 공간을 눌러보세요.</p><section class="inside-detail" aria-live="polite"><div class="inside-detail-heading"><h3>Center Camp HKG</h3><span>— / ${String(insideSpaces.length).padStart(2,'0')}</span></div><p class="inside-description">주방에서 함께 차린 밥상이 라운지의 긴 수다로 이어지는 곳이에요. 오늘 머물 자리를 지도에서 골라보세요.</p><div class="camp-media inside-media"></div></section></section>`);
    d.querySelector('.inside-back').onclick=()=>d.close();
    function select(id){
      const p=insideSpaces.find(s=>s.id===id);
      d.querySelectorAll('[data-inside]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.inside===id || (p.group && insideSpaces.find(s=>s.id===b.dataset.inside)?.group===p.group) || false)));
      d.querySelector('.inside-detail h3').textContent=p.group==='sleep'?'숙소 컨테이너 1~4':p.title;
      d.querySelector('.inside-detail-heading span').textContent=String(insideSpaces.indexOf(p)+1).padStart(2,'0')+' / '+String(insideSpaces.length).padStart(2,'0');
      const target=d.querySelector('.inside-media');
      target.replaceChildren();
      const description=d.querySelector('.inside-description');
      description.textContent=p.description;
      if(p.group==='sleep' || p.id==='indoor'){
        description.append(document.createElement('br'),'숙소와 텐트에는 침낭과 에어매트가 준비되어 있어요. 추울 때를 대비해 개인 담요도 챙겨 오시길 추천해요.');
      }
      if(p.id==='indoor'){
        description.append(document.createElement('br'),'바닥에 단열재가 깔려 있어 팩은 박을 수 없어요. 자립형 원터치·돔 텐트는 팩 없이 세우고, 줄 고정이 필요한 텐트는 물을 채운 물통 같은 무게추를 이용해 주세요.');
      }
      for(const file of p.files){
        const image=document.createElement('img');
        image.alt=file==='tent-interior-reference.png'?'에어침대를 놓은 텐트 내부 참고 사진':p.title+(p.preview?' 배치 예상도':' 사진');
        image.src=new URL('media/'+file,scriptBase);
        image.onerror=()=>{image.closest('figure')?.remove();image.remove();};
        if(file==='tent-interior-reference.png'){
          target.append(image);
        }else{
          const figure=document.createElement('figure');
          figure.className='reconstructed-photo';
          const caption=document.createElement('figcaption');
          caption.textContent='실제 이미지를 바탕으로 AI로 재구성했습니다';
          figure.append(image,caption);
          target.append(figure);
        }
      }
    }
    d.querySelectorAll('[data-inside]').forEach(b=>{b.onclick=()=>select(b.dataset.inside);b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(b.dataset.inside);}};});
    if(initialSpace)select(initialSpace);
  }

  const entryPhotos={
    'upper-entry':{description:'한강이나 킨텍스 쪽에서 오셨다면 이 입구로 들어오세요.',title:'농장 입구 (한강/킨텍스 방향)',photo:'upper-entry-original.jpg',direction:'차량 오른쪽의 입구 바닥',x:790,y:489,arrow:'M790 501Q751 508 672 433M679 456L672 433L698 438'},
    'lower-entry':{description:'대화역 쪽에서 오셨다면 오른쪽 자갈길을 따라 오르세요. 오르막 끝이 농장 입구예요.',title:'농장 입구 (대화역 방향)',photo:'lower-entry.webp',direction:'오른쪽 자갈길 오르막 끝',x:602,y:438,arrow:'M744 419Q830 382 959 350M931 344L959 350L940 371'},
    bridge:{description:'주차장에서 짧은 길로 걸어오면 만나는 입구예요. 좁은 다리를 건너 흰 천막 오른쪽으로 들어오세요.',title:'농장 입구 (주차장 방면 도보 길)',photo:'center-entry.webp',direction:'흰색 천막 오른쪽 입구',x:314,y:282,arrow:'M326 294Q275 299 215 364M218 344L214 366L237 358'}
  };
  async function openCamp(id){
    if(entryPhotos[id]){
      const {title,description,photo,direction,x,y,arrow}=entryPhotos[id];
      modal(`<div class="camp-sheet-title"><span class="eyebrow">ENTRY</span><h2>${title}</h2><p>${description}</p></div>
        <svg viewBox="0 0 1000 750" width="100%" role="img" aria-label="${direction} 방향을 표시한 현장 사진">
          <image href="${new URL('media/'+photo,scriptBase)}" width="1000" height="750"/>
          <g style="filter:drop-shadow(0 2px 3px #25354b) drop-shadow(0 0 4px #ecfaff)" fill="white">
            <text x="${x}" y="${y}" font-family="Segoe Print, Trebuchet MS, sans-serif" font-size="46" font-style="italic" font-weight="bold">ENTRY</text>
            <path d="${arrow}" fill="none" stroke="white" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        </svg>`);
      return;
    }
    if(id==='outdoor'){
      modal(`<div class="camp-sheet-title"><h2>야외 캠핑존</h2><p>이곳은 개인 텐트를 가져오시는 분 전용이에요. 나무 사이에 텐트를 치고 가을밤을 보내세요. 비가 조금 올 수도 있지만, 텐트 지붕에 톡톡 떨어지는 빗소리까지 더해지면 캠핑의 낭만은 두 배예요!</p></div><div class="camp-media"><img src="${new URL('media/outdoor-camp.jpg',scriptBase)}" alt="야외 캠핑존 현장 사진"></div>`);
      return;
    }
    if(id==='wild'||id==='chicken'){
      const wild=id==='wild';
      const title=wild?'나무 지역':'닭';
      const files=wild?['IMG_9668.jpg','IMG_9670.jpg']:['camp-chickens.webp'];
      const photos=files.map(file=>`<img src="${new URL('media/'+file,scriptBase)}" alt="${title} 현장 사진">`).join('');
      modal(`<div class="camp-sheet-title"><span class="eyebrow">${wild?'WILD':'CHICKEN'}</span><h2>${title}</h2><p>${wild?'길드하우스에서 잠깐 산책을 나선다면 나무 사이를 걸어보세요. 나란히 걷다 보면 실내에서 나누던 이야기도 조금 더 느긋하게 이어져요.':'생명의 나무 근처에는 농장의 닭들이 있어요. 지나가는 길에 잠시 걸음을 늦추고, 무엇을 쪼고 있는지 가만히 구경해 보세요.'}</p></div><div class="camp-media">${photos}</div>`);
      return;
    }
    if(id==='main'||id==='free'){openInterior(id==='free'?'indoor':null);return;}
    const p=camps.find(c=>c.id===id);
    if(id==='plunge'){modal(`<div class="camp-sheet-title"><span class="eyebrow">COLD PLUNGE</span><h2>콜드플런지</h2><p>모닥불 옆에서 폴의 콜드플런지가 열려요. 찬물에 들어가는 기분이 궁금했다면 폴에게 먼저 말을 걸어보세요.</p></div>`);return;}
    const sources=p.source.map(id=>window.GUILD_PLACES.find(c=>c.id===id)).filter(Boolean);
    const d=modal(`<div class="camp-sheet-title"><span class="eyebrow">${p.en}</span><h2>${p.en}</h2><p>${p.description}</p></div><div class="camp-media" aria-live="polite">${sources.length?'Loading photos…':''}</div>`);
    if(!sources.length)return;
    const target=d.querySelector('.camp-media');
    try{await assets();if(!d.open||!target.isConnected)return;target.replaceChildren();
      const files=[...new Set(sources.map(p=>p.file))];if(id==='free')files.push('IMG_9691.jpeg');
      for(const file of files){if(!window.GUILD_ASSETS[file])continue;const video=false,m=document.createElement(video?'video':'img');m.src=window.GUILD_ASSETS[file];if(video){m.controls=true;m.playsInline=true;m.preload='metadata';if(window.GUILD_ASSETS[file+'.jpg'])m.poster=window.GUILD_ASSETS[file+'.jpg'];}else m.alt=p.name+' 현장 사진';target.append(m);}
      const note=document.createElement('p');note.className='media-note';note.textContent='현장 사진을 바탕으로 AI가 일부 정리·재구성한 이미지가 포함되어 있습니다. 실제 배치는 달라질 수 있습니다.';target.append(note);
    }catch(e){if(target.isConnected)target.textContent='Unable to load media. Please check that the media files are available.';}
  }
  function naverIcon(query,label,url){return `<a class="naver-icon-link" href="${url||naver(query)}" target="_blank" rel="noopener" aria-label="${label} 네이버 지도에서 보기" title="${label} · 네이버 지도"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9.4 3 5 7.6 5 14c0 7 11 15 11 15s11-8 11-15C27 7.6 22.6 3 16 3Z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M11 19V9h3l5 7V9h2v10h-3l-5-7v7Z" fill="currentColor"/></svg></a>`;}
  function arrival(){
    // Coordinates follow the orientation and turns of the supplied walking map.
    // All points use the original satellite image's pixel coordinates.
    const venue=[[566,130],[685,0],[916,126],[996,191],[884,330]];
    const connector=[[1787,1152],[1687,1135],[1322,1014],[1365,843],[1184,735]];
    const paths=[
      {label:'짧은 길',meters:200,points:[[1171,714],[1349,470],[1009,231],[996,248],[966,227],[950,216]]},
      {label:'돌아가는 길',meters:550,points:[[1150,726],[986,965],[597,1046],[521,899],[275,835],[139,448],[547,63],[608,115]]}
    ];
    const formGroup=(name,title,labels)=>`<fieldset class="arrival-${name}"><legend>${title}</legend><div class="route-options">${labels.map((text,i)=>
      `<label><input type="radio" name="${name}" value="${i}" ${i===0?'checked':''}><span>${text}</span></label>`
    ).join('')}</div></fieldset>`;
    const d=modal(`<div class="camp-sheet-title arrival-title"><h2>오시는 길</h2></div>
      <section class="arrival-destination" aria-labelledby="venue-address-title">
        <h3 id="venue-address-title">길드하우스 주소</h3>
        <div class="arrival-address"><div><strong>경기도 고양시 일산서구 송포로118번길 170-107</strong><small>지번 · 대화동 1667-4</small></div>${naverIcon(address,'길드하우스 주소')}</div>
      </section>
      <div class="walking-guide">${formGroup('lot','주차장 안내',parking.map(p=>p.name))}
      <div class="lot-address parking-location-row" aria-live="polite"></div>
      ${formGroup('walk','주차장에서 오는 길(도보만 가능)',paths.map(p=>p.label))}
      <div class="route-result" aria-live="polite"></div></div>`);
    const draw=()=>{
      const lot=Number(d.querySelector('input[name=lot]:checked').value);
      const walk=Number(d.querySelector('input[name=walk]:checked').value);
      const path=paths[walk], p=parking[lot];
      const points=lot ? connector.concat(path.points) : path.points;
      const line=(pts,cls)=>`<polyline class="${cls}" points="${pts.map(pt=>pt.join(',')).join(' ')}"/>`;
      const pin=pt=>`<circle class="route-pin" cx="${pt[0]}" cy="${pt[1]}" r="18"/>`;
      const label=(x,y,text,anchor='middle')=>`<text class="route-label" x="${x}" y="${y}" text-anchor="${anchor}" style="font-size:60px">${text}</text>`;
      const distances=paths.map(route=>Math.round((route.meters+(lot ? 218 : 0))/10)*10);
      d.querySelectorAll('input[name=walk]').forEach((input,i)=>{
        input.nextElementSibling.textContent=`${paths[i].label} · 약 ${distances[i]} m`;
      });
      const meters=distances[walk];
      d.querySelector('.lot-address').innerHTML=`<div><small>선택한 주차장 주소</small><strong>${p.address}</strong></div>${naverIcon(p.name,p.name,p.url)}`;
      const cautions=walk===0
        ? ['근처에 민가가 있으니 <u>조용히 통과</u>해 주세요.','길드하우스 입구의 좁은 다리를 건너야 합니다.']
        : ['길가에서 개가 짖을 수 있으니 놀라지 마세요.'];
      d.querySelector('.route-result').innerHTML=`<section class="walk-cautions"><h3>주의사항</h3><ul><li>농로입니다. 야간에는 불빛이 없으니 조심하세요.</li>${cautions.map(text=>`<li>${text}</li>`).join('')}</ul></section><div class="route-summary"><strong>${p.name} → ${path.label}</strong><b>약 ${meters} m</b></div>
        <div class="map-zoom-controls" role="group" aria-label="지도 배율">
          <button type="button" data-map-minus aria-label="지도 축소" disabled>−</button>
          <output aria-label="현재 지도 배율">100%</output>
          <button type="button" data-map-plus aria-label="지도 확대">＋</button>
        </div>
        <div class="walking-viewport" tabindex="0" role="region" aria-label="도보 경로 지도">
        <svg class="walking-map" viewBox="0 0 2092 1241" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${p.name}에서 길드하우스까지 ${path.label} 위성 지도">
          <image href="${new URL('media/arrival-aerial.webp',scriptBase)}" width="2092" height="1241"/>
          <rect width="2092" height="1241" fill="#091710" opacity=".38"/>
          <polygon class="venue-area" points="${venue.map(pt=>pt.join(',')).join(' ')}" fill="#ffc65c" fill-opacity=".44" stroke="#ffe198" stroke-width="2" vector-effect="non-scaling-stroke"><title>길드하우스 영역</title></polygon>
          ${line(points,'route-outline')}${line(points,'route-active')}
          ${pin(points[0])}${pin(points[points.length-1])}
          ${label(775,165,'길드하우스')}
          ${label(1640,350,'대화천')}
          ${label(1250,655,'대화농업체험공원')}${label(1250,715,'주차장')}
          <g transform="translate(885 708) scale(-2.8 2.8)" aria-hidden="true" pointer-events="none">
            <g class="route-walker" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="2" cy="-14" r="3.8" fill="currentColor" stroke="none"/>
              <path d="M1-7L-1 3"/>
              <g transform="translate(1 -7)">
                <path class="walker-swing" d="M0 0l-1 6 4 3"/>
                <path class="walker-swing walker-opposite" d="M0 0l-1 6 4 3"/>
              </g>
              <g transform="translate(-1 3)">
                <path class="walker-swing walker-opposite" d="M0 0l1 7-2 6"/>
                <path class="walker-swing" d="M0 0l1 7-2 6"/>
              </g>
            </g>
          </g>
          ${label(2050,866,'고양종합운동장','end')}${label(2050,932,'제1주차장','end')}
        </svg></div>
        <p class="aerial-credit">위성영상 © Kakao</p>
        <p class="route-note">노란 면은 길드하우스, 청록색 선은 선택한 도보 경로입니다.</p>`;
      const viewport=d.querySelector('.walking-viewport');
      const map=viewport.querySelector('svg');
      const plus=d.querySelector('[data-map-plus]'), minus=d.querySelector('[data-map-minus]');
      let zoom=1;
      function resizeMap(next){
        const ratio=next/zoom;
        const cx=viewport.scrollLeft+viewport.clientWidth/2, cy=viewport.scrollTop+viewport.clientHeight/2;
        map.style.width=(next*100)+'%';
        viewport.scrollTo(cx*ratio-viewport.clientWidth/2,cy*ratio-viewport.clientHeight/2);
        zoom=next;
        plus.disabled=zoom===4;
        minus.disabled=zoom===1;
        d.querySelector('.map-zoom-controls output').textContent=(zoom*100)+'%';
      }
      plus.onclick=()=>resizeMap(Math.min(4,zoom+1));
      minus.onclick=()=>resizeMap(Math.max(1,zoom-1));
      viewport.onpointerdown=e=>{
        if(e.pointerType!=='mouse'||e.button!==0||zoom===1)return;
        viewport.setPointerCapture(e.pointerId);
        const left=viewport.scrollLeft,top=viewport.scrollTop;
        viewport.onpointermove=move=>viewport.scrollTo(left+e.clientX-move.clientX,top+e.clientY-move.clientY);
      };
      viewport.onlostpointercapture=()=>{viewport.onpointermove=null;};
    };
    d.querySelectorAll('.route-options input').forEach(input=>input.addEventListener('change',draw));
    draw();
  }
  function showNotices(){
    modal(`<article class="guild-notice">
        <h2>준비물/참고사항</h2>
        <p>🌳 안녕하세요! <strong>길드하우스 D-1입니다!</strong></p>
        <p>이번 길드하우스의 콘셉트는 <strong>미니 버닝맨 × 동물의 숲</strong>, 낭만 가득한 농장 라이프입니다! 🏕️<br>
        글램핑과 캠핑 중심으로 운영할 예정이에요. 챙겨 오면 좋은 준비물을 출발 전에 한 번 확인해 주세요!</p>
        <h3>🎒 길드하우스 2배 즐기기 준비물</h3>
        <ul>
          <li><strong>개인 수건과 세면도구</strong> · 농장에는 샤워실이 없어요ㅠㅠ 씻고 싶으시면 다 같이 찜질방 가시죠! ㅎㅎ 시원하게 몸을 담그고 싶다면 <a href="./?event=sheet-%EB%A1%B1%EC%A0%9C%EB%B9%84%ED%8B%B0%EC%9D%98%20%EB%B9%84%EA%B2%B0%21%20%ED%95%80%EB%9E%80%EB%93%9C%20%EC%9E%A5%EC%9E%91%EC%82%AC%EC%9A%B0%EB%82%98%2C%20%EC%BD%9C%EB%93%9C%ED%94%8C%EB%9F%B0%EC%A7%80%7C%ED%8F%B4">폴의 콜드플런지 이벤트</a>도 있어요!</li>
          <li><strong>개인 식기와 머그컵(텀블러)</strong> · 일회용품을 줄일 수 있도록 깨지지 않는 접시와 평소 쓰는 수저도 함께 챙겨 오시면 좋아요.</li>
          <li><strong>작은 쓰레기봉투</strong> · 봉투 하나씩 챙겨 와서 내가 만든 쓰레기는 담아 가져가 주세요.</li>
          <li><strong>개인 담요와 보온용품</strong> · 밤에 놀다 보면 쌀쌀하니 무릎담요 하나 챙기고, 옷도 따숩게 입고 오세용! 🧣</li>
        </ul>
        <h3>🐶 반려동물 동반 가능!</h3>
        <p>이번 길드하우스에는 반려동물도 함께 올 수 있어요!</p>
        <h3>그리고, 버닝맨의 문화</h3>
        <p>🍃 <strong>Leave No Trace!</strong><br>☕ <strong>Bring Your Own Mug</strong><br>🎁 <strong>Bring Your Gift</strong></p>
        <p>우리 모두가 조금씩 기여하며 함께 만들어가는 길드하우스가 되었으면 좋겠습니다💚</p>
        <p>내일 만나요!! 🙌</p>
      </article><hr><article class="guild-notice">
        <h2>🎁 12월 길드하우스 – Gifting Culture</h2>
        <p>이번 12월 길드하우스에서는 버닝맨(Burning Man)의 문화를 조금 가져와 보려고 합니다.</p>
        <h3>✨ 1. Leave No Trace!</h3>
        <p>‘흔적을 남기지 않는다’는 우리가 떠난 뒤에도 농장이 처음 만난 모습 그대로일 수 있게 돌보자는 약속이에요. 돌아가기 전, 함께 쓴 식탁을 닦고 발밑에 떨어진 작은 포장지까지 한 번 살펴봐 주세요.</p>
        <p>농장에서 함께 보낼 하루를 위해, 이렇게 챙겨 오시면 좋아요.</p>
        <ul>
          <li><strong>🗑️ 작은 쓰레기봉투</strong> — 봉투 하나씩 챙겨 와서 내가 만든 쓰레기는 담아 가져가 주세요.</li>
          <li><strong>🍴 개인 식기</strong> — 함께 나눠 먹을 음식이 많아요. 깨지지 않는 접시와 평소 쓰는 수저를 챙겨 오시면 일회용품을 줄일 수 있어요.</li>
          <li><strong>🧣 개인 담요와 보온용품</strong> — 해가 지면 농장 바람이 제법 쌀쌀해요. 저녁까지 도란도란 이야기 나눌 수 있게 무릎담요 하나 챙기고, 옷도 따숩게 입고 오세요! 🧥</li>
        </ul>
        <h3>☕ 2. Bring Your Own Mug</h3>
        <p>각자의 개성이 담긴 머그컵(텀블러)을 하나씩 가져와 주세요. 길드하우스에서 함께 커피도 마시고, 일회용품도 줄이고, 앞으로 나만의 길드하우스 컵으로 사용하면 좋겠습니다.</p>
        <h3>🎁 3. Bring Your Gift</h3>
        <p>버닝맨의 10가지 원칙 중 하나는 'Gifting'입니다. 대가나 보답을 기대하지 않고, 내가 가진 것을 기꺼이 공동체에 나누는 문화입니다.</p>
        <p>이번 길드하우스에 오실 때도 각자가 커뮤니티에 기여할 수 있는 작은 선물을 하나씩 준비해 보면 어떨까요?</p>
        <ul>
        <li>함께 나누고 싶은 음식이나 음료</li>
        <li>최근 발견한 재미있는 지식이나 인사이트</li>
        <li>직접 만들어 본 AI 도구나 생산성 팁</li>
        <li>다른 길드원들을 위한 짧은 공유 세션</li>
        <li>내가 가진 재능, 경험, 혹은 누군가를 돕는 시간</li>
        </ul>
        <p>거창할 필요도, 돈을 쓸 필요도 없습니다. 물론 필수가 아닌 권장 사항입니다. 준비하지 못했더라도 편하게 오세요.</p>
        <p>길드하우스가 누군가 준비한 것을 소비하는 자리를 넘어, 우리 각자가 조금씩 기여하며 함께 만들어가는 공간이 되었으면 합니다.</p>
        <p>나누고 싶은 아이디어나 진행이 확정된 활동은 길드하우스 웹앱의 이벤트 메뉴에 올려주세요.<br><a href="./#events">이벤트 메뉴 바로가기 →</a></p>
        <blockquote>What can I bring to the community?</blockquote>
        <p>이 질문 하나를 마음에 품고 이번 주말 길드하우스에서 만나요! 🙌</p>
      </article>`);
  }
  function showDining(){
    const groups=[
      ["🍜 일산 대표 칼국수 & 보쌈 맛집", [
        ["등촌샤브칼국수 본점", "설명이 필요 없는 ‘본점의 품격’, 얼큰한 국물과 볶음밥의 정석", [["네이버 지도", "등촌샤브칼국수 본점"]]],
        ["봉이칼국수보쌈", "푸짐한 굴보쌈에 불향 가득 쭈꾸미, 칼국수까지 완벽한 조합", [["일산점 지도", "일산 봉이칼국수보쌈"], ["덕이점 지도", "봉이칼국수보쌈 덕이점"]]],
        ["덕이동 주막", "구수한 털레기수제비와 보리밥, 매콤한 쭈꾸미가 일품인 곳", [["네이버 지도", "일산 덕이동 주막"]]],
        ["일산칼국수 본점", "진하고 깊은 닭육수에 바지락이 어우러진 일산 대표 닭칼국수", [["네이버 지도", "일산칼국수 본점"]]],
        ["청정바지락칼국수", "바지락이 듬뿍 들어가 속까지 확 풀리는 시원하고 깔끔한 국물 맛", [["네이버 지도", "일산 청정바지락칼국수"]]]
      ]],
      ["🍲 든든한 한식 & 수육 맛집", [
        ["오대돌솥추어탕", "갓 지은 구수한 돌솥밥과 진한 추어탕으로 든든하게 즐기는 보양 한 상", [["네이버 지도", "일산 오대돌솥추어탕"]]],
        ["굴토리", "싱싱한 굴 요리는 물론 시원하고 깊은 국물의 굴국밥이 일품인 별미 맛집", [["네이버 지도", "일산 굴토리"]]],
        ["고봉산시레기", "고봉산 자락에서 부드럽고 구수한 시레기 요리와 노릇한 생선구이를 함께 맛볼 수 있는 한식집", [["네이버 지도", "고봉산시레기"]]],
        ["순두부마을", "고소하고 부드러운 순두부찌개와 정갈한 밥상이 어우러지는 곳", [["네이버 지도", "일산 순두부마을"]]],
        ["정돈도마수육", "도마 위에 정갈하게 올라오는 야들야들한 수육과 진하고 든든한 국밥이 매력적인 곳", [["네이버 지도", "일산 정돈도마수육"]]]
      ]],
      ["⏰ 오후 3시 전에 가야 하는 맛집 (재료 소진/브레이크타임 주의)", [
        ["구산정", "냄새 없이 구수하고 진한 시골 스타일 청국장 맛집", [["네이버 지도", "일산 구산정"]]],
        ["평양손만두", "슴슴하고 담백한 이북식 손만두와 진한 만둣국이 매력적인 노포", [["네이버 지도", "일산 평양손만두"]]],
        ["옥할머니집", "얼큰한 동태찌개에 정성 가득한 집반찬이 10가지 넘게 나오는 백반 성지", [["네이버 지도", "일산 옥할머니집"]]],
        ["능곡할머니북엇국 일산본점", "뽀얗고 진하게 우려낸 국물로 해장과 속풀이에 최고인 북엇국 전문점", [["네이버 지도", "능곡할머니북엇국 일산본점"]]]
      ]],
      ["🔥 웨이팅 헬(오픈런 필수) 맛집", [
        ["포폴로피자", "쫄깃한 화덕 도우와 신선한 재료로 전국구 웨이팅을 자랑하는 화덕피자 맛집", [["네이버 지도", "일산 포폴로피자"]]],
        ["대박각", "불향 가득한 짬뽕과 탕수육으로 오픈 전부터 줄 서는 일산 중식 강자", [["네이버 지도", "일산 대박각"]]]
      ]],
      ["🏡 밤리단길(정발산동) 핫플 맛집", [
        ["2리식당", "정갈하고 감각적인 퓨전 한식·일식 덮밥과 파스타가 어우러지는 밤리단길 인기 식당", [["네이버 지도", "일산 2리식당"]]],
        ["뭄알로이", "태국 현지 감성 가득한 분위기에서 팟타이, 쏨땀, 커리 등 본토 태국 요리를 맛볼 수 있는 곳", [["네이버 지도", "일산 뭄알로이"]]],
        ["피치스프링스", "아기자기한 미국 감성 인테리어와 수제 버거, 칠리 치즈 프라이, 셰이크가 매력적인 브런치·버거 맛집", [["네이버 지도", "일산 피치스프링스"]]],
        ["에그앤피넛", "촉촉한 브리오슈 번에 부드러운 스크램블 에그가 듬뿍 들어간 에그 샌드위치·브런치 맛집", [["네이버 지도", "일산 에그앤피넛"]]],
        ["밤가시버거", "육즙 가득한 두툼한 수제 패티와 고소한 번이 일품인 밤리단길 대표 수제버거 성지", [["네이버 지도", "일산 밤가시버거"]]]
      ]]
    ];
    const sections=groups.map(([title,places])=>{
      const entries=places.map(([name,description,maps])=>{
        const links=maps.map(([label,query])=>`<a href="${naver(query)}" target="_blank" rel="noopener">${label}</a>`).join('');
        return `<article class="parking-location-row"><strong>${name}</strong><p>${description}</p><div class="dining-links">${links}</div></article>`;
      }).join('');
      return `<section class="parking-section guide-places"><h3>${title}</h3>${entries}</section>`;
    }).join('');
    modal(`<div class="camp-sheet-title"><h2>주변 맛집</h2></div>${sections}`);
  }
  function showNearby(){
    const places=[
      {name:'고양국가대표야구훈련장',travel:{km:0.8,car:3,walk:11},note:'월드베이스볼클래식(WBC)과 아시안게임에 나서는 야구 대표팀을 위해 대화동에 마련한 구장이에요. 학교 야구팀과 사회인 야구팀도 이 그라운드에서 훈련하고 경기를 치러요.'},
      {name:'대화레포츠공원',travel:{km:0.9,car:2,walk:12},note:'대화동에서 바퀴로 즐기는 스포츠를 만나려면 공원 안 X게임장을 찾아보세요. 여덟 종류의 스케이트 파크 시설이 모여 있어 보드를 타는 사람마다 다른 코스를 그려요.'},
      {name:'대화농업체험공원',travel:{km:1.1,car:2,walk:6},note:'길드하우스에 올 때 주차장 이름으로 만난 그 공원이에요. 안에는 고양시가 치유농업 교육에 쓰는 텃밭이 있어요. 일산신도시를 짓던 때 옛 볍씨가 발견된 대화동에서, 오늘도 도시농업이 이어지고 있어요.'},
      {name:'일산호수공원',travel:{km:4.5,car:8,walk:56},note:'달맞이섬의 정자, 월파정을 목적지로 잡아 보세요. 호숫가를 걷다 섬 안으로 들어서면 방금 걸어온 물가가 건너편 풍경이 됩니다.'},
      {name:'현대 모터스튜디오 고양',travel:{km:3.0,car:6,walk:31},note:'자동차 안에 접혀 있던 에어백이 여기서는 터널의 벽을 이룹니다. 터널을 지나 충돌 테스트 영상까지 보면 운전석에서 볼 수 없던 자동차의 속사정이 보여요.'},
      {name:'아쿠아플라넷 일산',travel:{km:4.0,car:8,walk:39},note:'메인 수조에서 한 몸처럼 방향을 트는 정어리 떼를 보고, 더 정글에서는 미어캣과 눈을 맞춰 보세요. 마지막 코스는 옥상 동물원 스카이팜이에요.'},
      {name:'엠스파 찜질방',travel:{km:2.1,car:4,walk:29},note:'일산의 명물 찜질방이에요. 불한증막에서 땀을 낸 뒤 찜질복 차림으로 치킨을 나눠 먹는 게 이곳의 재미예요. 한증막의 열기가 부담스럽다면 자수정방부터 들러 보세요.',url:naver('일산 주엽동 엠스파')}
    ];
    const events=[
      {name:'Anime X Game Festival 2026',travel:{km:3.1,car:6,walk:29},when:'12.4(금)–12.6(일) · 매일 09:30–18:00',hall:'제1전시장 1–5홀',note:'애니메이션과 게임 부스가 다섯 홀에 걸쳐 펼쳐집니다. 좋아하는 작품의 부스와 성우들이 오르는 RED 스테이지를 일정에 함께 담아 보세요.',link:'https://www.agfkorea.com/event?idx=1',action:'공식 행사 안내'},
      {name:'2026 타임캡슐 슈퍼콘서트 in 일산',travel:{km:3.7,car:7,walk:31},when:'12.5(토) · 16:00',hall:'제2전시장 9홀',note:'노래방에서 따라 부르던 Y2K와 이브(EVE)의 노래를 원곡 가수의 목소리로 듣는 토요일. 그 시절 선곡 취향이 같았던 친구와 가기 좋은 무대예요.',link:'https://m.smartstore.naver.com/timecapsulesuperconcert/products/13835944517',action:'공연 안내·예매'}
    ];
    // OSRM road routes to each mapped destination. For walking, compare the direct
    // route with the route via the 200 m footbridge approach to the park car park.
    function travelInfo({km,car,walk}){
      return `<div class="nearby-travel"><span>거리 <b>${km.toFixed(1)} km</b></span><span>차량 <b>${car}분</b></span><span>도보 <b>${walk}분</b></span></div>`;
    }
    const listings=events.map(e=>{
      const venue='킨텍스 '+e.hall.split(' ')[0];
      return `<article class="parking-location-row">
        <div class="nearby-heading"><h4>${e.name}</h4>${naverIcon(venue,venue)}</div>
        ${travelInfo(e.travel)}
        <small>${e.when} · ${e.hall}</small><p>${e.note}</p>
        <a class="event-info-link" href="${e.link}" target="_blank" rel="noopener">${e.action} ↗</a>
      </article>`;
    }).join('');
    const outings=places.map(p=>`<article class="parking-location-row">
      <div class="nearby-heading"><strong>${p.name}</strong>${naverIcon(p.name,p.name,p.url)}</div>
      <p>${p.note}</p>${travelInfo(p.travel)}
    </article>`).join('');
    modal(`<div class="camp-sheet-title"><h2>주변 놀거리</h2><p>길드하우스 출발 기준 · 거리는 차량 경로 기준이며, 소요시간은 교통·주차 대기를 제외한 예상치예요.</p></div>
      <section class="parking-section guide-places nearby-events"><h3>킨텍스 공연·전시</h3>${listings}</section>
      <section class="parking-section guide-places"><h3>주변 나들이</h3>${outings}</section>`);

  }

  document.addEventListener('keydown',event=>{
    if(event.key!=='Enter' || event.defaultPrevented || event.repeat || event.isComposing ||
       event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)return;
    if(!document.body.classList.contains('map') || document.querySelector('dialog[open]'))return;
    const target=event.target;
    if(!target.matches('body,html,main,.abstract-map,[data-tab="map"][aria-current="page"]'))return;
    event.preventDefault();
    openCamp('main');
  });

  function bind(){
    document.querySelectorAll('[data-camp]').forEach(b=>{b.onclick=()=>openCamp(b.dataset.camp);b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openCamp(b.dataset.camp);}};});
    document.querySelectorAll('[data-arrival]').forEach(b=>b.onclick=()=>arrival());
    const guides={notices:showNotices,location:arrival,nearby:showNearby,dining:showDining};
    document.querySelectorAll('[data-guide]').forEach(b=>b.onclick=guides[b.dataset.guide]);
  }
  return {render,bind,arrival,showNotices};
})();

