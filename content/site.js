/* =========================================================
   JULIET'S LAB 콘텐츠 파일
   - 홈페이지에 보이는 글과 목록은 모두 이 파일에서 고칩니다.
   - 항목을 추가할 때는 위의 항목 하나를 복사해 붙인 뒤 내용만 바꾸세요.
   - 따옴표(')와 쉼표(,)를 지우지 않도록 주의하세요.
   - 확인되지 않은 실적은 넣지 않습니다. 확인 중인 항목은 check: true 로 표시합니다.
   ========================================================= */
window.LAB = {

  updated: '2026-11-28',

  /* ---------- 소식 (Home 화면 '업데이트 소식') ---------- */
  news: [
    { date: '2026-11-28', text: 'JULIET\'S LAB 홈페이지를 열었습니다.' },
    { date: '2026-11-27', text: '통역 자습 도구(순차·동시·문장구역·쉐도잉)와 실시간 전사기를 Prototype으로 공개했습니다.' },
    { date: '2026-12-03', text: '사이버한국외국어대학교 초청 강연에서 JULIET\'S LAB을 소개할 예정입니다.', upcoming: true }
  ],

  /* ---------- 연구 연혁 (Research Journey) ---------- */
  timeline: [
    { period: '2016–2018', title: '디지털 수업 설계',
      items: ['크라우드소싱 번역의 번역 수업 활용 (2016)', '순차통역 수업의 스마트러닝 활용 (2017)', '동시통역 수업 보조 앱 설계 (2018)'] },
    { period: '2017–2021', title: '통역 교육 기술 특허',
      items: ['순차·동시통역 자습 보조, 수업 보조, 학습 평가, 온라인 통역 부스 관련 특허 출원', '2019–2024년 등록 특허 10건 (권리자: 이화여자대학교 산학협력단)'], link: 'patents.html' },
    { period: '2020', title: '과제·피드백 체계화',
      items: ['엑셀을 활용한 번역 과제 양식', '피드백 항목별 일한 번역 피드백'] },
    { period: '2021–2024', title: 'TalkTrack 공동연구',
      items: ['한국연구재단 일반공동연구 (NRF-2021S1A5A2A03062819), 연구책임자', '통번역학·공학 융합으로 통역 피드백 플랫폼 TalkTrack 공동 개발'], link: 'talktrack.html' },
    { period: '2021–2024', title: '음성인식의 통역 활용',
      items: ['순차통역 보조 툴로서의 자동음성인식', '클로바노트를 활용한 문장구역 과제', '자동음성인식과 디지털 통역 교육', '통역사의 디지털 리터러시 교육'] },
    { period: '2025', title: 'AI 피드백 플랫폼',
      items: ['CAIT를 위한 LMS 기반 자동 어노테이션 저작 도구', 'AI를 활용한 하이브리드 피드백 플랫폼', '통역사의 AI 활용과 인식'] },
    { period: '2026', title: 'AI 검출과 교수자 판단',
      items: ['발화 속도에 적응하는 부자연스러운 휴지 검출', '비유창성 어노테이션', 'Human-in-the-Loop AI 피드백'] },
    { period: '2026', title: '통역 연습 툴',
      items: [], link: 'tools.html' }
  ],

  /* ---------- 논문 (Publications) ----------
     role: 주저자 / 교신저자 / 공동저자 / 단독
     doi가 확인된 것만 doi를 넣습니다.  */
  publications: [
    { year: 2026, authors: 'Lee, J.', title: 'Human-in-the-Loop AI Feedback in Interpreter Training: An ASR-Based Platform Analysis of Instructor Annotations, Comment Functions, and System Constraints', venue: 'Applied Sciences, 16(14), 7086', doi: '10.3390/app16147086', topic: 'AI 피드백·평가', talktrack: true },
    { year: 2026, authors: 'Kang, H., et al.', title: 'Speech-Adaptive Detection of Unnatural Intra-Sentential Pauses Using Contextual Anomaly Modeling for Interpreter Training', venue: 'Applied Sciences, 16(7), 3492', doi: '10.3390/app16073492', topic: '비유창성 검출', talktrack: true, role: '교신저자' },
    { year: 2026, authors: 'Kim, K. W., et al.', title: 'Disfluency Annotation for Interpreter Education: A Visibility-Gap Analysis in Korean–Japanese Interpreted Speech', venue: 'IEEE Access, 14', doi: '10.1109/ACCESS.2026.3713259', topic: '비유창성 검출', talktrack: true, role: '공동저자', check: true },
    { year: 2025, authors: '이주리애 외', title: '컴퓨터보조통역교육(CAIT)을 위한 LMS 기반 자동 어노테이션 저작 도구 개발', venue: '통번역학연구, 29(1), 79–113', doi: '10.22844/its.2025.29.1.79', topic: 'AI 피드백·평가', talktrack: true, role: '주저자' },
    { year: 2025, authors: '상우연·이주리애·김세연·박혜경·손지봉', title: '통역 수업에서 AI를 활용한 하이브리드 피드백 플랫폼 활용 가능성에 대한 연구', venue: '통번역학연구, 29(2), 79–117', doi: '10.22844/its.2025.29.2.79', topic: 'AI 피드백·평가', talktrack: true, role: '교신저자' },
    { year: 2025, authors: '이주리애', title: '韓日AI翻訳の自動評価と翻訳テクニック分析－人手翻訳との比較を通して－', venue: '', topic: '기계번역 평가', check: true },
    { year: 2025, authors: '이주리애', title: '통역사의 AI 활용 및 인식 – 국내 통역사의 설문조사를 중심으로 –', venue: '', topic: '통번역사의 기술 활용', check: true },
    { year: 2024, authors: '이주리애', title: 'How Are Conference Interpreters Using Technology Before, During, and After Interpreting? An Analysis of Korea\'s Case', venue: '', topic: '통번역사의 기술 활용', check: true },
    { year: 2024, authors: '이주리애', title: 'What do interpreters expect of digital literacy training?: A case of the Korean Association of Translators and Interpreters', venue: '', topic: '통번역사의 기술 활용', check: true },
    { year: 2024, authors: '이주리애', title: '통번역 학습자를 위한 기술 교육 사례 연구', venue: '', topic: '통번역사의 기술 활용', check: true },
    { year: 2024, authors: 'Lee, J.', title: 'Exploring the possibility of using speech-to-text transcription as a tool for interpreting', venue: 'The Routledge Handbook of Korean Interpreting, pp. 387–412', topic: '저술' },
    { year: 2022, authors: '이주리애', title: '순차통역 보조 툴로서 자동음성인식 사용성의 사례 연구', venue: '인문사회21, 13(4)', doi: '10.22143/HSS21.13.4.66', topic: 'ASR의 통역 활용', check: true },
    { year: 2022, authors: '이주리애', title: '음성인식을 활용한 문장구역 과제 및 분석: 클로바노트의 이용과 유창성을 중심으로', venue: '日本語教育, 101', topic: 'ASR의 통역 활용', check: true },
    { year: 2022, authors: '이주리애', title: '디지털 환경 변화에 따른 통역 교육 ― 자동음성인식 활용을 중심으로 ―', venue: '', topic: 'ASR의 통역 활용', check: true },
    { year: 2021, authors: '이주리애', title: '자동음성인식의 통역 활용에 관한 예비연구', venue: '인문사회21, pp. 2407–2422', topic: 'ASR의 통역 활용', check: true },
    { year: 2022, authors: '이주리애·박혜경·오유란·손지봉·박현석·김진동', title: '번역 교육의 효율화를 위한 웹 기반 학습 관리 플랫폼 개발: 프로토타입의 사용성을 중심으로', venue: '', topic: '교육용 소프트웨어', check: true }
  ],

  /* ---------- 특허 (KIPRIS 발명자 검색 '이주리애', 2026-11-27 기준, 등록 건만) ---------- */
  patents: [
    { title: '순차통역 자습 보조 방법 및 이를 수행하기 위한 기록매체', reg: '10-2060229', regDate: '2019-12-20', app: '10-2017-0154496', appDate: '2017-11-20' },
    { title: '순차통역 수업 교수자를 위한 수업 보조 방법 및 이를 수행하기 위한 기록매체', reg: '10-1979114', regDate: '2019-05-09', app: '10-2017-0148561', appDate: '2017-11-09' },
    { title: '동시통역 자습 보조방법 및 이를 수행하기 위한 기록매체', reg: '10-1957045', regDate: '2019-03-05', app: '10-2017-0125124', appDate: '2017-09-27' },
    { title: '동시통역 수업 교수자를 위한 수업 보조방법 및 이를 수행하기 위한 기록매체', reg: '10-1957043', regDate: '2019-03-05', app: '10-2017-0125122', appDate: '2017-09-27' },
    { title: '동시통역 수업 학습자를 위한 수업 보조방법 및 이를 수행하기 위한 기록매체', reg: '10-1957044', regDate: '2019-03-05', app: '10-2017-0125123', appDate: '2017-09-27' },
    { title: '순차통역 학습을 위한 평가 방법, 이를 수행하기 위한 기록 매체 및 장치', reg: '10-2529241', regDate: '2023-04-28', app: '10-2020-0137859', appDate: '2020-10-22' },
    { title: '온라인 통역 부스에서의 통역 퍼포먼스 모니터링 장치 및 방법', reg: '10-2549751', regDate: '2023-06-27', app: '10-2021-0069888', appDate: '2021-05-31' },
    { title: '릴레이 방식으로 음성을 공유하는 동시통역 부스 제어 장치 및 방법', reg: '10-2560419', regDate: '2023-07-24', app: '10-2021-0034031', appDate: '2021-03-16' },
    { title: '음성을 공유하는 온라인 통역 부스 제어 장치 및 방법', reg: '10-2655041', regDate: '2024-04-02', app: '10-2021-0034021', appDate: '2021-03-16' },
    { title: '온라인 통역 부스에서의 통역 결과 평가 장치 및 방법', reg: '10-2675726', regDate: '2024-06-12', app: '10-2021-0034036', appDate: '2021-03-16' }
  ],
  patentHolder: '이화여자대학교 산학협력단',

  /* ---------- 소프트웨어 등록 ---------- */
  software: [
    { name: 'TalkTrack (토크트랙)', kind: '응용프로그램', number: 'C-2024-042686', date: '', change: '2025-04-23 등록사항 변경 등록 (C-2024-042686-2)', holder: '이화여자대학교 산학협력단', creators: '이주리애 및 공동연구진·참여 학생연구원', note: '한국연구재단 일반공동연구 성과' },
    { name: '인터프리캠 (Interprecam)', kind: '응용프로그램', number: 'C-2021-002956', date: '2021-01-19', holder: '이주리애 외 6인 (공동저작자)', made: '창작·공표 2020-12-18' }
  ],

  /* ---------- AI 도구 (AI Tools) ----------
     status: Prototype / Experimental / Beta / 준비 중 */
  tools: [
    { name: '순차통역 자습', cat: 'Interpreter Training', url: 'https://juliets-lab.github.io/interpreting-tools/consecutive.html', status: 'Prototype', ver: '2026-11-27', since: '2026-11',
      desc: '음성 파일이나 붙여 넣은 원문(TTS)을 구간별로 듣고 통역합니다. 포즈·필러·반복을 표시하고 AI 내용 피드백을 제공합니다.' },
    { name: '동시통역 자습', cat: 'Interpreter Training', url: 'https://juliets-lab.github.io/interpreting-tools/simultaneous.html', status: 'Prototype', ver: '2026-11-27', since: '2026-11',
      desc: '원음을 들으며 동시통역하고 녹음합니다. 실시간 전사, 원문·통역 정렬, 포즈 분석, AI 피드백을 제공합니다.' },
    { name: '문장구역 자습', cat: 'Sight Translation', url: 'https://juliets-lab.github.io/interpreting-tools/sight.html', status: 'Prototype', ver: '2026-11-27', since: '2026-11',
      desc: '원문이 자동으로 스크롤되거나 차례로 나타나는 화면에서 문장구역을 연습합니다. 속도 조절과 준비 시간을 설정할 수 있습니다.' },
    { name: '전문용어 연습', cat: 'Terminology', url: 'https://juliets-lab.github.io/interpreting-tools/terms.html', status: 'Prototype', ver: '2026-11-29', since: '2026-11',
      desc: '원문을 넣으면 AI가 명사·동사·관용구를 골라 플래시카드를 만듭니다. 원어↔번역어 양방향 연습과 듣고 바로 말하기 순발력 연습을 할 수 있습니다. 휴대폰에서도 됩니다.' },
    { name: '숫자 연습', cat: 'Numbers', url: 'https://juliets-lab.github.io/interpreting-tools/numbers.html', status: 'Prototype', ver: '2026-11-29', since: '2026-11',
      desc: '퍼센트·원·엔·달러·위안 같은 단위, 소수점, 만·억·조 같은 큰 수가 섞인 숫자를 먼저 들려주고 잠시 뒤 답을 보여 줍니다. 휴대폰에서도 됩니다.' },
    { name: '쉐도잉', cat: 'Shadowing', status: '준비 중',
      desc: '원음을 따라 말하고, 원음과 내 발화의 억양(음높이) 곡선을 비교하며 빠뜨린 곳을 확인합니다.' },
    { name: '실시간 전사기', cat: 'Live Interpreting', url: 'https://juliets-lab.github.io/interpreting-tools/live-transcriber.html', status: 'Prototype', ver: '2026-11-26', since: '2026-11', pcOnly: true,
      desc: '원음을 실시간으로 받아 적고 숫자·고유명사·용어를 강조합니다. 핵심어만 보기와 번역어 병기를 지원합니다. PC의 Chrome·Edge용입니다.' },
    { name: 'Teacher Studio', cat: 'Teacher Studio', status: '준비 중',
      desc: '교수자용 순차·동시통역 연습 자료 제작 도구입니다.' },
    { name: '제출·피드백', cat: 'Feedback', status: '준비 중',
      desc: '학생 제출함, 전사문 클릭 재생, 교수자 메모, AI 피드백 초안과 교수자 확정 기능을 준비하고 있습니다.' }
  ],
  toolsHub: 'https://juliets-lab.github.io/interpreting-tools/',
  toolsRepo: 'https://github.com/juliets-lab/interpreting-tools',

  /* ---------- 언론 보도 (About 페이지) — 최신 기사를 맨 위에 ---------- */
  media: [
    { date: '2026-11-16', outlet: '재팬코리아데일리', title: '[한일 교류 리포터] 일본어로 가까워지는 한국과 일본, 대학생 번역대회 현장', note: 'AI 시대의 일본어 통번역 특강', url: 'https://www.jk-daily.co.kr/news/articleView.html?idxno=41852' },
    { date: '2026-10-30', outlet: 'CEO저널', title: '이주리애 이화여대 통역번역대학원 교수 [세상 읽기]', url: 'https://www.ceojhn.com/news/articleView.html?idxno=10375' },
    { date: '2019-07-01', outlet: '이화여자대학교 블로그', title: '[이화여대] IT로 통번역 교육의 미래를 바꾼다, 이주리애 교수 인터뷰', url: 'https://m.blog.naver.com/the_ewha/221574733959' },
    { date: '2018-12-03', outlet: '뉴스메이커', title: '기계 번역과 IT 기술 활용해 번역 전문가 육성하는 선순환 구조 지켜야', note: '크라우드소싱 번역 방식을 응용한 번역 수업용 플랫폼 연구 인터뷰', url: 'http://www.newsmaker.or.kr/news/articleView.html?idxno=68933' }
  ],

  /* ---------- 강연 (Lectures) ---------- */
  lectures: [
    { date: '2026-12-03', host: '사이버한국외국어대학교 초청 강연', title: '생성형 AI 시대의 외국어·통번역 교육 — 수업준비, 피드백/평가, 자기주도 연습의 실제', material: '', upcoming: true }
  ],

  /* ---------- 연락 (Contact) ---------- */
  contact: {
    email: '',            /* 공개할 이메일 주소를 정하면 여기에 넣으세요 */
    issues: 'https://github.com/juliets-lab/interpreting-tools/issues'
  }
};
