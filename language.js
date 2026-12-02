window.GuildLanguage = (() => {
  const english = new Map(Object.entries({
    "주방에서 함께 차린 밥상이 라운지의 긴 수다로 이어지는 곳이에요. 오늘 머물 자리를 지도에서 골라보세요.": "A meal made together in the kitchen can turn into hours of conversation in the lounge. Tap the map to find your spot.",
    "단열재 마감을 마친 100평 남짓의 넓고 쾌적한 무료 실내 캠핑장이에요. 비가 와도 지붕 아래에서 캠핑을 즐길 수 있어요. 텐트 가져오셔도 됩니다!": "Bring your own tent! Our free indoor campsite has about 330 m² of insulated space, with plenty of room to pitch your tent and stay dry if it rains.",
    "함께 한 끼를 만드는 길드하우스의 부엌이에요. 메뉴를 고른 사람, 재료를 써는 사람, 맛을 보는 사람까지 한 팀이 되어 밥상을 차려봐요.": "This is where the guild cooks together. Pick a dish, chop a few ingredients or volunteer as the taste tester. There’s a part for everyone.",
    "여럿이 요리할 때 든든한 옆 부엌이에요. 메인 주방에서 한창 불을 쓰고 있다면 여기서 채소를 다듬거나 다음 접시를 준비해 주세요.": "An extra kitchen for group meals. While the main kitchen has its hands full, lend a hand here with the vegetables or get the next dish ready.",
    "파티의 중심은 라운지의 큰 테이블이에요. 아는 얼굴 옆에 한 자리, 처음 본 길드원 옆에 한 자리. 의자를 당겨 앉아 오늘 가장 재미있었던 이야기를 들려주세요.": "The big table is at the heart of the party. Pull up a chair beside an old friend or someone you’ve just met and swap the best stories of the day.",
    "하루를 마치고 편히 쉴 수 있는 숙소예요. 3×6m 컨테이너마다 창문 쪽으로 더블 에어침대 두 대를 나란히 놓을 예정이에요. 발치에는 짐을 두고 오갈 수 있도록 약 1m를 비워둡니다.": "A quiet place to turn in after a day together. Each 3 × 6 m cabin will have two double air beds with their heads by the window and about a metre of space at the foot for bags and walking.",
    "숙소 컨테이너와 보조주방 사이에 화장실 두 칸이 나란히 있어요. 한쪽이 사용 중이면 바로 옆 칸을 이용해 주세요.": "The two restrooms are side by side between the sleeping cabins and the prep kitchen. If one is busy, try the one next door.",
    "농장에 들어서면 생명의 나무를 찾아보세요. 일행에게 “나무 앞에서 만나!” 하고 알려주기 좋은 길잡이예요.": "Look for the Tree of Life as you enter the farm. “Meet me by the tree” makes an easy first rendezvous.",
    "해가 기울면 모닥불 곁에 동그랗게 모여 앉아요. 불꽃을 바라보며 쉬어도 좋고, 옆 사람과 오늘의 이야기를 나눠도 좋아요.": "As the light fades, gather around the campfire. Watch the flames for a while, or trade stories with the person beside you.",
    "모닥불 옆에서 폴의 콜드플런지가 열려요. 찬물에 들어가는 기분이 궁금했다면 폴에게 먼저 말을 걸어보세요.": "Paul’s cold plunge is beside the campfire. Curious about taking a cold dip? Say hello to Paul first.",
    "카라반은 센터캠프 건너편에 있어요. 농장을 한 바퀴 돌다가 지금 어디쯤인지 궁금할 때 눈여겨볼 만한 이정표예요.": "The caravan sits across from Center Camp. It’s an easy landmark to spot when you’re finding your way around the farm.",
    "길드하우스에서 잠깐 산책을 나선다면 나무 사이를 걸어보세요. 나란히 걷다 보면 실내에서 나누던 이야기도 조금 더 느긋하게 이어져요.": "For a short stroll, head out among the trees. It’s a good place to carry on a conversation at walking pace.",
    "생명의 나무 근처에는 농장의 닭들이 있어요. 지나가는 길에 잠시 걸음을 늦추고, 무엇을 쪼고 있는지 가만히 구경해 보세요.": "Look for the farm’s chickens near the Tree of Life. Slow down for a moment and see what they’re pecking at.",
    "한강이나 킨텍스 쪽에서 오셨다면 이 입구로 들어오세요.": "Use this entrance when arriving from the Han River or KINTEX.",
    "대화역 쪽에서 오셨다면 오른쪽 자갈길을 따라 오르세요. 오르막 끝이 농장 입구예요.": "Coming from Daehwa Station? Follow the gravel path uphill on the right. The farm entrance is at the top.",
    "주차장에서 짧은 길로 걸어오면 만나는 입구예요. 좁은 다리를 건너 흰 천막 오른쪽으로 들어오세요.": "This is the entrance on the short walk from the parking lot. Cross the narrow bridge and enter to the right of the white canopy.",
    "지도에서 궁금한 공간을 눌러보세요.": "Tap a space on the map to explore.",
    "길하 공지사항": "Guild announcements",
    "길드하우스에서 함께 커피도 마시고, 일회용품도 줄이고, 앞으로 나만의 길드하우스 컵으로 사용하면 좋겠습니다.": "Bring a cup to share coffee and cut down on disposables. It can be your very own Guild House cup for this visit and the next.",
    "버닝맨의 10가지 원칙 중 하나는 'Gifting'입니다. 대가나 보답을 기대하지 않고, 내가 가진 것을 기꺼이 공동체에 나누는 문화입니다.": "Gifting is one of Burning Man’s ten principles. It means freely sharing what you have with the community, without expecting anything in return.",
    "이번 길드하우스에 오실 때도 각자가 커뮤니티에 기여할 수 있는 작은 선물을 하나씩 준비해 보면 어떨까요?": "When you come to the Guild House, what small gift might you bring to the community?",
    "함께 나누고 싶은 음식이나 음료": "Food or drinks to share",
    "최근 발견한 재미있는 지식이나 인사이트": "Something interesting you’ve learned recently",
    "직접 만들어 본 AI 도구나 생산성 팁": "An AI tool you’ve built or a productivity tip you use",
    "다른 길드원들을 위한 짧은 공유 세션": "A short sharing session for fellow guild members",
    "내가 가진 재능, 경험, 혹은 누군가를 돕는 시간": "A skill, some experience, or a little time to help someone",
    "거창할 필요도, 돈을 쓸 필요도 없습니다. 물론 필수가 아닌 권장 사항입니다. 준비하지 못했더라도 편하게 오세요.": "It can be simple, and it doesn’t have to cost anything. Bringing a gift is entirely optional. You’re just as welcome without one.",
    "길드하우스가 누군가 준비한 것을 소비하는 자리를 넘어, 우리 각자가 조금씩 기여하며 함께 만들어가는 공간이 되었으면 합니다.": "We hope everyone gets to shape the Guild House in some small way and enjoy what we make together.",
    "좋은 아이디어, 확정된 콘텐츠들은 길하 웹앱에 올려주시고요!": "Please post your ideas and confirmed activities in the Guild House web app!",
    "이 질문 하나를 마음에 품고 이번 주말 길드하우스에서 만나요! 🙌": "Keep that question in mind. See you at the Guild House this weekend! 🙌",
    "오시는 길": "Directions",
    "주변 놀거리": "Explore nearby",
    "닫기": "Close",
    "지도와 목록 전환": "Switch between map and list",
    "메인 메뉴": "Main menu",
    "언어 선택": "Choose language",
    "새로고침": "Refresh",
    "iHKG · 길드하우스": "iHKG · Guild House",
    "콜드플런지": "Cold plunge",
    "캠프파이어": "Campfire",
    "먹고 · 마시고 · 함께": "Eat, drink and gather",
    "카라반": "Caravan",
    "비닐하우스": "Greenhouse",
    "나무 지역": "Grove",
    "오리": "Duck",
    "닭": "Chicken",
    "모닥불 옆에 있습니다.": "Next to the campfire.",
    "Center Camp HKG 다리 입구": "Center Camp HKG bridge entrance",
    "대화역 방면 오르막 입구": "Uphill entrance from Daehwa Station",
    "킨텍스/한강 방면 입구": "Entrance from KINTEX and the Han River",
    "농장 입구 (한강/킨텍스 방향)": "Farm entrance (Han River / KINTEX)",
    "농장 입구 (대화역 방향)": "Farm entrance (Daehwa Station)",
    "농장 입구 (주차장 방면 도보 길)": "Farm entrance (footpath from the parking lot)",
    "차량 오른쪽의 입구 바닥": "the entrance to the right of the car",
    "오른쪽 자갈길 오르막 끝": "the top of the gravel slope on the right",
    "흰색 천막 오른쪽 입구": "the entrance to the right of the white canopy",
    "시설 배치도": "floor plan",
    "사용할 수 없는 공간": "Unavailable space",
    "주방/식당": "Kitchen / Dining",
    "보조주방": "Prep kitchen",
    "화장실": "WC",
    "침실 컨테이너": "Sleeping cabin",
    "침실": "Room",
    "숙소 컨테이너 1~4": "Sleeping cabins 1–4",
    "라운지": "Lounge",
    "캠핑 존": "Camping zone",
    "복도에서 라운지로 통하는 문": "Door from the hall to the lounge",
    "복도 왼쪽 캠핑 존 쪽 문": "Left hall door to the camping zone",
    "주방/식당 하단 문": "Lower kitchen entrance",
    "라운지와 주방/식당 사이 문": "Door between the lounge and kitchen",
    "라운지 왼쪽 하단 캠핑 존 쪽 문": "Lower-left lounge door to the camping zone",
    "캠핑 존 왼쪽 문": "Left camping zone entrance",
    "침실 컨테이너 1~4 공통 예상도입니다. 3×6m 공간에 2×1.5m 더블 에어침대 두 대를 가로로 놓을 예정입니다. 머리는 창문 쪽 벽에 두고 발치에는 약 1m를 남깁니다.": "All four cabins will have this layout. Each 3 × 6 m cabin will have two double air beds (2 × 1.5 m) set across the room, with the heads against the window wall and about a metre clear at the foot.",
    "첫 번째 이미지는 인조잔디와 텐트 배치 예상도입니다. 두 번째는 에어침대를 놓은 텐트 내부 참고 사진입니다.": "The first image shows the planned tent layout on artificial turf. The second shows an example of the tent interior with air beds.",
    "현장 사진에 인조잔디와 배치 드로잉을 더한 예상도입니다.": "A site photo with artificial turf and a sketch of the planned layout.",
    "현장 사진을 바탕으로 정리한 이미지입니다.": "An edited photo of the space.",
    "아직 등록된 사진이 없습니다.": "No photos yet.",
    "사진을 불러오지 못했습니다.": "Could not load the photo.",
    "에어침대를 놓은 텐트 내부 참고 사진": "Example tent interior with air beds",
    "실제 이미지를 바탕으로 AI로 재구성했습니다": "AI reconstruction based on a site photo.",
    "현장 사진을 바탕으로 AI가 일부 정리·재구성한 이미지가 포함되어 있습니다. 실제 배치는 달라질 수 있습니다.": "Some site photos have been edited or reconstructed with AI. The actual layout may differ.",
    "배치 예상도": "layout preview",
    "현장 사진": "site photo",
    "사진": "photo",
    "길드하우스 주소": "Guild House address",
    "지번 · 대화동 1667-4": "Lot address · 1667-4 Daehwa-dong",
    "경기도 고양시 일산서구 송포로118번길 170-107": "170-107 Songpo-ro 118beon-gil, Ilsanseo-gu, Goyang-si, Gyeonggi-do",
    "경기도 고양시 일산서구 대수길 31-3": "31-3 Daesu-gil, Ilsanseo-gu, Goyang-si, Gyeonggi-do",
    "경기도 고양시 일산서구 중앙로 1601": "1601 Jungang-ro, Ilsanseo-gu, Goyang-si, Gyeonggi-do",
    "선택한 주차장 주소": "Selected parking lot address",
    "주차장 안내": "Parking",
    "주차장에서 오는 길(도보만 가능)": "From the parking lot (on foot only)",
    "대화농업체험공원 주차장": "Daehwa Agricultural Experience Park parking lot",
    "고양종합운동장 부설주차장": "Goyang Stadium parking lot",
    "고양종합운동장": "Goyang Stadium",
    "제1주차장": "Parking Lot 1",
    "주차장": "Parking",
    "짧은 길": "Short route",
    "돌아가는 길": "Long route",
    "주의사항": "Before you walk",
    "농로입니다. 야간에는 불빛이 없으니 조심하세요.": "This farm road is unlit. Take care after dark.",
    "근처에 민가가 있으니": "There are homes nearby. Please",
    "조용히 통과": "walk quietly",
    "해 주세요.": ".",
    "길드하우스 입구의 좁은 다리를 건너야 합니다.": "You’ll cross a narrow bridge at the farm entrance.",
    "길가에서 개가 짖을 수 있으니 놀라지 마세요.": "You may hear dogs barking along the road.",
    "지도 배율": "Map zoom",
    "현재 지도 배율": "Current zoom",
    "지도 축소": "Zoom out",
    "지도 확대": "Zoom in",
    "도보 경로 지도": "Walking route map",
    "길드하우스 영역": "Guild House grounds",
    "대화천": "Daehwa Stream",
    "길드하우스": "Guild House",
    "대화농업체험공원": "Daehwa Agricultural Experience Park",
    "위성영상 © Kakao": "Satellite imagery © Kakao",
    "노란 면은 길드하우스, 청록색 선은 선택한 도보 경로입니다.": "Yellow marks the Guild House grounds. The turquoise line shows your walking route.",
    "네이버 지도": "Naver Map",
    "길드하우스 출발 기준 · 거리는 차량 경로 기준이며, 소요시간은 교통·주차 대기를 제외한 예상치예요.": "From the Guild House. Distances follow driving routes. Travel times are estimates and exclude traffic and parking.",
    "킨텍스 공연·전시": "What’s on at KINTEX",
    "주변 나들이": "Explore nearby",
    "거리": "Distance",
    "차량": "Drive",
    "도보": "Walk",
    "고양국가대표야구훈련장": "Goyang National Baseball Training Center",
    "대화레포츠공원": "Daehwa Sports Park",
    "일산호수공원": "Ilsan Lake Park",
    "현대 모터스튜디오 고양": "Hyundai Motorstudio Goyang",
    "아쿠아플라넷 일산": "Aqua Planet Ilsan",
    "엠스파 찜질방": "M Spa Korean Sauna",
    "월드베이스볼클래식(WBC)과 아시안게임에 나서는 야구 대표팀을 위해 대화동에 마련한 구장이에요. 학교 야구팀과 사회인 야구팀도 이 그라운드에서 훈련하고 경기를 치러요.": "Built in Daehwa-dong for Korea’s World Baseball Classic and Asian Games teams, this field also hosts practices and games for school and amateur teams.",
    "대화동에서 바퀴로 즐기는 스포츠를 만나려면 공원 안 X게임장을 찾아보세요. 여덟 종류의 스케이트 파크 시설이 모여 있어 보드를 타는 사람마다 다른 코스를 그려요.": "Head to the park’s X Games area to see Daehwa-dong on wheels. With eight kinds of skate features, every rider finds a different line.",
    "길드하우스에 올 때 주차장 이름으로 만난 그 공원이에요. 안에는 고양시가 치유농업 교육에 쓰는 텃밭이 있어요. 일산신도시를 짓던 때 옛 볍씨가 발견된 대화동에서, 오늘도 도시농업이 이어지고 있어요.": "This is the park where you can park for the Guild House. Goyang uses its garden to teach therapeutic farming. Urban agriculture continues here in Daehwa-dong, where ancient rice seeds were found during construction of Ilsan New Town.",
    "달맞이섬의 정자, 월파정을 목적지로 잡아 보세요. 호숫가를 걷다 섬 안으로 들어서면 방금 걸어온 물가가 건너편 풍경이 됩니다.": "Walk to Wolpajeong Pavilion on Dalmaji Island. Once you cross to the island, look back across the water at the shoreline you just walked.",
    "자동차 안에 접혀 있던 에어백이 여기서는 터널의 벽을 이룹니다. 터널을 지나 충돌 테스트 영상까지 보면 운전석에서 볼 수 없던 자동차의 속사정이 보여요.": "Walk through a tunnel lined with airbags, then watch a crash test to see a side of car design you’ll never see from the driver’s seat.",
    "메인 수조에서 한 몸처럼 방향을 트는 정어리 떼를 보고, 더 정글에서는 미어캣과 눈을 맞춰 보세요. 마지막 코스는 옥상 동물원 스카이팜이에요.": "Watch the sardines turn as one in the main tank, meet meerkats in The Jungle, then head up to the Sky Farm rooftop zoo.",
    "일산의 명물 찜질방이에요. 불한증막에서 땀을 낸 뒤 찜질복 차림으로 치킨을 나눠 먹는 게 이곳의 재미예요. 한증막의 열기가 부담스럽다면 자수정방부터 들러 보세요.": "An Ilsan favorite. Work up a sweat in the traditional hot sauna, then share fried chicken in your spa clothes. For a gentler start, try the amethyst room.",
    "2026 타임캡슐 슈퍼콘서트 in 일산": "2026 Time Capsule Super Concert in Ilsan",
    "12.4(금)–12.6(일) · 매일 09:30–18:00": "Dec 4 (Fri)–Dec 6 (Sun) · daily 09:30–18:00",
    "12.5(토) · 16:00": "Dec 5 (Sat) · 16:00",
    "제1전시장 1–5홀": "Exhibition Center 1, Halls 1–5",
    "제2전시장 9홀": "Exhibition Center 2, Hall 9",
    "킨텍스 제1전시장": "KINTEX Exhibition Center 1",
    "킨텍스 제2전시장": "KINTEX Exhibition Center 2",
    "공식 행사 안내": "Official festival guide",
    "공연 안내·예매": "Concert details and tickets",
    "애니메이션과 게임 부스가 다섯 홀에 걸쳐 펼쳐집니다. 좋아하는 작품의 부스와 성우들이 오르는 RED 스테이지를 일정에 함께 담아 보세요.": "Anime and game booths fill five halls. Plan a stop at your favorite series’ booth and catch voice actors on the RED Stage.",
    "노래방에서 따라 부르던 Y2K와 이브(EVE)의 노래를 원곡 가수의 목소리로 듣는 토요일. 그 시절 선곡 취향이 같았던 친구와 가기 좋은 무대예요.": "Hear Y2K and EVE perform their karaoke favorites live on Saturday. Bring a friend who used to pick the same songs.",
    "2026 가을 길드하우스 한정 HKG 오리지널 키캡 랜덤 박스": "2026 Fall Guild House Exclusive: HKG Original Keycap Mystery Boxes",
    "이번 가을 길드하우스에서만 만나보실 수 있는 HKG 한정판 키캡 굿즈에는, 2026년 Slack 리액션 TOP 20에 오른 HKG 오리지널 이모지 4종을 담았습니다.": "These limited-edition keycaps feature four original HKG emoji from our 20 most-used Slack reactions of 2026.",
    "여기에 우리 길드 대표 캐릭터 퀘스트bot-과 타코boy-, 그리고 2026 HKG 가을 길하 공식 로고까지 더해 총 7가지 HKG 오리지널 디자인 키캡!": "Questbot, Tacoboy and this fall’s Guild House logo complete the set of seven original HKG designs.",
    "1구 20개, 3구 20개 한정. 랜덤 박스로 진행되며, 타코 스토어에서 구매 가능합니다~! 🍁": "Only 20 single-key and 20 triple-key mystery boxes are available from the Taco Store. 🍁",
    "상품 수령지 · 행사 기간에는 가을 길드하우스, 행사 이후에는 목화밀라트": "Pickup during the event: Fall Guild House. After the event: Mokhwa Millat (목화밀라트).",
    "HKG 길드원만 구매 가능합니다.": "Only HKG guild members can purchase these items.",
    "1구 키캡 키링 랜덤 박스": "Single-key keyring mystery box",
    "3구 키캡 키링 랜덤 박스": "Triple-key keyring mystery box",
    "HKG 오리지널 디자인 7종의 투명 1구 키링": "Seven clear single-key keyrings with original HKG designs",
    "세 가지 키캡을 나란히 담은 투명 3구 키링 두 조합": "Two clear triple-key keyrings with three keycaps each",
    "20개 한정": "Limited to 20",
    "타코 스토어에서 구매하기": "Buy at the Taco Store",
    "AI로 생성된 예상도입니다. 실물은 조금 다를 수 있습니다.": "AI-generated preview. The actual product may vary.",
    "길드하우스 단톡방": "Guild House group chat",
    "카카오톡": "KakaoTalk",
    "참여하기": "Join",
    "길드하우스 사진첩": "Guild House photo album",
    "구글포토": "Google Photos",
    "숙박자 명단": "Overnight guest list",
    "구글시트": "Google Sheets",
    "링크 준비 중": "Link coming soon",
    "이벤트 등록": "Add event",
    "프로그램 이름": "Event name",
    "여는 사람": "Host",
    "구분": "Category",
    "길드 커뮤니티": "Guild community",
    "길드 이모지와 캐릭터를 담은 한정 키링. 1구 10타코 · 3구 20타코": "Limited-edition keyrings featuring guild emoji and characters. Single: 10 tacos · Triple: 20 tacos",
    "액티비티": "Activity",
    "공유회": "Sharing session",
    "기여활동": "Chore",
    "비고 (선택)": "Notes (optional)",
    "등록하기": "Create event",
    "등록 중…": "Saving…",
    "이벤트를 등록했습니다.": "Event created.",
    "프로그램 검색": "Search events",
    "스프레드 시트 바로가기": "Open spreadsheet",
    "전체": "All",
    "종료된 일정 표시": "Show past events",
    "진행 중": "Live now",
    "미정": "TBD",
    "시작날짜": "Start date",
    "시작시각": "Start time",
    "종료날짜": "End date",
    "종료시각": "End time",
    "날짜 미정": "Date TBD",
    "시각 미정": "Time TBD",
    "시작 미정": "Start TBD",
    "종료 미정": "End TBD",
    "일정 미정": "Schedule TBD",
    "오전": "AM",
    "오후": "PM",
    "행사 기간인 2026년 12월 4일~6일 중 선택해주세요.": "Choose a date from December 4 to 6, 2026.",
    "프로그램을 불러오는 중입니다…": "Loading events…",
    "프로그램을 불러오는 중…": "Loading events…",
    "프로그램을 불러오지 못했습니다. 새로고침을 눌러 다시 시도해주세요.": "Could not load events. Select Refresh to try again.",
    "저장된 일정을 표시하고 있어요. 새로고침하면 최신 일정을 확인합니다.": "Showing saved events. Refresh for the latest schedule.",
    "표시할 항목이 없어요.": "No matching events.",
    "검색어나 필터를 바꿔보세요.": "Try another search term or date.",
    "공유회 · 프로그램 안내 — 일정은 변경될 수 있습니다.": "Sharing sessions and activities · Schedule subject to change.",
    "프로그램과 일정은 변경될 수 있습니다.": "Events and times are subject to change.",
    "프로그램 시트에서 등록하기": "Register in the spreadsheet",
    "웹 등록 기능을 준비 중입니다.": "Online registration is coming soon.",
    "웹 등록 기능을 준비 중입니다. 프로그램 시트에서 등록할 수 있습니다.": "Online registration is coming soon. You can register in the spreadsheet.",
    "종료 일시는 시작 일시보다 늦어야 합니다.": "The end must be later than the start.",
    "같은 이름과 진행자의 이벤트가 이미 있습니다.": "An event with this name and host already exists.",
    "프로그램 이름, 구분, 여는 사람을 확인해주세요. 이름과 진행자에 | 문자는 사용할 수 없습니다.": "Check the event name, category and host. Names cannot contain the | character.",
    "시작과 종료 일시를 확인해주세요.": "Check the start and end dates and times.",
    "잠시 후 다시 시도해주세요.": "Please try again shortly.",
    "미정 일정 등록을 위해 서버 업데이트가 필요합니다.": "The server needs an update to accept dates or times marked TBD.",
    "저장 여부를 확인하지 못했습니다. 이벤트 목록을 확인한 뒤 다시 시도해주세요.": "Could not confirm the save. Check the event list before trying again.",
    "공유된 일정을 불러오지 못했어요. 페이지를 다시 열어주세요.": "Could not load the shared event. Please reopen this page.",
    "공유된 이벤트를 찾을 수 없어요. 목록에서 일정을 확인해주세요.": "Shared event not found. Check the event list.",
    "홍보문구 복사": "Copy invitation",
    "홍보문구": "Invitation",
    "홍보문구를 복사했어요.": "Invitation copied.",
    "아래 문구를 선택해 복사해주세요.": "Select and copy the invitation below.",
    "같이 하고 싶어요": "Who’s joining",
    "현재 참여자를 확인하고 있어요…": "Loading participants…",
    "아직 등록된 참여자가 없어요. 첫 번째로 함께해 주세요!": "No one has signed up yet. Be the first to join!",
    "신청은 저장됐습니다. 공개 명단에는 아직 반영되지 않았습니다.": "Your registration was saved. The public list hasn’t updated yet.",
    "현재 명단을 불러오지 못했습니다. 잠시 후 다시 열어주세요.": "Could not load the guest list. Please reopen it shortly.",
    "참여 신청": "Sign up",
    "이름": "Name",
    "신청한 이름은 참여자 명단에 표시됩니다.": "Your name will appear on the participant list.",
    "동명이인은 이름 뒤에 별칭을 붙여주세요.": "If someone shares your name, add a nickname.",
    "신청 중…": "Signing up…",
    "확인 · 캠프에서 만나요!": "Done · See you at camp!",
    "이미 신청되어 있어요!": "You’re already on the list!",
    "참여 신청 완료!": "You’re signed up!",
    "기존 신청이 확인되었습니다. 다시 신청하지 않으셔도 됩니다.": "Your earlier registration is confirmed.",
    "신청이 정상적으로 저장되었습니다.": "Your registration was saved.",
    "이름을 1~40자로 입력해주세요.": "Enter a name between 1 and 40 characters.",
    "프로그램 정보가 변경되었습니다. 목록을 새로고침해주세요.": "The event has changed. Please refresh the list.",
    "신청이 몰리고 있습니다. 잠시 후 다시 시도해주세요.": "Registration is busy. Please try again shortly.",
    "신청 기능을 준비 중입니다.": "Registration is coming soon.",
    "저장 결과를 확인하지 못했습니다. 같은 이름으로 다시 시도해주세요. 중복 저장되지 않습니다.": "Could not confirm registration. Try again with the same name to avoid a duplicate.",
    "다시 신청": "Try again",
    "숲": "Woods",
    "필터": "Filters",
    "약": "about",
    "위성 지도": "satellite map",
    "에서 길드하우스까지": " to the Guild House via ",
    "방향을 표시한 현장 사진": " (direction shown)",
    "네이버 지도에서 보기": "on Naver Map",
    "구매하기": "purchase",
    "자료를 불러오지 못했습니다.": "Could not load media.",
    "세부 내용은 추후 안내합니다.": "Details will be announced later.",
    "프로그램": "Program"
  }));

  const weekdays = new Map(Object.entries({일:"Sun",월:"Mon",화:"Tue",수:"Wed",목:"Thu",금:"Fri",토:"Sat"}));
  const escapePattern = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const phrases = new RegExp([...english.keys()].sort((a,b)=>b.length-a.length).map(escapePattern).join('|'), 'g');
  function translate(text) {
    if (weekdays.has(text)) return weekdays.get(text);
    return text.replace(phrases, word => english.get(word)).replace(/\(([일월화수목금토])\)/g, (_,day)=>'('+weekdays.get(day)+')')
      .replace(/(\d+)분/g,'$1 min').replace(/(\d+)명/g,'$1').replace(/(\d+)타코/g,'$1 tacos');
  }
  const selector = document.getElementById('language');
  const key = 'ihkg-language';
  let language = 'ko';
  const selectedLanguage = () => language;
  try { if (localStorage.getItem(key)==='en') language='en'; } catch {}
  const originals = new WeakMap();
  const attributes = ['aria-label','title','alt','placeholder'];
  function update(node, field, value, write) {
    const old = originals.get(node)?.get(field);
    const original = old && old.output===value ? old.original : value;
    const output = selectedLanguage()==='en' ? translate(original) : original;
    if (output===value) return;
    if (!originals.has(node)) originals.set(node,new Map());
    originals.get(node).set(field,{original,output});
    write(output);
  }
  function localize(node) {
    if (node.nodeType===Node.TEXT_NODE) {
      if (node.parentElement?.closest('[translate="no"],script,style,textarea')) return;
      update(node,'text',node.data,output=>{node.data=output});
      return;
    }
    if (node.nodeType!==Node.ELEMENT_NODE || node.closest('[translate="no"],script,style,textarea')) return;
    for (const attr of attributes) {
      if (node.hasAttribute(attr)) update(node,attr,node.getAttribute(attr),output=>node.setAttribute(attr,output));
    }
    node.childNodes.forEach(localize);
  }
  function apply() {
    document.documentElement.lang=language;
    const label=language==='ko' ? '영어로 전환 · Switch to English' : 'Switch to Korean · 한국어로 전환';
    selector.setAttribute('aria-label',label);
    selector.title=label;
    selector.querySelector('.language-code').textContent=language.toUpperCase();
    localize(document.documentElement);
  }
  selector.addEventListener('click',()=>{
    language=language==='ko' ? 'en' : 'ko';
    try { localStorage.setItem(key,selectedLanguage()); } catch {}
    apply();
  });
  apply();
  new MutationObserver(records=>{
    for (const record of records) {
      if (record.type==='childList') record.addedNodes.forEach(localize);
      else localize(record.target);
    }
  }).observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes});
  return {get isEnglish(){return selectedLanguage()==='en'},translate};
})();
