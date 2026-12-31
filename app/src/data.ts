// UI Drawer 사전 데이터. 서랍(분류)마다 항목을 넣어요.
// 항목 하나 = 이름 카드 한 장. hint 는 "모양으로 찾기" 검색에 쓰여요.
import type { Pic } from './pic'
import { MORE } from './more'

export type DrawerId =
  | 'feedback' | 'loading' | 'input' | 'nav' | 'content' | 'style' | 'gesture' | 'icon' | 'ai' | 'dark'
  // 주제별 서랍 (0.5.0)
  | 'price' | 'research' | 'empty' | 'indicator' | 'rating' | 'done' | 'share' | 'transition' | 'text-motion' | 'button-state'
  | 'onboarding' | 'date' | 'list-view' | 'chart' | 'type' | 'search-screen' | 'permission' | 'scroll' | 'layout'
  // 주제별 서랍 (src/more/)
  | 'payment' | 'commerce' | 'settings' | 'profile' | 'auth' | 'form-flow' | 'media' | 'chat' | 'social' | 'map' | 'table' | 'editor'
  | 'calendar' | 'a11y' | 'copy' | 'device' | 'game'
  | 'bank' | 'delivery' | 'promo' | 'ticket' | 'travel' | 'health' | 'smarthome' | 'realty' | 'jobs' | 'gov' | 'weather' | 'sport' | 'email' | 'board' | 'live' | 'push' | 'support' | 'camera' | 'news' | 'edu' | 'work' | 'admin' | 'files' | 'dev' | 'design' | 'error' | 'survey' | 'landing' | 'cursor' | 'symbol' | 'shape' | 'color' | 'spacing' | 'phoneos' | 'desktop' | 'browser' | 'kiosk' | 'voice' | 'xr' | 'kids' // 0.8.0

/** part: UI 부품 서랍 · topic: 주제별 서랍 */
export type Drawer = { id: DrawerId; label: string; note: string; group: 'part' | 'topic' }

export type Entry = {
  id: string
  drawer: DrawerId
  ko: string
  en: string
  /** 다르게 부르는 이름 */
  aliases?: string[]
  /** 모양으로 찾을 때 떠올리는 말 */
  hint: string
  /** 한 줄 설명 */
  desc: string
  /** 이럴 때 써요 */
  when: string[]
  /** 헷갈리는 친구와 다른 점 */
  vs?: { id: string; diff: string }[]
  /** 체험관에서 직접 볼 수 있어요 */
  play?: boolean
  /** 손으로 그린 그림(Preview.tsx) 대신 장면 틀로 그려요 (PreviewMore.tsx) */
  pic?: Pic
}

export const DRAWERS: Drawer[] = [
  { id: 'feedback', label: '알림과 피드백', note: '무슨 일이 일어났는지 알려 줘요', group: 'part' },
  { id: 'loading', label: '로딩', note: '기다리는 시간을 덜 지루하게', group: 'part' },
  { id: 'input', label: '입력 폼', note: '고르고, 적고, 켜고 끄는 것들', group: 'part' },
  { id: 'nav', label: '이동 구조', note: '어디로 갈지 길을 알려 줘요', group: 'part' },
  { id: 'content', label: '콘텐츠 담기', note: '내용을 묶고 펼치고 넘겨요', group: 'part' },
  { id: 'style', label: '디자인 스타일', note: '화면 전체의 분위기를 부르는 이름', group: 'part' },
  { id: 'gesture', label: '제스처와 움직임', note: '손과 마우스로 하는 동작', group: 'part' },
  { id: 'icon', label: '메뉴 아이콘 별명', note: '모양으로 붙은 재미있는 이름', group: 'part' },
  { id: 'ai', label: 'AI 화면', note: '대화형 AI에서 자주 보는 것', group: 'part' },
  { id: 'dark', label: '다크 패턴', note: '알아 두고 쓰지 말아야 할 것', group: 'part' },
  { id: 'price', label: '가격의 심리', note: '사고 싶게 만드는 가격 표시', group: 'topic' },
  { id: 'research', label: '리서치 방법', note: '사용자를 알아보는 방법들', group: 'topic' },
  { id: 'empty', label: '빈 화면', note: '아무것도 없을 때 보여 주는 것', group: 'topic' },
  { id: 'indicator', label: '인디케이터', note: '지금 상태 · 위치를 알려 주는 표시', group: 'topic' },
  { id: 'rating', label: '별점', note: '점수를 매기고 보여 주는 방법', group: 'topic' },
  { id: 'done', label: '완료 표시', note: '끝났다고 알려 주는 방법', group: 'topic' },
  { id: 'share', label: '공유', note: '공유 아이콘과 공유 화면', group: 'topic' },
  { id: 'transition', label: '화면 전환', note: '다음 화면으로 넘어가는 움직임', group: 'topic' },
  { id: 'text-motion', label: '텍스트 등장', note: '글자가 나타나는 움직임', group: 'topic' },
  { id: 'button-state', label: '버튼 상태', note: '자주 쓰는 버튼의 여러 모습', group: 'topic' },
  { id: 'onboarding', label: '앱 첫 화면', note: '앱을 처음 켜면 보는 화면들', group: 'topic' },
  { id: 'date', label: '날짜 고르기', note: '날짜 · 기간을 고르는 화면', group: 'topic' },
  { id: 'list-view', label: '목록 보여 주기', note: '여러 개를 늘어놓는 방법', group: 'topic' },
  { id: 'chart', label: '그래프', note: '숫자를 그림으로 보여 주기', group: 'topic' },
  { id: 'type', label: '글자 스타일', note: '글꼴 · 굵기 · 간격 이름', group: 'topic' },
  { id: 'search-screen', label: '검색 화면', note: '찾기 화면을 이루는 것들', group: 'topic' },
  { id: 'permission', label: '권한 묻기', note: '허락을 구하는 화면들', group: 'topic' },
  { id: 'scroll', label: '스크롤 움직임', note: '내릴 때 일어나는 움직임', group: 'topic' },
  { id: 'layout', label: '화면 배치', note: '화면을 나누고 놓는 방식의 이름', group: 'topic' },
  { id: 'payment', label: '결제 화면', note: '담고, 적고, 내는 화면의 부품', group: 'topic' },
  { id: 'commerce', label: '쇼핑 화면', note: '상품을 고르고 비교하는 화면들', group: 'topic' },
  { id: 'settings', label: '설정 화면', note: '앱을 내 맘대로 맞추는 화면', group: 'topic' },
  { id: 'profile', label: '프로필 · 계정', note: '나를 보여 주고 관리하는 화면', group: 'topic' },
  { id: 'auth', label: '로그인 · 보안', note: '들어가고, 확인하고, 지키는 화면', group: 'topic' },
  { id: 'form-flow', label: '폼 흐름', note: '적어 내는 과정을 매끄럽게', group: 'topic' },
  { id: 'media', label: '영상 · 음악', note: '보고 듣는 화면의 부품', group: 'topic' },
  { id: 'chat', label: '메신저 · 채팅', note: '대화 화면에서 보는 것들', group: 'topic' },
  { id: 'social', label: '소셜 · 피드', note: '올리고, 반응하고, 따라가는 화면', group: 'topic' },
  { id: 'map', label: '지도 · 길 찾기', note: '위치를 보여 주고 안내하는 화면', group: 'topic' },
  { id: 'table', label: '표 · 데이터', note: '많은 데이터를 다루는 화면의 부품', group: 'topic' },
  { id: 'editor', label: '편집기 · 문서', note: '글과 파일을 만드는 화면', group: 'topic' },
  { id: 'calendar', label: '일정 · 예약', note: '시간을 잡고 관리하는 화면', group: 'topic' },
  { id: 'a11y', label: '접근성', note: '누구나 쓸 수 있게 하는 장치들', group: 'topic' },
  { id: 'copy', label: '마이크로카피', note: '화면 속 짧은 글의 이름', group: 'topic' },
  { id: 'device', label: '워치 · TV · 차량', note: '휴대폰 밖 화면의 부품', group: 'topic' },
  { id: 'game', label: '게임 UI', note: '게임 화면에서 자주 보는 것', group: 'topic' },
  { id: 'bank', label: '은행 · 투자', note: '돈을 보내고, 모으고, 불리는 화면', group: 'topic' },
  { id: 'delivery', label: '배달 · 호출', note: '시키고, 부르고, 기다리는 화면', group: 'topic' },
  { id: 'promo', label: '이벤트 · 혜택', note: '모으고, 뽑고, 받는 재미', group: 'topic' },
  { id: 'ticket', label: '공연 · 예매', note: '자리를 고르고 표를 받는 화면', group: 'topic' },
  { id: 'travel', label: '여행 · 숙소', note: '떠나기 전부터 돌아올 때까지', group: 'topic' },
  { id: 'health', label: '건강 · 운동', note: '몸 상태를 재고 챙기는 화면', group: 'topic' },
  { id: 'smarthome', label: '스마트홈', note: '집 안 기기를 켜고 끄는 화면', group: 'topic' },
  { id: 'realty', label: '부동산 · 집', note: '집을 찾고 견주는 화면', group: 'topic' },
  { id: 'jobs', label: '채용 · 이력서', note: '일자리를 찾고 지원하는 화면', group: 'topic' },
  { id: 'gov', label: '공공 · 민원', note: '서류를 떼고 신청하는 화면', group: 'topic' },
  { id: 'weather', label: '날씨', note: '하늘과 공기를 알려 주는 화면', group: 'topic' },
  { id: 'sport', label: '스포츠 · 경기', note: '점수와 기록을 보는 화면', group: 'topic' },
  { id: 'email', label: '이메일 · 뉴스레터', note: '보내고 받는 편지의 부품', group: 'topic' },
  { id: 'board', label: '게시판 · 커뮤니티', note: '글을 올리고 답하는 곳의 부품', group: 'topic' },
  { id: 'live', label: '라이브 방송', note: '실시간 방송 화면에서 보는 것', group: 'topic' },
  { id: 'push', label: '알림 종류', note: '휴대폰과 시계로 오는 알림', group: 'topic' },
  { id: 'support', label: '고객센터', note: '묻고 도움받는 화면', group: 'topic' },
  { id: 'camera', label: '사진 · 카메라', note: '찍고, 고치고, 모으는 화면', group: 'topic' },
  { id: 'news', label: '뉴스 · 읽기', note: '기사와 책을 읽는 화면', group: 'topic' },
  { id: 'edu', label: '학습 · 강의', note: '배우고, 외우고, 시험 보는 화면', group: 'topic' },
  { id: 'work', label: '업무 · 협업', note: '같이 일할 때 쓰는 화면', group: 'topic' },
  { id: 'admin', label: '관리자 화면', note: '운영하는 사람이 보는 화면의 부품', group: 'topic' },
  { id: 'files', label: '파일 · 클라우드', note: '파일을 올리고 나누는 화면', group: 'topic' },
  { id: 'dev', label: '개발 도구', note: '코드를 짜고 고치는 화면', group: 'topic' },
  { id: 'design', label: '디자인 도구', note: '그리고 맞추는 화면의 부품', group: 'topic' },
  { id: 'error', label: '오류 · 장애 화면', note: '잘못됐을 때 보여 주는 화면', group: 'topic' },
  { id: 'survey', label: '설문 · 투표', note: '묻고 답을 모으는 방법', group: 'topic' },
  { id: 'landing', label: '소개 페이지', note: '제품을 알리는 페이지의 조각', group: 'topic' },
  { id: 'cursor', label: '마우스 커서', note: '커서 모양마다 다른 뜻', group: 'topic' },
  { id: 'symbol', label: '기호 이름', note: '키보드 기호를 부르는 말', group: 'topic' },
  { id: 'shape', label: '모양 이름', note: '화면에 쓰는 도형을 부르는 말', group: 'topic' },
  { id: 'color', label: '색 고르기', note: '색을 고르고 맞출 때 쓰는 말', group: 'topic' },
  { id: 'spacing', label: '크기 · 간격', note: '넓이와 사이를 부르는 말', group: 'topic' },
  { id: 'phoneos', label: '휴대폰 화면', note: '휴대폰에 원래 있는 부품', group: 'topic' },
  { id: 'desktop', label: '컴퓨터 화면', note: '바탕화면과 창의 부품', group: 'topic' },
  { id: 'browser', label: '브라우저', note: '인터넷 창에 붙어 있는 것들', group: 'topic' },
  { id: 'kiosk', label: '키오스크 · 무인기', note: '서서 누르는 큰 화면', group: 'topic' },
  { id: 'voice', label: '음성 · 스피커', note: '말로 시키고 듣는 방식', group: 'topic' },
  { id: 'xr', label: 'AR · VR', note: '눈앞 공간에 뜨는 화면', group: 'topic' },
  { id: 'kids', label: '어린이 · 어르신', note: '더 크고 더 쉽게 만든 화면', group: 'topic' },
]

/** 주제별 서랍이 많아져서 사전 화면에서는 묶음으로 나눠 보여 줘요 */
export const FAMILIES: { label: string; en: string; ids: DrawerId[] }[] = [
  { label: '쇼핑 · 돈', en: 'Shopping & money', ids: ['commerce', 'payment', 'price', 'bank', 'promo', 'delivery', 'ticket'] },
  { label: '생활', en: 'Everyday life', ids: ['travel', 'health', 'smarthome', 'realty', 'jobs', 'gov', 'weather', 'sport'] },
  { label: '소통', en: 'Social', ids: ['chat', 'social', 'share', 'email', 'board', 'live', 'push', 'support'] },
  { label: '콘텐츠', en: 'Content', ids: ['media', 'camera', 'news', 'edu', 'game', 'map'] },
  { label: '일 · 도구', en: 'Work & tools', ids: ['work', 'editor', 'table', 'admin', 'files', 'dev', 'design', 'calendar'] },
  { label: '계정 · 설정', en: 'Account', ids: ['auth', 'profile', 'settings', 'permission'] },
  { label: '앱 흐름', en: 'App flows', ids: ['onboarding', 'form-flow', 'search-screen', 'survey', 'landing', 'empty', 'error', 'done'] },
  { label: '부품 · 움직임', en: 'Parts & motion', ids: ['indicator', 'rating', 'button-state', 'list-view', 'chart', 'date', 'cursor', 'transition', 'text-motion', 'scroll'] },
  { label: '기준 · 이름', en: 'Rules & names', ids: ['layout', 'type', 'color', 'shape', 'symbol', 'spacing', 'a11y', 'copy', 'research'] },
  { label: '기기', en: 'Devices', ids: ['phoneos', 'desktop', 'browser', 'device', 'kiosk', 'voice', 'xr', 'kids'] },
]

const BASE: Entry[] = [
  // ─── A. 알림과 피드백 ───
  { id: 'toast', drawer: 'feedback', ko: '토스트', en: 'Toast', aliases: ['토스트 메시지'], hint: '잠깐 떴다가 저절로 사라지는 알림', desc: '잠깐 떴다가 저절로 사라지는 짧은 알림이에요. 누를 것이 없어요.', when: ['저장, 복사, 찜처럼 결과만 알려 주면 될 때', '하던 일을 멈추게 하고 싶지 않을 때'], vs: [{ id: 'snackbar', diff: '스낵바는 ‘실행 취소’ 같은 버튼이 하나 붙어요.' }], play: true },
  { id: 'snackbar', drawer: 'feedback', ko: '스낵바', en: 'Snackbar', hint: '아래에 뜨는 알림 + 실행 취소 버튼', desc: '화면 아래에 잠깐 뜨는 알림인데, 버튼이 하나 붙어 있어요.', when: ['지운 것을 되돌릴 기회를 줄 때', '알림에 이어서 바로 할 일이 하나 있을 때'], vs: [{ id: 'toast', diff: '토스트는 버튼 없이 알리기만 해요.' }], play: true },
  { id: 'banner', drawer: 'feedback', ko: '배너', en: 'Banner', aliases: ['공지 띠', '알림 바'], hint: '화면 맨 위에 붙은 안내 띠', desc: '화면 위쪽에 붙어서 닫을 때까지 남아 있는 안내 띠예요.', when: ['점검과 이벤트처럼 모두가 봐야 할 소식', '바로 사라지면 안 되는 안내'], vs: [{ id: 'toast', diff: '토스트는 잠깐 떴다가 사라져요.' }], play: true },
  { id: 'modal', drawer: 'feedback', ko: '모달', en: 'Modal dialog', aliases: ['팝업', '다이얼로그', '레이어 팝업'], hint: '뒤를 어둡게 막고 가운데 뜨는 창', desc: '뒤 화면을 어둡게 막고, 대답을 해야 닫히는 창이에요.', when: ['꼭 확인받아야 하는 내용', '지금 하던 일과 이어지는 짧은 입력'], vs: [{ id: 'alert', diff: '얼럿은 확인 · 취소만 묻는 작은 모달이에요.' }, { id: 'drawer', diff: '드로어는 옆에서 밀려 나와요.' }], play: true },
  { id: 'alert', drawer: 'feedback', ko: '얼럿', en: 'Alert dialog', aliases: ['컨펌 창', '확인 창'], hint: '확인 · 취소 두 버튼만 있는 작은 창', desc: '‘정말 할까요?’를 묻고 확인과 취소만 고르게 하는 작은 모달이에요.', when: ['되돌리기 어려운 일을 하기 직전', '결제와 삭제 확인'], vs: [{ id: 'modal', diff: '모달은 안에 무엇이든 담을 수 있어요.' }], play: true },
  { id: 'tooltip', drawer: 'feedback', ko: '툴팁', en: 'Tooltip', aliases: ['말풍선'], hint: '마우스를 올리면 뜨는 작은 설명', desc: '마우스를 올리면 뜨는 작은 설명 말풍선이에요. 글자만 담아요.', when: ['아이콘만 있는 버튼의 뜻 알려 주기', '용어를 짧게 풀어 줄 때'], vs: [{ id: 'popover', diff: '팝오버는 눌러서 열고, 버튼 · 입력도 담아요.' }], play: true },
  { id: 'popover', drawer: 'feedback', ko: '팝오버', en: 'Popover', aliases: ['드롭다운 패널'], hint: '누르면 옆에 열리는 작은 떠 있는 판', desc: '누르면 그 자리 옆에 열리는 작은 떠 있는 판이에요. 안에 버튼이나 입력도 들어가요.', when: ['더보기 메뉴', '간단한 설정을 그 자리에서 바꿀 때'], vs: [{ id: 'tooltip', diff: '툴팁은 올리기만 하면 뜨고 글자만 담아요.' }], play: true },
  { id: 'coachmark', drawer: 'feedback', ko: '코치마크', en: 'Coach mark', aliases: ['온보딩 투어', '가이드 투어'], hint: '어두운 막 위에 기능을 짚어 주는 안내', desc: '처음 온 사람에게 화면의 기능을 하나씩 짚어 주는 안내예요. 나머지는 어둡게 가려요.', when: ['새 기능을 처음 소개할 때', '첫 방문 둘러보기'], play: true },
  { id: 'badge', drawer: 'feedback', ko: '뱃지', en: 'Badge', aliases: ['배지', '카운트 뱃지', '빨간 점'], hint: '아이콘 모서리의 숫자나 빨간 점', desc: '아이콘 모서리에 붙어 새 소식이나 개수를 알려 주는 작은 표시예요.', when: ['장바구니 개수', '읽지 않은 알림'], play: true },
  { id: 'inline-error', drawer: 'feedback', ko: '인라인 오류', en: 'Inline error', aliases: ['에러 메시지', '헬퍼 텍스트'], hint: '입력칸 바로 아래 빨간 글씨', desc: '잘못 적은 입력칸 바로 아래에 무엇이 틀렸는지 알려 주는 글이에요.', when: ['이메일과 비밀번호 형식 확인', '꼭 적어야 하는 칸을 비웠을 때'], play: true },

  // ─── B. 로딩 ───
  { id: 'spinner', drawer: 'loading', ko: '스피너', en: 'Spinner', aliases: ['로딩 아이콘', '뺑뺑이'], hint: '빙글빙글 도는 동그라미', desc: '빙글빙글 돌며 ‘처리하는 중’임을 알려 줘요. 얼마나 남았는지는 몰라요.', when: ['버튼을 누르고 1~3초 기다릴 때'], vs: [{ id: 'progress', diff: '프로그레스 바는 얼마나 됐는지 보여 줘요.' }, { id: 'skeleton', diff: '스켈레톤은 나올 모양을 미리 그려 둬요.' }], play: true },
  { id: 'skeleton', drawer: 'loading', ko: '스켈레톤', en: 'Skeleton', aliases: ['스켈레톤 UI', '뼈대 화면'], hint: '회색 상자가 반짝이며 내용 자리를 잡음', desc: '내용이 들어올 자리에 회색 뼈대를 먼저 그려 두는 로딩이에요.', when: ['목록과 카드가 불러와지는 동안', '화면이 덜컥 바뀌는 걸 막고 싶을 때'], vs: [{ id: 'spinner', diff: '스피너는 모양 없이 돌기만 해요.' }], play: true },
  { id: 'progress', drawer: 'loading', ko: '프로그레스 바', en: 'Progress bar', aliases: ['진행 바', '게이지'], hint: '왼쪽에서 오른쪽으로 차오르는 막대', desc: '얼마나 진행됐는지 막대가 차오르며 보여 줘요.', when: ['업로드와 다운로드', '목표까지 얼마 남았는지 (무료배송까지 3,000원)'], play: true },
  { id: 'pull-refresh', play: true, drawer: 'loading', ko: '당겨서 새로고침', en: 'Pull to refresh', hint: '목록을 아래로 끌어내리면 새로고침', desc: '목록 맨 위에서 아래로 끌어당기면 새 내용을 불러와요.', when: ['피드와 메일함처럼 새 글이 자주 오는 목록'] },
  { id: 'infinite-scroll', drawer: 'loading', ko: '무한 스크롤', en: 'Infinite scroll', hint: '끝까지 내리면 계속 더 나옴', desc: '목록 끝에 닿으면 다음 내용을 알아서 이어 붙여요.', when: ['SNS 피드처럼 끝없이 둘러보는 화면'], vs: [{ id: 'pagination', diff: '페이지네이션은 쪽 번호를 눌러 넘겨요.' }] },

  // ─── C. 입력 폼 ───
  { id: 'text-field', drawer: 'input', ko: '텍스트 필드', en: 'Text field', aliases: ['인풋', '입력창'], hint: '글자를 적는 네모 칸', desc: '글자를 적는 칸이에요. 위에 이름표, 안에 흐린 예시 글(플레이스홀더)이 있어요.', when: ['이름, 이메일, 주소 입력'], play: true },
  { id: 'select', drawer: 'input', ko: '셀렉트 박스', en: 'Select', aliases: ['드롭다운', '콤보 박스'], hint: '누르면 목록이 펼쳐지고 하나 고름', desc: '누르면 목록이 펼쳐지고, 그중 하나를 고르는 칸이에요.', when: ['고를 것이 5개 넘게 많을 때'], vs: [{ id: 'radio', diff: '라디오는 고를 것을 모두 펼쳐 보여 줘요.' }], play: true },
  { id: 'checkbox', drawer: 'input', ko: '체크박스', en: 'Checkbox', hint: '네모 칸에 체크 표시', desc: '여러 개를 골라도 되는 네모 칸이에요.', when: ['약관 동의', '여러 개 고르기'], vs: [{ id: 'radio', diff: '라디오는 하나만 골라요.' }, { id: 'toggle', diff: '토글은 누르자마자 켜져요.' }], play: true },
  { id: 'radio', drawer: 'input', ko: '라디오 버튼', en: 'Radio button', hint: '동그라미 중 하나만 고름', desc: '여러 개 중 딱 하나만 고르는 동그라미예요. 옛날 라디오 버튼에서 온 이름이에요.', when: ['배송 방법과 크기처럼 하나만 고를 때'], vs: [{ id: 'checkbox', diff: '체크박스는 여러 개를 골라요.' }], play: true },
  { id: 'toggle', drawer: 'input', ko: '토글 스위치', en: 'Toggle switch', aliases: ['스위치'], hint: '켜고 끄는 동그란 스위치', desc: '누르는 즉시 켜지고 꺼지는 스위치예요. 저장 버튼이 따로 없어요.', when: ['알림 받기와 다크 모드처럼 바로 적용되는 설정'], vs: [{ id: 'checkbox', diff: '체크박스는 보통 ‘확인’을 눌러야 적용돼요.' }], play: true },
  { id: 'segmented', drawer: 'input', ko: '세그먼티드 컨트롤', en: 'Segmented control', aliases: ['세그먼트 버튼'], hint: '붙어 있는 버튼 중 하나가 눌린 모양', desc: '나란히 붙은 버튼 가운데 하나를 고르는 컨트롤이에요. 고른 칸이 미끄러져요.', when: ['보기 방식과 정렬처럼 2~4개 중 하나'], vs: [{ id: 'tabs', diff: '탭은 아래 내용 묶음 자체를 바꿔요.' }], play: true },
  { id: 'stepper', drawer: 'input', ko: '스테퍼', en: 'Stepper', aliases: ['수량 선택', '카운터'], hint: '− 숫자 + 로 수량 조절', desc: '빼기와 더하기 버튼으로 숫자를 하나씩 올리고 내려요.', when: ['장바구니 수량', '인원 수'], play: true },
  { id: 'slider', drawer: 'input', ko: '슬라이더', en: 'Slider', aliases: ['레인지'], hint: '동그라미를 끌어서 값 조절', desc: '막대 위 동그라미를 끌어서 값을 정해요.', when: ['가격 범위', '음량과 밝기'], play: true },
  { id: 'chip', drawer: 'input', ko: '칩', en: 'Chip', aliases: ['태그', '필터 칩', '알약 버튼'], hint: '둥근 알약 모양 작은 버튼', desc: '둥근 알약 모양의 작은 버튼이에요. 필터나 태그로 많이 써요.', when: ['검색 필터', '고른 항목 보여 주기'], play: true },
  { id: 'autocomplete', drawer: 'input', ko: '자동완성', en: 'Autocomplete', aliases: ['검색어 추천', '서제스트'], hint: '적는 중에 아래로 추천이 뜸', desc: '적는 동안 맞을 만한 말을 아래에 추천해 줘요.', when: ['검색창', '주소 입력'], play: true },
  { id: 'date-picker', drawer: 'input', ko: '데이트 피커', en: 'Date picker', aliases: ['달력 선택'], hint: '달력이 열려서 날짜를 고름', desc: '달력을 열어 날짜를 고르는 입력이에요.', when: ['예약과 픽업 날짜'], play: true },
  { id: 'rating', drawer: 'input', ko: '별점', en: 'Rating', aliases: ['스타 레이팅'], hint: '별 다섯 개', desc: '별 개수로 점수를 보여 주거나 매기게 해요.', when: ['리뷰와 만족도'], play: true },

  // ─── D. 이동 구조 ───
  { id: 'gnb', drawer: 'nav', ko: 'GNB', en: 'Global navigation bar', aliases: ['글로벌 내비게이션', '상단 메뉴', '헤더 메뉴'], hint: '모든 화면 맨 위에 있는 메뉴 줄', desc: '어느 화면에서나 맨 위에 있는 큰 메뉴 줄이에요.', when: ['사이트의 큰 갈래로 이동'], vs: [{ id: 'lnb', diff: 'LNB는 그 갈래 안의 작은 메뉴예요.' }], play: true },
  { id: 'lnb', drawer: 'nav', ko: 'LNB', en: 'Local navigation bar', aliases: ['사이드바', '왼쪽 메뉴', 'SNB'], hint: '왼쪽에 세로로 늘어선 메뉴', desc: '한 갈래 안에서 쓰는 작은 메뉴예요. 보통 왼쪽에 세로로 있어요.', when: ['설정과 관리자 화면처럼 메뉴가 많을 때'], vs: [{ id: 'gnb', diff: 'GNB는 사이트 전체의 큰 메뉴예요.' }] },
  { id: 'breadcrumb', drawer: 'nav', ko: '브레드크럼', en: 'Breadcrumb', aliases: ['빵 부스러기', '경로 표시'], hint: '홈 > 빵 > 소금빵 처럼 지나온 길', desc: '지금 어디에 있는지 ‘홈 > 빵 > 소금빵’처럼 지나온 길을 보여 줘요. 헨젤과 그레텔의 빵 부스러기에서 온 이름이에요.', when: ['단계가 깊은 쇼핑몰과 문서'], play: true },
  { id: 'tabs', drawer: 'nav', ko: '탭', en: 'Tabs', hint: '제목 줄을 눌러 아래 내용이 바뀜', desc: '제목 줄을 누르면 아래 내용 묶음이 바뀌어요. 밑줄이 따라 움직여요.', when: ['같은 화면 안에서 내용을 나눠 보여 줄 때'], vs: [{ id: 'segmented', diff: '세그먼티드는 보기 방식만 바꾸는 작은 버튼 묶음이에요.' }], play: true },
  { id: 'drawer', drawer: 'nav', ko: '드로어', en: 'Drawer', aliases: ['사이드 시트', '내비게이션 드로어', '오프캔버스', '서랍 메뉴'], hint: '옆에서 서랍처럼 밀려 나오는 판', desc: '화면 옆에서 서랍처럼 쓱 밀려 나오는 판이에요. 지금 보고 있는 이 설명 창도 드로어예요!', when: ['장바구니, 필터, 메뉴', '목록을 보면서 자세히 보기'], vs: [{ id: 'modal', diff: '모달은 가운데 떠서 뒤를 막아요.' }, { id: 'bottom-sheet', diff: '바텀시트는 아래에서 올라와요.' }], play: true },
  { id: 'bottom-sheet', play: true, drawer: 'nav', ko: '바텀시트', en: 'Bottom sheet', hint: '아래에서 올라오는 창', desc: '화면 아래에서 쓱 올라오는 판이에요. 휴대폰 화면에서 많이 써요.', when: ['공유하기와 옵션 고르기 (모바일)'], vs: [{ id: 'drawer', diff: '드로어는 옆에서 밀려 나와요.' }] },
  { id: 'hamburger-menu', play: true, drawer: 'nav', ko: '햄버거 메뉴', en: 'Hamburger menu', aliases: ['전체 메뉴'], hint: '☰ 를 누르면 메뉴가 펼쳐짐', desc: '☰ 아이콘을 누르면 숨겨 둔 전체 메뉴가 열려요. 보통 드로어로 나와요.', when: ['좁은 화면에서 메뉴 숨기기'], vs: [{ id: 'hamburger', diff: '아이콘 모양 이름은 메뉴 아이콘 별명 서랍에 있어요.' }] },
  { id: 'mega-menu', drawer: 'nav', ko: '메가 메뉴', en: 'Mega menu', aliases: ['전체 카테고리'], hint: '메뉴에 올리면 큰 판이 통째로 펼쳐짐', desc: '메뉴에 마우스를 올리면 하위 메뉴가 큰 판으로 한꺼번에 펼쳐져요.', when: ['쇼핑몰처럼 분류가 많은 사이트'], play: true },
  { id: 'pagination', drawer: 'nav', ko: '페이지네이션', en: 'Pagination', aliases: ['쪽 번호', '페이징'], hint: '‹ 1 2 3 › 쪽 번호', desc: '긴 목록을 쪽으로 나누고 번호를 눌러 넘겨요.', when: ['게시판과 검색 결과'], vs: [{ id: 'infinite-scroll', diff: '무한 스크롤은 내리면 알아서 이어 붙여요.' }], play: true },
  { id: 'tab-bar', play: true, drawer: 'nav', ko: '탭 바', en: 'Tab bar', aliases: ['하단 내비게이션', '바텀 내비'], hint: '휴대폰 맨 아래 아이콘 줄', desc: '앱 맨 아래에 늘 있는 아이콘 메뉴 줄이에요.', when: ['앱의 큰 화면 3~5개 사이 이동'] },
  { id: 'sticky-header', drawer: 'nav', ko: '스티키 헤더', en: 'Sticky header', aliases: ['고정 헤더'], hint: '내려도 위에 붙어 따라오는 머리줄', desc: '스크롤을 내려도 화면 위에 착 붙어 따라오는 머리줄이에요.', when: ['검색과 장바구니를 언제나 누를 수 있게'], play: true },
  { id: 'fab', drawer: 'nav', ko: '플로팅 버튼', en: 'Floating action button', aliases: ['FAB', '떠 있는 버튼'], hint: '오른쪽 아래 떠 있는 동그란 버튼', desc: '화면 구석에 떠 있는 동그란 버튼이에요. 가장 자주 하는 일 하나를 맡아요.', when: ['글쓰기와 맨 위로, 상담하기'], play: true },

  // ─── E. 콘텐츠 담기 ───
  { id: 'card', drawer: 'content', ko: '카드', en: 'Card', hint: '사진 + 제목이 담긴 네모 덩어리', desc: '사진, 제목, 정보를 한 덩어리로 묶은 네모예요.', when: ['상품과 글 목록'], play: true },
  { id: 'accordion', drawer: 'content', ko: '아코디언', en: 'Accordion', aliases: ['접고 펼치기', '폴딩'], hint: '제목을 누르면 아래로 펼쳐짐', desc: '제목을 누르면 아래로 내용이 펼쳐지고 다시 누르면 접혀요.', when: ['자주 묻는 질문', '긴 설명 정리'], play: true },
  { id: 'carousel', drawer: 'content', ko: '캐러셀', en: 'Carousel', aliases: ['슬라이드 배너', '롤링 배너'], hint: '옆으로 넘어가는 큰 그림 + 점', desc: '여러 장을 옆으로 넘겨 보는 판이에요. 아래 점이 몇 번째인지 알려 줘요.', when: ['첫 화면 행사 배너'], play: true },
  { id: 'hero', drawer: 'content', ko: '히어로', en: 'Hero section', aliases: ['메인 비주얼', '키 비주얼'], hint: '첫 화면 맨 위 큰 그림과 큰 글씨', desc: '첫 화면 맨 위의 큰 그림과 큰 제목 자리예요. 사이트의 얼굴이에요.', when: ['첫인상과 가장 중요한 한마디'], play: true },
  { id: 'table', drawer: 'content', ko: '테이블', en: 'Table', aliases: ['표', '데이터 그리드'], hint: '줄과 칸으로 된 표', desc: '줄과 칸으로 정보를 나란히 비교하게 해요.', when: ['주문 내역과 관리자 화면'] },
  { id: 'avatar', drawer: 'content', ko: '아바타', en: 'Avatar', aliases: ['프로필 사진'], hint: '동그란 얼굴 사진이나 이니셜', desc: '사람을 나타내는 동그란 사진이나 이니셜이에요.', when: ['로그인한 사람과 글쓴이 표시'], play: true },
  { id: 'empty-state', drawer: 'content', ko: '빈 화면', en: 'Empty state', aliases: ['엠티 스테이트', '결과 없음'], hint: '아무것도 없을 때 나오는 그림과 안내', desc: '보여 줄 내용이 없을 때 그 이유와 다음 할 일을 알려 주는 화면이에요.', when: ['검색 결과 없음', '장바구니가 비었을 때'], play: true },

  // ─── 디자인 스타일 ───
  { id: 'material', drawer: 'style', ko: '머티리얼 디자인', en: 'Material Design', aliases: ['머티리얼', 'M3', 'Material You'], hint: '알약 버튼, 둥근 모서리, 은은한 색 면', desc: '구글이 만든 디자인 규칙이에요. 은은한 색 면과 둥근 모서리, 누를 때 번지는 물결로 깊이를 표현해요. 지금 이 사이트도 머티리얼이에요!', when: ['안드로이드 앱', '규칙이 잘 정리된 디자인 시스템이 필요할 때'], vs: [{ id: 'flat', diff: '플랫은 깊이 표현 없이 완전히 납작해요.' }], play: true },
  { id: 'flat', drawer: 'style', ko: '플랫 디자인', en: 'Flat design', hint: '그림자 없이 납작한 단색 면', desc: '그림자와 입체감을 빼고 단색 면과 단순한 아이콘으로만 그린 스타일이에요.', when: ['가볍고 깔끔한 화면', '아이콘과 일러스트가 많은 서비스'], vs: [{ id: 'skeuomorphism', diff: '스큐어모피즘은 반대로 진짜 물건처럼 그려요.' }, { id: 'material', diff: '머티리얼은 색 면의 높낮이로 깊이를 줘요.' }], play: true },
  { id: 'skeuomorphism', drawer: 'style', ko: '스큐어모피즘', en: 'Skeuomorphism', hint: '진짜 가죽 · 나무 · 종이처럼 보이는 화면', desc: '실제 물건의 질감과 그림자를 그대로 흉내 낸 스타일이에요. 옛날 스마트폰 메모장의 노란 줄 종이가 대표적이에요.', when: ['처음 쓰는 사람에게 익숙함을 줄 때', '게임과 음악 장비 화면'], vs: [{ id: 'flat', diff: '플랫은 질감을 모두 뺐어요.' }] },
  { id: 'neumorphism', drawer: 'style', ko: '뉴모피즘', en: 'Neumorphism', aliases: ['소프트 UI'], hint: '바탕과 같은 색인데 볼록 튀어나온 버튼', desc: '바탕과 같은 색에 밝은 그림자와 어두운 그림자를 함께 줘서 말랑하게 튀어나온 듯 보여요. 대비가 약해 글자가 잘 안 보일 수 있어요.', when: ['장식 포인트로 조금만', '글자 대비는 꼭 따로 챙기기'], vs: [{ id: 'glassmorphism', diff: '글래스모피즘은 뒤가 비치는 유리판이에요.' }, { id: 'claymorphism', diff: '클레이모피즘은 더 통통하고 색이 있어요.' }], play: true },
  { id: 'glassmorphism', drawer: 'style', ko: '글래스모피즘', en: 'Glassmorphism', aliases: ['유리 효과', '리퀴드 글래스'], hint: '뒤가 흐릿하게 비치는 반투명 유리판', desc: '뒤 배경이 뿌옇게 비치는 반투명 유리판 스타일이에요. 알록달록한 배경 위에서 잘 살아나요.', when: ['배경 위에 뜬 카드와 메뉴', '깊이감 있는 첫 화면'], vs: [{ id: 'neumorphism', diff: '뉴모피즘은 비치지 않고 볼록해요.' }], play: true },
  { id: 'claymorphism', drawer: 'style', ko: '클레이모피즘', en: 'Claymorphism', hint: '찰흙처럼 통통하고 부드러운 3D 덩어리', desc: '찰흙으로 빚은 듯 통통하고 둥근 입체 덩어리 스타일이에요. 안쪽 그림자로 말랑함을 줘요.', when: ['어린이, 게임, 귀여운 서비스'], vs: [{ id: 'neumorphism', diff: '뉴모피즘은 바탕색과 같은 색으로만 튀어나와요.' }] },
  { id: 'brutalism', drawer: 'style', ko: '뉴브루탈리즘', en: 'Neo-brutalism', aliases: ['브루탈리즘', '네오 브루탈리즘'], hint: '굵은 검은 테두리 + 딱 떨어지는 그림자 + 원색', desc: '굵은 검은 테두리와 비스듬히 딱 떨어지는 그림자, 쨍한 원색으로 일부러 투박하게 만든 스타일이에요.', when: ['눈에 확 띄어야 하는 이벤트와 브랜드'], vs: [{ id: 'minimalism', diff: '미니멀리즘은 반대로 덜어 내요.' }], play: true },
  { id: 'minimalism', drawer: 'style', ko: '미니멀리즘', en: 'Minimalism', aliases: ['미니멀'], hint: '여백이 많고 꼭 필요한 것만', desc: '장식을 덜어 내고 여백과 글자만으로 정리한 스타일이에요.', when: ['읽기가 중요한 글과 포트폴리오'], vs: [{ id: 'brutalism', diff: '뉴브루탈리즘은 일부러 꽉 차고 투박해요.' }] },
  { id: 'bento-grid', drawer: 'style', ko: '벤토 그리드', en: 'Bento grid', hint: '크기가 다른 네모 칸을 도시락처럼 꽉 채운 배치', desc: '크기가 다른 네모 칸들을 도시락처럼 빈틈없이 채워 기능을 한눈에 보여 주는 배치예요.', when: ['기능 소개 페이지', '대시보드'], vs: [{ id: 'bento', diff: '벤토 아이콘은 3×3 격자 모양 아이콘이에요.' }] },
  { id: 'dark-mode', drawer: 'style', ko: '다크 모드', en: 'Dark mode', aliases: ['다크 테마', '야간 모드'], hint: '어두운 바탕에 밝은 글씨', desc: '어두운 바탕에 밝은 글씨를 쓰는 화면이에요. 밤에 눈이 덜 부시고 화면을 덜 밝혀요.', when: ['밤에 오래 보는 앱', '사진과 영상이 주인공인 화면'], play: true },

  // ─── F. 제스처와 움직임 ───
  { id: 'swipe', play: true, drawer: 'gesture', ko: '스와이프', en: 'Swipe', aliases: ['밀어서'], hint: '손가락으로 옆으로 쓱 밀기', desc: '손가락으로 옆으로 쓱 밀어서 넘기거나 지워요.', when: ['사진 넘기기', '밀어서 삭제'] },
  { id: 'drag-drop', drawer: 'gesture', ko: '드래그 앤 드롭', en: 'Drag and drop', aliases: ['끌어다 놓기'], hint: '잡고 끌어서 다른 곳에 놓기', desc: '잡고 끌어서 다른 자리에 놓아요.', when: ['순서 바꾸기', '파일 올리기'] },
  { id: 'long-press', play: true, drawer: 'gesture', ko: '롱프레스', en: 'Long press', aliases: ['길게 누르기'], hint: '꾹 누르고 있기', desc: '꾹 누르고 있으면 숨은 메뉴가 나와요.', when: ['앱 아이콘 편집', '메시지 반응'] },
  { id: 'pinch-zoom', drawer: 'gesture', ko: '핀치 줌', en: 'Pinch to zoom', hint: '두 손가락을 벌려 크게', desc: '두 손가락을 벌리면 커지고 오므리면 작아져요.', when: ['지도, 사진 확대'] },
  { id: 'parallax', drawer: 'gesture', ko: '패럴랙스', en: 'Parallax scrolling', aliases: ['시차 스크롤'], hint: '내릴 때 뒤 배경이 더 느리게 움직임', desc: '스크롤할 때 앞과 뒤가 다른 빠르기로 움직여 깊이감을 줘요.', when: ['소개와 브랜드 페이지'] },
  { id: 'micro-interaction', drawer: 'gesture', ko: '마이크로 인터랙션', en: 'Micro-interaction', hint: '하트를 누르면 톡 튀는 작은 움직임', desc: '누를 때 톡 튀는 하트처럼, 한 동작에 대한 작은 반응 움직임이에요.', when: ['좋아요, 찜, 복사 완료'], play: true },

  // ─── G. 메뉴 아이콘 별명 ───
  { id: 'hamburger', drawer: 'icon', ko: '햄버거', en: 'Hamburger icon ☰', hint: '가로줄 세 개', desc: '가로줄 세 개. 빵, 패티, 빵을 닮아서 햄버거예요. 전체 메뉴를 열어요.', when: ['전체 메뉴 열기'] },
  { id: 'kebab', drawer: 'icon', ko: '케밥', en: 'Kebab icon ⋮', hint: '세로 점 세 개', desc: '세로로 꽂힌 점 세 개. 꼬치에 꽂힌 케밥을 닮았어요. 그 항목의 더보기 메뉴예요.', when: ['카드와 줄마다 붙는 더보기'], vs: [{ id: 'meatball', diff: '미트볼은 점이 가로로 누워 있어요.' }], play: true },
  { id: 'meatball', drawer: 'icon', ko: '미트볼', en: 'Meatball icon ⋯', hint: '가로 점 세 개', desc: '가로로 놓인 점 세 개. 접시에 놓인 미트볼이에요. 역시 더보기 메뉴예요.', when: ['가로 공간이 넉넉한 더보기'], vs: [{ id: 'kebab', diff: '케밥은 점이 세로로 서 있어요.' }] },
  { id: 'bento', drawer: 'icon', ko: '벤토', en: 'Bento icon ▦', aliases: ['와플', '앱 런처'], hint: '점이나 네모 아홉 개 격자', desc: '3×3 격자. 칸칸이 나뉜 도시락(벤토)을 닮았어요. 다른 앱 바로가기를 열어요.', when: ['여러 서비스 사이 이동'], play: true },
  { id: 'doner', drawer: 'icon', ko: '되너', en: 'Döner icon', hint: '아래로 갈수록 짧아지는 줄 세 개', desc: '아래로 갈수록 짧아지는 줄 세 개. 깎여 나가는 되너 케밥을 닮았어요. 정렬과 필터에 써요.', when: ['정렬과 필터'] },
  { id: 'clear-icon', drawer: 'icon', ko: '지우기 X', en: 'Clear icon ⓧ', aliases: ['클리어 버튼'], hint: '입력칸 끝 동그라미 속 X', desc: '입력칸 끝의 동그란 X. 누르면 적은 글을 한 번에 지워요.', when: ['검색창 비우기'], play: true },

  // ─── H. AI 화면 ───
  { id: 'prompt-box', drawer: 'ai', ko: '프롬프트 입력창', en: 'Prompt input', aliases: ['컴포저', '채팅 입력창'], hint: '아래에 크게 놓인 질문 적는 칸', desc: 'AI에게 부탁할 말을 적는 칸이에요. 적을수록 위로 늘어나요.', when: ['대화형 AI의 첫 화면'] },
  { id: 'streaming', drawer: 'ai', ko: '스트리밍 응답', en: 'Streaming response', hint: '답이 한 글자씩 써지며 나타남', desc: '답이 다 만들어질 때까지 기다리지 않고 한 단어씩 써지며 나타나요.', when: ['긴 답을 빨리 보여 주고 싶을 때'] },
  { id: 'suggestion-chips', drawer: 'ai', ko: '추천 질문', en: 'Suggested prompts', aliases: ['프롬프트 제안'], hint: '입력창 위에 놓인 질문 예시 칩', desc: '무엇을 물어볼지 모를 때 누르기만 하면 되는 질문 예시예요.', when: ['빈 대화 화면'] },
  { id: 'citation', drawer: 'ai', ko: '출처 표시', en: 'Citation', aliases: ['인용 칩', '레퍼런스'], hint: '답 옆의 작은 [1] 번호나 링크', desc: '답의 근거가 된 자료를 작은 번호나 칩으로 붙여 줘요.', when: ['검색해서 답하는 AI'] },

  // ─── I. 다크 패턴 ───
  { id: 'confirmshaming', drawer: 'dark', ko: '컨펌셰이밍', en: 'Confirmshaming', hint: '‘아니요, 저는 할인이 싫어요’ 같은 거절 버튼', desc: '거절 버튼 문구로 죄책감을 느끼게 하는 수법이에요.', when: ['쓰지 마세요! 거절은 그냥 ‘괜찮아요’로'], play: true },
  { id: 'false-urgency', drawer: 'dark', ko: '거짓 긴급성', en: 'False urgency', aliases: ['가짜 타이머'], hint: '줄어드는 가짜 마감 시계', desc: '실제 마감이 없는데 시계를 돌려 서두르게 만드는 수법이에요.', when: ['쓰지 마세요! 진짜 마감일만 알려 주세요'], play: true },
  { id: 'preselection', drawer: 'dark', ko: '기본 선택 함정', en: 'Preselection', aliases: ['미리 체크'], hint: '마케팅 동의가 미리 체크되어 있음', desc: '원하지 않을 만한 선택을 미리 체크해 두는 수법이에요.', when: ['쓰지 마세요! 선택 항목은 비워 두기'], play: true },
  { id: 'roach-motel', drawer: 'dark', ko: '로치 모텔', en: 'Roach motel', aliases: ['탈퇴 미로'], hint: '가입은 한 번, 탈퇴는 열 번', desc: '들어가기는 쉽고 나오기는 어렵게 만든 구조예요. 바퀴벌레 덫에서 온 이름이에요.', when: ['쓰지 마세요! 해지는 가입만큼 쉽게'] },
  { id: 'sneak-basket', drawer: 'dark', ko: '몰래 장바구니', en: 'Sneak into basket', hint: '안 담은 상품이 장바구니에 들어 있음', desc: '고르지 않은 상품이나 보험을 몰래 장바구니에 넣는 수법이에요.', when: ['쓰지 마세요!'] },

  // ─── 더 많은 이름 (0.3.0) ───
  // 알림과 피드백
  { id: 'callout', drawer: 'feedback', ko: '콜아웃', en: 'Callout', aliases: ['알림 박스', '어드모니션'], hint: '본문 사이에 끼어 있는 색깔 안내 상자', desc: '글 중간에 아이콘과 색 상자로 꼭 볼 내용을 강조해요. 닫히지 않고 그 자리에 있어요.', when: ['설명서의 주의와 팁', '양식 위의 안내'], vs: [{ id: 'banner', diff: '배너는 화면 맨 위 전체 폭에 붙어요.' }] },
  { id: 'push-notification', drawer: 'feedback', ko: '푸시 알림', en: 'Push notification', aliases: ['푸시', '노티'], hint: '앱을 안 켜도 휴대폰 위로 내려오는 알림', desc: '앱을 쓰지 않을 때도 휴대폰 잠금 화면이나 위쪽으로 내려오는 알림이에요.', when: ['주문과 배송 소식', '채팅 메시지'], vs: [{ id: 'toast', diff: '토스트는 앱 안에서만 잠깐 떠요.' }] },
  { id: 'success-state', play: true, drawer: 'feedback', ko: '완료 화면', en: 'Success state', aliases: ['성공 화면', '결과 화면'], hint: '커다란 체크와 함께 끝났다고 알려 주는 화면', desc: '주문과 가입처럼 큰 일이 끝났을 때 체크 표시와 다음 할 일을 보여 주는 화면이에요.', when: ['결제, 가입, 제출 뒤'] },
  { id: 'dialog-fullscreen', play: true, drawer: 'feedback', ko: '풀스크린 다이얼로그', en: 'Full-screen dialog', hint: '화면 전체를 덮는 입력 창, 위에 X와 저장', desc: '화면 전체를 덮어 긴 입력을 받는 창이에요. 위쪽에 닫기와 저장 버튼이 있어요.', when: ['모바일에서 일정과 주소 입력'], vs: [{ id: 'modal', diff: '모달은 가운데 작게 떠요.' }] },

  // 로딩
  { id: 'progress-circular', drawer: 'loading', ko: '원형 프로그레스', en: 'Circular progress', aliases: ['도넛 진행'], hint: '동그라미 테두리가 차오르는 진행 표시', desc: '동그란 테두리가 퍼센트만큼 차오르며 얼마나 됐는지 보여 줘요.', when: ['업로드', '목표 달성률'], vs: [{ id: 'spinner', diff: '스피너는 얼마나 됐는지 모르고 돌기만 해요.' }] },
  { id: 'load-more', play: true, drawer: 'loading', ko: '더보기 버튼', en: 'Load more', hint: '목록 끝의 ‘더보기’ 버튼', desc: '목록 끝에서 눌러야 다음 내용을 이어 붙여요. 무한 스크롤과 페이지네이션의 중간이에요.', when: ['댓글과 상품 목록'], vs: [{ id: 'infinite-scroll', diff: '무한 스크롤은 누르지 않아도 알아서 나와요.' }] },
  { id: 'lazy-loading', drawer: 'loading', ko: '지연 로딩', en: 'Lazy loading', hint: '내려서 보일 때가 돼서야 그림이 나타남', desc: '화면에 보일 때가 돼서야 그림과 내용을 불러와서 첫 화면을 빠르게 해요.', when: ['사진이 많은 목록'] },
  { id: 'optimistic-ui', play: true, drawer: 'loading', ko: '낙관적 UI', en: 'Optimistic UI', hint: '서버 대답을 기다리지 않고 먼저 바뀌는 화면', desc: '서버가 “됐어요”라고 하기 전에 화면부터 바꿔서 빠르게 느끼게 해요. 실패하면 되돌려요.', when: ['좋아요, 찜, 메시지 보내기'] },
  { id: 'splash', drawer: 'loading', ko: '스플래시 화면', en: 'Splash screen', aliases: ['런치 스크린', '스플래시'], hint: '앱을 켜면 처음 잠깐 나오는 로고 화면', desc: '앱을 켜는 동안 잠깐 보이는 로고 화면이에요.', when: ['앱 시작'] },

  // 입력 폼
  { id: 'search-bar', drawer: 'input', ko: '검색바', en: 'Search bar', aliases: ['검색창'], hint: '돋보기가 있는 둥근 찾기 칸', desc: '돋보기 아이콘과 함께 무언가를 찾는 입력칸이에요. 보통 화면 위쪽에 있어요.', when: ['상품과 글 찾기'], vs: [{ id: 'autocomplete', diff: '자동완성은 적는 중에 추천을 띄워요.' }], play: true },
  { id: 'floating-label', drawer: 'input', ko: '플로팅 라벨', en: 'Floating label', hint: '입력하면 칸 안의 이름이 위로 쏙 올라감', desc: '칸 안에 있던 이름표가 입력을 시작하면 테두리 위로 작게 떠올라요.', when: ['공간이 좁은 입력 양식'], vs: [{ id: 'text-field', diff: '텍스트 필드는 입력칸 전체를 부르는 이름이에요.' }] },
  { id: 'password-toggle', drawer: 'input', ko: '비밀번호 보기', en: 'Password visibility toggle', aliases: ['눈 아이콘'], hint: '비밀번호 칸 끝의 눈 모양 버튼', desc: '눈 아이콘을 눌러 가려진 비밀번호를 잠깐 보이게 해요.', when: ['로그인과 가입'], play: true },
  { id: 'otp-input', play: true, drawer: 'input', ko: '인증번호 입력칸', en: 'OTP input', aliases: ['PIN 입력', '코드 입력'], hint: '한 칸에 숫자 하나씩, 네모 여러 개', desc: '숫자를 한 칸에 하나씩 넣는 입력이에요. 다 채우면 저절로 넘어가요.', when: ['문자 인증', '결제 비밀번호'] },
  { id: 'textarea', drawer: 'input', ko: '텍스트 영역', en: 'Textarea', aliases: ['여러 줄 입력'], hint: '여러 줄 적는 큰 칸과 0/500 글자 수', desc: '여러 줄을 적는 큰 입력칸이에요. 아래에 글자 수를 세어 줘요.', when: ['리뷰, 문의, 메모'] },
  { id: 'file-upload', drawer: 'input', ko: '파일 업로드', en: 'File upload', aliases: ['드롭존', '첨부'], hint: '점선 상자에 파일을 끌어다 놓기', desc: '점선 상자에 파일을 끌어다 놓거나 눌러서 골라 올려요.', when: ['사진과 서류 첨부'], vs: [{ id: 'drag-drop', diff: '드래그 앤 드롭은 끌어다 놓는 동작 이름이에요.' }] },
  { id: 'tag-input', drawer: 'input', ko: '태그 입력', en: 'Tag input', aliases: ['칩 입력', '토큰 필드'], hint: '적고 엔터 치면 칩으로 바뀌는 칸', desc: '단어를 적고 엔터를 누르면 칩으로 바뀌어 칸 안에 쌓여요.', when: ['키워드와 받는 사람 입력'], vs: [{ id: 'chip', diff: '칩은 그 동그란 조각 하나의 이름이에요.' }] },
  { id: 'time-picker', drawer: 'input', ko: '타임 피커', en: 'Time picker', aliases: ['시간 선택'], hint: '돌리거나 눌러서 시 · 분 고르기', desc: '시와 분을 돌림판이나 시계판으로 골라요.', when: ['알람과 예약 시간'], vs: [{ id: 'date-picker', diff: '데이트 피커는 날짜를 골라요.' }] },
  { id: 'color-picker', drawer: 'input', ko: '컬러 피커', en: 'Color picker', hint: '색 판에서 동그라미를 끌어 색 고르기', desc: '색 판과 막대에서 원하는 색을 골라요.', when: ['꾸미기와 디자인 도구'] },
  { id: 'searchable-select', play: true, drawer: 'input', ko: '찾아 고르기', en: 'Searchable select', aliases: ['검색되는 셀렉트', '콤보박스'], hint: '목록을 열고 그 안에서 적어서 찾기', desc: '셀렉트 박스와 입력칸을 합친 것이에요. 적어서 목록을 줄인 뒤 골라요.', when: ['나라와 지역처럼 고를 것이 아주 많을 때'], vs: [{ id: 'select', diff: '셀렉트 박스는 적어서 찾을 수 없어요.' }] },

  // 이동 구조
  { id: 'top-app-bar', drawer: 'nav', ko: '앱 바', en: 'Top app bar', aliases: ['툴바', '내비게이션 바', '헤더'], hint: '휴대폰 앱 맨 위 제목 줄과 아이콘', desc: '앱 화면 맨 위에 제목과 메뉴, 뒤로, 검색 아이콘이 놓이는 줄이에요.', when: ['모든 앱 화면 위쪽'], vs: [{ id: 'gnb', diff: 'GNB는 웹사이트의 큰 메뉴 줄이에요.' }], play: true },
  { id: 'navigation-rail', drawer: 'nav', ko: '내비게이션 레일', en: 'Navigation rail', hint: '왼쪽에 아이콘만 세로로 좁게', desc: '화면 왼쪽에 아이콘과 짧은 이름만 세로로 놓은 좁은 메뉴예요. 태블릿에서 많이 써요.', when: ['태블릿과 넓은 화면 앱'], vs: [{ id: 'lnb', diff: 'LNB는 글자 메뉴가 넓게 펼쳐져 있어요.' }] },
  { id: 'steps', play: true, drawer: 'nav', ko: '단계 표시', en: 'Stepper (progress steps)', aliases: ['위저드', '진행 단계'], hint: '①─②─③ 지금 몇 단계인지', desc: '여러 단계로 나뉜 일에서 지금 몇 번째인지 동그라미와 선으로 보여 줘요.', when: ['가입, 결제, 신청서'], vs: [{ id: 'stepper', diff: '입력 폼의 스테퍼는 − 숫자 + 버튼이에요.' }] },
  { id: 'context-menu', drawer: 'nav', ko: '컨텍스트 메뉴', en: 'Context menu', aliases: ['우클릭 메뉴'], hint: '오른쪽 클릭하면 나오는 메뉴', desc: '오른쪽 클릭이나 길게 누르면 그 자리에 뜨는 메뉴예요.', when: ['파일, 사진, 글자 위에서'], vs: [{ id: 'popover', diff: '팝오버는 버튼을 눌러서 열어요.' }] },
  { id: 'command-palette', drawer: 'nav', ko: '커맨드 팔레트', en: 'Command palette', aliases: ['⌘K 메뉴', '빠른 실행'], hint: '⌘K 를 누르면 뜨는 검색 + 명령 창', desc: '단축키로 불러서 적기만 하면 이동과 실행을 할 수 있는 창이에요.', when: ['기능이 많은 업무 도구'] },
  { id: 'scroll-spy', drawer: 'nav', ko: '스크롤 스파이', en: 'Scroll spy', aliases: ['목차 따라가기'], hint: '내리면 옆 목차의 현재 위치가 따라 켜짐', desc: '글을 내리는 대로 옆 목차에서 지금 읽는 곳이 켜져요.', when: ['긴 문서, 설명서'] },
  { id: 'back-button', drawer: 'nav', ko: '뒤로 가기', en: 'Back button', aliases: ['백 버튼'], hint: '왼쪽 위 ‹ 화살표', desc: '앞 화면으로 돌아가는 왼쪽 위 화살표예요.', when: ['앱 하위 화면'] },

  // 콘텐츠 담기
  { id: 'list-item', drawer: 'content', ko: '리스트', en: 'List', aliases: ['목록', '리스트 아이템'], hint: '사진 · 제목 · 설명이 한 줄씩 쌓인 목록', desc: '항목을 한 줄씩 세로로 쌓은 목록이에요. 왼쪽 그림, 가운데 글, 오른쪽 부가 정보.', when: ['메일, 채팅, 설정'], vs: [{ id: 'card', diff: '카드는 덩어리로 떨어져 있어요.' }], play: true },
  { id: 'masonry', drawer: 'content', ko: '메이슨리', en: 'Masonry layout', aliases: ['핀터레스트형', '벽돌 배치'], hint: '높이가 제각각인 사진들이 벽돌처럼 쌓임', desc: '높이가 다른 카드들을 빈틈없이 벽돌처럼 엇갈려 쌓은 배치예요.', when: ['사진과 아이디어 모음'], vs: [{ id: 'bento-grid', diff: '벤토 그리드는 칸이 반듯하게 맞물려요.' }] },
  { id: 'lightbox', drawer: 'content', ko: '라이트박스', en: 'Lightbox', hint: '사진을 누르면 어두운 화면에 크게', desc: '사진을 누르면 뒤를 어둡게 하고 크게 보여 줘요. 옆으로 넘길 수도 있어요.', when: ['상품 사진과 갤러리'] },
  { id: 'timeline', drawer: 'content', ko: '타임라인', en: 'Timeline', hint: '세로 선 위에 점과 시간 순 기록', desc: '세로 선 위에 시간 순서대로 일을 점으로 찍어 보여 줘요.', when: ['배송 조회와 이력'] },
  { id: 'stat-card', play: true, drawer: 'content', ko: '지표 카드', en: 'Stat card', aliases: ['KPI 카드', '숫자 카드'], hint: '큰 숫자 하나와 ▲12% 같은 변화', desc: '중요한 숫자 하나를 크게 보여 주고 지난번보다 얼마나 변했는지 붙여요.', when: ['대시보드'] },
  { id: 'chart', drawer: 'content', ko: '차트', en: 'Chart', aliases: ['그래프'], hint: '막대 · 선으로 그린 숫자 그림', desc: '숫자 흐름을 막대, 선, 원으로 그려 한눈에 보이게 해요.', when: ['매출과 기록 비교'], play: true },
  { id: 'kanban', drawer: 'content', ko: '칸반 보드', en: 'Kanban board', hint: '할 일 · 하는 중 · 끝 칸을 카드로 옮기기', desc: '할 일을 단계별 세로 칸에 카드로 놓고 옮기며 관리해요.', when: ['일정과 업무 관리'] },
  { id: 'story', drawer: 'content', ko: '스토리', en: 'Stories', aliases: ['스토리 링'], hint: '맨 위 색 테두리 동그란 프로필 줄', desc: '색 테두리 동그라미를 누르면 짧은 글과 사진이 넘어가며 보여요. 24시간 소식에 많이 써요.', when: ['새 소식과 이벤트 모음'], play: true },
  { id: 'marquee', play: true, drawer: 'content', ko: '마퀴', en: 'Marquee', aliases: ['흐르는 글자', '티커'], hint: '옆으로 계속 흘러가는 글자 띠', desc: '글자 띠가 옆으로 끝없이 흘러가요.', when: ['공지, 브랜드 띠'] },
  { id: 'divider', drawer: 'content', ko: '구분선', en: 'Divider', hint: '내용 사이의 얇은 가로선', desc: '내용 묶음 사이를 나누는 얇은 선이에요.', when: ['목록과 설정 묶음 나누기'] },
  { id: 'footer', drawer: 'content', ko: '푸터', en: 'Footer', aliases: ['하단 정보'], hint: '페이지 맨 아래 회사 정보 · 링크 모음', desc: '페이지 맨 아래 회사 정보, 약관, 연락처를 모은 자리예요.', when: ['모든 웹사이트 바닥'] },
  { id: 'sticky-cta', drawer: 'content', ko: '하단 고정 버튼', en: 'Sticky CTA', aliases: ['플로팅 CTA', '바텀 CTA'], hint: '화면 맨 아래 꽉 찬 ‘구매하기’ 버튼', desc: '스크롤해도 화면 아래에 붙어 있는 큰 버튼이에요. 가장 중요한 행동 하나를 맡아요.', when: ['상품 상세와 신청 화면'], vs: [{ id: 'fab', diff: '플로팅 버튼은 구석의 작은 동그라미예요.' }], play: true },
  { id: 'hover-card', play: true, drawer: 'content', ko: '툴팁 카드', en: 'Hover card', aliases: ['프리뷰 카드'], hint: '이름에 마우스를 올리면 뜨는 작은 프로필 카드', desc: '링크나 이름에 올리면 그 대상을 미리 보여 주는 작은 카드예요.', when: ['사람과 링크 미리보기'], vs: [{ id: 'tooltip', diff: '툴팁은 짧은 글자만 담아요.' }] },

  // 디자인 스타일
  { id: 'aurora', drawer: 'style', ko: '오로라 그라디언트', en: 'Aurora gradient', aliases: ['메시 그라디언트'], hint: '여러 색이 번지는 부드러운 빛 배경', desc: '여러 색이 오로라처럼 번지는 흐릿한 그라디언트 배경이에요.', when: ['첫 화면 배경', 'AI, 테크 브랜드'] },
  { id: 'y2k', drawer: 'style', ko: 'Y2K', en: 'Y2K aesthetic', hint: '크롬 금속 글자, 반짝이, 2000년대 감성', desc: '2000년 무렵의 크롬 금속 질감, 반짝이, 쨍한 색을 다시 가져온 스타일이에요.', when: ['패션, 음악, 이벤트'] },
  { id: 'swiss', drawer: 'style', ko: '스위스 스타일', en: 'Swiss style', aliases: ['인터내셔널 타이포그래피'], hint: '반듯한 격자, 큰 글자, 빨강 · 검정', desc: '반듯한 격자와 큰 산세리프 글자, 빨강과 검정으로 정리한 스타일이에요.', when: ['포스터, 잡지, 포트폴리오'] },
  { id: 'memphis', drawer: 'style', ko: '멤피스', en: 'Memphis design', hint: '지그재그 · 동그라미 · 물결이 흩뿌려진 원색', desc: '지그재그, 물결, 동그라미 같은 도형을 쨍한 색으로 흩뿌린 80년대풍 스타일이에요.', when: ['재미있는 이벤트와 어린이'] },
  { id: 'pixel', drawer: 'style', ko: '픽셀 아트', en: 'Pixel art', aliases: ['8비트', '레트로 게임'], hint: '네모 점이 보이는 옛날 게임 그림', desc: '네모 점이 그대로 보이는 옛날 게임기 같은 스타일이에요.', when: ['게임과 레트로 이벤트'] },
  { id: 'hand-drawn', drawer: 'style', ko: '손그림', en: 'Hand-drawn', aliases: ['두들', '스케치 스타일'], hint: '삐뚤빼뚤 연필로 그린 듯한 선', desc: '손으로 그린 듯 삐뚤빼뚤한 선과 글씨로 친근하게 만든 스타일이에요.', when: ['교육, 아이디어, 일기'] },
  { id: 'grain', drawer: 'style', ko: '그레인', en: 'Grain texture', aliases: ['노이즈'], hint: '오래된 사진처럼 자글자글한 점', desc: '화면에 자글자글한 점 질감을 얹어 필름 사진처럼 따뜻하게 만들어요.', when: ['감성 브랜드와 그라디언트 배경'] },
  { id: 'isometric', drawer: 'style', ko: '아이소메트릭', en: 'Isometric', hint: '비스듬히 위에서 본 정육면체 그림', desc: '비스듬히 위에서 내려다본 입체 그림이에요. 원근 없이 반듯해요.', when: ['서비스 소개 일러스트'] },

  // 제스처와 움직임
  { id: 'double-tap', drawer: 'gesture', ko: '더블 탭', en: 'Double tap', aliases: ['두 번 탭'], hint: '사진을 두 번 톡톡 → 하트', desc: '빠르게 두 번 톡톡 눌러요. 사진에 좋아요를 누르거나 확대할 때 써요.', when: ['사진 좋아요', '지도 확대'], play: true },
  { id: 'edge-swipe', drawer: 'gesture', ko: '엣지 스와이프', en: 'Edge swipe', aliases: ['뒤로 밀기'], hint: '화면 왼쪽 가장자리에서 오른쪽으로 밀기', desc: '화면 가장자리에서 안쪽으로 밀어 뒤로 가거나 메뉴를 열어요.', when: ['앱에서 뒤로 가기'] },
  { id: 'scroll-snap', drawer: 'gesture', ko: '스크롤 스냅', en: 'Scroll snap', hint: '밀면 한 칸씩 딱딱 맞춰 멈춤', desc: '옆으로 밀다가 놓으면 카드 하나가 딱 맞게 멈춰요.', when: ['가로 카드 줄과 사진 넘기기'], play: true },
  { id: 'haptic', drawer: 'gesture', ko: '햅틱 피드백', en: 'Haptic feedback', aliases: ['진동 피드백'], hint: '누를 때 손끝에 톡 오는 짧은 진동', desc: '누르거나 길게 누를 때 손끝에 짧은 진동으로 답해 줘요.', when: ['길게 누르기, 스위치, 결제 완료'] },
  { id: 'rubber-band', drawer: 'gesture', ko: '러버밴드', en: 'Rubber banding', aliases: ['오버스크롤 바운스'], hint: '끝에서 더 당기면 고무줄처럼 튕겨 돌아옴', desc: '목록 끝에서 더 당기면 살짝 늘어났다가 고무줄처럼 돌아와요. 끝에 닿았다는 신호예요.', when: ['목록과 페이지 끝'] },
  { id: 'hover', drawer: 'gesture', ko: '호버', en: 'Hover', aliases: ['마우스 오버'], hint: '마우스를 올리기만 해도 바뀜', desc: '누르지 않고 마우스를 올리기만 했을 때 바뀌는 상태예요.', when: ['버튼 강조와 미리보기'] },
  { id: 'drag-to-dismiss', drawer: 'gesture', ko: '끌어 내려 닫기', en: 'Drag to dismiss', hint: '시트를 아래로 끌어내리면 닫힘', desc: '바텀시트나 사진을 아래로 끌어내려서 닫아요.', when: ['바텀시트와 사진 크게 보기'], play: true },

  // 메뉴 아이콘 별명
  { id: 'chevron', drawer: 'icon', ko: '셰브론', en: 'Chevron ›', aliases: ['꺾쇠'], hint: '‹ › 처럼 꺾인 화살표', desc: '‹ › ⌄ 처럼 꺾인 화살표예요. 넘기기, 펼치기, 더 들어가기를 뜻해요.', when: ['목록 오른쪽 끝', '아코디언'], vs: [{ id: 'caret', diff: '캐럿은 꽉 찬 작은 삼각형이에요.' }] },
  { id: 'caret', drawer: 'icon', ko: '캐럿', en: 'Caret ▾', hint: '글자 옆 꽉 찬 작은 삼각형', desc: '▾ 처럼 꽉 찬 작은 삼각형이에요. 눌러서 펼칠 수 있다는 뜻이에요.', when: ['드롭다운 버튼'], vs: [{ id: 'chevron', diff: '셰브론은 선으로 그린 꺾쇠예요.' }] },
  { id: 'drag-handle', drawer: 'icon', ko: '드래그 핸들', en: 'Drag handle ⠿', aliases: ['그리퍼', '그립'], hint: '점 여섯 개 · 줄 두세 개 손잡이', desc: '⠿ 처럼 점이나 줄이 모인 손잡이예요. 잡고 끌어서 순서를 바꿀 수 있다는 뜻이에요.', when: ['순서 바꾸기 목록'] },
  { id: 'grabber', drawer: 'icon', ko: '그래버', en: 'Grabber', aliases: ['시트 핸들', '드래그 바'], hint: '바텀시트 맨 위 짧은 회색 막대', desc: '바텀시트 맨 위의 짧은 회색 막대예요. 잡고 올리거나 내릴 수 있다는 표시예요.', when: ['바텀시트'], play: true },
  { id: 'share-icon', drawer: 'icon', ko: '공유 아이콘', en: 'Share icon', hint: '네모에서 위로 나가는 화살표, 또는 점 셋 연결', desc: '아이폰은 네모 위 화살표, 안드로이드는 점 세 개를 선으로 이은 모양이에요.', when: ['공유하기'] },
  { id: 'gear', drawer: 'icon', ko: '톱니바퀴', en: 'Gear icon ⚙', aliases: ['코그'], hint: '톱니바퀴 모양', desc: '톱니바퀴 모양. 설정 화면으로 가요.', when: ['설정'] },

  // AI 화면
  { id: 'typing-indicator', drawer: 'ai', ko: '입력 중 표시', en: 'Typing indicator', aliases: ['점 세 개 말풍선'], hint: '말풍선 안에서 통통 튀는 점 세 개', desc: '상대(또는 AI)가 답을 쓰고 있다는 걸 점 세 개가 튀며 알려 줘요.', when: ['채팅과 AI 대화'], play: true },
  { id: 'thinking', drawer: 'ai', ko: '생각 중 표시', en: 'Thinking state', aliases: ['추론 표시'], hint: '‘생각하는 중…’ 글자와 접힌 생각 과정', desc: 'AI가 답을 만들기 전에 생각하는 중이라고 알리고, 펼치면 과정을 보여 줘요.', when: ['오래 걸리는 AI 답'] },
  { id: 'regenerate', drawer: 'ai', ko: '다시 생성', en: 'Regenerate', aliases: ['재생성'], hint: '답 아래 ↻ 돌아가는 화살표', desc: '마음에 안 드는 답을 다시 만들어 달라는 버튼이에요.', when: ['AI 답 아래'] },
  { id: 'feedback-thumbs', drawer: 'ai', ko: '답 평가', en: 'Thumbs feedback', aliases: ['좋아요 싫어요'], hint: '답 아래 엄지 위 · 아래', desc: '답이 좋았는지 엄지로 평가해요. 서비스를 나아지게 하는 데 써요.', when: ['AI 답 아래'] },
  { id: 'attachment-chip', drawer: 'ai', ko: '첨부 칩', en: 'Attachment chip', hint: '입력창 위 파일 이름 조각과 X', desc: '올린 파일이 입력창 위에 작은 조각으로 붙어요. X로 뺄 수 있어요.', when: ['파일과 사진 질문'] },
  { id: 'voice-input', drawer: 'ai', ko: '음성 입력', en: 'Voice input', aliases: ['받아쓰기'], hint: '마이크 버튼과 출렁이는 소리 막대', desc: '마이크를 누르고 말하면 글로 바꿔 줘요. 소리 막대가 출렁여요.', when: ['손이 바쁠 때와 모바일'] },
  { id: 'canvas-panel', drawer: 'ai', ko: '캔버스 패널', en: 'Canvas / Artifact panel', aliases: ['아티팩트', '사이드 캔버스'], hint: '대화 옆에 열리는 결과물 편집 판', desc: '대화 옆에 결과물(문서, 코드, 그림)을 따로 펼쳐 보고 고치는 판이에요.', when: ['긴 글과 코드 만들기'] },

  // 다크 패턴
  { id: 'nagging', drawer: 'dark', ko: '반복 조르기', en: 'Nagging', aliases: ['잔소리 팝업'], hint: '거절해도 계속 다시 뜨는 요청', desc: '“알림 켜세요”처럼 거절해도 자꾸 다시 묻는 수법이에요.', when: ['쓰지 마세요! 거절은 기억해 두기'] },
  { id: 'disguised-ads', drawer: 'dark', ko: '위장 광고', en: 'Disguised ads', hint: '다운로드 버튼처럼 생긴 광고', desc: '진짜 버튼이나 글처럼 꾸며서 누르게 만드는 광고예요.', when: ['쓰지 마세요! 광고는 광고라고 표시'] },
  { id: 'trick-question', drawer: 'dark', ko: '헷갈리는 질문', en: 'Trick question', aliases: ['이중 부정'], hint: '“받지 않으려면 체크 해제하지 마세요”', desc: '이중 부정처럼 일부러 헷갈리게 물어 원치 않는 답을 고르게 해요.', when: ['쓰지 마세요! 질문은 한 번에 읽히게'] },
  { id: 'forced-continuity', drawer: 'dark', ko: '몰래 자동 결제', en: 'Forced continuity', aliases: ['무료 체험 함정'], hint: '무료 체험 끝나면 알림 없이 결제', desc: '무료 체험이 끝나면 미리 알리지 않고 결제를 시작하는 수법이에요.', when: ['쓰지 마세요! 결제 전에 꼭 알리기'] },
  { id: 'hidden-costs', drawer: 'dark', ko: '숨은 비용', en: 'Hidden costs', aliases: ['드립 프라이싱'], hint: '마지막 결제 단계에서 갑자기 붙는 수수료', desc: '처음엔 싸 보이게 하고 마지막 단계에서 배송비와 수수료를 붙이는 수법이에요.', when: ['쓰지 마세요! 총액을 처음부터'] },
  { id: 'bait-switch', drawer: 'dark', ko: '미끼 상술', en: 'Bait and switch', hint: '누른 것과 다른 일이 일어남', desc: '닫기 버튼인 줄 알았는데 다른 일이 일어나는 것처럼, 기대와 다른 결과를 내는 수법이에요.', when: ['쓰지 마세요! 버튼은 말한 대로'] },

  // ─── 더 많은 이름 (0.4.0) ───
  // 알림과 피드백
  { id: 'notification-center', play: true, drawer: 'feedback', ko: '알림 센터', en: 'Notification center', aliases: ['알림함'], hint: '종 아이콘을 누르면 펼쳐지는 알림 목록', desc: '종 아이콘을 누르면 지난 알림이 목록으로 펼쳐져요. 읽지 않은 것은 점으로 표시해요.', when: ['커뮤니티와 업무 도구'], vs: [{ id: 'push-notification', diff: '푸시 알림은 앱 밖에서 하나씩 와요.' }] },
  { id: 'presence-dot', play: true, drawer: 'feedback', ko: '접속 상태 점', en: 'Presence indicator', aliases: ['온라인 점'], hint: '프로필 사진 모서리의 초록 점', desc: '프로필 사진 모서리의 작은 점으로 지금 접속 중인지 알려 줘요.', when: ['메신저와 협업 도구'], vs: [{ id: 'badge', diff: '뱃지는 개수나 새 소식을 알려요.' }] },
  { id: 'status-pill', drawer: 'feedback', ko: '상태 라벨', en: 'Status pill', aliases: ['스테이터스 칩'], hint: '‘배송 중’ ‘완료’ 같은 색깔 알약', desc: '주문과 일의 상태를 색깔 알약 하나로 보여 줘요. 색은 상태마다 정해 둬요.', when: ['주문 내역과 관리자 표'], play: true },
  { id: 'live-validation', drawer: 'feedback', ko: '실시간 검사', en: 'Live validation', aliases: ['입력 확인 체크'], hint: '적는 동안 ✓ · ✕ 가 바로바로 바뀜', desc: '다 적고 나서가 아니라 적는 동안 조건을 하나씩 검사해서 ✓ 로 알려 줘요.', when: ['비밀번호 조건과 아이디 중복 확인'], vs: [{ id: 'inline-error', diff: '인라인 오류는 틀린 것만 알려 줘요.' }] },
  { id: 'cookie-banner', drawer: 'feedback', ko: '쿠키 배너', en: 'Cookie consent banner', aliases: ['쿠키 동의'], hint: '화면 아래 ‘쿠키 허용’ 띠', desc: '사이트에 처음 오면 쿠키를 써도 되는지 묻는 띠예요. 해외 사이트에서 많이 봐요.', when: ['개인정보 동의가 필요한 사이트'] },
  { id: 'daily-popup', drawer: 'feedback', ko: '오늘 하루 보지 않기', en: 'Dismissible promo popup', aliases: ['공지 팝업', '이벤트 팝업'], hint: '첫 화면 이벤트 팝업 아래 ‘오늘 하루 보지 않기’', desc: '첫 화면에 뜨는 공지, 이벤트 창이에요. 아래에 ‘오늘 하루 보지 않기’와 ‘닫기’가 붙어요. 한국 사이트에서 특히 많아요.', when: ['행사와 휴무 공지'], vs: [{ id: 'modal', diff: '모달은 대답을 받기 위한 창이에요.' }] },
  { id: 'error-404', drawer: 'feedback', ko: '404 페이지', en: '404 error page', aliases: ['에러 페이지', '페이지 없음'], hint: '‘페이지를 찾을 수 없어요’ 큰 숫자 404', desc: '없는 주소로 들어왔을 때 보여 주는 화면이에요. 홈으로 가는 길을 꼭 알려 줘요.', when: ['모든 웹사이트'] },
  { id: 'permission-prompt', drawer: 'feedback', ko: '권한 요청', en: 'Permission prompt', aliases: ['권한 팝업'], hint: '‘위치 정보를 허용할까요?’ 창', desc: '위치, 카메라, 알림을 써도 되는지 묻는 창이에요. 왜 필요한지 먼저 알려 주면 허용이 늘어요.', when: ['처음 그 기능을 쓸 때'] },

  // 로딩
  { id: 'blur-up', drawer: 'loading', ko: '블러 업', en: 'Blur-up image', aliases: ['프로그레시브 이미지', 'LQIP'], hint: '뿌연 사진이 점점 또렷해짐', desc: '아주 작은 흐린 사진을 먼저 보여 주고 진짜 사진으로 또렷하게 바꿔요.', when: ['사진이 큰 페이지'], vs: [{ id: 'skeleton', diff: '스켈레톤은 회색 상자로 자리만 잡아요.' }] },
  { id: 'loading-dots', drawer: 'loading', ko: '점 로딩', en: 'Loading dots', hint: '● ● ● 가 차례로 깜빡임', desc: '점 세 개가 차례로 깜빡이며 기다리는 중임을 알려요.', when: ['짧은 대기와 버튼 안'], vs: [{ id: 'spinner', diff: '스피너는 동그라미가 돌아요.' }] },
  { id: 'top-loading-bar', drawer: 'loading', ko: '상단 로딩 바', en: 'Top loading bar', aliases: ['페이지 로딩 바'], hint: '페이지 맨 위에 얇은 색 줄이 지나감', desc: '다음 페이지로 넘어가는 동안 화면 맨 위에 얇은 줄이 차올라요.', when: ['페이지 이동이 있는 웹앱'] },
  { id: 'retry-state', drawer: 'loading', ko: '다시 시도', en: 'Error retry state', aliases: ['재시도'], hint: '‘불러오지 못했어요’ + 다시 시도 버튼', desc: '불러오기에 실패했을 때 이유와 ‘다시 시도’ 버튼을 보여 줘요.', when: ['네트워크 오류'] },
  { id: 'offline-banner', drawer: 'loading', ko: '오프라인 표시', en: 'Offline indicator', hint: '‘인터넷 연결이 끊겼어요’ 회색 띠', desc: '인터넷이 끊기면 화면에 알리고, 다시 연결되면 저절로 사라져요.', when: ['모바일 앱과 웹앱'] },

  // 입력 폼
  { id: 'icon-button', play: true, drawer: 'input', ko: '아이콘 버튼', en: 'Icon button', hint: '글자 없이 아이콘만 있는 동그란 버튼', desc: '글자 없이 아이콘만 있는 버튼이에요. 툴팁이나 읽어 줄 이름을 꼭 붙여요.', when: ['닫기, 공유, 좋아요'] },
  { id: 'button-hierarchy', drawer: 'input', ko: '버튼 위계', en: 'Button hierarchy', aliases: ['채움 · 테두리 · 글자 버튼', 'Primary · Secondary'], hint: '색이 꽉 찬 버튼 · 테두리 버튼 · 글자만 버튼', desc: '중요한 순서대로 채운 버튼 → 테두리 버튼 → 글자 버튼을 써서 눈이 갈 곳을 정해요.', when: ['한 화면에 버튼이 여러 개일 때'] },
  { id: 'split-button', drawer: 'input', ko: '스플릿 버튼', en: 'Split button', hint: '버튼 오른쪽에 ▾ 가 따로 붙음', desc: '왼쪽은 바로 실행, 오른쪽 ▾ 는 다른 선택지를 여는 두 칸짜리 버튼이에요.', when: ['저장 / 다른 이름으로 저장'] },
  { id: 'agree-all', drawer: 'input', ko: '전체 동의', en: 'Select all consent', aliases: ['약관 전체 동의'], hint: '맨 위 ‘전체 동의’ 체크 아래 약관들', desc: '맨 위 하나를 체크하면 아래 약관이 모두 체크돼요. 필수와 선택을 꼭 나눠 보여 줘요.', when: ['회원가입'], vs: [{ id: 'preselection', diff: '기본 선택 함정은 선택 항목을 미리 체크해 둬요.' }] },
  { id: 'social-login', drawer: 'input', ko: '소셜 로그인', en: 'Social login buttons', aliases: ['간편 로그인'], hint: '카카오 · 네이버 · 구글로 시작하기 버튼', desc: '다른 서비스 계정으로 한 번에 가입과 로그인하는 버튼 묶음이에요.', when: ['가입과 로그인 화면'], play: true },
  { id: 'postcode', drawer: 'input', ko: '우편번호 찾기', en: 'Address search', aliases: ['주소 검색'], hint: '주소 칸 옆 ‘우편번호 찾기’ 버튼', desc: '도로명을 적으면 주소 목록이 뜨고, 고르면 칸이 채워져요. 상세 주소만 직접 적어요.', when: ['배송지 입력'] },
  { id: 'signature-pad', drawer: 'input', ko: '서명 패드', en: 'Signature pad', hint: '손가락으로 이름을 쓰는 네모 칸', desc: '손가락이나 마우스로 서명을 그리는 칸이에요. ‘다시 쓰기’가 함께 있어요.', when: ['계약과 동의서'] },
  { id: 'emoji-picker', play: true, drawer: 'input', ko: '이모지 피커', en: 'Emoji picker', hint: '웃는 얼굴 눌러서 뜨는 이모지 판', desc: '이모지를 분류별 판에서 골라 넣어요.', when: ['채팅과 댓글'] },
  { id: 'mention', play: true, drawer: 'input', ko: '멘션', en: 'Mention', aliases: ['@태그'], hint: '@ 를 적으면 사람 목록이 뜸', desc: '@ 를 적으면 사람 목록이 떠서 골라 부를 수 있어요. 불린 사람에게 알림이 가요.', when: ['댓글과 협업 도구'], vs: [{ id: 'autocomplete', diff: '자동완성은 검색어를 추천해요.' }] },
  { id: 'rich-text-editor', play: true, drawer: 'input', ko: '리치 텍스트 에디터', en: 'Rich text editor', aliases: ['WYSIWYG', '글쓰기 에디터'], hint: '위에 B I U 툴바가 있는 글쓰기 칸', desc: '굵게, 기울임, 목록 같은 꾸밈을 툴바로 넣으며 쓰는 칸이에요.', when: ['게시글과 메일 쓰기'], vs: [{ id: 'textarea', diff: '텍스트 영역은 꾸밈 없이 글자만 적어요.' }] },
  { id: 'captcha', drawer: 'input', ko: '캡차', en: 'CAPTCHA', aliases: ['로봇이 아닙니다'], hint: '‘로봇이 아닙니다’ 체크와 그림 고르기', desc: '사람인지 확인하려고 체크나 그림 고르기를 시켜요. 자동 가입과 도배를 막아요.', when: ['가입과 로그인 반복 실패'], play: true },

  // 이동 구조
  { id: 'scrollable-tabs', drawer: 'nav', ko: '스크롤 탭', en: 'Scrollable tabs', aliases: ['카테고리 탭'], hint: '옆으로 넘쳐서 밀어야 보이는 탭 줄', desc: '탭이 많아 옆으로 밀어서 보는 탭 줄이에요. 끝이 잘려 보여야 더 있다는 걸 알아요.', when: ['쇼핑과 뉴스 카테고리'], vs: [{ id: 'tabs', diff: '탭은 한 줄에 모두 보여요.' }] },
  { id: 'table-of-contents', play: true, drawer: 'nav', ko: '목차', en: 'Table of contents', aliases: ['TOC'], hint: '글 맨 앞 · 옆의 제목 목록', desc: '긴 글의 제목들을 모아 눌러서 바로 갈 수 있게 해요.', when: ['설명서, 긴 블로그 글'], vs: [{ id: 'scroll-spy', diff: '스크롤 스파이는 목차에 지금 위치를 켜 줘요.' }] },
  { id: 'skip-link', drawer: 'nav', ko: '본문 바로가기', en: 'Skip link', hint: 'Tab 키를 누르면 맨 위에 뜨는 숨은 링크', desc: '키보드 사용자를 위해 메뉴를 건너뛰고 본문으로 바로 가게 해 주는 숨은 링크예요.', when: ['모든 웹사이트 (접근성)'] },
  { id: 'quick-menu', drawer: 'nav', ko: '퀵메뉴', en: 'Quick menu', aliases: ['윙 배너', '따라다니는 메뉴'], hint: '오른쪽에 떠서 따라오는 ‘최근 본 상품 · TOP’', desc: '스크롤해도 오른쪽에 떠서 따라오는 작은 메뉴예요. 최근 본 상품, 장바구니, 맨 위로가 들어 있어요. 한국 쇼핑몰에 많아요.', when: ['쇼핑몰 PC 화면'], vs: [{ id: 'fab', diff: '플로팅 버튼은 버튼 하나예요.' }] },
  { id: 'master-detail', drawer: 'nav', ko: '목록-상세', en: 'Master-detail (split view)', aliases: ['분할 화면', '스플릿 뷰'], hint: '왼쪽 목록에서 고르면 오른쪽에 내용', desc: '왼쪽 목록에서 고르면 오른쪽에 바로 내용이 나와요. 화면을 바꾸지 않고 비교해 봐요.', when: ['메일, 메모, 설정'] },
  { id: 'tree-view', drawer: 'nav', ko: '트리 뷰', en: 'Tree view', aliases: ['폴더 트리'], hint: '▸ 를 누르면 하위 폴더가 펼쳐짐', desc: '폴더 속 폴더처럼 겹겹이 들어간 항목을 ▸ 로 펼치고 접어요.', when: ['파일 탐색기와 분류 관리'], vs: [{ id: 'accordion', diff: '아코디언은 한 단계만 펼쳐요.' }] },
  { id: 'dock', drawer: 'nav', ko: '독', en: 'Dock', hint: '화면 아래 떠 있는 앱 아이콘 줄', desc: '화면 아래에 떠 있는 자주 쓰는 앱 아이콘 줄이에요. 올리면 아이콘이 커지기도 해요.', when: ['컴퓨터 바탕 화면'], vs: [{ id: 'tab-bar', diff: '탭 바는 한 앱 안의 화면을 바꿔요.' }] },
  { id: 'sitemap', drawer: 'nav', ko: '사이트맵', en: 'Sitemap', hint: '사이트의 모든 메뉴를 한 장에 펼친 지도', desc: '사이트 안의 모든 메뉴를 갈래별로 한 화면에 펼쳐 보여 줘요.', when: ['공공과 기관 사이트'], vs: [{ id: 'mega-menu', diff: '메가 메뉴는 마우스를 올릴 때만 펼쳐져요.' }] },

  // 콘텐츠 담기
  { id: 'ribbon', drawer: 'content', ko: '리본', en: 'Ribbon', aliases: ['코너 라벨', 'BEST 띠'], hint: '사진 모서리에 비스듬히 붙은 ‘BEST’ 띠', desc: '사진이나 카드 모서리에 붙여 ‘BEST, NEW, 품절’을 알려요.', when: ['상품 목록'], vs: [{ id: 'badge', diff: '뱃지는 아이콘 위 숫자 점이에요.' }] },
  { id: 'sale-price', drawer: 'content', ko: '할인 가격 표시', en: 'Sale price', aliases: ['취소선 가격'], hint: '빨간 % + 줄 그은 원래 가격', desc: '할인율, 할인된 가격, 줄 그은 원래 가격을 한 줄에 보여 줘요.', when: ['쇼핑 상품'] },
  { id: 'thumbnail-gallery', drawer: 'content', ko: '썸네일 갤러리', en: 'Thumbnail gallery', hint: '큰 사진 아래 작은 사진들을 눌러 바꾸기', desc: '큰 사진 아래 작은 사진들이 있고, 누르면 큰 사진이 바뀌어요.', when: ['상품 상세'], vs: [{ id: 'carousel', diff: '캐러셀은 옆으로 넘겨요.' }] },
  { id: 'pricing-table', drawer: 'content', ko: '요금제 표', en: 'Pricing table', aliases: ['플랜 비교'], hint: '나란한 요금제 카드, 가운데 ‘추천’', desc: '요금제를 나란히 놓고 차이를 비교하게 해요. 추천 하나를 강조해요.', when: ['구독 서비스'] },
  { id: 'testimonial', drawer: 'content', ko: '후기 카드', en: 'Testimonial', aliases: ['리뷰 카드'], hint: '큰따옴표와 사람 사진이 있는 후기', desc: '쓴 사람의 사진, 이름과 함께 후기 한마디를 크게 보여 줘요.', when: ['소개와 첫 화면'] },
  { id: 'blockquote', drawer: 'content', ko: '인용구', en: 'Blockquote', hint: '왼쪽에 굵은 선이 있는 들여 쓴 글', desc: '다른 글에서 가져온 말을 왼쪽 선과 들여쓰기로 구분해요.', when: ['블로그와 기사'] },
  { id: 'code-block', drawer: 'content', ko: '코드 블록', en: 'Code block', hint: '어두운 상자 속 색깔 코드와 복사 버튼', desc: '코드를 고정폭 글꼴과 색으로 보여 주고 복사 버튼을 붙여요.', when: ['개발 문서, AI 답'] },
  { id: 'map-pin', play: true, drawer: 'content', ko: '지도 핀', en: 'Map pin', aliases: ['마커'], hint: '지도 위 물방울 모양 표시', desc: '지도 위 위치를 물방울 모양 핀으로 찍어요. 누르면 정보 말풍선이 떠요.', when: ['매장 찾기와 배달'] },
  { id: 'calendar-view', drawer: 'content', ko: '캘린더', en: 'Calendar view', aliases: ['월간 일정'], hint: '한 달 칸마다 색 막대 일정', desc: '한 달을 칸으로 나누고 날짜마다 일정을 색 막대로 보여 줘요.', when: ['예약과 일정 관리'], vs: [{ id: 'date-picker', diff: '데이트 피커는 날짜 하나를 고르는 입력이에요.' }] },
  { id: 'before-after', drawer: 'content', ko: '비포 애프터', en: 'Before / after slider', aliases: ['이미지 비교'], hint: '가운데 손잡이를 끌어 두 사진 비교', desc: '두 사진을 겹쳐 놓고 가운데 손잡이를 끌어 전후를 비교해요.', when: ['보정, 리모델링, 화장품'] },
  { id: 'truncation', play: true, drawer: 'content', ko: '말줄임', en: 'Text truncation', aliases: ['말줄임표', '…더보기'], hint: '긴 글 끝이 … 로 잘림', desc: '정해진 줄을 넘는 글을 … 로 자르고, 필요하면 ‘더보기’를 붙여요.', when: ['상품명과 미리보기 글'] },

  // 디자인 스타일
  { id: 'liquid-glass', drawer: 'style', ko: '리퀴드 글래스', en: 'Liquid Glass', hint: '물방울처럼 굴절되며 빛나는 유리', desc: '글래스모피즘보다 더 두껍고 투명한 유리예요. 가장자리가 빛을 굴절시켜 반짝여요.', when: ['최신 운영체제 느낌의 메뉴와 버튼'], vs: [{ id: 'glassmorphism', diff: '글래스모피즘은 뿌연 반투명 판이에요.' }] },
  { id: 'cyberpunk', drawer: 'style', ko: '사이버펑크', en: 'Cyberpunk / Neon', aliases: ['네온'], hint: '검은 바탕에 빛나는 분홍 · 하늘 네온', desc: '어두운 바탕에 번쩍이는 네온 색과 빛 번짐으로 미래 도시 느낌을 줘요.', when: ['게임, 음악, 테크 행사'] },
  { id: 'monochrome', drawer: 'style', ko: '모노크롬', en: 'Monochrome', aliases: ['흑백'], hint: '검정 · 흰색 · 회색만', desc: '한 가지 색(주로 흑백)의 밝기만으로 그린 스타일이에요. 사진과 글이 돋보여요.', when: ['패션, 사진, 고급 브랜드'] },
  { id: 'duotone', drawer: 'style', ko: '듀오톤', en: 'Duotone', hint: '사진을 두 가지 색으로만 물들임', desc: '사진을 두 가지 색으로만 다시 칠해서 강한 인상을 줘요.', when: ['포스터, 음악, 행사'] },
  { id: 'bauhaus', drawer: 'style', ko: '바우하우스', en: 'Bauhaus', hint: '빨강 · 파랑 · 노랑 동그라미 · 네모 · 세모', desc: '기본 도형과 빨강, 파랑, 노랑으로 단순하고 힘 있게 구성한 스타일이에요.', when: ['포스터와 브랜드 그래픽'], vs: [{ id: 'memphis', diff: '멤피스는 도형을 장난스럽게 흩뿌려요.' }] },
  { id: 'corporate-memphis', drawer: 'style', ko: '코퍼레이트 멤피스', en: 'Corporate Memphis', aliases: ['알레그리아'], hint: '팔다리가 길쭉한 납작한 사람 일러스트', desc: '팔다리가 과장된 납작한 사람 그림이에요. 테크 회사 소개 페이지에서 정말 많이 봐요.', when: ['서비스 소개 일러스트'] },
  { id: 'editorial', drawer: 'style', ko: '에디토리얼', en: 'Editorial', aliases: ['매거진 스타일'], hint: '잡지처럼 큰 명조 제목과 여백', desc: '잡지처럼 큰 세리프(명조) 제목, 넓은 여백, 단 나누기로 읽는 맛을 살려요.', when: ['브랜드 스토리와 기사'], vs: [{ id: 'swiss', diff: '스위스 스타일은 산세리프와 격자가 중심이에요.' }] },
  { id: 'blob', drawer: 'style', ko: '블롭', en: 'Blob / Organic shapes', aliases: ['유기적 도형'], hint: '말랑한 물방울 같은 비정형 덩어리 배경', desc: '모서리 없이 말랑한 덩어리 도형을 배경에 깔아 부드럽게 만들어요.', when: ['소개 페이지 배경'] },

  // 제스처와 움직임
  { id: 'swipe-cards', drawer: 'gesture', ko: '스와이프 카드', en: 'Swipe cards', aliases: ['카드 스택'], hint: '카드를 좌우로 던져 고르기', desc: '쌓인 카드를 오른쪽(좋아요), 왼쪽(넘기기)으로 던져서 골라요.', when: ['추천, 매칭, 퀴즈'], vs: [{ id: 'swipe', diff: '스와이프는 미는 동작 자체의 이름이에요.' }] },
  { id: 'shake-undo', drawer: 'gesture', ko: '흔들어 되돌리기', en: 'Shake to undo', hint: '휴대폰을 흔들면 ‘실행 취소할까요?’', desc: '휴대폰을 흔들면 방금 한 일을 되돌릴지 물어요.', when: ['글 입력 실수'] },
  { id: 'scroll-reveal', drawer: 'gesture', ko: '스크롤 등장', en: 'Scroll reveal', aliases: ['스크롤 애니메이션'], hint: '내리면 아래 내용이 스르륵 떠오름', desc: '스크롤해서 보일 때가 되면 내용이 아래에서 스르륵 떠오르며 나타나요.', when: ['소개와 랜딩 페이지'], vs: [{ id: 'parallax', diff: '패럴랙스는 앞뒤가 다른 빠르기로 움직여요.' }] },
  { id: 'shared-element', drawer: 'gesture', ko: '공유 요소 전환', en: 'Shared element transition', aliases: ['히어로 전환'], hint: '누른 사진이 그대로 커지며 다음 화면이 됨', desc: '목록의 사진이 끊기지 않고 그대로 커지면서 상세 화면으로 이어져요.', when: ['목록 → 상세'] },
  { id: 'easing', drawer: 'gesture', ko: '이징', en: 'Easing', aliases: ['가속 · 감속 곡선'], hint: '빨리 출발해서 천천히 멈추는 움직임', desc: '움직임의 빠르기 곡선이에요. 빨리 출발해 천천히 멈추면 자연스러워 보여요.', when: ['모든 애니메이션'] },
  { id: 'spring', drawer: 'gesture', ko: '스프링 애니메이션', en: 'Spring animation', aliases: ['바운스'], hint: '도착해서 살짝 튕기고 멈춤', desc: '용수철처럼 목표를 살짝 넘었다가 튕겨 돌아오며 멈춰요. 손에 붙는 느낌을 줘요.', when: ['끌어서 놓기와 팝업 등장'], vs: [{ id: 'easing', diff: '이징은 튕기지 않고 곡선대로 멈춰요.' }] },

  // 메뉴 아이콘 별명
  { id: 'info-icon', drawer: 'icon', ko: '정보 아이콘', en: 'Info icon ⓘ', hint: '동그라미 안 i', desc: '동그라미 안의 i. 누르거나 올리면 설명이 나와요. 보통 툴팁과 같이 써요.', when: ['용어 설명'] },
  { id: 'external-link', drawer: 'icon', ko: '새 창 아이콘', en: 'External link ↗', hint: '네모에서 오른쪽 위로 나가는 화살표', desc: '누르면 다른 사이트나 새 창으로 열린다는 표시예요.', when: ['바깥 링크'] },
  { id: 'hamburger-morph', drawer: 'icon', ko: '햄버거 → X', en: 'Hamburger to close morph', hint: '☰ 세 줄이 접혀 ✕ 로 변신', desc: '메뉴를 열면 ☰ 가 ✕ 로 바뀌어 같은 자리에서 닫을 수 있어요.', when: ['모바일 메뉴 열고 닫기'], vs: [{ id: 'hamburger', diff: '햄버거는 세 줄 모양 그 자체예요.' }] },
  { id: 'bookmark-icon', drawer: 'icon', ko: '북마크', en: 'Bookmark icon', aliases: ['저장 아이콘'], hint: '아래가 V 로 파인 리본', desc: '아래가 파인 리본 모양. 나중에 보려고 저장할 때 써요.', when: ['글과 상품 저장'] },
  { id: 'refresh-icon', drawer: 'icon', ko: '새로고침 아이콘', en: 'Refresh icon ↻', hint: '끝이 화살표인 동그라미', desc: '끝이 화살표인 동그라미. 다시 불러오기를 뜻해요.', when: ['목록 새로고침'] },

  // AI 화면
  { id: 'model-picker', drawer: 'ai', ko: '모델 선택', en: 'Model picker', hint: '입력창 근처 ‘빠름 ▾’ 같은 드롭다운', desc: '어떤 AI 모델로 답할지 고르는 작은 드롭다운이에요.', when: ['여러 모델을 쓰는 AI 서비스'] },
  { id: 'stop-button', drawer: 'ai', ko: '멈추기 버튼', en: 'Stop generating', hint: '답을 쓰는 동안 보내기 자리에 ■', desc: 'AI가 답을 쓰는 동안 보내기 버튼이 네모(■)로 바뀌어 중간에 멈출 수 있어요.', when: ['스트리밍 응답 중'] },
  { id: 'copy-button', drawer: 'ai', ko: '복사 버튼', en: 'Copy button', hint: '겹친 네모 ⧉ → 누르면 ✓ 복사됨', desc: '누르면 내용을 복사하고 잠깐 ✓ 로 바뀌어 알려 줘요.', when: ['코드 블록과 AI 답'] },
  { id: 'chat-history', drawer: 'ai', ko: '대화 목록', en: 'Chat history sidebar', hint: '왼쪽에 지난 대화 제목들', desc: '지난 대화들을 왼쪽에 제목으로 모아 두고 다시 열어요.', when: ['대화형 AI'] },
  { id: 'tool-call', drawer: 'ai', ko: '도구 사용 표시', en: 'Tool call indicator', aliases: ['검색 중 표시'], hint: '‘웹에서 찾는 중…’ 작은 줄', desc: 'AI가 검색과 계산 같은 도구를 쓰는 중이라고 작은 줄로 알려 줘요. 펼치면 무엇을 했는지 보여요.', when: ['검색하는 AI, 에이전트'], vs: [{ id: 'thinking', diff: '생각 중 표시는 AI 혼자 고민하는 과정이에요.' }] },
  { id: 'smart-reply', drawer: 'ai', ko: '빠른 답장', en: 'Smart reply', aliases: ['추천 답장'], hint: '받은 메시지 아래 ‘좋아요!’ 같은 답 칩', desc: '받은 메시지에 맞는 짧은 답을 칩으로 추천해서 눌러 바로 보내요.', when: ['메신저와 메일'], vs: [{ id: 'suggestion-chips', diff: '추천 질문은 AI에게 물을 말을 추천해요.' }], play: true },

  // 다크 패턴
  { id: 'fake-social-proof', drawer: 'dark', ko: '가짜 사회적 증거', en: 'Fake social proof', hint: '‘지금 23명이 보고 있어요’', desc: '확인할 수 없는 ‘지금 몇 명이 보는 중’ ‘방금 누가 샀어요’로 서두르게 해요.', when: ['쓰지 마세요! 진짜 숫자만'] },
  { id: 'fake-scarcity', drawer: 'dark', ko: '거짓 품절 임박', en: 'Fake scarcity', hint: '늘 ‘2개 남았어요’', desc: '재고가 넉넉한데도 ‘몇 개 안 남았어요’라고 겁을 줘요.', when: ['쓰지 마세요!'], vs: [{ id: 'false-urgency', diff: '거짓 긴급성은 시간으로 겁을 줘요.' }] },
  { id: 'friend-spam', drawer: 'dark', ko: '친구 스팸', en: 'Friend spam', hint: '연락처를 가져가 친구에게 초대 문자', desc: '연락처를 허락받은 김에 내 이름으로 친구들에게 초대를 보내요.', when: ['쓰지 마세요! 보내기 전에 꼭 묻기'] },
  { id: 'misdirection', drawer: 'dark', ko: '시선 돌리기', en: 'Misdirection', hint: '해지 버튼은 작은 회색, 유지는 크게', desc: '원하는 쪽 버튼만 크고 눈에 띄게, 다른 쪽은 작고 흐리게 만들어요.', when: ['쓰지 마세요! 선택지는 같은 무게로'], vs: [{ id: 'button-hierarchy', diff: '버튼 위계는 사용자에게 도움 되는 순서로 써요.' }] },
  { id: 'autoplay-next', drawer: 'dark', ko: '자동 재생 함정', en: 'Autoplay trap', hint: '끝나면 5초 뒤 다음 화가 저절로', desc: '멈출 틈 없이 다음 영상과 다음 화를 저절로 틀어 계속 보게 해요.', when: ['쓰지 마세요! 끄는 설정을 쉽게'] },

  // ─── 주제별 서랍 (0.5.0) ───
  // 가격의 심리
  { id: 'anchoring', drawer: 'price', ko: '앵커링', en: 'Anchoring', aliases: ['기준점 효과'], hint: '비싼 것을 먼저 보여 줘서 나머지가 싸 보임', desc: '처음 본 가격이 기준(닻)이 돼요. 비싼 상품을 먼저 보여 주면 그다음 가격이 싸게 느껴져요.', when: ['요금제와 메뉴판 순서 정하기'], vs: [{ id: 'decoy', diff: '미끼 효과는 일부러 애매한 선택지를 끼워 넣어요.' }] },
  { id: 'decoy', drawer: 'price', ko: '미끼 효과', en: 'Decoy effect', aliases: ['디코이'], hint: '중간 크기가 큰 것과 값이 거의 같음', desc: '살 사람이 거의 없는 애매한 선택지를 끼워 넣어서, 원래 팔고 싶은 것이 이득처럼 보이게 해요.', when: ['요금제와 음료 크기'], vs: [{ id: 'anchoring', diff: '앵커링은 첫 가격을 기준으로 삼게 해요.' }] },
  { id: 'charm-pricing', drawer: 'price', ko: '9 로 끝나는 가격', en: 'Charm pricing', aliases: ['단수 가격'], hint: '10,000원 대신 9,900원', desc: '앞자리가 바뀌기 바로 전 가격(9,900원)으로 정해서 훨씬 싸게 느끼게 해요.', when: ['상품 가격과 구독료'] },
  { id: 'free-shipping-bar', drawer: 'price', ko: '무료배송 문턱', en: 'Free shipping threshold', aliases: ['얼마 더 담으면'], hint: '‘3,000원 더 담으면 무료배송’ 막대', desc: '조금만 더 사면 혜택을 받는다고 막대로 보여 줘서 더 담게 만들어요.', when: ['장바구니'], vs: [{ id: 'progress', diff: '프로그레스 바는 진행 정도를 보여 주는 부품 이름이에요.' }] },
  { id: 'bundle', drawer: 'price', ko: '묶음 할인', en: 'Bundle pricing', aliases: ['세트 할인'], hint: '따로 사면 12,000원 → 세트 9,900원', desc: '여러 개를 묶어 따로 살 때보다 싸게 보여 줘요. 하나만 사려던 사람도 세트를 고르게 돼요.', when: ['세트 상품과 요금제'] },
  { id: 'unit-price', drawer: 'price', ko: '개당 가격', en: 'Unit price', hint: '큰 글씨 총액 아래 ‘개당 1,650원’', desc: '많이 살수록 하나에 얼마인지 따로 보여 줘서 비교를 쉽게 해요.', when: ['대용량과 묶음 상품'] },
  { id: 'annual-toggle', drawer: 'price', ko: '연간 결제 할인', en: 'Annual billing toggle', hint: '월간 | 연간 (2개월 무료) 스위치', desc: '월 결제와 연 결제를 바꾸는 스위치예요. 연간 쪽에 할인 표시를 붙여 길게 쓰게 해요.', when: ['구독 서비스 요금제'] },
  { id: 'free-trial', drawer: 'price', ko: '무료 체험', en: 'Free trial', hint: '‘7일 무료로 써 보기’ 버튼', desc: '처음 며칠을 무료로 써 보게 해요. 끝나기 전에 꼭 알려 줘야 해요.', when: ['구독 서비스 시작'], vs: [{ id: 'forced-continuity', diff: '몰래 자동 결제는 알리지 않고 결제해요.' }] },

  // 리서치 방법
  { id: 'user-interview', drawer: 'research', ko: '사용자 인터뷰', en: 'User interview', hint: '사용자와 1:1로 마주 앉아 묻기', desc: '사용자를 한 명씩 만나 왜 그렇게 쓰는지 깊게 물어봐요.', when: ['문제를 처음 찾을 때'], vs: [{ id: 'survey', diff: '설문조사는 많은 사람에게 같은 질문을 던져요.' }] },
  { id: 'usability-test', drawer: 'research', ko: '사용성 테스트', en: 'Usability test', hint: '과제를 주고 쓰는 모습을 지켜보기', desc: '“소금빵을 장바구니에 담아 보세요” 같은 과제를 주고 어디서 막히는지 지켜봐요.', when: ['화면을 만든 뒤 확인할 때'] },
  { id: 'ab-test', drawer: 'research', ko: 'A/B 테스트', en: 'A/B test', hint: 'A안 · B안을 반씩 보여 주고 숫자 비교', desc: '두 가지 화면을 사람들에게 나눠 보여 주고 어느 쪽이 더 많이 눌렸는지 비교해요.', when: ['버튼 문구와 색 정하기'] },
  { id: 'survey', drawer: 'research', ko: '설문조사', en: 'Survey', hint: '여러 사람에게 같은 질문지', desc: '많은 사람에게 같은 질문을 보내 생각을 숫자로 모아요.', when: ['만족도, 선호 조사'], vs: [{ id: 'user-interview', diff: '인터뷰는 적은 사람에게 깊게 물어요.' }] },
  { id: 'card-sorting', drawer: 'research', ko: '카드 소팅', en: 'Card sorting', hint: '메뉴 이름 카드를 사람들이 직접 묶기', desc: '메뉴 이름을 카드로 나눠 주고 사람들이 직접 묶게 해서 메뉴 구조를 정해요.', when: ['메뉴와 분류 정하기'] },
  { id: 'persona', drawer: 'research', ko: '페르소나', en: 'Persona', hint: '사진 · 이름 · 목표가 적힌 가상의 사용자', desc: '조사한 내용을 바탕으로 만든 대표 사용자 한 명이에요. 이름, 목표, 불편을 적어 둬요.', when: ['팀이 같은 사용자를 떠올리게'] },
  { id: 'journey-map', drawer: 'research', ko: '고객 여정 지도', en: 'Customer journey map', hint: '단계별로 기분이 오르내리는 선', desc: '서비스를 알게 되고 쓰고 떠날 때까지 단계별 행동과 기분을 한 장에 그려요.', when: ['불편한 단계 찾기'] },
  { id: 'heatmap-research', drawer: 'research', ko: '히트맵 분석', en: 'Heatmap analysis', hint: '많이 누른 곳이 빨갛게 표시된 화면', desc: '사람들이 어디를 많이 누르고 어디까지 내렸는지 색으로 보여 줘요.', when: ['첫 화면 개선'] },
  { id: 'five-second-test', drawer: 'research', ko: '5초 테스트', en: '5-second test', hint: '5초만 보여 주고 무엇이 기억나는지', desc: '화면을 5초만 보여 주고 무엇을 하는 곳인지 기억나는지 물어봐요.', when: ['첫인상과 핵심 문구 확인'] },

  // 빈 화면
  { id: 'first-use-empty', play: true, drawer: 'empty', ko: '첫 사용 빈 화면', en: 'First-use empty state', hint: '아직 아무것도 없어요 + 첫 행동 버튼', desc: '처음이라 아무것도 없을 때 무엇부터 하면 되는지 버튼으로 이끌어요.', when: ['첫 가입 직후'], vs: [{ id: 'empty-state', diff: '빈 화면은 이런 화면 전체를 부르는 이름이에요.' }] },
  { id: 'no-results', play: true, drawer: 'empty', ko: '검색 결과 없음', en: 'No results', hint: '돋보기 + ‘결과가 없어요’ + 다른 말 추천', desc: '찾는 것이 없을 때 이유를 알려 주고 다른 검색어나 필터 풀기를 권해요.', when: ['검색과 필터 결과 0개'] },
  { id: 'all-done-empty', drawer: 'empty', ko: '다 끝낸 빈 화면', en: 'All caught up', aliases: ['인박스 제로'], hint: '할 일을 다 해서 비었어요 + 칭찬', desc: '할 일과 알림을 모두 처리해서 빈 상태예요. 잘했다고 축하해 줘요.', when: ['알림함과 할 일 앱'] },
  { id: 'no-access', drawer: 'empty', ko: '권한 없음 화면', en: 'No access state', hint: '자물쇠 + ‘볼 수 있는 권한이 없어요’', desc: '볼 권한이 없을 때 이유와 권한을 요청하는 방법을 알려 줘요.', when: ['회사와 팀 도구'] },

  // 인디케이터
  { id: 'page-dots', drawer: 'indicator', ko: '페이지 인디케이터', en: 'Page indicator (dots)', aliases: ['점 표시'], hint: '아래 ● ○ ○ 점으로 몇 번째 장인지', desc: '옆으로 넘기는 화면에서 지금 몇 번째인지 점으로 알려 줘요.', when: ['캐러셀과 온보딩'] },
  { id: 'reading-progress', drawer: 'indicator', ko: '읽기 진행 바', en: 'Reading progress', aliases: ['스크롤 인디케이터'], hint: '맨 위 얇은 선이 읽은 만큼 차오름', desc: '글을 내리는 만큼 위쪽 선이 차올라 얼마나 읽었는지 보여 줘요.', when: ['긴 글과 기사'] },
  { id: 'unread-dot', play: true, drawer: 'indicator', ko: '안 읽음 점', en: 'Unread dot', hint: '목록 왼쪽 파란 점', desc: '아직 읽지 않은 항목 옆에 작은 점을 찍어요. 읽으면 사라져요.', when: ['메일과 메시지 목록'], vs: [{ id: 'badge', diff: '뱃지는 아이콘 위에서 개수를 알려요.' }] },
  { id: 'carousel-arrows', drawer: 'indicator', ko: '넘김 화살표', en: 'Pager arrows', hint: '양옆에 떠 있는 ‹ › 동그란 버튼', desc: '옆으로 넘기는 판 양쪽에서 앞뒤로 넘길 수 있다고 알려 줘요.', when: ['캐러셀과 사진 보기'] },

  // 별점
  { id: 'half-star', drawer: 'rating', ko: '반 별점', en: 'Half-star rating', hint: '★★★★⯪ 별 반쪽까지', desc: '별을 반 개 단위로 보여 줘서 4.5점 같은 점수를 정확히 나타내요.', when: ['리뷰 평균 점수'] },
  { id: 'rating-breakdown', drawer: 'rating', ko: '별점 분포', en: 'Rating breakdown', hint: '5점 ▇▇▇▇ 4점 ▇▇ … 막대', desc: '몇 점을 몇 명이 줬는지 막대로 보여 줘요. 평균만 볼 때보다 믿음이 가요.', when: ['상품 리뷰 위쪽'] },
  { id: 'emoji-rating', drawer: 'rating', ko: '이모지 평가', en: 'Emoji rating', hint: '😡 😐 😊 😍 얼굴 고르기', desc: '숫자 대신 표정으로 기분을 고르게 해요. 빠르게 답할 수 있어요.', when: ['만족도 한 번 묻기'] },
  { id: 'nps', drawer: 'rating', ko: 'NPS 점수', en: 'Net Promoter Score', aliases: ['추천 점수'], hint: '0 부터 10 까지 숫자 버튼 한 줄', desc: '“친구에게 추천할 만한가요?”를 0~10점으로 물어요. 서비스 만족도를 재는 대표 질문이에요.', when: ['서비스 만족도 조사'] },

  // 완료 표시
  { id: 'check-animation', play: true, drawer: 'done', ko: '체크 애니메이션', en: 'Animated checkmark', hint: '동그라미가 그려지고 ✓ 가 쓱 그어짐', desc: '체크 표시가 선을 그리듯 나타나며 끝났다는 걸 기분 좋게 알려 줘요.', when: ['결제와 저장 완료'] },
  { id: 'confetti', drawer: 'done', ko: '컨페티', en: 'Confetti', aliases: ['꽃가루'], hint: '알록달록 종이 조각이 터짐', desc: '큰 일을 해냈을 때 종이 꽃가루를 터뜨려 축하해요. 자주 쓰면 효과가 줄어요.', when: ['첫 주문과 목표 달성'] },
  { id: 'checklist-progress', drawer: 'done', ko: '할 일 체크리스트', en: 'Setup checklist', hint: '✓ ✓ ○ 3개 중 2개 완료', desc: '해야 할 일 목록에 체크가 쌓이며 얼마나 끝냈는지 보여 줘요.', when: ['가입 후 설정 안내'] },
  { id: 'autosave', play: true, drawer: 'done', ko: '자동 저장 표시', en: 'Autosave indicator', hint: '구석에 ‘저장 중…’ → ‘저장됨 ✓’', desc: '따로 저장 버튼 없이 저절로 저장됐다고 작게 알려 줘요.', when: ['글쓰기와 문서 도구'] },
  { id: 'receipt', play: true, drawer: 'done', ko: '영수증 화면', en: 'Receipt', hint: '지그재그 아래 끝, 품목 · 합계', desc: '결제가 끝난 뒤 무엇을 얼마에 샀는지 영수증처럼 정리해 보여 줘요.', when: ['주문과 송금 완료'], vs: [{ id: 'success-state', diff: '완료 화면은 끝났다는 큰 표시가 주인공이에요.' }] },

  // 공유
  { id: 'share-sheet', drawer: 'share', ko: '공유 시트', en: 'Share sheet', hint: '아래에서 올라오는 앱 아이콘 줄', desc: '공유를 누르면 아래에서 올라와 보낼 앱과 사람을 고르게 해요.', when: ['모바일 공유하기'], vs: [{ id: 'bottom-sheet', diff: '바텀시트는 아래에서 올라오는 판 전체의 이름이에요.' }] },
  { id: 'copy-link', play: true, drawer: 'share', ko: '링크 복사', en: 'Copy link', hint: '주소 칸 옆 ‘복사’ → ‘복사됐어요’', desc: '주소를 한 번에 복사해요. 누른 뒤 복사됐다고 꼭 알려 줘요.', when: ['공유와 초대'] },
  { id: 'qr-share', drawer: 'share', ko: 'QR 코드 공유', en: 'QR code', hint: '네모 점 무늬를 카메라로 찍기', desc: '휴대폰 카메라로 찍으면 바로 열리는 네모 무늬예요.', when: ['전시, 매장, 컴퓨터 → 휴대폰'] },
  { id: 'social-share', drawer: 'share', ko: 'SNS 공유 버튼', en: 'Social share buttons', hint: '카카오톡 · X · 링크 동그란 아이콘 줄', desc: '자주 쓰는 SNS로 바로 보내는 아이콘 줄이에요.', when: ['이벤트와 글 공유'] },

  // 화면 전환
  { id: 'fade-transition', drawer: 'transition', ko: '페이드', en: 'Fade (cross-dissolve)', hint: '앞 화면이 흐려지며 다음 화면이 떠오름', desc: '앞 화면이 서서히 사라지며 다음 화면이 겹쳐 나타나요. 가장 조용한 전환이에요.', when: ['탭 전환과 같은 높이의 화면'] },
  { id: 'slide-push', drawer: 'transition', ko: '슬라이드', en: 'Push (slide)', hint: '새 화면이 오른쪽에서 밀고 들어옴', desc: '새 화면이 옆에서 밀고 들어와 앞 화면을 밀어내요. 더 깊이 들어간다는 느낌이에요.', when: ['목록 → 상세 (앱)'] },
  { id: 'cover-up', drawer: 'transition', ko: '아래에서 덮기', en: 'Modal cover', hint: '새 화면이 아래에서 올라와 덮음', desc: '새 화면이 아래에서 올라와 덮어요. 하던 일과 따로인 일을 잠깐 할 때 써요.', when: ['글쓰기와 결제 화면 열기'] },
  { id: 'zoom-transition', drawer: 'transition', ko: '줌', en: 'Zoom transition', hint: '누른 곳에서 화면이 커지며 열림', desc: '누른 아이콘과 카드 자리에서 새 화면이 커지며 열리고, 닫으면 그 자리로 줄어들어요.', when: ['앱 열기와 사진 열기'], vs: [{ id: 'shared-element', diff: '공유 요소 전환은 사진 같은 한 요소가 이어져요.' }] },
  { id: 'flip-transition', drawer: 'transition', ko: '뒤집기', en: 'Flip', hint: '카드가 휙 뒤집혀 뒷면이 보임', desc: '카드가 뒤집히며 뒷면의 다른 정보를 보여 줘요.', when: ['카드 앞뒤와 단어장'] },

  // 텍스트 등장
  { id: 'typewriter', drawer: 'text-motion', ko: '타자기 효과', en: 'Typewriter', hint: '글자가 한 자씩 타닥타닥 써짐', desc: '글자가 한 자씩 써지며 커서가 따라와요.', when: ['첫 화면 문구'], vs: [{ id: 'streaming', diff: '스트리밍 응답은 AI 답이 실제로 만들어지는 대로 나와요.' }] },
  { id: 'stagger-text', drawer: 'text-motion', ko: '한 단어씩 떠오르기', en: 'Staggered words', hint: '단어가 차례로 아래에서 쏙쏙', desc: '단어와 줄이 조금씩 차이를 두고 아래에서 떠오르며 나타나요.', when: ['제목과 소개 문구'] },
  { id: 'count-up', play: true, drawer: 'text-motion', ko: '숫자 올라가기', en: 'Count up', hint: '0 → 12,345 로 숫자가 빠르게 올라감', desc: '숫자가 0부터 목표까지 빠르게 올라가며 크기를 느끼게 해요.', when: ['실적과 통계 강조'] },
  { id: 'blur-in-text', drawer: 'text-motion', ko: '흐림에서 또렷하게', en: 'Blur in', hint: '뿌연 글자가 또렷해짐', desc: '흐린 글자가 점점 또렷해지며 나타나요.', when: ['감성적인 소개 문구'] },
  { id: 'word-rotate', drawer: 'text-motion', ko: '단어 바뀌기', en: 'Rotating words', hint: '‘빵을 / 케이크를 / 쿠키를 굽다’ 한 단어만 바뀜', desc: '문장 속 한 단어만 위아래로 바뀌며 여러 뜻을 보여 줘요.', when: ['첫 화면 문구'] },
  { id: 'scramble-text', drawer: 'text-motion', ko: '스크램블', en: 'Text scramble', hint: '%#@ 같은 글자가 섞이다가 진짜 글자로', desc: '아무 글자가 마구 바뀌다가 진짜 글자로 맞춰져요. 기술적인 느낌을 줘요.', when: ['테크와 게임 화면'] },

  // 버튼 상태
  { id: 'btn-pressed', drawer: 'button-state', ko: '눌림 상태', en: 'Pressed state', aliases: ['액티브'], hint: '누르는 순간 살짝 작아지고 진해짐', desc: '누르고 있는 동안 살짝 작아지거나 진해져서 눌렸다는 걸 손끝에 알려 줘요.', when: ['모든 버튼'], vs: [{ id: 'hover', diff: '호버는 올리기만 했을 때예요.' }] },
  { id: 'focus-ring', drawer: 'button-state', ko: '포커스 링', en: 'Focus ring', aliases: ['포커스 표시'], hint: 'Tab 키로 왔을 때 버튼 둘레의 굵은 테두리', desc: '키보드로 이동했을 때 지금 어디에 있는지 테두리로 보여 줘요. 지우면 안 돼요.', when: ['모든 누를 수 있는 것 (접근성)'] },
  { id: 'disabled', play: true, drawer: 'button-state', ko: '비활성 상태', en: 'Disabled state', hint: '흐릿한 회색이라 누를 수 없는 버튼', desc: '지금은 누를 수 없는 버튼을 흐리게 보여 줘요. 왜 안 되는지도 알려 주면 좋아요.', when: ['필수 입력 전 다음 버튼'] },
  { id: 'loading-button', play: true, drawer: 'button-state', ko: '로딩 버튼', en: 'Loading button', hint: '버튼 글자 자리에 스피너가 돎', desc: '누른 뒤 처리하는 동안 버튼 안에서 스피너가 돌고, 두 번 누르지 못하게 막아요.', when: ['결제, 저장, 전송'], vs: [{ id: 'spinner', diff: '스피너는 도는 표시 그 자체의 이름이에요.' }] },
  { id: 'selected-state', drawer: 'button-state', ko: '선택됨 상태', en: 'Selected (toggled) state', hint: '눌러 둔 버튼이 색이 찬 채로 남음', desc: '켜 둔 버튼은 색이 찬 채로 남아 지금 선택돼 있다는 걸 보여 줘요.', when: ['필터와 보기 방식과 좋아요'] },

  // 앱 첫 화면
  { id: 'walkthrough', drawer: 'onboarding', ko: '온보딩 슬라이드', en: 'Onboarding walkthrough', aliases: ['튜토리얼 화면'], hint: '그림 + 한 줄 설명을 옆으로 넘기는 3장', desc: '앱을 처음 켜면 주요 기능을 그림과 한 줄로 몇 장 넘겨 보여 줘요.', when: ['앱 첫 실행'], vs: [{ id: 'coachmark', diff: '코치마크는 실제 화면 위에서 짚어 줘요.' }] },
  { id: 'interest-picker', drawer: 'onboarding', ko: '관심사 고르기', en: 'Interest picker', hint: '좋아하는 것 칩을 3개 이상 고르기', desc: '처음에 좋아하는 주제를 고르게 해서 바로 맞춤 화면을 보여 줘요.', when: ['콘텐츠와 쇼핑 앱 첫 실행'] },
  { id: 'skip-button', drawer: 'onboarding', ko: '건너뛰기', en: 'Skip button', hint: '오른쪽 위 작은 ‘건너뛰기’', desc: '온보딩을 다 보지 않아도 되게 언제든 넘어갈 수 있는 버튼이에요.', when: ['온보딩, 광고, 안내'] },
  { id: 'signup-wall', drawer: 'onboarding', ko: '가입 유도 화면', en: 'Sign-up prompt', aliases: ['로그인 벽'], hint: '‘3초 만에 시작하기’ 큰 버튼과 둘러보기', desc: '가입과 로그인을 권하는 화면이에요. ‘먼저 둘러보기’를 함께 두면 떠나는 사람이 줄어요.', when: ['앱 첫 실행과 기능 잠금'] },

  // 날짜 고르기
  { id: 'date-range', drawer: 'date', ko: '기간 선택', en: 'Date range picker', hint: '달력에서 시작일 ~ 끝일을 띠로 칠함', desc: '달력에서 시작 날짜와 끝 날짜를 눌러 사이를 띠로 칠해요.', when: ['숙소 예약과 조회 기간'], vs: [{ id: 'date-picker', diff: '데이트 피커는 날짜 하나를 골라요.' }], play: true },
  { id: 'wheel-picker', drawer: 'date', ko: '휠 피커', en: 'Wheel picker', aliases: ['드럼 피커'], hint: '위아래로 돌리는 원통 숫자', desc: '원통처럼 위아래로 굴려 날짜와 시간을 골라요. 휴대폰에서 많이 써요.', when: ['생일과 알람 시간'] },
  { id: 'quick-dates', play: true, drawer: 'date', ko: '빠른 기간 칩', en: 'Preset ranges', hint: '오늘 · 7일 · 1개월 · 3개월 칩', desc: '자주 쓰는 기간을 칩으로 두어 달력을 열지 않고 바로 고르게 해요.', when: ['거래 내역과 통계 조회'] },
  { id: 'birthday-input', drawer: 'date', ko: '생년월일 입력', en: 'Birthday input', hint: '년 · 월 · 일 칸 세 개, 또는 숫자 8자리', desc: '먼 날짜는 달력보다 숫자로 바로 적는 게 빨라요. 8자리나 칸 세 개로 받아요.', when: ['회원가입'] },
  { id: 'relative-time', play: true, drawer: 'date', ko: '상대 시간', en: 'Relative time', hint: '‘3분 전’ ‘어제’', desc: '정확한 날짜 대신 지금부터 얼마나 지났는지로 보여 줘요. 올리면 정확한 시간이 나와요.', when: ['댓글, 알림, 피드'] },

  // 목록 보여 주기
  { id: 'grid-view', drawer: 'list-view', ko: '그리드 보기', en: 'Grid view', hint: '사진이 바둑판처럼 같은 크기로', desc: '같은 크기 칸에 사진 위주로 늘어놔요. 생김새로 고를 때 좋아요.', when: ['상품과 사진'], vs: [{ id: 'list-item', diff: '리스트는 한 줄에 하나씩 글 위주로 보여 줘요.' }] },
  { id: 'view-toggle', drawer: 'list-view', ko: '보기 전환', en: 'View toggle', hint: '☰ | ▦ 리스트 · 그리드 바꾸기 버튼', desc: '같은 목록을 리스트와 그리드로 바꿔 볼 수 있게 해요.', when: ['파일과 상품 목록'] },
  { id: 'grouped-list', play: true, drawer: 'list-view', ko: '묶음 목록', en: 'Grouped list', aliases: ['섹션 헤더'], hint: '‘오늘’ ‘어제’ 머리줄 아래 항목들', desc: '날짜와 종류별 머리줄을 달아 목록을 덩어리로 나눠요. 내려도 머리줄이 위에 붙기도 해요.', when: ['거래 내역과 연락처'] },
  { id: 'feed', play: true, drawer: 'list-view', ko: '피드', en: 'Feed', hint: '글 · 사진이 끝없이 세로로 이어짐', desc: '여러 사람의 글과 사진을 시간이나 추천 순으로 세로로 끝없이 이어 보여 줘요.', when: ['SNS, 커뮤니티'] },

  // 그래프
  { id: 'bar-chart', drawer: 'chart', ko: '막대그래프', en: 'Bar chart', hint: '높이가 다른 막대들', desc: '항목끼리 크기를 비교할 때 막대 높이로 보여 줘요.', when: ['요일별과 상품별 비교'], vs: [{ id: 'line-chart', diff: '선 그래프는 흐름(변화)을 보여 줘요.' }] },
  { id: 'line-chart', drawer: 'chart', ko: '선 그래프', en: 'Line chart', hint: '점을 이은 오르내리는 선', desc: '시간에 따라 숫자가 어떻게 변했는지 선으로 보여 줘요.', when: ['매출 추이, 기온'] },
  { id: 'area-chart', drawer: 'chart', ko: '영역 그래프', en: 'Area chart', hint: '선 아래가 색으로 칠해진 그래프', desc: '선 그래프 아래를 칠해 양의 크기를 더 느끼게 해요.', when: ['누적 사용량'] },
  { id: 'pie-chart', drawer: 'chart', ko: '원그래프', en: 'Pie chart', hint: '피자처럼 나뉜 동그라미', desc: '전체 중 각자 몇 퍼센트인지 피자 조각처럼 보여 줘요. 조각은 5개 이하가 좋아요.', when: ['비율과 구성'], vs: [{ id: 'donut-chart', diff: '도넛은 가운데가 비어 숫자를 넣을 수 있어요.' }] },
  { id: 'donut-chart', play: true, drawer: 'chart', ko: '도넛 그래프', en: 'Donut chart', hint: '가운데가 빈 원그래프 + 큰 숫자', desc: '가운데가 빈 원그래프예요. 가운데에 합계를 크게 적어요.', when: ['지출 분류와 저장 공간'] },
  { id: 'sparkline', drawer: 'chart', ko: '스파크라인', en: 'Sparkline', hint: '숫자 옆 축 없는 아주 작은 선', desc: '축과 눈금 없이 숫자 옆에 흐름만 작게 그린 선이에요.', when: ['표와 지표 카드 안'] },
  { id: 'gauge', drawer: 'chart', ko: '게이지', en: 'Gauge', aliases: ['계기판'], hint: '반원 바늘이 가리키는 점수', desc: '자동차 계기판처럼 반원 위 위치로 지금 값이 어느 정도인지 보여 줘요.', when: ['신용 점수와 속도'] },
  { id: 'heatmap-chart', drawer: 'chart', ko: '히트맵', en: 'Heatmap', aliases: ['잔디'], hint: '진하기가 다른 네모 칸 달력', desc: '칸의 색 진하기로 많고 적음을 보여 줘요. 날마다 기록을 칸으로 채우기도 해요.', when: ['활동 기록과 시간대별 분석'] },
  { id: 'radar-chart', drawer: 'chart', ko: '방사형 그래프', en: 'Radar chart', aliases: ['레이더 차트'], hint: '거미줄 위 다각형', desc: '여러 능력을 거미줄 위 다각형으로 그려 한눈에 비교해요.', when: ['능력치와 제품 비교'] },

  // 글자 스타일
  { id: 'serif', drawer: 'type', ko: '세리프 (명조)', en: 'Serif', hint: '획 끝에 삐침이 있는 글꼴', desc: '획 끝에 작은 삐침(세리프)이 있는 글꼴이에요. 우아하고 책 같은 느낌이에요.', when: ['긴 글과 고급 브랜드'], vs: [{ id: 'sans-serif', diff: '산세리프는 삐침이 없어요.' }] },
  { id: 'sans-serif', drawer: 'type', ko: '산세리프 (고딕)', en: 'Sans-serif', hint: '삐침 없이 반듯한 글꼴', desc: '삐침 없이 굵기가 고른 글꼴이에요. 화면에서 또렷해서 가장 많이 써요.', when: ['앱과 웹 화면 대부분'] },
  { id: 'monospace', drawer: 'type', ko: '고정폭 글꼴', en: 'Monospace', aliases: ['코딩 글꼴'], hint: '모든 글자 너비가 같음', desc: 'i 와 m 의 너비가 같은 글꼴이에요. 코드와 숫자를 줄 맞춰 보여 줄 때 좋아요.', when: ['코드와 영수증 숫자'] },
  { id: 'display-font', drawer: 'type', ko: '디스플레이 글꼴', en: 'Display typeface', hint: '제목용으로 크고 개성 있는 글꼴', desc: '크게 쓸 때를 위해 만든 개성 있는 글꼴이에요. 본문에 쓰면 읽기 어려워요.', when: ['포스터와 큰 제목'] },
  { id: 'type-scale', drawer: 'type', ko: '타입 스케일', en: 'Type scale', aliases: ['글자 크기 단계'], hint: '제목 · 부제 · 본문 · 캡션 크기 계단', desc: '제목부터 캡션까지 글자 크기를 정해 둔 계단이에요. 화면 전체가 정돈돼 보여요.', when: ['디자인 시스템'] },
  { id: 'font-weight', drawer: 'type', ko: '글자 굵기', en: 'Font weight', aliases: ['웨이트'], hint: 'Light · Regular · Bold 굵기 차이', desc: '같은 글꼴의 굵기 단계예요. 굵기만 바꿔도 중요한 것을 구분할 수 있어요.', when: ['강조와 위계'] },
  { id: 'letter-spacing', drawer: 'type', ko: '자간', en: 'Letter spacing (tracking)', hint: '글자 사이 간격', desc: '글자와 글자 사이 간격이에요. 큰 제목은 좁게, 작은 대문자는 넓게 써요.', when: ['제목과 라벨 다듬기'], vs: [{ id: 'line-height', diff: '행간은 줄과 줄 사이예요.' }] },
  { id: 'line-height', drawer: 'type', ko: '행간', en: 'Line height (leading)', hint: '줄과 줄 사이 간격', desc: '줄과 줄 사이 높이예요. 본문은 글자 크기의 1.5배 정도가 읽기 편해요.', when: ['긴 글과 설명문'], vs: [{ id: 'letter-spacing', diff: '자간은 글자 사이예요.' }] },
  { id: 'caption', drawer: 'type', ko: '캡션', en: 'Caption', hint: '사진 아래 작은 회색 설명', desc: '사진과 표 아래 붙는 작은 설명 글이에요.', when: ['사진 설명과 출처'] },

  // 검색 화면
  { id: 'recent-searches', play: true, drawer: 'search-screen', ko: '최근 검색어', en: 'Recent searches', hint: '검색창을 누르면 지난 검색어 + X', desc: '검색창을 누르면 내가 전에 찾은 말이 떠요. 하나씩 지울 수 있어요.', when: ['검색 화면 시작'], vs: [{ id: 'trending-keywords', diff: '인기 검색어는 다른 사람들이 많이 찾은 말이에요.' }] },
  { id: 'trending-keywords', play: true, drawer: 'search-screen', ko: '인기 검색어', en: 'Trending searches', aliases: ['실시간 검색어'], hint: '1 2 3 순위가 붙은 검색어', desc: '지금 많이 찾는 말을 순위로 보여 줘요. 무엇을 찾을지 모를 때 도움이 돼요.', when: ['쇼핑과 포털 검색'] },
  { id: 'filter-panel', drawer: 'search-screen', ko: '필터', en: 'Filter panel (facets)', aliases: ['패싯'], hint: '가격 · 색 · 브랜드 체크 목록', desc: '결과를 조건으로 좁히는 묶음이에요. 고른 조건은 위에 칩으로 보여 줘요.', when: ['쇼핑 검색 결과'], vs: [{ id: 'sort-menu', diff: '정렬은 순서만 바꾸고 개수는 그대로예요.' }] },
  { id: 'sort-menu', play: true, drawer: 'search-screen', ko: '정렬', en: 'Sort menu', hint: '‘추천순 ▾’ 누르면 낮은 가격순 · 최신순', desc: '결과의 순서를 바꿔요. 지금 어떤 순서인지 늘 보여 줘야 해요.', when: ['검색 결과와 목록'] },
  { id: 'search-highlight', play: true, drawer: 'search-screen', ko: '검색어 강조', en: 'Match highlight', hint: '결과 안에서 찾은 말만 진하게 · 형광펜', desc: '결과 속에서 찾은 말을 진하게 칠해 왜 나왔는지 바로 보이게 해요.', when: ['검색 결과와 자동완성'] },
  { id: 'search-scope', drawer: 'search-screen', ko: '검색 범위 탭', en: 'Scoped search', hint: '결과 위 ‘전체 · 상품 · 리뷰 · 매장’ 탭', desc: '검색 결과를 종류별 탭으로 나눠 원하는 것만 보게 해요.', when: ['통합 검색'] },

  // 권한 묻기
  { id: 'pre-permission', drawer: 'permission', ko: '사전 안내 화면', en: 'Pre-permission prompt', aliases: ['프라이밍'], hint: '진짜 권한 창 전에 ‘왜 필요한지’ 먼저', desc: '휴대폰의 진짜 권한 창을 띄우기 전에, 왜 필요한지 우리 화면으로 먼저 설명해요. 허용이 늘어요.', when: ['위치, 알림, 카메라'], vs: [{ id: 'system-permission', diff: '시스템 권한 창은 휴대폰이 띄우는 진짜 창이에요.' }] },
  { id: 'system-permission', drawer: 'permission', ko: '시스템 권한 창', en: 'System permission dialog', hint: '휴대폰이 띄우는 회색 ‘허용 / 허용 안 함’', desc: '휴대폰 운영체제가 직접 띄우는 창이에요. 앱이 모양을 바꿀 수 없고, 거절하면 다시 띄우기 어려워요.', when: ['권한이 처음 필요할 때'] },
  { id: 'denied-guide', drawer: 'permission', ko: '거절 후 설정 안내', en: 'Permission denied guide', hint: '‘설정에서 켜 주세요’ + 설정 열기 버튼', desc: '권한을 거절한 뒤 기능을 쓰려 하면 설정에서 켜는 방법을 알려 줘요.', when: ['카메라와 위치를 거절했을 때'] },
  { id: 'notification-optin', drawer: 'permission', ko: '알림 허용 요청', en: 'Notification opt-in', hint: '종 그림 + ‘배송 소식을 받아 볼까요?’', desc: '어떤 알림을 받게 되는지 먼저 보여 주고 알림을 켜 달라고 해요.', when: ['주문 직후처럼 알림이 필요한 순간'] },
  { id: 'photo-access', drawer: 'permission', ko: '사진 접근 범위', en: 'Limited photo access', hint: '‘사진 선택’ · ‘모든 사진 허용’', desc: '사진첩 전체 대신 고른 사진만 보여 줄 수 있게 해요. 개인정보를 덜 내줘요.', when: ['프로필 사진과 첨부'] },

  // 스크롤 움직임
  { id: 'hide-on-scroll', drawer: 'scroll', ko: '내리면 숨는 헤더', en: 'Hide on scroll', hint: '내리면 위 바가 숨고, 올리면 다시 나옴', desc: '내릴 때는 위쪽 바를 숨겨 화면을 넓게 쓰고, 올리면 바로 다시 보여 줘요.', when: ['긴 글과 피드'], vs: [{ id: 'sticky-header', diff: '스티키 헤더는 늘 붙어 있어요.' }] },
  { id: 'scrollytelling', drawer: 'scroll', ko: '스크롤리텔링', en: 'Scrollytelling', aliases: ['스크롤 연동 애니메이션'], hint: '내리는 만큼 그림이 바뀌며 이야기가 진행', desc: '스크롤 위치에 맞춰 그림과 숫자가 바뀌며 이야기를 들려줘요.', when: ['기획 기사와 제품 소개'] },
  { id: 'horizontal-scroll', drawer: 'scroll', ko: '가로 스크롤 구역', en: 'Horizontal scroll section', hint: '세로로 내리는데 그 구역만 옆으로 지나감', desc: '세로 페이지 중간에서 한 구역이 옆으로 넘어가며 보여 줘요.', when: ['작품과 제품 소개'] },
  { id: 'back-to-top', drawer: 'scroll', ko: '맨 위로 버튼', en: 'Back to top', aliases: ['TOP 버튼'], hint: '내리면 나타나는 ↑ 버튼', desc: '많이 내렸을 때 나타나 한 번에 맨 위로 올려 줘요.', when: ['긴 목록과 쇼핑몰'], vs: [{ id: 'fab', diff: '플로팅 버튼은 가장 중요한 행동 하나를 맡아요.' }] },

  // 화면 배치
  { id: 'f-pattern', drawer: 'layout', ko: 'F 패턴', en: 'F-pattern', hint: '눈이 위 → 왼쪽 아래로 F 모양으로 훑음', desc: '글이 많은 화면에서 사람들이 위쪽 줄과 왼쪽을 F 모양으로 훑어 읽어요. 중요한 말은 왼쪽 위에 둬요.', when: ['글 많은 화면, 검색 결과'], vs: [{ id: 'z-pattern', diff: 'Z 패턴은 글이 적은 화면의 시선이에요.' }] },
  { id: 'z-pattern', drawer: 'layout', ko: 'Z 패턴', en: 'Z-pattern', hint: '로고 → 메뉴 → 대각선 → 버튼', desc: '글이 적은 화면에서 눈이 Z 모양으로 움직여요. 끝점(오른쪽 아래)에 버튼을 둬요.', when: ['첫 화면, 광고'] },
  { id: 'grid-system', drawer: 'layout', ko: '그리드 시스템', en: 'Grid system', aliases: ['12단 그리드'], hint: '화면을 12개 세로 칸으로 나눈 바탕', desc: '화면을 같은 너비 칸(보통 12칸)으로 나눠 그 위에 맞춰 놓아요. 정돈돼 보여요.', when: ['웹 화면 설계'] },
  { id: 'holy-grail', drawer: 'layout', ko: '홀리 그레일', en: 'Holy grail layout', hint: '위 헤더 · 왼쪽 메뉴 · 가운데 본문 · 오른쪽 · 아래 푸터', desc: '헤더와 양옆 기둥, 본문, 푸터로 나뉜 가장 기본적인 웹 배치예요.', when: ['포털과 관리자 화면'] },
  { id: 'sidebar-layout', drawer: 'layout', ko: '사이드바 배치', en: 'Sidebar layout', hint: '왼쪽에 고정된 메뉴 + 오른쪽 넓은 본문', desc: '한쪽에 메뉴 기둥을 고정하고 나머지를 본문으로 써요. 지금 이 사이트 배치예요!', when: ['업무 도구와 대시보드'] },
  { id: 'split-screen', drawer: 'layout', ko: '반반 화면', en: 'Split screen', hint: '왼쪽 큰 사진 | 오른쪽 글 · 양식', desc: '화면을 반으로 나눠 한쪽엔 그림, 한쪽엔 글과 양식을 둬요.', when: ['로그인과 소개 화면'], vs: [{ id: 'master-detail', diff: '목록-상세는 고른 것을 옆에 보여 주는 구조예요.' }] },
  { id: 'single-column', drawer: 'layout', ko: '한 단 배치', en: 'Single column', hint: '가운데 좁은 기둥 하나에 글만', desc: '가운데 한 줄 기둥에 차례대로 쌓아요. 읽기 편하고 휴대폰에서도 그대로예요.', when: ['블로그와 결제 양식'] },
  { id: 'card-grid', drawer: 'layout', ko: '카드 그리드', en: 'Card grid', hint: '같은 카드가 바둑판으로 반복', desc: '같은 모양 카드를 바둑판처럼 반복해서 늘어놓아요.', when: ['상품과 글 목록'], vs: [{ id: 'bento-grid', diff: '벤토 그리드는 칸 크기가 서로 달라요.' }] },
  { id: 'responsive', drawer: 'layout', ko: '반응형', en: 'Responsive layout', aliases: ['브레이크포인트'], hint: 'PC 3칸 → 태블릿 2칸 → 휴대폰 1칸', desc: '화면 너비에 따라 칸 수와 배치가 저절로 바뀌어요. 바뀌는 너비를 브레이크포인트라 해요.', when: ['모든 웹사이트'] },

  // ─── UI 부품 더하기 (0.5.0 개편) ───
  { id: 'popconfirm', drawer: 'feedback', ko: '팝 확인', en: 'Popconfirm', aliases: ['인라인 확인'], hint: '버튼 바로 옆에 작게 뜨는 ‘지울까요?’', desc: '누른 버튼 바로 옆에 작은 말풍선으로 한 번 더 확인해요. 화면 전체를 막지 않아요.', when: ['목록에서 한 줄 지우기'], vs: [{ id: 'alert', diff: '얼럿은 화면 가운데 뜨고 뒤를 막아요.' }] },
  { id: 'loading-overlay', drawer: 'loading', ko: '로딩 오버레이', en: 'Loading overlay', hint: '내용 위를 반투명하게 덮고 가운데 스피너', desc: '이미 보이는 내용 위를 반투명하게 덮고 처리 중이라고 알려요. 그동안 누를 수 없어요.', when: ['필터를 바꿔 다시 불러올 때'], vs: [{ id: 'skeleton', diff: '스켈레톤은 내용이 아직 없을 때 자리를 그려요.' }] },
  { id: 'progress-toast', drawer: 'feedback', ko: '진행 토스트', en: 'Progress toast', hint: '아래에 뜬 ‘올리는 중 72%’와 얇은 막대', desc: '오래 걸리는 일을 하는 동안 구석에 떠서 진행률을 보여 주고, 끝나면 사라져요.', when: ['사진과 파일 올리기'], vs: [{ id: 'toast', diff: '토스트는 끝난 결과만 잠깐 알려요.' }] },
  { id: 'rich-tooltip', drawer: 'feedback', ko: '리치 툴팁', en: 'Rich tooltip', hint: '제목 · 설명 · 링크까지 담긴 큰 툴팁', desc: '짧은 글만 담는 툴팁보다 커서 제목, 설명, ‘자세히’ 링크까지 담아요.', when: ['처음 보는 기능 설명'], vs: [{ id: 'tooltip', diff: '툴팁은 한 줄 글자만 담아요.' }] },
  { id: 'number-input', drawer: 'input', ko: '숫자 입력', en: 'Number input', aliases: ['스핀 버튼'], hint: '숫자 칸 끝에 ▲▼ 작은 화살표', desc: '숫자만 적는 칸이에요. 끝의 ▲▼ 나 키보드 화살표로 하나씩 바꿔요.', when: ['인원, 수량, 나이'], vs: [{ id: 'stepper', diff: '스테퍼는 큰 − + 버튼이 양옆에 있어요.' }] },
  { id: 'range-slider', drawer: 'input', ko: '범위 슬라이더', en: 'Range slider', hint: '손잡이 두 개로 최소 ~ 최대', desc: '손잡이 두 개로 시작과 끝을 함께 정해요. 사이가 색으로 칠해져요.', when: ['가격 범위와 기간'], vs: [{ id: 'slider', diff: '슬라이더는 보통 값 하나를 정해요.' }] },
  { id: 'masked-input', drawer: 'input', ko: '자동 서식 입력', en: 'Masked input', aliases: ['인풋 마스크'], hint: '숫자만 쳐도 010-1234-5678 하이픈이 저절로', desc: '숫자만 적어도 하이픈과 띄어쓰기를 저절로 넣어 형식을 맞춰 줘요.', when: ['전화번호와 카드 번호와 생년월일'], vs: [{ id: 'text-field', diff: '텍스트 필드는 형식을 맞춰 주지 않아요.' }] },
  { id: 'currency-input', drawer: 'input', ko: '금액 입력', en: 'Currency input', hint: '큰 숫자에 쉼표가 찍히고 아래 ‘만 이천 원’', desc: '금액을 적으면 쉼표를 찍고 한글로도 읽어 줘서 0 하나 실수를 막아요.', when: ['송금과 결제'], play: true },
  { id: 'cascader', drawer: 'input', ko: '단계 선택', en: 'Cascader', aliases: ['연쇄 선택'], hint: '시 · 도 → 구 → 동 칸이 옆으로 이어짐', desc: '하나를 고르면 그 안의 목록이 옆에 이어서 펼쳐져요. 단계가 있는 분류를 골라요.', when: ['주소와 상품 분류'], vs: [{ id: 'select', diff: '셀렉트 박스는 한 단계만 골라요.' }] },
  { id: 'transfer-list', drawer: 'input', ko: '이동 목록', en: 'Transfer list', aliases: ['듀얼 리스트'], hint: '왼쪽 목록 → 버튼 → 오른쪽 목록', desc: '왼쪽 목록에서 골라 화살표로 오른쪽으로 옮겨요. 무엇을 골랐는지 따로 보여요.', when: ['권한과 메뉴 고르기'] },
  { id: 'inline-edit', drawer: 'input', ko: '제자리 편집', en: 'Inline edit', hint: '글자를 누르면 그 자리에서 입력칸으로', desc: '따로 편집 화면으로 가지 않고 글자를 누르면 그 자리에서 고쳐요.', when: ['이름과 제목 바꾸기'] },
  { id: 'image-cropper', drawer: 'input', ko: '사진 자르기', en: 'Image cropper', hint: '사진 위 네모 틀과 모서리 손잡이', desc: '사진 위에 틀을 놓고 손잡이를 끌어 쓸 부분만 잘라요.', when: ['프로필 사진 올리기'] },
  { id: 'speed-dial', drawer: 'nav', ko: '스피드 다이얼', en: 'Speed dial', aliases: ['펼쳐지는 FAB'], hint: '+ 를 누르면 위로 작은 버튼들이 펼쳐짐', desc: '플로팅 버튼을 누르면 관련된 작은 버튼 몇 개가 위로 펼쳐져요.', when: ['글, 사진, 투표 중 고르기'], vs: [{ id: 'fab', diff: '플로팅 버튼은 일 하나만 해요.' }], play: true },
  { id: 'bottom-app-bar', drawer: 'nav', ko: '하단 앱 바', en: 'Bottom app bar', hint: '맨 아래 아이콘 몇 개 + 오른쪽 플로팅 버튼', desc: '화면 아래에 지금 화면에서 할 일 아이콘을 모은 줄이에요. 플로팅 버튼이 붙기도 해요.', when: ['메모와 메일 앱'], vs: [{ id: 'tab-bar', diff: '탭 바는 다른 화면으로 이동해요.' }] },
  { id: 'dropdown-menu', drawer: 'nav', ko: '드롭다운 메뉴', en: 'Dropdown menu', aliases: ['메뉴 버튼'], hint: '‘편집 ▾’ 누르면 아래로 할 일 목록', desc: '버튼을 누르면 아래로 할 일 목록이 펼쳐져요. 고르면 바로 실행돼요.', when: ['편집과 내보내기 메뉴'], vs: [{ id: 'select', diff: '셀렉트 박스는 값을 고르고, 드롭다운 메뉴는 할 일을 골라요.' }] },
  { id: 'floating-toolbar', play: true, drawer: 'nav', ko: '떠 있는 툴바', en: 'Floating toolbar', aliases: ['선택 툴바'], hint: '글자를 고르면 위에 B I 링크 버튼이 뜸', desc: '글자나 물건을 고르면 바로 위에 그것으로 할 수 있는 버튼들이 떠요.', when: ['글쓰기와 문서 도구'], vs: [{ id: 'context-menu', diff: '컨텍스트 메뉴는 오른쪽 클릭으로 열어요.' }] },
  { id: 'tabs-vertical', drawer: 'nav', ko: '세로 탭', en: 'Vertical tabs', hint: '왼쪽에 위아래로 늘어선 탭과 막대', desc: '탭을 세로로 세워 왼쪽에 둬요. 탭이 많을 때 써요.', when: ['설정 화면'], vs: [{ id: 'lnb', diff: 'LNB는 다른 페이지로 이동하는 메뉴예요.' }] },
  { id: 'avatar-group', drawer: 'content', ko: '아바타 묶음', en: 'Avatar group', aliases: ['페이스파일'], hint: '겹쳐 놓은 동그란 프로필 + ‘+5’', desc: '여러 사람의 프로필을 겹쳐 놓고 나머지는 ‘+5’처럼 숫자로 보여 줘요.', when: ['함께하는 사람과 접속자'], vs: [{ id: 'avatar', diff: '아바타는 한 사람이에요.' }], play: true },
  { id: 'description-list', drawer: 'content', ko: '항목-값 목록', en: 'Description list', aliases: ['키-값 목록'], hint: '왼쪽 회색 이름, 오른쪽 진한 값이 줄줄이', desc: '‘주문번호, 날짜, 상태’처럼 이름과 값을 짝지어 줄로 보여 줘요.', when: ['주문 상세와 영수증'], vs: [{ id: 'table', diff: '테이블은 여러 줄을 칸으로 비교해요.' }] },
  { id: 'sortable-table', drawer: 'content', ko: '정렬되는 표', en: 'Sortable table', hint: '표 머리줄을 누르면 ▲▼ 순서가 바뀜', desc: '표의 머리줄을 누르면 그 기준으로 오름과 내림차순 정렬돼요.', when: ['관리자와 통계 표'], vs: [{ id: 'sort-menu', diff: '정렬 메뉴는 따로 떨어진 버튼이에요.' }], play: true },
  { id: 'kbd', drawer: 'content', ko: '키 표시', en: 'Keyboard key (kbd)', aliases: ['단축키 표시'], hint: '⌘ K 처럼 키보드 키 모양 글자', desc: '단축키를 키보드 키 모양으로 보여 줘요.', when: ['단축키 안내와 메뉴 옆'] },
  { id: 'video-player', drawer: 'content', ko: '영상 플레이어', en: 'Video player', hint: '▶ 버튼 · 진행 막대 · 시간', desc: '영상 위에 재생과 진행 막대, 소리, 전체 화면 버튼을 겹쳐 둬요. 가만히 있으면 숨어요.', when: ['영상과 강의'] },
  { id: 'chat-bubble', drawer: 'content', ko: '말풍선', en: 'Chat bubble', hint: '왼쪽 회색 · 오른쪽 색깔 둥근 말풍선', desc: '받은 말은 왼쪽, 보낸 말은 오른쪽 말풍선에 담아 대화를 보여 줘요.', when: ['채팅과 상담'], play: true },
  { id: 'comment-thread', drawer: 'content', ko: '댓글 스레드', en: 'Comment thread', aliases: ['대댓글'], hint: '댓글 아래 선을 따라 들여 쓴 답글', desc: '댓글 아래에 답글을 들여 써서 누가 누구에게 답했는지 줄로 이어 보여 줘요.', when: ['커뮤니티와 리뷰'], vs: [{ id: 'feed', diff: '피드는 글 여러 개를 이어 보여 줘요.' }], play: true },
  { id: 'countdown', drawer: 'content', ko: '카운트다운', en: 'Countdown timer', hint: '시 : 분 : 초 숫자 칸이 줄어듦', desc: '정해진 때까지 남은 시간을 시, 분, 초로 줄여 가며 보여 줘요.', when: ['진짜 마감과 자동 로그아웃'], vs: [{ id: 'false-urgency', diff: '거짓 긴급성은 가짜 마감으로 서두르게 해요.' }], play: true },
  { id: 'funnel', drawer: 'icon', ko: '깔때기', en: 'Filter icon (funnel)', hint: '위가 넓고 아래가 좁은 깔때기', desc: '깔때기 모양. 많은 것 중에서 걸러낸다는 뜻으로 필터를 열어요.', when: ['필터 열기'], vs: [{ id: 'adjust-icon', diff: '조절 아이콘은 세부 설정을 열어요.' }] },
  { id: 'adjust-icon', drawer: 'icon', ko: '조절 아이콘', en: 'Adjustments icon', aliases: ['슬라이더 아이콘'], hint: '가로줄 위에 동그라미 손잡이 세 개', desc: '믹서 조절판처럼 줄 위에 손잡이가 있는 모양. 세부 설정과 필터를 열어요.', when: ['보기 설정과 필터'], vs: [{ id: 'gear', diff: '톱니바퀴는 앱 전체 설정이에요.' }] },
  { id: 'peek-preview', drawer: 'gesture', ko: '꾹 눌러 미리보기', en: 'Peek preview', aliases: ['피크 앤 팝'], hint: '꾹 누르면 뒤가 흐려지고 미리보기 카드가 뜸', desc: '꾹 누르면 화면에 들어가지 않고 내용을 미리 띄워 봐요.', when: ['링크와 사진 미리보기'], vs: [{ id: 'long-press', diff: '롱프레스는 꾹 누르는 동작 자체의 이름이에요.' }] },
  { id: 'drag-select', drawer: 'gesture', ko: '끌어서 여러 개 고르기', en: 'Drag to select', aliases: ['올가미 선택'], hint: '빈 곳에서 끌면 네모 틀 안이 다 골라짐', desc: '빈 곳에서 끌어 네모 틀을 그리면 그 안에 든 것이 한꺼번에 골라져요.', when: ['사진과 파일 여러 개'], vs: [{ id: 'drag-drop', diff: '드래그 앤 드롭은 잡아서 옮겨요.' }] },
  { id: 'ai-summary', drawer: 'ai', ko: '요약 카드', en: 'Summary card', hint: '긴 글 위 ‘요약’ 세 줄', desc: '긴 글과 리뷰 위에 핵심만 몇 줄로 줄여 보여 줘요. 출처로 바로 갈 수 있어요.', when: ['리뷰, 회의록, 기사'] },
  { id: 'voice-orb', drawer: 'ai', ko: '음성 대화 구슬', en: 'Voice orb', hint: '말하면 출렁이는 큰 동그라미', desc: 'AI와 말로 대화할 때 듣는 중과 말하는 중을 크게 출렁이는 동그라미로 보여 줘요.', when: ['음성 비서'], vs: [{ id: 'voice-input', diff: '음성 입력은 말을 글로 바꿔 입력창에 넣어요.' }] },
  { id: 'agent-steps', drawer: 'ai', ko: '진행 단계 표시', en: 'Agent steps', hint: '✓ 검색 · ✓ 정리 · ◌ 쓰는 중 목록', desc: 'AI가 여러 단계를 혼자 할 때 지금 몇 번째 단계를 하는지 목록으로 보여 줘요.', when: ['오래 걸리는 AI 작업'], vs: [{ id: 'thinking', diff: '생각 중 표시는 한 덩어리 생각 과정이에요.' }] },
  // ─── 0.5.0 더함: 사이트에 없던 용어 129장 ───
  { id: 'toast-stack', drawer: 'feedback', ko: '토스트 쌓기', en: 'Toast stack', hint: '알림 여러 장이 겹쳐 쌓인 카드 더미', desc: '토스트가 한꺼번에 여러 개 오면 카드 더미처럼 겹쳐 쌓고, 마우스를 올리면 펼쳐요.', when: ['알림이 연달아 올 때'], vs: [{ id: 'toast', diff: '토스트는 한 장씩 떴다 사라져요.' }] },
  { id: 'type-to-confirm', drawer: 'feedback', ko: '이름 입력해 확인', en: 'Type to confirm', hint: '지울 이름을 그대로 쳐야 켜지는 빨간 버튼', desc: '되돌릴 수 없는 큰 일(저장소 삭제 등)은 이름을 직접 입력해야 버튼이 켜져요.', when: ['계정과 저장소 삭제처럼 되돌릴 수 없을 때'], vs: [{ id: 'alert', diff: '확인 창은 버튼 한 번이면 끝나요.' }] },
  { id: 'hotspot', drawer: 'feedback', ko: '핫스팟', en: 'Hotspot (beacon)', hint: '버튼 옆에서 물결처럼 퍼지는 점', desc: '새 기능 옆에 물결처럼 퍼지는 점을 두어 ‘여기 눌러 봐요’라고 조용히 알려요.', when: ['새 기능을 살짝 알릴 때'], vs: [{ id: 'coachmark', diff: '코치마크는 화면을 어둡게 하고 설명을 붙여요.' }] },
  { id: 'background-task', drawer: 'feedback', ko: '백그라운드 작업', en: 'Background task', hint: '구석에 떠 있는 작은 진행 상자', desc: '오래 걸리는 일을 뒤에서 하는 동안 구석의 작은 상자로 진행을 알리고, 다른 일은 계속하게 해요.', when: ['동영상 내보내기와 큰 파일 올리기'], vs: [{ id: 'loading-overlay', diff: '로딩 오버레이는 끝날 때까지 화면을 막아요.' }] },
  { id: 'queue-position', drawer: 'loading', ko: '대기열 순번', en: 'Queue position', hint: '내 앞에 1,284명 · 예상 2분', desc: '사람이 몰릴 때 줄 선 순서와 남은 시간을 보여 주며 기다리게 해요. 티켓팅에서 자주 봐요.', when: ['티켓팅과 수강 신청'], vs: [{ id: 'progress', diff: '진행 표시는 일이 얼마나 끝났는지 보여 줘요.' }] },
  { id: 'upload-progress', drawer: 'loading', ko: '업로드 진행 목록', en: 'Upload list', hint: '파일마다 진행 막대가 붙은 목록', desc: '여러 파일을 올릴 때 파일마다 진행 막대와 완료 표시를 따로 보여 줘요.', when: ['여러 파일 올리기'], vs: [{ id: 'file-upload', diff: '파일 올리기는 파일을 고르는 칸이에요.' }] },
  { id: 'indeterminate-progress', drawer: 'loading', ko: '끝 모르는 진행 막대', en: 'Indeterminate progress', hint: '막대 안을 계속 흘러가는 조각', desc: '얼마나 남았는지 모를 때 막대 안에서 조각이 계속 흘러가게 해요.', when: ['남은 양을 알 수 없을 때'], vs: [{ id: 'progress', diff: '진행 표시는 몇 %인지 알 때 써요.' }] },
  { id: 'loading-tips', drawer: 'loading', ko: '기다리는 동안 팁', en: 'Loading tips', hint: '로딩 아래 바뀌는 한 줄 팁', desc: '로딩이 길 때 쓸모 있는 팁이나 재미있는 문장을 바꿔 가며 보여 줘요.', when: ['게임과 큰 화면 불러오기'], vs: [{ id: 'spinner', diff: '스피너는 기다리라는 표시만 해요.' }] },
  { id: 'toggle-button', drawer: 'input', ko: '토글 버튼', en: 'Toggle button', hint: '눌린 채로 있는 버튼 (B · I · U)', desc: '한 번 누르면 켜진 채로, 다시 누르면 꺼지는 버튼이에요. 글자 굵게 버튼이 대표적이에요.', when: ['굵게, 기울임 같은 켜고 끄는 도구'], vs: [{ id: 'toggle', diff: '스위치는 설정을, 토글 버튼은 도구를 켜고 꺼요.' }] },
  { id: 'indeterminate-checkbox', drawer: 'input', ko: '일부 선택 체크박스', en: 'Indeterminate checkbox', hint: '체크 대신 가로줄 − 이 들어간 칸', desc: '아래 항목 중 일부만 골랐을 때 위 ‘전체’ 칸에 − 를 보여 줘요.', when: ['전체 선택 칸 아래에서 일부만 골랐을 때'], vs: [{ id: 'checkbox', diff: '체크박스는 켜짐 · 꺼짐 두 가지예요.' }, { id: 'agree-all', diff: '전체 동의에서 이 상태를 자주 봐요.' }], play: true },
  { id: 'phone-input', drawer: 'input', ko: '전화번호 입력', en: 'Phone input', hint: '국기 · +82 · 번호 칸', desc: '나라 번호를 고르는 작은 메뉴와 번호 칸이 붙어 있고, 하이픈은 저절로 들어가요.', when: ['해외 사용자도 받는 가입'], vs: [{ id: 'masked-input', diff: '자동 서식 입력은 모양만 맞춰 줘요.' }] },
  { id: 'secure-keypad', drawer: 'input', ko: '보안 키패드', en: 'Secure keypad', hint: '숫자 자리가 섞여 나오는 키패드', desc: '비밀번호를 누를 때 숫자 자리를 매번 섞어 보여 줘서 훔쳐보기를 막아요. 은행 앱에서 자주 봐요.', when: ['은행과 결제 비밀번호'], vs: [{ id: 'otp-input', diff: '인증번호 칸은 받은 숫자를 적는 곳이에요.' }], play: true },
  { id: 'pattern-lock', drawer: 'input', ko: '패턴 잠금', en: 'Pattern lock', hint: '아홉 점을 선으로 잇기', desc: '점 아홉 개를 손가락으로 이어 그린 모양으로 잠금을 풀어요.', when: ['휴대폰과 앱 잠금'], vs: [{ id: 'secure-keypad', diff: '보안 키패드는 숫자로 풀어요.' }] },
  { id: 'password-strength', drawer: 'input', ko: '비밀번호 강도 표시', en: 'Password strength meter', hint: '칸 네 개가 차오르는 막대 + ‘보통’', desc: '비밀번호를 칠 때마다 얼마나 튼튼한지 막대와 말로 바로 알려 줘요.', when: ['회원 가입 비밀번호'], vs: [{ id: 'live-validation', diff: '실시간 검사는 맞다 · 틀리다만 알려 줘요.' }], play: true },
  { id: 'character-counter', drawer: 'input', ko: '글자 수 세기', en: 'Character counter', hint: '칸 아래 오른쪽 ‘15 / 100’', desc: '몇 글자까지 쓸 수 있는지 칸 아래에 세어 보여 주고, 넘치면 빨개져요.', when: ['한 줄 소개와 리뷰처럼 길이 제한이 있을 때'], vs: [{ id: 'textarea', diff: '긴 글 칸에 자주 붙어요.' }] },
  { id: 'input-addon', drawer: 'input', ko: '앞뒤 붙은 입력 칸', en: 'Input add-on', hint: 'https:// 가 붙은 칸 · ‘원’이 붙은 칸', desc: '고정된 앞말과 뒷말을 칸에 붙여서 무엇을 쓰는지 바로 알게 해요.', when: ['주소, 금액, 단위가 정해진 칸'], vs: [{ id: 'currency-input', diff: '금액 입력은 숫자를 한글로 읽어 주기까지 해요.' }] },
  { id: 'multi-select', drawer: 'input', ko: '여러 개 고르기 드롭다운', en: 'Multi-select', hint: '칸 안에 고른 칩 + 펼친 체크 목록', desc: '펼친 목록에서 여러 개를 체크하면 칸 안에 칩으로 쌓여요.', when: ['관심 분야와 담당자 여럿 고르기'], vs: [{ id: 'select', diff: '드롭다운은 하나만 골라요.' }, { id: 'tag-input', diff: '태그 입력은 직접 적어서 칩을 만들어요.' }] },
  { id: 'radio-card', drawer: 'input', ko: '카드형 선택지', en: 'Radio card', hint: '큰 상자 중 하나에 진한 테두리', desc: '라디오 버튼을 큰 카드로 키워서 설명까지 함께 보며 고르게 해요.', when: ['요금제와 배송 방법 고르기'], vs: [{ id: 'radio', diff: '라디오 버튼은 동그라미 하나와 글자예요.' }] },
  { id: 'color-swatch', drawer: 'input', ko: '색 견본 고르기', en: 'Color swatch', hint: '동그란 색 점 줄, 고른 건 테두리', desc: '상품 색이나 테마 색을 작은 색 점으로 늘어놓고 하나를 골라요.', when: ['옷과 폰 케이스 색 고르기'], vs: [{ id: 'color-picker', diff: '색 고르기는 아무 색이나 직접 만들어요.' }] },
  { id: 'size-selector', drawer: 'input', ko: '사이즈 고르기', en: 'Size selector', hint: 'S M L 칸, 품절은 줄 그어짐', desc: '옷과 신발 사이즈를 칸으로 늘어놓고, 품절된 건 줄을 그어 못 고르게 보여 줘요.', when: ['쇼핑몰 상품 옵션'], vs: [{ id: 'segmented', diff: '세그먼트는 보기 방식을 바꿀 때 써요.' }], play: true },
  { id: 'emoji-reaction', drawer: 'input', ko: '반응 이모지', en: 'Reaction picker', hint: '꾹 누르면 뜨는 이모지 한 줄', desc: '메시지나 글을 꾹 누르면 👍 ❤️ 😂 같은 반응을 한 줄로 띄워 바로 고르게 해요.', when: ['채팅과 댓글 반응'], vs: [{ id: 'emoji-picker', diff: '이모지 고르기는 많은 이모지 중에서 찾아 넣어요.' }], play: true },
  { id: 'biometric-prompt', drawer: 'input', ko: '생체 인증', en: 'Biometric prompt', hint: '지문 그림 + ‘지문을 대 주세요’', desc: '비밀번호 대신 지문이나 얼굴로 본인 확인을 하게 하는 창이에요.', when: ['로그인과 결제 확인'], vs: [{ id: 'secure-keypad', diff: '보안 키패드는 숫자를 눌러요.' }] },
  { id: 'knob', drawer: 'input', ko: '돌리는 손잡이', en: 'Knob', hint: '동그란 다이얼에 눈금 하나', desc: '오디오 기기처럼 손잡이를 돌려 값을 바꿔요. 소리와 음악 앱에서 자주 봐요.', when: ['음량, 효과 세기'], vs: [{ id: 'slider', diff: '슬라이더는 막대를 따라 밀어요.' }] },
  { id: 'slash-command', play: true, drawer: 'input', ko: '슬래시 명령', en: 'Slash command', hint: '/ 를 치면 뜨는 넣을 것 목록', desc: '글을 쓰다 / 를 치면 표, 제목, 그림 같은 넣을 것 목록이 떠요.', when: ['문서, 메모, 채팅'], vs: [{ id: 'command-palette', diff: '명령 팔레트는 앱 전체 명령을 단축키로 찾아요.' }] },
  { id: 'center-tab-button', drawer: 'nav', ko: '가운데 큰 탭 버튼', en: 'Center action tab', hint: '탭 바 가운데 튀어나온 + 버튼', desc: '아래 탭 바 한가운데를 크게 튀어나오게 해서 가장 중요한 일(글쓰기와 촬영)을 누르게 해요.', when: ['글쓰기와 사진 올리기가 중심인 앱'], vs: [{ id: 'tab-bar', diff: '탭 바는 탭이 모두 같은 크기예요.' }, { id: 'fab', diff: '플로팅 버튼은 화면 위에 떠 있어요.' }] },
  { id: 'collapsible-sidebar', drawer: 'nav', ko: '접히는 사이드바', en: 'Collapsible sidebar', hint: '글자 메뉴가 아이콘 줄로 접히는 왼쪽 판', desc: '왼쪽 메뉴를 « 버튼으로 접어 아이콘만 남기고 본문을 넓게 써요.', when: ['관리자와 작업 도구 화면'], vs: [{ id: 'navigation-rail', diff: '레일은 처음부터 아이콘 줄이에요.' }, { id: 'lnb', diff: 'LNB는 펼쳐진 메뉴예요.' }] },
  { id: 'alphabet-index', drawer: 'nav', ko: '초성 빠른 찾기', en: 'Index bar', hint: '오른쪽 끝 ㄱ ㄴ ㄷ … 세로 막대', desc: '긴 목록 오른쪽에 ㄱ ㄴ ㄷ 막대를 두어, 손가락으로 쓸면 그 글자로 바로 넘어가요.', when: ['연락처와 브랜드 목록'], vs: [{ id: 'scroll-spy', diff: '스크롤 스파이는 지금 위치를 표시만 해요.' }] },
  { id: 'account-menu', drawer: 'nav', ko: '계정 메뉴', en: 'Account menu', hint: '오른쪽 위 내 사진 → 이름 · 설정 · 로그아웃', desc: '오른쪽 위 내 사진을 누르면 내 정보, 설정, 로그아웃이 모인 메뉴가 열려요.', when: ['로그인하는 거의 모든 서비스'], vs: [{ id: 'dropdown-menu', diff: '드롭다운 메뉴의 한 종류예요.' }] },
  { id: 'pill-nav', drawer: 'nav', ko: '떠 있는 알약 메뉴', en: 'Floating pill nav', hint: '화면 아래 떠 있는 둥근 메뉴 막대', desc: '화면 가장자리에 붙지 않고 둥근 알약 모양으로 떠 있는 메뉴예요. 스크롤해도 따라와요.', when: ['메뉴가 짧은 소개 사이트와 앱'], vs: [{ id: 'tab-bar', diff: '탭 바는 화면 아래 끝에 붙어 있어요.' }] },
  { id: 'prev-next', drawer: 'nav', ko: '이전 · 다음 글', en: 'Previous / next links', hint: '글 끝의 ‘← 이전 글 | 다음 글 →’', desc: '글을 다 읽은 곳에 앞뒤 글로 넘어가는 큰 링크 두 개를 둬요.', when: ['블로그, 문서, 강의'], vs: [{ id: 'pagination', diff: '페이지네이션은 목록의 쪽을 넘겨요.' }] },
  { id: 'tag-cloud', drawer: 'content', ko: '태그 구름', en: 'Tag cloud', hint: '크기가 제각각인 낱말 무더기', desc: '많이 쓰인 낱말일수록 크게 보여 줘서 무엇이 인기인지 한눈에 보게 해요.', when: ['블로그 태그와 리뷰 키워드'], vs: [{ id: 'trending-keywords', diff: '인기 검색어는 순위로 보여 줘요.' }] },
  { id: 'spoiler', drawer: 'content', ko: '스포일러 가리기', en: 'Spoiler', hint: '흐리게 가려진 줄, 누르면 보임', desc: '결말 같은 내용을 흐리게 가려 두고, 원하는 사람만 눌러서 보게 해요.', when: ['영화와 게임 후기'], vs: [{ id: 'truncation', diff: '말줄임은 길어서 잘라요.' }] },
  { id: 'footnote', drawer: 'content', ko: '각주', en: 'Footnote', hint: '글자 옆 작은 숫자 ¹ , 아래 설명', desc: '본문 낱말 옆에 작은 숫자를 붙이고 자세한 설명은 아래로 보내요. 눌러서 오갈 수 있어요.', when: ['문서, 긴 글의 출처'], vs: [{ id: 'citation', diff: 'AI 출처 표시는 답 옆에 출처 칩을 붙여요.' }] },
  { id: 'comparison-table', drawer: 'content', ko: '비교표', en: 'Comparison table', hint: '✓ · ✕ 가 줄줄이 있는 표', desc: '상품과 요금제마다 되는 것과 안 되는 것을 줄 맞춰 비교해요.', when: ['요금제와 제품 비교'], vs: [{ id: 'pricing-table', diff: '가격표는 요금제를 카드로 늘어놓아요.' }] },
  { id: 'leaderboard', drawer: 'content', ko: '순위표', en: 'Leaderboard', hint: '1 · 2 · 3등 메달과 점수 줄', desc: '사람과 팀을 점수 순서로 늘어놓고 내 순위를 따로 강조해요.', when: ['게임, 챌린지, 사내 이벤트'], vs: [{ id: 'trending-keywords', diff: '인기 검색어는 낱말 순위예요.' }] },
  { id: 'sticky-note', drawer: 'content', ko: '메모지', en: 'Sticky note', hint: '살짝 기운 노란 포스트잇', desc: '화면 위에 붙여 두는 노란 메모예요. 화이트보드와 협업 도구에서 많이 써요.', when: ['아이디어 모으기와 회의'], vs: [{ id: 'infinite-canvas', diff: '무한 캔버스 위에 메모지를 붙여요.' }] },
  { id: 'infinite-canvas', drawer: 'content', ko: '무한 캔버스', en: 'Infinite canvas', hint: '끝없이 넓은 점 무늬 판 + 확대 %', desc: '끝이 없는 판 위에 자유롭게 놓고, 끌어서 옮기고 확대와 축소하며 일해요.', when: ['화이트보드와 디자인 도구'], vs: [{ id: 'minimap', diff: '미니맵은 넓은 판의 전체 지도예요.' }] },
  { id: 'minimap', play: true, drawer: 'content', ko: '미니맵', en: 'Minimap', hint: '구석의 작은 전체 지도 + 보는 칸 네모', desc: '넓은 화면의 전체 모습을 구석에 작게 그리고, 지금 보는 곳을 네모로 표시해요.', when: ['코드 편집기, 게임, 큰 캔버스'], vs: [{ id: 'infinite-canvas', diff: '캔버스 자체가 아니라 그 지도예요.' }] },
  { id: 'diff-view', drawer: 'content', ko: '바뀐 부분 비교', en: 'Diff view', hint: '빨간 − 줄 · 초록 + 줄', desc: '고치기 전과 후를 줄마다 빨강(지움), 초록(더함)으로 보여 줘요.', when: ['코드 리뷰와 문서 고친 내역'], vs: [{ id: 'before-after', diff: '비포 · 애프터는 사진 두 장을 비교해요.' }] },
  { id: 'audio-waveform', drawer: 'content', ko: '음성 메시지 파형', en: 'Voice message waveform', hint: '▶ 옆 들쭉날쭉 막대 + 0:12', desc: '음성 메시지를 막대 물결로 보여 주고, 재생하면 들은 만큼 색이 차요.', when: ['채팅 음성 메시지, 팟캐스트'], vs: [{ id: 'voice-input', diff: '음성 입력은 말을 글로 바꿔요.' }], play: true },
  { id: 'image-hotspot', drawer: 'content', ko: '사진 속 상품 태그', en: 'Shoppable image', hint: '사진 위 점을 누르면 상품 이름 · 가격', desc: '사진 속 물건 위에 점을 찍어 두고, 누르면 상품 이름과 가격이 떠요.', when: ['인테리어와 패션 사진'], vs: [{ id: 'hotspot', diff: '핫스팟은 새 기능을 알리는 점이에요.' }] },
  { id: 'map-cluster', play: true, drawer: 'content', ko: '지도 묶음 숫자', en: 'Map cluster', hint: '지도 위 동그라미 안 숫자 ‘24’', desc: '지도에 핀이 많으면 가까운 것끼리 묶어 숫자 동그라미로 보여 주고, 확대하면 풀려요.', when: ['가게, 매물 지도'], vs: [{ id: 'map-pin', diff: '지도 핀은 한 곳을 콕 찍어요.' }] },
  { id: 'read-receipt', drawer: 'content', ko: '안 읽음 숫자', en: 'Read receipt (unread-by count)', hint: '말풍선 옆 작은 숫자 1', desc: '보낸 메시지 옆에 아직 안 읽은 사람 수를 작은 숫자로 보여 주고, 읽으면 줄어들어요.', when: ['단체와 1:1 채팅'], vs: [{ id: 'unread-dot', diff: '안 읽음 점은 새 글이 있다는 표시예요.' }], play: true },
  { id: 'reply-quote', drawer: 'content', ko: '답장 인용', en: 'Quoted reply', hint: '말풍선 위에 붙은 원래 메시지 조각', desc: '어떤 말에 답하는지 원래 메시지를 작게 붙여서 보내요.', when: ['단체 채팅과 댓글'], vs: [{ id: 'comment-thread', diff: '댓글 스레드는 답이 아래로 들여 쌓여요.' }], play: true },
  { id: 'pinned-message', drawer: 'content', ko: '고정된 메시지', en: 'Pinned message', hint: '채팅방 맨 위 📌 공지 줄', desc: '중요한 메시지를 채팅방 맨 위에 붙여 두어 늦게 온 사람도 보게 해요.', when: ['모임 공지, 단체방'], vs: [{ id: 'banner', diff: '배너는 서비스가 모두에게 알리는 띠예요.' }], play: true },
  { id: 'date-divider', drawer: 'content', ko: '날짜 구분선', en: 'Date divider', hint: '채팅 사이 ‘11월 17일 월요일’ 가운데 줄', desc: '대화가 날을 넘기면 가운데에 날짜를 넣은 줄을 그어 구분해요.', when: ['채팅과 활동 기록'], vs: [{ id: 'divider', diff: '구분선은 내용을 나누는 그냥 선이에요.' }], play: true },
  { id: 'system-message', drawer: 'content', ko: '시스템 메시지', en: 'System message', hint: '‘지민님이 들어왔어요’ 회색 가운데 글', desc: '사람이 아니라 서비스가 대화에 남기는 기록이에요. 가운데에 작고 흐리게 써요.', when: ['입장, 퇴장, 이름 바뀜'], vs: [{ id: 'date-divider', diff: '날짜 구분선은 날을 나눠요.' }], play: true },
  { id: 'hold-to-confirm', drawer: 'gesture', ko: '꾹 눌러 확인', en: 'Hold to confirm', hint: '누르고 있으면 버튼 안이 차오름', desc: '실수로 누르지 않게 버튼을 잠깐 누르고 있어야 실행돼요. 누르는 동안 버튼이 차올라요.', when: ['송금과 삭제처럼 실수하면 안 될 때'], vs: [{ id: 'long-press', diff: '꾹 누르기는 숨은 메뉴를 열어요.' }] },
  { id: 'slide-to-confirm', drawer: 'gesture', ko: '밀어서 확인', en: 'Slide to confirm', hint: '동그라미를 오른쪽 끝까지 미는 막대', desc: '동그란 손잡이를 끝까지 밀어야 실행돼요. 잠금 해제와 결제 확인에서 봐요.', when: ['결제와 잠금 해제'], vs: [{ id: 'hold-to-confirm', diff: '꾹 눌러 확인은 누르고 있으면 돼요.' }] },
  { id: 'resize-handle', drawer: 'gesture', ko: '크기 조절 손잡이', en: 'Resize handle', hint: '가장자리 · 모서리를 끌어 키우는 손잡이', desc: '판이나 창의 가장자리와 모서리를 끌어 크기를 바꿔요. 커서가 ↔ 로 바뀌어요.', when: ['패널, 사진, 창 크기'], vs: [{ id: 'drag-handle', diff: '드래그 손잡이는 위치를 옮겨요.' }] },
  { id: 'magnetic-button', drawer: 'gesture', ko: '자석 버튼', en: 'Magnetic button', hint: '커서 쪽으로 살짝 끌려오는 버튼', desc: '마우스가 가까이 오면 버튼이 자석처럼 커서 쪽으로 조금 끌려와요.', when: ['소개 사이트의 큰 버튼'], vs: [{ id: 'hover', diff: '호버는 올리면 모양만 바뀌어요.' }] },
  { id: 'cursor-follower', drawer: 'gesture', ko: '따라오는 커서', en: 'Custom cursor', hint: '커서 뒤를 따라오는 동그라미', desc: '기본 화살표 대신, 또는 그 뒤에서 부드럽게 따라오는 동그라미를 그려요. 올린 것에 따라 크기가 바뀌어요.', when: ['포트폴리오와 브랜드 소개 사이트'], vs: [{ id: 'magnetic-button', diff: '자석 버튼은 버튼이 커서 쪽으로 와요.' }] },
  { id: 'tilt-card', drawer: 'gesture', ko: '기울어지는 카드', en: 'Tilt card', hint: '마우스 따라 입체로 기우는 카드', desc: '마우스 위치에 따라 카드가 입체로 살짝 기울고 빛이 미끄러져요.', when: ['카드, 굿즈, 제품 소개'], vs: [{ id: 'hover-card', diff: '호버 카드는 정보를 띄워 보여 줘요.' }] },
  { id: 'ripple', drawer: 'gesture', ko: '물결 퍼짐', en: 'Ripple', hint: '누른 자리에서 동그랗게 퍼지는 빛', desc: '누른 곳에서 물결이 퍼져서 눌렸다는 걸 바로 알려 줘요. 머티리얼 디자인의 대표 효과예요.', when: ['버튼과 목록 줄 누름'], vs: [{ id: 'btn-pressed', diff: '눌림 상태는 버튼이 작아지거나 어두워져요.' }] },
  { id: 'reorder-list', play: true, drawer: 'gesture', ko: '끌어서 순서 바꾸기', en: 'Drag to reorder', hint: '⠿ 손잡이로 줄을 들어 옮기기', desc: '줄 왼쪽 손잡이를 잡고 위아래로 끌면 다른 줄이 비켜 주며 순서가 바뀌어요.', when: ['할 일과 재생 목록과 메뉴 순서'], vs: [{ id: 'drag-drop', diff: '드래그 앤 드롭은 다른 곳으로 옮겨 놓아요.' }, { id: 'drag-handle', diff: '손잡이 자체의 이름이에요.' }] },
  { id: 'close-icon', drawer: 'icon', ko: '닫기 버튼 (X)', en: 'Close button', hint: '오른쪽 위 ✕', desc: '창, 시트, 배너를 닫는 X 표시예요. 보통 오른쪽 위에 둬요.', when: ['모달, 배너, 시트'], vs: [{ id: 'clear-icon', diff: '지우기 아이콘은 칸 안의 글자를 지워요.' }] },
  { id: 'filter-icon', drawer: 'icon', ko: '필터 아이콘 (깔때기)', en: 'Filter icon', hint: '깔때기 모양', desc: '깔때기 모양은 ‘조건으로 거르기’예요. 누르면 필터 판이 열려요. 숫자는 켜진 조건 수예요.', when: ['검색 결과와 목록 위'], vs: [{ id: 'adjust-icon', diff: '조절 아이콘(가로줄에 동그라미)도 필터로 써요.' }, { id: 'sort-icon', diff: '정렬은 순서만 바꿔요.' }] },
  { id: 'sort-icon', drawer: 'icon', ko: '정렬 아이콘', en: 'Sort icon', hint: '위 · 아래 화살표 ↑↓', desc: '위아래 화살표는 ‘순서 바꾸기’예요. 표 머리에선 지금 정렬 방향을 보여 줘요.', when: ['목록과 표 머리'], vs: [{ id: 'sort-menu', diff: '정렬 메뉴는 기준을 고르는 목록이에요.' }] },
  { id: 'globe-icon', drawer: 'icon', ko: '언어 아이콘 (지구본)', en: 'Language icon', hint: '지구본 + ‘한국어 ⌄’', desc: '지구본이나 文A 모양은 ‘언어 바꾸기’예요. 보통 오른쪽 위나 맨 아래에 둬요.', when: ['여러 나라 말을 지원하는 사이트'], vs: [{ id: 'gear', diff: '톱니바퀴는 설정 전체예요.' }] },
  { id: 'fullscreen-icon', drawer: 'icon', ko: '전체 화면 아이콘', en: 'Fullscreen icon', hint: '네 귀퉁이로 벌어지는 꺾쇠', desc: '네 귀퉁이로 벌어지면 ‘크게 보기’, 안으로 모이면 ‘작게 보기’예요.', when: ['영상, 지도, 사진'], vs: [{ id: 'pinch-zoom', diff: '두 손가락 확대는 손으로 키워요.' }] },
  { id: 'pin-icon', drawer: 'icon', ko: '고정 아이콘 (압정)', en: 'Pin icon', hint: '비스듬한 압정', desc: '압정 모양은 ‘맨 위에 고정’이에요. 고정한 대화, 메모, 탭에 붙어요.', when: ['대화방과 메모 고정'], vs: [{ id: 'bookmark-icon', diff: '책갈피는 나중에 보려고 저장해요.' }], play: true },
  { id: 'memory-indicator', drawer: 'ai', ko: '기억했어요 표시', en: 'Memory update', hint: '답 위 ‘기억함: 우유를 못 먹어요’', desc: 'AI가 대화에서 나에 대해 기억해 둔 것이 생기면 작게 알려 주고, 지울 수 있게 해요.', when: ['개인 맞춤 AI 비서'], vs: [{ id: 'tool-call', diff: '도구 사용 표시는 AI가 한 일을 보여 줘요.' }] },
  { id: 'branch-navigator', drawer: 'ai', ko: '답 넘겨 보기', en: 'Response versions', hint: '답 아래 ‘‹ 2 / 3 ›’', desc: '다시 만들거나 질문을 고치면 답이 여러 개 생기고, 화살표로 넘겨 비교해요.', when: ['AI 답을 다시 만든 뒤'], vs: [{ id: 'regenerate', diff: '다시 만들기는 새 답을 만드는 버튼이에요.' }] },
  { id: 'edit-prompt', drawer: 'ai', ko: '질문 고치기', en: 'Edit prompt', hint: '보낸 질문이 다시 칸으로 바뀜', desc: '이미 보낸 질문을 고쳐 다시 보내면 그 뒤 답이 새로 만들어져요.', when: ['질문을 잘못 썼을 때'], vs: [{ id: 'branch-navigator', diff: '고친 뒤 생긴 답들을 넘겨 봐요.' }] },
  { id: 'context-meter', drawer: 'ai', ko: '남은 대화 길이', en: 'Context meter', hint: '입력창 옆 작은 원이 차오름', desc: 'AI가 한 대화에서 기억할 수 있는 길이 중 얼마나 썼는지 작은 원으로 보여 줘요.', when: ['긴 대화와 큰 파일을 넣을 때'], vs: [{ id: 'progress-circular', diff: '원형 진행 표시와 같은 모양이에요.' }] },
  { id: 'ai-disclaimer', drawer: 'ai', ko: 'AI 안내 문구', en: 'AI disclaimer', hint: '입력창 아래 ‘AI는 실수할 수 있어요’', desc: 'AI 답이 틀릴 수 있다는 걸 입력창 아래에 작고 흐리게 늘 적어 둬요.', when: ['모든 AI 대화 화면'], vs: [{ id: 'ai-summary', diff: '요약 카드에도 같은 문구를 붙여요.' }] },
  { id: 'reasoning-toggle', drawer: 'ai', ko: '깊게 생각 켜기', en: 'Reasoning toggle', hint: '입력창 아래 ‘깊게 생각’ 버튼', desc: '어려운 질문엔 시간을 더 들여 생각하게 하는 켜고 끄는 버튼이에요.', when: ['수학, 코딩, 복잡한 계획'], vs: [{ id: 'model-picker', diff: '모델 고르기는 AI 자체를 바꿔요.' }] },
  { id: 'image-gen-grid', drawer: 'ai', ko: '그림 4장 고르기', en: 'Image variations', hint: '만든 그림 네 장 격자', desc: 'AI가 그림을 한 번에 여러 장 만들어 보여 주고, 마음에 드는 걸 골라 키우거나 바꿔요.', when: ['그림 만들기 AI'], vs: [{ id: 'thumbnail-gallery', diff: '썸네일 갤러리는 이미 있는 사진들이에요.' }] },
  { id: 'inline-ai', drawer: 'ai', ko: '글 위 AI 다듬기', en: 'Inline AI edit', hint: '고른 글자 위 ‘다듬기 · 줄이기’ 메뉴', desc: '글을 고르면 그 자리에 AI 메뉴가 떠서 다듬기, 줄이기, 번역을 바로 해요.', when: ['글쓰기와 문서 도구'], vs: [{ id: 'floating-toolbar', diff: '떠 있는 툴바는 굵게 · 링크 같은 서식 도구예요.' }] },
  { id: 'ghost-text', drawer: 'ai', ko: '흐린 글자 자동 완성', en: 'Ghost text', hint: '내가 친 글 뒤 흐린 회색 추천 글', desc: '쓰는 중에 이어질 말을 흐린 글자로 미리 보여 주고, Tab을 누르면 그대로 넣어요.', when: ['메일과 코드 편집기'], vs: [{ id: 'autocomplete', diff: '자동 완성은 아래에 후보 목록을 띄워요.' }, { id: 'smart-reply', diff: '추천 답장은 버튼으로 골라요.' }] },
  { id: 'approval-request', drawer: 'ai', ko: '실행 허락 묻기', en: 'Approval request', hint: '‘이 메일을 보낼까요? 거절 · 허락’ 카드', desc: 'AI 에이전트가 돈을 쓰거나 메일을 보내기 전에 멈춰서 사람에게 허락을 받아요.', when: ['에이전트가 바깥에 영향을 줄 때'], vs: [{ id: 'agent-steps', diff: '진행 단계 표시는 하는 일을 보여 주기만 해요.' }] },
  { id: 'fake-close', drawer: 'dark', ko: '가짜 닫기 버튼', en: 'Fake close button', hint: '광고 구석 ✕ 를 눌렀는데 광고가 열림', desc: '닫기처럼 생긴 ✕ 가 사실은 광고 링크라서, 닫으려던 사람이 광고로 들어가요. 진짜 닫기는 아래에 작게 숨겨요.', when: ['알아 두고 쓰지 말기'], vs: [{ id: 'disguised-ads', diff: '위장 광고는 광고가 내용처럼 보이게 해요.' }] },
  { id: 'hidden-unsubscribe', drawer: 'dark', ko: '숨은 구독 해지', en: 'Hidden unsubscribe', hint: '메일 맨 아래 아주 작은 회색 링크', desc: '구독 해지 링크를 아주 작고 흐리게, 맨 아래 긴 글 속에 숨겨 찾기 어렵게 해요.', when: ['알아 두고 쓰지 말기'], vs: [{ id: 'roach-motel', diff: '로치 모텔은 가입은 쉽고 해지는 어려워요.' }] },
  { id: 'streak-pressure', drawer: 'dark', ko: '연속 기록 압박', en: 'Streak pressure', hint: '‘🔥 120일! 오늘 안 하면 0일’', desc: '매일 하던 기록이 끊긴다고 겁을 줘서, 하기 싫은 날도 앱을 열게 만들어요. 가볍게 쓰면 좋은 동기도 돼요.', when: ['알아 두고 쓰지 말기'], vs: [{ id: 'false-urgency', diff: '거짓 긴급성은 시간이 없다고 서두르게 해요.' }] },
  { id: 'last-step-paywall', drawer: 'dark', ko: '마지막 단계 결제 요구', en: 'Last-step paywall', hint: '다 만든 뒤 ‘내려받으려면 결제’', desc: '공짜인 줄 알고 끝까지 만들게 한 다음, 저장과 내려받기 직전에야 돈을 내라고 해요.', when: ['알아 두고 쓰지 말기'], vs: [{ id: 'hidden-costs', diff: '숨은 비용은 마지막에 요금이 붙어요.' }] },
  { id: 'per-day-price', drawer: 'price', ko: '하루 가격', en: 'Per-day pricing', hint: '‘하루 330원’ 크게, 1년 가격 작게', desc: '큰 금액을 하루와 한 끼로 쪼개 보여 줘서 싸게 느껴지게 해요.', when: ['구독, 보험, 렌털'], vs: [{ id: 'unit-price', diff: '단위 가격은 비교하라고 g · 개당으로 나눠요.' }] },
  { id: 'tiered-discount', drawer: 'price', ko: '많이 살수록 할인', en: 'Volume discount', hint: '1개 · 2개 −10% · 3개 −20%', desc: '많이 담을수록 할인율이 커지는 가격표를 보여 줘서 한 개 더 담게 해요.', when: ['식품과 생활용품'], vs: [{ id: 'bundle', diff: '묶음 상품은 정해진 세트를 싸게 팔아요.' }] },
  { id: 'member-price', drawer: 'price', ko: '회원가', en: 'Member price', hint: '판매가 옆 더 싼 ‘회원가’', desc: '회원과 멤버십에게만 더 싼 가격을 보여 줘서 가입하게 만들어요.', when: ['마트, 쇼핑몰, 구독'], vs: [{ id: 'sale-price', diff: '할인가는 누구에게나 같은 할인이에요.' }] },
  { id: 'coupon-price', drawer: 'price', ko: '쿠폰 적용가', en: 'Price after coupon', hint: '‘쿠폰 쓰면 8,900원’ 점선 상자', desc: '가진 쿠폰을 쓰면 얼마가 되는지 미리 계산해 크게 보여 줘요.', when: ['쇼핑몰 상품과 장바구니'], vs: [{ id: 'sale-price', diff: '할인가는 쿠폰 없이도 깎인 값이에요.' }] },
  { id: 'installment', drawer: 'price', ko: '무이자 할부', en: 'Installment price', hint: '‘월 49,000원 · 12개월 무이자’', desc: '비싼 값을 달마다 나눈 금액으로 크게 보여 줘서 부담을 줄여 보이게 해요.', when: ['전자제품과 가구'], vs: [{ id: 'per-day-price', diff: '하루 가격은 더 잘게 쪼개요.' }] },
  { id: 'sample-data', drawer: 'empty', ko: '예시 데이터 채우기', en: 'Sample data', hint: '빈 화면 대신 흐린 예시 그래프', desc: '처음 쓰는 사람에게 빈 화면 대신 예시 데이터를 채워 보여 줘서 쓰임새를 바로 알게 해요.', when: ['가계부, 그래프, 대시보드 첫 화면'], vs: [{ id: 'first-use-empty', diff: '첫 사용 빈 화면은 비워 두고 안내만 해요.' }] },
  { id: 'maintenance-page', drawer: 'empty', ko: '점검 중 화면', en: 'Maintenance page', hint: '공구 그림 + ‘새벽 2시~4시 점검’', desc: '서비스를 고치는 동안 언제까지 쓸 수 없는지와 다시 열리는 시간을 알려 줘요.', when: ['정기 점검과 긴급 수리'], vs: [{ id: 'error-404', diff: '404는 없는 쪽에 왔을 때예요.' }, { id: 'offline-banner', diff: '오프라인은 내 인터넷이 끊겼을 때예요.' }] },
  { id: 'coming-soon', drawer: 'empty', ko: '곧 만나요 화면', en: 'Coming soon', hint: '‘곧 열려요’ + 알림 받기 칸', desc: '아직 열지 않은 기능과 서비스를 미리 알리고, 열리면 알려 줄 사람을 모아요.', when: ['출시 전과 준비 중 기능'], vs: [{ id: 'empty-state', diff: '빈 상태는 이미 있는 화면이 비었을 때예요.' }] },
  { id: 'live-badge', drawer: 'indicator', ko: '라이브 표시', en: 'Live badge', hint: '빨간 점 + LIVE', desc: '지금 실시간으로 진행 중이라는 걸 빨간 LIVE 표시로 알려요. 시청자 수를 붙이기도 해요.', when: ['방송, 경기, 실시간 경매'], vs: [{ id: 'presence-dot', diff: '접속 중 점은 사람이 온라인인지 알려 줘요.' }] },
  { id: 'new-badge', drawer: 'indicator', ko: '새 글 표시 (N)', en: 'New badge', hint: '제목 옆 작은 빨간 N', desc: '새로 올라온 글과 메뉴 옆에 작은 N이나 NEW를 붙여 눈에 띄게 해요.', when: ['게시판, 메뉴, 앱 새 기능'], vs: [{ id: 'unread-dot', diff: '안 읽음 점은 글자 없는 점이에요.' }, { id: 'badge', diff: '배지는 숫자를 세요.' }] },
  { id: 'sync-status', play: true, drawer: 'indicator', ko: '동기화 표시', en: 'Sync status', hint: '구름 + ‘동기화 중’ · ‘저장됨’', desc: '내 변경이 서버와 다른 기기에 올라갔는지 작은 표시로 알려 줘요.', when: ['문서, 메모, 사진 백업'], vs: [{ id: 'autosave', diff: '자동 저장은 저장 그 자체예요.' }, { id: 'offline-banner', diff: '오프라인이면 동기화가 멈췄다고 알려요.' }] },
  { id: 'privacy-indicator', drawer: 'permission', ko: '카메라 사용 중 점', en: 'Privacy indicator', hint: '화면 위 초록 · 주황 작은 점', desc: '카메라나 마이크를 쓰는 동안 화면 맨 위에 작은 점을 켜서 몰래 쓰지 못하게 해요.', when: ['휴대폰과 노트북 위쪽'], vs: [{ id: 'presence-dot', diff: '접속 중 점은 사람의 상태예요.' }] },
  { id: 'location-precision', play: true, drawer: 'permission', ko: '정확한 위치 · 대략 위치', en: 'Precise vs approximate location', hint: '지도 두 개: 핀 하나 · 넓은 동그라미', desc: '위치 권한을 줄 때 정확한 위치를 줄지, 동네 정도만 줄지 고르게 해요.', when: ['배달, 날씨, 지도 앱'], vs: [{ id: 'system-permission', diff: '시스템 권한 창 안에 이 선택이 들어가요.' }] },
  { id: 'order-tracker', play: true, drawer: 'done', ko: '배송 단계 추적', en: 'Order tracker', hint: '주문 · 준비 · 배송 · 도착 점 잇기', desc: '주문한 물건이 지금 어느 단계인지 점과 줄로 보여 주고 도착 예정을 알려 줘요.', when: ['배송, 배달, 수리 접수'], vs: [{ id: 'steps', diff: '단계 표시는 내가 채우는 단계를 알려 줘요.' }] },
  { id: 'invite-link', drawer: 'share', ko: '초대 링크', en: 'Invite link', hint: '링크 칸 + ‘7일 뒤 만료’ + 복사', desc: '모임과 작업 공간에 들어올 수 있는 링크를 만들고, 만료 기간과 권한을 정해 나눠요.', when: ['협업 도구와 단체방'], vs: [{ id: 'copy-link', diff: '링크 복사는 지금 페이지 주소를 복사해요.' }] },
  { id: 'share-card', drawer: 'share', ko: '공유용 이미지 카드', en: 'Share card', hint: '결과가 담긴 세로 카드 + 저장', desc: '결과와 기록을 SNS에 올리기 좋게 한 장짜리 그림 카드로 만들어 줘요.', when: ['테스트 결과와 연말 결산과 운동 기록'], vs: [{ id: 'share-sheet', diff: '공유 시트는 어디로 보낼지 고르는 판이에요.' }] },
  { id: 'morph', drawer: 'transition', ko: '모양 바꾸기 전환', en: 'Morph', hint: '버튼이 늘어나며 창으로 변신', desc: '누른 버튼이 그대로 늘어나 다음 창이 되어서, 어디서 왔는지 눈으로 따라가게 해요.', when: ['버튼 → 창과 검색 아이콘 → 검색 칸'], vs: [{ id: 'shared-element', diff: '공유 요소 전환은 같은 그림이 두 화면 사이를 날아가요.' }] },
  { id: 'stagger-list', drawer: 'transition', ko: '차례로 나타나는 목록', en: 'Staggered list', hint: '줄이 위에서부터 하나씩 톡톡', desc: '목록 줄을 한꺼번에가 아니라 조금씩 시간차를 두고 나타나게 해서 부드럽게 보여요.', when: ['목록과 카드를 처음 불러올 때'], vs: [{ id: 'stagger-text', diff: '텍스트 스태거는 글자 단위로 나와요.' }] },
  { id: 'gradient-text', drawer: 'text-motion', ko: '흐르는 그라데이션 글자', en: 'Gradient text', hint: '색이 글자 안에서 흐름', desc: '글자 안을 그라데이션으로 칠하고 천천히 흐르게 해서 제목을 돋보이게 해요.', when: ['소개 사이트 큰 제목'], vs: [{ id: 'text-shimmer', diff: '반짝 글자는 빛이 한 번 지나가요.' }] },
  { id: 'highlight-marker', drawer: 'text-motion', ko: '형광펜 긋기', en: 'Highlighter', hint: '낱말 뒤로 형광펜이 쭉 그어짐', desc: '중요한 낱말 뒤에 형광펜이 왼쪽부터 쭉 칠해지며 눈길을 모아요.', when: ['소개 글과 강조 문장'], vs: [{ id: 'search-highlight', diff: '검색 강조는 찾은 낱말을 표시해요.' }] },
  { id: 'split-flap', drawer: 'text-motion', ko: '전광판 글자', en: 'Split-flap', hint: '공항 전광판처럼 칸이 촤르륵', desc: '글자 칸이 공항 전광판처럼 위아래로 넘어가며 바뀌어요. 시간과 숫자에 잘 어울려요.', when: ['카운트다운과 출발 시간과 숫자'], vs: [{ id: 'count-up', diff: '카운트업은 숫자가 올라가요.' }, { id: 'scramble-text', diff: '스크램블은 엉뚱한 글자를 거쳐요.' }] },
  { id: 'text-shimmer', drawer: 'text-motion', ko: '반짝 지나가는 글자', en: 'Text shimmer', hint: '회색 글자 위로 빛이 쓱', desc: '글자 위로 빛줄기가 지나가게 해서 ‘처리 중’이거나 ‘밀어 봐요’를 은근히 알려요.', when: ['AI 생각 중과 밀어서 잠금 해제 글자'], vs: [{ id: 'thinking', diff: 'AI 생각 중 표시에 자주 써요.' }] },
  { id: 'success-button', drawer: 'button-state', ko: '완료로 바뀌는 버튼', en: 'Success state button', hint: '‘담기’ → ‘✓ 담았어요’ 초록', desc: '누른 버튼이 그 자리에서 ‘✓ 완료’로 바뀌어서 따로 알리지 않아도 돼요.', when: ['담기, 저장, 보내기'], vs: [{ id: 'loading-button', diff: '로딩 버튼은 하는 중을 보여 줘요.' }, { id: 'toast', diff: '토스트로 따로 알리는 대신이에요.' }] },
  { id: 'destructive-button', drawer: 'button-state', ko: '위험 버튼', en: 'Destructive button', hint: '빨간 ‘삭제’ 버튼', desc: '지우기와 탈퇴처럼 되돌리기 어려운 일은 빨간 버튼으로 따로 구별해요.', when: ['삭제, 탈퇴, 해지'], vs: [{ id: 'button-hierarchy', diff: '버튼 위계는 중요한 순서로 모양을 나눠요.' }] },
  { id: 'time-slots', drawer: 'date', ko: '시간 칸 고르기', en: 'Time slots', hint: '10:00 · 10:30 칸, 마감은 회색', desc: '예약할 수 있는 시간을 칸으로 늘어놓고, 이미 찬 시간은 흐리게 막아요.', when: ['병원, 미용실, 식당 예약'], vs: [{ id: 'time-picker', diff: '시간 고르기는 아무 시간이나 직접 골라요.' }], play: true },
  { id: 'month-picker', drawer: 'date', ko: '월 고르기', en: 'Month picker', hint: '1월~12월 칸 격자', desc: '날짜까지 필요 없을 때 해와 달만 칸에서 골라요.', when: ['카드 유효 기간과 월별 보고서'], vs: [{ id: 'date-picker', diff: '날짜 고르기는 일까지 골라요.' }] },
  { id: 'density-toggle', drawer: 'list-view', ko: '밀도 바꾸기', en: 'Density toggle', hint: '넓게 · 촘촘 버튼, 줄 간격 변화', desc: '한 화면에 몇 줄을 보여 줄지 줄 간격을 넓게, 촘촘하게 바꾸게 해요.', when: ['메일함, 표, 관리자 화면'], vs: [{ id: 'view-toggle', diff: '보기 바꾸기는 목록 · 격자 모양을 바꿔요.' }] },
  { id: 'sticky-section-header', drawer: 'list-view', ko: '붙는 묶음 제목', en: 'Sticky section header', hint: '스크롤해도 위에 붙은 ‘오늘’ 줄', desc: '묶음 목록에서 묶음 제목이 스크롤해도 맨 위에 붙어 있다가, 다음 묶음이 오면 밀려나요.', when: ['연락처와 날짜별 목록'], vs: [{ id: 'sticky-header', diff: '스티키 헤더는 사이트 머리줄이 붙어요.' }, { id: 'grouped-list', diff: '묶음 목록의 제목이 붙는 버전이에요.' }] },
  { id: 'shelf', drawer: 'list-view', ko: '가로 줄 목록 (선반)', en: 'Shelf', hint: '제목 아래 옆으로 넘기는 포스터 줄이 층층이', desc: '주제마다 한 줄씩, 옆으로 넘기는 포스터 줄을 층층이 쌓아요. 영상과 음악 앱에서 자주 봐요.', when: ['영상, 음악, 쇼핑 홈'], vs: [{ id: 'horizontal-scroll', diff: '가로 스크롤은 넘기는 동작 자체예요.' }] },
  { id: 'contribution-graph', drawer: 'chart', ko: '잔디 그래프', en: 'Contribution graph', hint: '작은 네모가 진하고 연하게 깔린 달력', desc: '날마다 한 양을 작은 칸의 진하기로 칠해서 꾸준함을 한눈에 보여 줘요.', when: ['공부, 운동, 작업 기록'], vs: [{ id: 'heatmap-chart', diff: '히트맵은 두 기준의 표를 색으로 칠해요.' }] },
  { id: 'treemap', drawer: 'chart', ko: '트리맵', en: 'Treemap', hint: '크기 다른 네모가 꽉 채운 판', desc: '전체를 네모 하나로 놓고, 몫이 큰 것일수록 큰 네모로 나눠 채워요.', when: ['예산과 저장 공간과 매출 비중'], vs: [{ id: 'pie-chart', diff: '파이 차트는 같은 몫을 원으로 나눠요.' }] },
  { id: 'sankey', drawer: 'chart', ko: '생키 다이어그램', en: 'Sankey diagram', hint: '굵기가 다른 띠가 갈라지며 흐름', desc: '양이 어디서 어디로 흘러가는지 띠의 굵기로 보여 줘요. 돈과 방문자 흐름에 써요.', when: ['수입과 지출 흐름과 방문 경로'], vs: [{ id: 'funnel-chart', diff: '깔때기 그래프는 단계마다 줄어드는 것만 보여 줘요.' }] },
  { id: 'scatter-plot', drawer: 'chart', ko: '산점도', en: 'Scatter plot', hint: '점이 흩뿌려진 가로 · 세로 축 판', desc: '두 숫자 사이의 관계(가격과 판매량 등)를 점의 위치로 보여 줘요.', when: ['두 값이 같이 움직이는지 볼 때'], vs: [{ id: 'line-chart', diff: '선 그래프는 시간에 따른 변화예요.' }] },
  { id: 'candlestick', drawer: 'chart', ko: '캔들 차트', en: 'Candlestick chart', hint: '빨강 · 파랑 막대에 위아래 꼬리', desc: '하루 동안의 시작, 끝, 최고, 최저 값을 막대와 꼬리 하나로 그려요. 주식 화면에서 봐요.', when: ['주식과 코인 시세'], vs: [{ id: 'bar-chart', diff: '막대 그래프는 값 하나를 높이로 그려요.' }] },
  { id: 'stacked-bar', drawer: 'chart', ko: '누적 막대 그래프', en: 'Stacked bar chart', hint: '막대 하나에 색 층이 쌓임', desc: '막대 하나를 여러 색 층으로 나눠 전체와 각 몫을 함께 보여 줘요.', when: ['달마다 항목별 지출'], vs: [{ id: 'bar-chart', diff: '막대 그래프는 막대마다 값이 하나예요.' }] },
  { id: 'waterfall-chart', drawer: 'chart', ko: '폭포 차트', en: 'Waterfall chart', hint: '막대가 계단처럼 오르내림', desc: '시작 값에서 더하고 빼는 것들이 차례로 쌓여 끝 값이 되는 과정을 계단 막대로 보여 줘요.', when: ['매출 → 비용 → 이익 설명'], vs: [{ id: 'stacked-bar', diff: '누적 막대는 몫을 한 막대에 쌓아요.' }] },
  { id: 'bullet-chart', drawer: 'chart', ko: '목표 막대', en: 'Bullet chart', hint: '막대 하나에 목표 세로선', desc: '지금 값을 막대로, 목표를 세로선으로 그어 목표까지 얼마나 왔는지 보여 줘요.', when: ['매출 목표와 달성률'], vs: [{ id: 'progress', diff: '진행 표시는 끝이 정해진 일이에요.' }, { id: 'gauge', diff: '게이지는 바늘로 보여 줘요.' }] },
  { id: 'drop-cap', drawer: 'type', ko: '드롭 캡', en: 'Drop cap', hint: '문단 첫 글자만 아주 크게', desc: '문단의 첫 글자를 몇 줄 높이로 크게 써서 글의 시작을 꾸며요.', when: ['잡지, 긴 글 첫 문단'], vs: [{ id: 'display-font', diff: '디스플레이 글꼴은 큰 제목용 글꼴이에요.' }] },
  { id: 'tabular-nums', drawer: 'type', ko: '고정폭 숫자', en: 'Tabular numbers', hint: '자릿수가 세로로 딱 맞는 숫자', desc: '숫자마다 폭을 같게 해서 금액과 시간이 바뀌어도 흔들리지 않고 세로로 줄이 맞아요.', when: ['가격표, 타이머, 표'], vs: [{ id: 'monospace', diff: '고정폭 글꼴은 모든 글자 폭이 같아요.' }] },
  { id: 'variable-font', drawer: 'type', ko: '가변 글꼴', en: 'Variable font', hint: '한 글꼴의 굵기가 부드럽게 바뀜', desc: '글꼴 파일 하나로 굵기와 너비를 아무 값이나 부드럽게 바꿀 수 있어요.', when: ['움직이는 제목과 가벼운 웹 글꼴'], vs: [{ id: 'font-weight', diff: '굵기는 정해진 몇 단계예요.' }] },
  { id: 'did-you-mean', drawer: 'search-screen', ko: '혹시 이거 찾으세요?', en: 'Did you mean', hint: '결과 위 ‘혹시 소금빵을 찾으세요?’', desc: '오타로 검색했을 때 맞는 말을 짐작해서 바로 눌러 다시 찾게 해요.', when: ['검색 결과가 적을 때'], vs: [{ id: 'no-results', diff: '결과 없음 화면은 아무것도 없을 때예요.' }] },
  { id: 'visual-search', drawer: 'search-screen', ko: '사진으로 찾기', en: 'Visual search', hint: '사진 속 네모 틀 + ‘비슷한 빵 12개’', desc: '글 대신 사진을 찍거나 올려서 비슷한 상품과 정보를 찾아요.', when: ['쇼핑, 식물, 글자 번역'], vs: [{ id: 'voice-input', diff: '음성 입력은 말로 찾아요.' }] },
  { id: 'scroll-shadow', drawer: 'scroll', ko: '스크롤 그림자', en: 'Scroll shadow', hint: '내리면 머리줄 아래 생기는 그림자', desc: '맨 위에선 평평하다가 내리기 시작하면 머리줄 아래에 그림자가 생겨 ‘위에 더 있어요’를 알려요.', when: ['머리줄과 표 머리와 목록 끝'], vs: [{ id: 'sticky-header', diff: '스티키 헤더는 붙어 있는 것 자체예요.' }] },
  { id: 'scroll-fade', drawer: 'scroll', ko: '가장자리 흐림', en: 'Scroll fade', hint: '끝이 흐려지는 칩 줄', desc: '스크롤되는 칸의 끝을 흐리게 지워서 ‘더 있어요’를 알리고 잘린 느낌을 줄여요.', when: ['가로 칩 줄과 긴 목록'], vs: [{ id: 'horizontal-scroll', diff: '가로 스크롤 끝에 자주 붙여요.' }] },
  { id: 'dashboard-layout', drawer: 'layout', ko: '대시보드 배치', en: 'Dashboard layout', hint: '숫자 카드 줄 + 큰 그래프 + 표', desc: '위에 핵심 숫자 카드, 가운데 큰 그래프, 아래 자세한 표를 두는 관리 화면 배치예요.', when: ['관리자와 통계 화면'], vs: [{ id: 'bento-grid', diff: '벤토 그리드는 크기 다른 칸의 소개 배치예요.' }] },
  { id: 'above-the-fold', drawer: 'layout', ko: '첫 화면 경계', en: 'Above the fold', hint: '화면 중간 점선 ‘여기까지 보여요’', desc: '스크롤하지 않아도 처음 보이는 영역이에요. 가장 중요한 내용과 버튼을 이 위에 둬요.', when: ['소개와 상품 페이지 설계'], vs: [{ id: 'hero', diff: '히어로는 그 영역에 놓는 큰 첫 덩어리예요.' }] },
  { id: 'safe-area', drawer: 'layout', ko: '안전 영역', en: 'Safe area', hint: '노치 · 홈 막대를 피한 안쪽 칸', desc: '노치와 둥근 모서리와 홈 막대에 가리지 않도록 내용을 안쪽으로 들여 놓는 영역이에요.', when: ['휴대폰 앱과 모바일 웹'], vs: [{ id: 'responsive', diff: '반응형은 화면 너비에 맞추는 것이에요.' }] },
  { id: 'whitespace', drawer: 'layout', ko: '여백', en: 'Whitespace', hint: '같은 내용, 빽빽함 vs 넉넉함', desc: '요소 사이 빈 공간이에요. 여백을 넉넉히 주면 덜 복잡하고 중요한 것이 잘 보여요.', when: ['모든 화면 설계'], vs: [{ id: 'grid-system', diff: '그리드는 여백과 칸을 정하는 틀이에요.' }] },
  { id: 'vaporwave', drawer: 'style', ko: '베이퍼웨이브', en: 'Vaporwave', hint: '분홍 · 보라 노을 + 격자 바닥', desc: '80~90년대 컴퓨터 감성을 분홍과 보라 노을과 격자 바닥으로 그린 스타일이에요.', when: ['음악과 레트로 행사 페이지'], vs: [{ id: 'y2k', diff: 'Y2K는 2000년 무렵의 반짝이는 미래 감성이에요.' }, { id: 'cyberpunk', diff: '사이버펑크는 어두운 네온 도시예요.' }] },
  { id: 'material-you', drawer: 'style', ko: '머티리얼 유', en: 'Material You', hint: '배경 사진 색을 따라 바뀐 버튼 · 칩', desc: '배경화면 같은 내 사진에서 색을 뽑아 앱 전체 색을 자동으로 맞추는 스타일이에요.', when: ['안드로이드 앱과 개인화'], vs: [{ id: 'material', diff: '머티리얼 디자인의 새 버전이에요.' }] },
  { id: 'neon', drawer: 'style', ko: '네온', en: 'Neon glow', hint: '어두운 바탕에 빛나는 선 글자', desc: '어두운 바탕 위 글자와 선이 네온사인처럼 번져 빛나는 스타일이에요.', when: ['밤, 게임, 음악 행사'], vs: [{ id: 'cyberpunk', diff: '사이버펑크는 네온에 도시 · 글리치까지 더해요.' }] },
  { id: 'gradient-mesh', drawer: 'style', ko: '메시 그라데이션', en: 'Mesh gradient', hint: '여러 색이 구름처럼 섞인 배경', desc: '여러 색 점을 부드럽게 번지게 섞어 만든 몽글몽글한 배경이에요.', when: ['앱 소개와 카드 배경'], vs: [{ id: 'aurora', diff: '오로라는 띠처럼 흐르는 빛이에요.' }] },
  { id: 'high-contrast', drawer: 'style', ko: '고대비', en: 'High contrast', hint: '검정 · 노랑처럼 또렷한 색 대비', desc: '글자와 바탕 색 차이를 크게 벌려 시력이 약한 사람도 또렷하게 읽게 해요.', when: ['접근성 설정과 공공 서비스'], vs: [{ id: 'dark-mode', diff: '다크 모드는 어두운 색 바탕이에요.' }] },
  { id: 'frutiger-aero', drawer: 'style', ko: '프루티거 에어로', en: 'Frutiger Aero', hint: '물방울 · 하늘 · 풀밭 · 유리 광택 버튼', desc: '2000년대 후반 유행한 맑은 하늘, 물방울, 반짝이는 유리 버튼 스타일이에요. 요즘 다시 인기예요.', when: ['레트로, 친환경, 밝은 브랜드'], vs: [{ id: 'glassmorphism', diff: '글래스모피즘은 흐린 유리판이에요.' }, { id: 'y2k', diff: 'Y2K는 은색 · 반짝이 미래 감성이에요.' }] },
  // ─── 0.5.0 더함 2: 사이트에 없던 용어 116장 ───
  { id: 'action-sheet', drawer: 'feedback', ko: '액션 시트', en: 'Action sheet', hint: '아래에서 올라오는 버튼 목록 + 취소', desc: '휴대폰 아래에서 할 수 있는 일 몇 개를 버튼 목록으로 띄우고, 맨 아래에 취소를 따로 둬요.', when: ['사진과 글에서 더 할 일 고르기'], vs: [{ id: 'bottom-sheet', diff: '바텀시트는 내용이 자유롭고, 액션 시트는 버튼 목록만 있어요.' }] },
  { id: 'undo-history', play: true, drawer: 'feedback', ko: '되돌리기 기록', en: 'Undo history', hint: '지난 작업이 줄줄이, 한 줄을 누르면 그때로', desc: '지금까지 한 일을 목록으로 보여 주고, 원하는 지점을 누르면 그때로 되돌려요.', when: ['사진 편집과 디자인 도구'], vs: [{ id: 'snackbar', diff: '스낵바의 실행 취소는 방금 한 일 하나만 되돌려요.' }] },
  { id: 'popup-blocked', drawer: 'feedback', ko: '팝업 차단 안내', en: 'Popup blocked notice', hint: '주소창 아래 ‘팝업이 차단됐어요 · 허용’', desc: '새 창이 막혔을 때 어떻게 허용하는지 화면 위쪽에서 알려 줘요.', when: ['결제와 본인 인증 새 창'], vs: [{ id: 'banner', diff: '배너는 서비스가 알리는 공지예요.' }] },
  { id: 'session-timeout', drawer: 'feedback', ko: '세션 만료 경고', en: 'Session timeout warning', hint: '‘곧 로그아웃돼요 · 연장’ 창', desc: '오래 가만히 있으면 곧 자동으로 로그아웃된다고 알리고, 연장할 기회를 줘요.', when: ['은행, 관공서, 회사 시스템'], vs: [{ id: 'countdown', diff: '카운트다운은 남은 시간 숫자만 보여 줘요.' }] },
  { id: 'whats-new', drawer: 'feedback', ko: '새 기능 소개 창', en: 'What\'s new', hint: '‘NEW’ 그림 카드 + 점 넘기기', desc: '업데이트 뒤 처음 열면 바뀐 점을 그림과 함께 한두 장으로 소개해요.', when: ['앱 업데이트 직후'], vs: [{ id: 'walkthrough', diff: '워크스루는 처음 쓰는 사람에게 사용법을 알려 줘요.' }] },
  { id: 'feedback-widget', drawer: 'feedback', ko: '의견 보내기 버튼', en: 'Feedback widget', hint: '화면 옆에 붙은 ‘의견’ 탭', desc: '화면 가장자리에 늘 붙어 있는 작은 탭을 누르면 의견과 오류를 바로 보낼 수 있어요.', when: ['베타 서비스와 고객 지원'], vs: [{ id: 'fab', diff: '플로팅 버튼은 그 화면의 주요 작업을 해요.' }] },
  { id: 'unsaved-changes', drawer: 'feedback', ko: '저장 안 한 변경 경고', en: 'Unsaved changes warning', hint: '‘저장하지 않고 나갈까요?’', desc: '고친 내용을 저장하지 않고 나가려 할 때 멈춰서 저장과 나가기를 고르게 해요.', when: ['글쓰기와 설정 편집'], vs: [{ id: 'autosave', diff: '자동 저장이 있으면 이 경고가 필요 없어요.' }] },
  { id: 'step-loader', drawer: 'loading', ko: '단계별 로딩 문구', en: 'Step loader', hint: '‘확인 중 → 준비 중 → 거의 다 됐어요’', desc: '오래 걸리는 일을 단계 이름으로 바꿔 가며 보여 줘서 멈춘 게 아니라는 걸 알려요.', when: ['결제, 분석, 큰 파일 처리'], vs: [{ id: 'spinner', diff: '스피너는 무엇을 하는지 말하지 않아요.' }] },
  { id: 'mascot-loader', drawer: 'loading', ko: '캐릭터 로딩', en: 'Mascot loader', hint: '캐릭터가 통통 튀는 로딩', desc: '서비스 캐릭터가 움직이는 그림으로 기다리는 시간을 귀엽게 채워요.', when: ['친근한 앱과 게임'], vs: [{ id: 'spinner', diff: '스피너는 도는 고리 하나예요.' }] },
  { id: 'coupon-code', drawer: 'input', ko: '쿠폰 코드 입력', en: 'Coupon code field', hint: '코드 칸 + 적용 + ‘3,000원 할인’', desc: '받은 쿠폰 코드를 적고 적용을 누르면 바로 할인 금액을 보여 줘요.', when: ['결제 화면'], vs: [{ id: 'coupon-price', diff: '쿠폰 적용가는 상품 화면에서 미리 계산해 보여 줘요.' }], play: true },
  { id: 'eyedropper', drawer: 'input', ko: '스포이드', en: 'Eyedropper', hint: '돋보기 원으로 화면 색 찍어 오기', desc: '화면 속 아무 곳을 찍으면 그 자리의 색을 그대로 가져와요.', when: ['디자인과 그림 도구'], vs: [{ id: 'color-picker', diff: '컬러 피커는 색을 직접 골라요.' }] },
  { id: 'draft-restore', drawer: 'input', ko: '쓰던 글 이어 쓰기', en: 'Draft restore', hint: '‘어제 쓰던 글이 있어요 · 이어 쓰기’', desc: '쓰다 나간 글을 저장해 두었다가 다시 오면 이어 쓸지 물어봐요.', when: ['글쓰기와 긴 신청서'], vs: [{ id: 'autosave', diff: '자동 저장은 저장하는 것, 이어 쓰기는 다시 꺼내는 것이에요.' }] },
  { id: 'payment-widget', drawer: 'input', ko: '결제 수단 고르기', en: 'Payment method picker', hint: '카드 · 간편결제 · 계좌이체 칸', desc: '결제 화면에서 카드, 간편결제, 계좌이체 같은 결제 수단을 한곳에서 고르게 해요.', when: ['쇼핑 결제'], vs: [{ id: 'radio-card', diff: '카드형 선택지의 한 쓰임새예요.' }], play: true },
  { id: 'card-number-input', drawer: 'input', ko: '카드 번호 입력', en: 'Card number input', hint: '네 자리씩 띄어지는 번호 + 카드 그림', desc: '카드 번호를 네 자리씩 띄워 보여 주고, 앞자리로 카드 종류를 알아채 그림으로 보여 줘요.', when: ['결제와 카드 등록'], vs: [{ id: 'masked-input', diff: '자동 서식 입력의 대표 예예요.' }], play: true },
  { id: 'drop-overlay', drawer: 'input', ko: '창 전체 놓기 영역', en: 'Drop overlay', hint: '파일을 끌어오면 화면 전체가 ‘여기 놓으세요’', desc: '파일을 창 위로 끌고 오면 화면 전체가 놓는 곳으로 바뀌어, 어디에 놓아도 올라가요.', when: ['채팅, 메일, 드라이브'], vs: [{ id: 'file-upload', diff: '파일 올리기 칸은 정해진 곳에만 놓아요.' }] },
  { id: 'photo-grid-upload', drawer: 'input', ko: '사진 여러 장 올리기', en: 'Photo grid upload', hint: '사진 칸 줄 + ‘＋ 3/10’', desc: '사진을 여러 장 칸에 채우고, 몇 장까지 올릴 수 있는지와 대표 사진을 보여 줘요.', when: ['중고 거래, 리뷰, 게시글'], vs: [{ id: 'file-upload', diff: '파일 올리기는 파일 하나를 고르는 칸이에요.' }] },
  { id: 'font-size-control', drawer: 'input', ko: '글자 크기 조절', en: 'Text size control', hint: '가− 가+ 버튼, 글이 커짐', desc: '읽기 편하게 글자 크기를 키우고 줄이는 버튼이에요. 접근성 설정에서도 봐요.', when: ['뉴스와 긴 글과 공공 서비스'], vs: [{ id: 'pinch-zoom', diff: '두 손가락 확대는 화면 전체를 키워요.' }] },
  { id: 'theme-toggle', drawer: 'input', ko: '다크 모드 전환', en: 'Theme toggle', hint: '해 · 달 아이콘 스위치', desc: '밝은 화면과 어두운 화면을 해와 달 아이콘 스위치로 바꿔요.', when: ['설정과 머리줄 오른쪽'], vs: [{ id: 'dark-mode', diff: '다크 모드는 어두운 화면 스타일 그 자체예요.' }] },
  { id: 'scroll-to-agree', drawer: 'input', ko: '끝까지 읽어야 동의', en: 'Scroll to agree', hint: '약관을 끝까지 내려야 켜지는 버튼', desc: '중요한 약관은 끝까지 내려야 동의 버튼이 켜져요.', when: ['금융과 보험 약관'], vs: [{ id: 'agree-all', diff: '전체 동의는 한 번에 모두 체크해요.' }] },
  { id: 'link-preview', drawer: 'content', ko: '링크 미리보기', en: 'Link preview', hint: '주소를 붙이면 사진 · 제목 카드로', desc: '메시지에 주소를 붙이면 그 페이지의 사진, 제목, 사이트 이름을 카드로 보여 줘요.', when: ['채팅과 게시글'], vs: [{ id: 'card', diff: '카드는 내용 묶음 전체를 말해요.' }], play: true },
  { id: 'infinite-carousel', drawer: 'content', ko: '무한 캐러셀', en: 'Infinite carousel', hint: '끝에서 다시 처음으로 이어지는 카드 띠', desc: '마지막 장 다음에 첫 장이 바로 이어져서 끝없이 넘길 수 있어요.', when: ['배너와 추천 상품'], vs: [{ id: 'carousel', diff: '캐러셀은 처음과 끝이 있어요.' }] },
  { id: 'frozen-column', drawer: 'content', ko: '고정 열', en: 'Frozen column', hint: '옆으로 밀어도 첫 열은 그대로', desc: '넓은 표를 옆으로 밀어도 이름 같은 첫 열은 왼쪽에 붙어 있어요.', when: ['엑셀 같은 표와 관리자 화면'], vs: [{ id: 'sortable-table', diff: '정렬되는 표는 머리를 눌러 순서를 바꿔요.' }] },
  { id: 'product-card', drawer: 'content', ko: '상품 카드', en: 'Product card', hint: '사진 · 이름 · 할인가 · 별점 · 찜', desc: '쇼핑 목록에서 상품 하나를 사진, 이름, 가격, 별점, 찜 버튼으로 묶은 카드예요.', when: ['쇼핑몰 목록'], vs: [{ id: 'card', diff: '카드의 쇼핑몰 버전이에요.' }], play: true },
  { id: 'ticket', drawer: 'content', ko: '티켓', en: 'Ticket', hint: '절취선 있는 탑승권 · 입장권', desc: '공연과 비행기 표를 절취선과 반원 홈이 있는 티켓 모양으로 보여 줘요.', when: ['예매와 여행 앱'], vs: [{ id: 'receipt', diff: '영수증은 결제 내역이에요.' }] },
  { id: 'widget', drawer: 'content', ko: '홈 화면 위젯', en: 'Widget', hint: '앱을 안 열어도 보이는 작은 정보 칸', desc: '휴대폰 홈 화면에 앱 정보를 작은 칸으로 올려 두어 열지 않고도 보게 해요.', when: ['날씨, 일정, 배송 현황'], vs: [{ id: 'stat-card', diff: '숫자 카드는 앱 안에 있어요.' }] },
  { id: 'badge-collection', drawer: 'content', ko: '배지 진열장', en: 'Badge collection', hint: '모은 배지는 색, 못 모은 건 자물쇠', desc: '해낸 일마다 배지를 주고, 모은 것과 남은 것을 진열장처럼 보여 줘요.', when: ['학습, 운동, 게임'], vs: [{ id: 'badge', diff: '숫자 배지는 알림 개수예요.' }] },
  { id: 'profile-card', drawer: 'content', ko: '프로필 카드', en: 'Profile card', hint: '사진 · 이름 · 소개 · 팔로우', desc: '사람 하나를 사진, 이름, 한 줄 소개, 숫자, 팔로우 버튼으로 보여 줘요.', when: ['커뮤니티, SNS, 팀 소개'], vs: [{ id: 'hover-card', diff: '호버 카드는 마우스를 올리면 잠깐 떠요.' }] },
  { id: 'doc-comment', play: true, drawer: 'content', ko: '문서 속 댓글', en: 'Inline comment', hint: '글자에 칠 + 옆 댓글 카드', desc: '문서의 특정 글자에 댓글을 달면 그 부분이 칠해지고 옆에 대화가 붙어요.', when: ['문서 협업과 디자인 검토'], vs: [{ id: 'comment-thread', diff: '댓글 스레드는 글 아래에 달려요.' }] },
  { id: 'version-history', play: true, drawer: 'content', ko: '버전 기록', en: 'Version history', hint: '시간별 저장본 목록 + ‘이 버전으로 되돌리기’', desc: '문서가 언제 누구에게 어떻게 바뀌었는지 저장본 목록으로 보여 주고 되돌릴 수 있게 해요.', when: ['문서, 디자인 파일'], vs: [{ id: 'undo-history', diff: '되돌리기 기록은 지금 작업 안의 단계예요.' }] },
  { id: 'live-cursors', play: true, drawer: 'content', ko: '같이 편집 커서', en: 'Live cursors', hint: '이름표 단 다른 사람 커서들', desc: '같은 문서를 여러 명이 동시에 보면 각자의 커서가 이름표를 달고 움직여요.', when: ['실시간 협업 도구'], vs: [{ id: 'presence-dot', diff: '접속 중 점은 온라인인지 표시만 해요.' }] },
  { id: 'poll', drawer: 'content', ko: '투표', en: 'Poll', hint: '보기마다 % 막대', desc: '보기 중 하나를 고르면 각 보기의 득표 비율을 막대로 보여 줘요.', when: ['커뮤니티와 단체방'], vs: [{ id: 'survey', diff: '설문은 여러 질문을 묻는 조사예요.' }] },
  { id: 'audio-player', play: true, drawer: 'content', ko: '음악 재생 막대', en: 'Audio player', hint: '앨범 그림 · 재생 · 진행 막대', desc: '음악과 음성을 재생과 멈춤 버튼과 진행 막대, 남은 시간으로 다뤄요.', when: ['음악, 팟캐스트, 강의'], vs: [{ id: 'video-player', diff: '영상 플레이어는 화면이 있어요.' }, { id: 'audio-waveform', diff: '음성 메시지 파형은 소리 모양을 막대로 그려요.' }] },
  { id: 'more-tab', drawer: 'nav', ko: '더보기 탭', en: 'More tab', hint: '탭 바 끝 ‘⋯ 더보기’', desc: '탭이 다섯 개를 넘으면 나머지를 ‘더보기’ 탭 안 목록으로 모아요.', when: ['기능이 많은 앱'], vs: [{ id: 'tab-bar', diff: '탭 바는 다섯 개 안쪽 주요 화면만 둬요.' }] },
  { id: 'workspace-switcher', drawer: 'nav', ko: '작업 공간 바꾸기', en: 'Workspace switcher', hint: '왼쪽 위 팀 이름 ⌄ → 다른 팀 목록', desc: '한 계정으로 여러 팀과 회사 공간을 오갈 때 왼쪽 위에서 공간을 바꿔요.', when: ['협업 도구와 관리자 화면'], vs: [{ id: 'account-menu', diff: '계정 메뉴는 나에 대한 메뉴예요.' }] },
  { id: 'swipe-tabs', drawer: 'gesture', ko: '밀어서 탭 넘기기', en: 'Swipeable tabs', hint: '화면을 옆으로 밀면 다음 탭으로', desc: '탭을 누르지 않고 화면을 옆으로 밀어도 다음 탭으로 넘어가고, 밑줄이 따라와요.', when: ['뉴스와 쇼핑 카테고리'], vs: [{ id: 'scrollable-tabs', diff: '스크롤 탭은 탭 줄 자체를 밀어요.' }] },
  { id: 'two-finger-rotate', drawer: 'gesture', ko: '두 손가락 돌리기', en: 'Rotate gesture', hint: '두 손가락으로 사진을 비틀기', desc: '두 손가락을 대고 비틀면 사진과 지도가 그만큼 돌아가요.', when: ['지도, 사진 편집'], vs: [{ id: 'pinch-zoom', diff: '핀치 줌은 벌려서 키워요.' }] },
  { id: 'tap-to-focus', drawer: 'gesture', ko: '눌러서 초점 맞추기', en: 'Tap to focus', hint: '카메라 화면을 누르면 노란 네모', desc: '카메라 화면에서 누른 곳에 초점과 밝기를 맞추고, 그 자리에 네모 표시가 떠요.', when: ['카메라와 영상 통화'], vs: [{ id: 'pinch-zoom', diff: '핀치 줌은 확대예요.' }] },
  { id: 'scrubbing', play: true, drawer: 'gesture', ko: '끌어서 값 바꾸기', en: 'Scrubbing', hint: '숫자 위에서 좌우로 끌면 값이 바뀜', desc: '숫자 칸 위에서 마우스를 좌우로 끌면 값이 오르내려요. 디자인과 영상 도구에서 써요.', when: ['디자인 도구 속성 칸'], vs: [{ id: 'slider', diff: '슬라이더는 막대를 따로 그려요.' }] },
  { id: 'swipe-to-reply', drawer: 'gesture', ko: '밀어서 답장', en: 'Swipe to reply', hint: '말풍선을 옆으로 밀면 ↩ 표시', desc: '말풍선을 옆으로 살짝 밀면 그 메시지에 답장하는 상태가 돼요.', when: ['채팅 앱'], vs: [{ id: 'reply-quote', diff: '답장 인용은 그 결과로 붙는 조각이에요.' }], play: true },
  { id: 'inertia-scroll', drawer: 'gesture', ko: '관성 스크롤', en: 'Inertial scrolling', hint: '튕기면 미끄러지다 천천히 멈춤', desc: '손가락으로 튕기면 목록이 계속 미끄러지다가 서서히 멈춰요.', when: ['휴대폰 목록 전체'], vs: [{ id: 'rubber-band', diff: '러버밴드는 끝에 닿았을 때 늘어나는 것이에요.' }] },
  { id: 'like-icon', drawer: 'icon', ko: '좋아요 하트', en: 'Like icon', hint: '빈 하트 → 빨간 하트 + 숫자', desc: '하트를 누르면 채워지며 통 튀고 숫자가 하나 올라가요.', when: ['SNS, 쇼핑 찜'], vs: [{ id: 'bookmark-icon', diff: '책갈피는 나중에 보려고 저장해요.' }] },
  { id: 'bell-icon', drawer: 'icon', ko: '알림 종', en: 'Notification bell', hint: '종 + 빨간 점', desc: '종 모양은 ‘알림’이에요. 새 알림이 있으면 점이나 숫자가 붙고 흔들려요.', when: ['머리줄 오른쪽'], vs: [{ id: 'badge', diff: '배지는 종 위에 붙는 숫자예요.' }] },
  { id: 'search-icon', drawer: 'icon', ko: '돋보기', en: 'Search icon', hint: '동그라미에 손잡이', desc: '돋보기는 ‘찾기’예요. 누르면 검색 칸이 펼쳐지기도 해요.', when: ['머리줄과 목록 위'], vs: [{ id: 'search-bar', diff: '검색바는 펼쳐진 입력 칸이에요.' }] },
  { id: 'default-avatar', drawer: 'icon', ko: '기본 프로필 그림', en: 'Default avatar', hint: '회색 사람 실루엣', desc: '사진을 올리지 않은 사람에게 보여 주는 기본 그림이에요. 이름 첫 글자로 대신하기도 해요.', when: ['가입 직후와 익명 사용자'], vs: [{ id: 'avatar', diff: '아바타는 사진이 들어간 둥근 그림이에요.' }] },
  { id: 'cart-icon', drawer: 'icon', ko: '장바구니 아이콘', en: 'Cart icon', hint: '바구니 + 숫자, 담으면 톡', desc: '장바구니 모양은 ‘담은 물건’이에요. 담으면 숫자가 오르며 살짝 튀어요.', when: ['쇼핑몰 머리줄'], vs: [{ id: 'badge', diff: '배지는 담은 개수를 세요.' }] },
  { id: 'trash-icon', drawer: 'icon', ko: '휴지통 아이콘', en: 'Trash icon', hint: '뚜껑 달린 통', desc: '휴지통은 ‘지우기’예요. 되돌릴 수 없으면 빨간색으로 경고해요.', when: ['목록과 편집 화면'], vs: [{ id: 'close-icon', diff: '닫기는 지우지 않고 창만 닫아요.' }] },
  { id: 'edit-icon', drawer: 'icon', ko: '연필 아이콘', en: 'Edit icon', hint: '이름 옆 작은 연필', desc: '연필은 ‘고치기’예요. 누르면 그 자리에서 편집이 시작돼요.', when: ['프로필, 글, 설정'], vs: [{ id: 'inline-edit', diff: '제자리 편집은 연필을 누른 뒤의 모습이에요.' }] },
  { id: 'logout-icon', drawer: 'icon', ko: '로그아웃 아이콘', en: 'Log out icon', hint: '문 + 밖으로 나가는 화살표', desc: '문 밖으로 나가는 화살표는 ‘로그아웃’이에요.', when: ['계정 메뉴와 설정 맨 아래'], vs: [{ id: 'account-menu', diff: '계정 메뉴 안에 자주 있어요.' }] },
  { id: 'prompt-template', drawer: 'ai', ko: '프롬프트 템플릿', en: 'Prompt templates', hint: '‘메일 쓰기 · 요약하기’ 빈칸 카드', desc: '자주 쓰는 질문을 빈칸이 있는 카드로 준비해 두고 골라 쓰게 해요.', when: ['AI 첫 화면'], vs: [{ id: 'suggestion-chips', diff: '추천 질문은 대화 중에 이어서 물을 것을 보여 줘요.' }] },
  { id: 'agent-handoff', drawer: 'ai', ko: '사람에게 넘기기', en: 'Human handoff', aliases: ['상담원 연결'], hint: '‘상담원 연결 중’ + 사람이 들어옴', desc: 'AI가 풀기 어려운 문제는 사람 상담원에게 대화를 넘기고, 넘겼다는 걸 분명히 알려요.', when: ['고객센터 챗봇'], vs: [{ id: 'approval-request', diff: '실행 허락 묻기는 AI가 할 일을 사람에게 묻는 것이에요.' }] },
  { id: 'creativity-slider', drawer: 'ai', ko: '창의성 조절', en: 'Creativity slider', hint: '‘정확하게 ←→ 창의적으로’ 막대', desc: 'AI 답이 얼마나 정해진 대로 할지, 얼마나 자유롭게 할지를 막대로 조절해요.', when: ['글쓰기 AI, 그림 AI'], vs: [{ id: 'reasoning-toggle', diff: '깊게 생각은 시간을 더 쓰는 것이에요.' }] },
  { id: 'answer-compare', drawer: 'ai', ko: '두 답 비교', en: 'Answer comparison', hint: '답 두 개 나란히 + ‘이게 더 나아요’', desc: 'AI가 답을 두 개 보여 주고 더 나은 쪽을 고르게 해요. 고른 결과는 AI를 더 좋게 만드는 데 쓰여요.', when: ['AI 품질 개선'], vs: [{ id: 'branch-navigator', diff: '답 넘겨 보기는 한 번에 하나씩 봐요.' }] },
  { id: 'ai-badge', drawer: 'ai', ko: 'AI 생성 표시', en: 'AI-generated label', hint: '그림 구석 ‘AI로 만들었어요’', desc: 'AI가 만든 그림과 글이라는 걸 작은 표시로 밝혀서 사람이 만든 것과 헷갈리지 않게 해요.', when: ['생성 이미지, 자동 요약'], vs: [{ id: 'ai-disclaimer', diff: 'AI 안내 문구는 틀릴 수 있다는 경고예요.' }] },
  { id: 'ai-persona', drawer: 'ai', ko: 'AI 캐릭터 고르기', en: 'AI persona picker', hint: '말투가 다른 AI 캐릭터 카드', desc: '같은 AI라도 선생님, 친구, 비서처럼 말투와 역할이 다른 캐릭터를 골라 대화해요.', when: ['학습, 상담, 놀이 AI'], vs: [{ id: 'model-picker', diff: '모델 고르기는 AI 엔진 자체를 바꿔요.' }] },
  { id: 'comparison-prevention', drawer: 'dark', ko: '비교 막기', en: 'Comparison prevention', hint: '상품마다 단위 · 구성이 달라 비교가 안 됨', desc: '가격 단위나 구성을 일부러 제각각으로 적어서 어느 쪽이 싼지 비교하기 어렵게 해요.', when: ['알아 두고 쓰지 말기'], vs: [{ id: 'unit-price', diff: '단위 가격 표시가 이걸 막아 줘요.' }] },
  { id: 'loot-box', drawer: 'dark', ko: '확률 뽑기', en: 'Loot box', hint: '무엇이 나올지 모르는 상자 + 확률', desc: '돈을 내고 무엇이 나올지 모르는 상자를 열게 해서, 원하는 것이 나올 때까지 계속 사게 만들어요.', when: ['알아 두고 쓰지 말기'], vs: [{ id: 'false-urgency', diff: '거짓 긴급성과 함께 쓰이면 더 해로워요.' }] },
  { id: 'obstruction', drawer: 'dark', ko: '단계 늘려 막기', en: 'Obstruction', hint: '해지까지 ‘다음’이 끝없이', desc: '하기를 원치 않는 일(해지, 탈퇴)을 쓸데없는 단계로 길게 늘려 포기하게 만들어요.', when: ['알아 두고 쓰지 말기'], vs: [{ id: 'roach-motel', diff: '로치 모텔은 들어가긴 쉽고 나오긴 어려운 구조 전체예요.' }] },
  { id: 'virtual-currency', drawer: 'dark', ko: '게임 화폐로 가리기', en: 'Virtual currency', hint: '진짜 돈 대신 ‘보석 980개’', desc: '진짜 가격 대신 보석과 코인 같은 화폐로 값을 적어서 얼마를 쓰는지 덜 느끼게 해요.', when: ['알아 두고 쓰지 말기'], vs: [{ id: 'charm-pricing', diff: '9,900원 가격도 덜 비싸 보이게 하는 방법이에요.' }] },
  { id: 'glitch', drawer: 'style', ko: '글리치', en: 'Glitch', hint: '어긋나 번지는 빨강 · 파랑 글자', desc: '화면이 고장 난 것처럼 글자와 그림이 어긋나고 색이 갈라지는 스타일이에요.', when: ['게임, 음악, 행사'], vs: [{ id: 'cyberpunk', diff: '사이버펑크는 네온 도시 분위기 전체예요.' }] },
  { id: 'line-art', drawer: 'style', ko: '선 그림', en: 'Line art', hint: '굵기가 같은 선만으로 그린 그림', desc: '색을 거의 쓰지 않고 같은 굵기 선만으로 그린 깔끔한 그림 스타일이에요.', when: ['안내와 빈 화면 그림'], vs: [{ id: 'hand-drawn', diff: '손그림은 선이 삐뚤삐뚤해요.' }] },
  { id: '3d-render', drawer: 'style', ko: '3D 렌더', en: '3D render', hint: '말랑하게 빛나는 입체 물건', desc: '부드러운 빛과 그림자를 받은 입체 물건으로 꾸미는 스타일이에요.', when: ['앱 소개와 아이콘'], vs: [{ id: 'claymorphism', diff: '클레이모피즘은 화면 부품을 찰흙처럼 만들어요.' }] },
  { id: 'art-deco', drawer: 'style', ko: '아르데코', en: 'Art Deco', hint: '금색 부채꼴 · 대칭 선', desc: '1920년대 장식처럼 금색 선, 부채꼴, 좌우 대칭으로 고급스럽게 꾸미는 스타일이에요.', when: ['호텔과 고급 브랜드와 초대장'], vs: [{ id: 'bauhaus', diff: '바우하우스는 기본 도형과 원색이에요.' }] },
  { id: 'collage', drawer: 'style', ko: '콜라주', en: 'Collage', hint: '오려 붙인 종이 · 사진 조각', desc: '사진과 종이 조각을 오려 겹쳐 붙인 것처럼 꾸미는 스타일이에요.', when: ['잡지, 행사 포스터'], vs: [{ id: 'editorial', diff: '에디토리얼은 잡지처럼 글을 배치해요.' }] },
  { id: 'kawaii', drawer: 'style', ko: '귀여운 스타일', en: 'Kawaii', hint: '둥근 모양 · 파스텔 · 웃는 얼굴', desc: '파스텔 색, 둥근 모양, 웃는 얼굴로 귀엽게 꾸미는 스타일이에요.', when: ['어린이, 캐릭터, 문구 브랜드'], vs: [{ id: 'claymorphism', diff: '클레이모피즘도 둥글지만 입체 질감이 중심이에요.' }] },
  { id: 'coupon-card', drawer: 'price', ko: '쿠폰 카드', en: 'Coupon card', hint: '톱니 가장자리 · 할인 금액 · 받기', desc: '할인 금액과 조건을 쿠폰 모양 카드로 보여 주고 바로 받게 해요.', when: ['이벤트와 장바구니'], vs: [{ id: 'coupon-code', diff: '쿠폰 코드 입력은 받은 코드를 적는 곳이에요.' }] },
  { id: 'popular-badge', drawer: 'price', ko: '추천 · 인기 표시', en: 'Most popular badge', hint: '요금제 위 ‘가장 인기’ 리본', desc: '한 상품에 ‘가장 인기와 추천’을 달아 그쪽으로 눈과 손을 모아요.', when: ['요금제와 옵션 고르기'], vs: [{ id: 'decoy', diff: '미끼 상품은 옆에 일부러 나쁜 선택지를 둬요.' }] },
  { id: 'free-gift', drawer: 'price', ko: '사은품', en: 'Free gift', hint: '‘지금 사면 머그컵 증정’', desc: '함께 주는 선물을 크게 보여 줘서 지금 사야 할 이유를 만들어요.', when: ['쇼핑과 프로모션'], vs: [{ id: 'bundle', diff: '묶음 상품은 함께 사서 싸지는 거예요.' }] },
  { id: 'reward-points', drawer: 'price', ko: '적립금', en: 'Reward points', hint: '‘이번 주문으로 +350P’', desc: '살 때마다 쌓이는 포인트를 미리 보여 줘서 다음 구매로 이어지게 해요.', when: ['쇼핑몰과 카페 앱'], vs: [{ id: 'member-price', diff: '회원가는 바로 깎아 줘요.' }], play: true },
  { id: 'error-page', drawer: 'empty', ko: '문제가 생겼어요 화면', en: 'Error page', hint: '경고 그림 + ‘다시 시도’ + 오류 번호', desc: '예상 못 한 오류가 났을 때 사과하고, 다시 시도할 방법과 문의할 번호를 알려 줘요.', when: ['서버 오류와 앱 오류'], vs: [{ id: 'error-404', diff: '404는 없는 주소에 왔을 때예요.' }] },
  { id: 'login-required', drawer: 'empty', ko: '로그인하면 보여요', en: 'Sign-in prompt', hint: '흐린 내용 위 ‘로그인하고 보기’', desc: '로그인한 사람만 볼 수 있는 내용을 흐리게 깔고 로그인 버튼을 얹어요.', when: ['커뮤니티와 내 정보'], vs: [{ id: 'signup-wall', diff: '가입 벽은 처음부터 가입을 요구해요.' }] },
  { id: 'signal-strength', drawer: 'indicator', ko: '신호 막대', en: 'Signal strength', hint: '높이가 다른 막대 네 개', desc: '높이가 다른 막대 몇 개로 신호와 연결 세기를 보여 줘요.', when: ['휴대폰 위쪽, 와이파이, 통화 품질'], vs: [{ id: 'status-pill', diff: '상태 라벨은 글자로 상태를 알려요.' }] },
  { id: 'verified-badge', drawer: 'indicator', ko: '인증 체크 표시', en: 'Verified badge', hint: '이름 옆 파란 체크', desc: '진짜 본인과 공식 계정이라는 걸 이름 옆 체크 표시로 알려요.', when: ['SNS, 판매자, 공식 계정'], vs: [{ id: 'badge', diff: '숫자 배지는 개수를 세요.' }] },
  { id: 'viewer-count', drawer: 'indicator', ko: '지금 보는 사람 수', en: 'Live viewer count', hint: '‘지금 12명이 보고 있어요’', desc: '같은 상품과 방송을 지금 몇 명이 보고 있는지 보여 줘요. 부풀리면 다크 패턴이 돼요.', when: ['숙소, 공연, 방송'], vs: [{ id: 'fake-social-proof', diff: '거짓 숫자면 가짜 사회적 증거가 돼요.' }] },
  { id: 'unread-divider', drawer: 'indicator', ko: '여기까지 읽었어요 줄', en: 'Unread divider', hint: '채팅 사이 빨간 ‘새 메시지’ 줄', desc: '마지막으로 읽은 곳과 새 메시지 사이에 줄을 그어 어디부터 읽으면 되는지 알려요.', when: ['채팅, 메일, 피드'], vs: [{ id: 'date-divider', diff: '날짜 구분선은 날을 나눠요.' }], play: true },
  { id: 'scroll-hint', drawer: 'indicator', ko: '아래로 더 있어요 표시', en: 'Scroll hint', hint: '화면 아래 통통 튀는 ⌄', desc: '첫 화면 아래에 내용이 더 있다는 걸 튀는 화살표로 알려 줘요.', when: ['소개 페이지 첫 화면'], vs: [{ id: 'back-to-top', diff: '맨 위로 버튼은 반대로 올라가요.' }] },
  { id: 'review-tags', play: true, drawer: 'rating', ko: '리뷰 키워드 통계', en: 'Review highlights', hint: '‘맛있어요 82%’ 같은 키워드 막대', desc: '리뷰에서 많이 고른 칭찬과 아쉬운 점을 키워드별 비율로 보여 줘요.', when: ['배달과 쇼핑 리뷰'], vs: [{ id: 'rating-breakdown', diff: '별점 분포는 별 개수별 비율이에요.' }] },
  { id: 'helpful-vote', drawer: 'rating', ko: '도움돼요', en: 'Helpful vote', hint: '리뷰 아래 ‘👍 도움돼요 24’', desc: '남이 쓴 리뷰와 답변이 도움이 됐는지 눌러서 좋은 리뷰가 위로 오게 해요.', when: ['리뷰와 질문 답변'], vs: [{ id: 'feedback-thumbs', diff: '답 평가는 AI 답을 평가해요.' }] },
  { id: 'level-up', drawer: 'done', ko: '레벨 업', en: 'Level up', hint: '‘레벨 5 달성!’ + 빛나는 원', desc: '꾸준히 한 끝에 단계가 올라가면 크게 축하해서 다음 단계도 하고 싶게 만들어요.', when: ['학습, 운동, 게임'], vs: [{ id: 'confetti', diff: '컨페티는 축하 효과 그 자체예요.' }] },
  { id: 'sent-plane', drawer: 'done', ko: '보냄 종이비행기', en: 'Sent animation', hint: '종이비행기가 날아오며 ‘보냈어요’', desc: '보내기를 누르면 종이비행기가 날아가는 움직임으로 잘 보냈다고 알려 줘요.', when: ['메시지, 메일, 신청서'], vs: [{ id: 'success-state', diff: '완료 화면은 끝났다는 화면 전체예요.' }] },
  { id: 'referral', drawer: 'share', ko: '친구 초대 보상', en: 'Referral', hint: '‘친구가 가입하면 둘 다 3,000원’', desc: '친구를 초대하면 나와 친구 모두에게 보상을 준다고 알리고 초대 링크를 건네요.', when: ['앱 성장 이벤트'], vs: [{ id: 'friend-spam', diff: '연락처 전체에 몰래 보내면 친구 스팸이 돼요.' }] },
  { id: 'embed-code', drawer: 'share', ko: '퍼가기 코드', en: 'Embed code', hint: '‘<iframe…>’ 칸 + 코드 복사', desc: '영상, 지도, 글을 다른 사이트에 붙여 넣을 수 있는 코드를 주고 복사하게 해요.', when: ['영상, 지도, 설문'], vs: [{ id: 'copy-link', diff: '링크 복사는 주소만 복사해요.' }] },
  { id: 'container-transform', drawer: 'transition', ko: '카드가 커지며 열기', en: 'Container transform', hint: '카드 하나가 늘어나 상세 화면이 됨', desc: '누른 카드가 그대로 커져서 상세 화면이 되어, 어디서 왔는지 끊김 없이 이어져요.', when: ['목록 → 상세'], vs: [{ id: 'morph', diff: '모양 바꾸기는 버튼 같은 작은 것이 바뀌어요.' }, { id: 'shared-element', diff: '공유 요소 전환은 그림 하나만 날아가요.' }] },
  { id: 'karaoke-text', drawer: 'text-motion', ko: '노래방 글자', en: 'Karaoke text', hint: '왼쪽부터 색이 차오르는 가사', desc: '글자 위로 색이 왼쪽부터 차오르며 지금 읽을, 부를 곳을 알려 줘요.', when: ['가사와 읽어 주기와 학습'], vs: [{ id: 'typewriter', diff: '타자기 효과는 글자가 하나씩 생겨요.' }] },
  { id: 'mask-reveal', drawer: 'text-motion', ko: '가림막 걷히는 글자', en: 'Mask reveal', hint: '글자가 줄 아래에서 쑥 올라옴', desc: '보이지 않는 줄 아래에 숨어 있던 글자가 위로 쑥 올라오며 나타나요.', when: ['소개 사이트 큰 제목'], vs: [{ id: 'blur-in-text', diff: '블러 등장은 흐렸다가 또렷해져요.' }] },
  { id: 'odometer', drawer: 'text-motion', ko: '숫자 굴러가기', en: 'Odometer', hint: '자릿수마다 숫자가 위로 굴러감', desc: '숫자가 바뀔 때 자릿수마다 숫자 띠가 굴러가며 새 값이 돼요.', when: ['판매량과 좋아요 수와 가격'], vs: [{ id: 'count-up', diff: '카운트업은 숫자가 차례로 올라가요.' }, { id: 'split-flap', diff: '전광판 글자는 칸이 넘어가요.' }] },
  { id: 'underline-draw', drawer: 'text-motion', ko: '밑줄 그어지기', en: 'Animated underline', hint: '메뉴 아래 밑줄이 왼쪽부터 쭉', desc: '마우스를 올리면 글자 아래 밑줄이 왼쪽부터 그어져요.', when: ['메뉴와 링크'], vs: [{ id: 'highlight-marker', diff: '형광펜은 글자 뒤를 칠해요.' }] },
  { id: 'cooldown-button', drawer: 'button-state', ko: '기다렸다 누르는 버튼', en: 'Cooldown button', hint: '‘다시 받기 0:42’ 흐린 버튼', desc: '너무 자주 누르지 못하게 남은 시간이 지나야 버튼이 켜져요.', when: ['인증번호 다시 받기와 투표'], vs: [{ id: 'disabled', diff: '비활성은 조건이 맞을 때까지 막혀 있어요.' }] },
  { id: 'double-confirm-button', drawer: 'button-state', ko: '한 번 더 눌러 확인', en: 'Click again to confirm', hint: '‘삭제’ → ‘정말 삭제?’ 빨간 버튼', desc: '위험한 버튼은 한 번 누르면 ‘정말?’로 바뀌고, 한 번 더 눌러야 실행돼요. 창을 띄우지 않아 빨라요.', when: ['목록 속 삭제와 초기화'], vs: [{ id: 'alert', diff: '얼럿은 따로 창을 띄워 물어요.' }] },
  { id: 'profile-completion', drawer: 'onboarding', ko: '프로필 완성도', en: 'Profile completeness', hint: '‘프로필 60% · 사진만 넣으면 80%’', desc: '프로필을 얼마나 채웠는지 막대로 보여 주고 다음에 채울 것을 콕 집어 알려 줘요.', when: ['가입 직후, 구인, 매칭 서비스'], vs: [{ id: 'checklist-progress', diff: '체크리스트는 할 일 전체를 보여 줘요.' }] },
  { id: 'waitlist', drawer: 'onboarding', ko: '대기 명단', en: 'Waitlist', hint: '‘대기 순번 1,204번’ + 앞당기기', desc: '아직 열지 않은 서비스에 줄을 세우고, 내 순번과 앞당기는 방법을 보여 줘요.', when: ['출시 전 서비스와 베타'], vs: [{ id: 'coming-soon', diff: '곧 만나요는 알림만 받아요.' }], play: true },
  { id: 'invite-code', drawer: 'onboarding', ko: '초대 코드 입력', en: 'Invite code', hint: '칸 여섯 개에 ‘MONG__’', desc: '초대받은 사람만 가입할 수 있게 받은 초대 코드를 입력하게 해요.', when: ['초대제 서비스와 베타'], vs: [{ id: 'otp-input', diff: '인증번호 칸은 문자로 받은 숫자예요.' }] },
  { id: 'calendar-agenda', drawer: 'date', ko: '일정 목록 보기', en: 'Agenda view', hint: '날짜별로 일정이 줄줄이', desc: '달력 칸 대신 날짜별 일정을 목록으로 늘어놓아 앞으로 할 일을 한눈에 보게 해요.', when: ['일정과 예약 앱'], vs: [{ id: 'calendar-view', diff: '캘린더는 달력 칸에 보여 줘요.' }], play: true },
  { id: 'recurrence-picker', drawer: 'date', ko: '반복 설정', en: 'Recurrence picker', hint: '‘매주 월 · 수’ 요일 동그라미', desc: '일정이 매일, 매주, 매달 되풀이되게 정하고 요일을 동그라미로 골라요.', when: ['알람과 정기 결제와 일정'], vs: [{ id: 'date-picker', diff: '데이트 피커는 하루를 골라요.' }], play: true },
  { id: 'timezone-picker', drawer: 'date', ko: '시간대 함께 보기', en: 'Time zone comparison', hint: '‘서울 오후 2시 · 뉴욕 오전 0시’', desc: '다른 나라 사람과 일정을 잡을 때 시간대마다 몇 시인지 함께 보여 줘요.', when: ['해외 회의와 항공권'], vs: [{ id: 'time-picker', diff: '타임 피커는 시각을 고르는 칸이에요.' }], play: true },
  { id: 'expandable-row', drawer: 'list-view', ko: '펼치는 줄', en: 'Expandable row', hint: '줄 끝 ⌄ 누르면 아래로 상세', desc: '표와 목록의 한 줄을 누르면 그 아래로 자세한 내용이 펼쳐져요.', when: ['주문 내역과 관리자 표'], vs: [{ id: 'accordion', diff: '아코디언은 제목 묶음을 펼쳐요.' }] },
  { id: 'bulk-action-bar', drawer: 'list-view', ko: '여러 개 고른 뒤 동작 막대', en: 'Bulk action bar', hint: '체크하면 아래에 ‘3개 선택 · 이동 · 삭제’', desc: '목록에서 여러 개를 고르면 고른 개수와 할 수 있는 일이 막대로 나타나요.', when: ['메일함, 사진, 파일 목록'], vs: [{ id: 'floating-toolbar', diff: '떠 있는 툴바는 글자 서식 도구예요.' }] },
  { id: 'gantt', drawer: 'chart', ko: '간트 차트', en: 'Gantt chart', hint: '날짜 줄 위 길이 다른 일정 막대', desc: '할 일마다 시작과 끝을 가로 막대로 그려 일정이 어떻게 겹치는지 보여 줘요.', when: ['프로젝트 일정'], vs: [{ id: 'timeline', diff: '타임라인은 일어난 순서를 늘어놓아요.' }] },
  { id: 'org-chart', drawer: 'chart', ko: '조직도', en: 'Org chart', hint: '맨 위 한 칸에서 아래로 갈라지는 상자', desc: '사람과 팀이 누구 아래에 있는지 위에서 아래로 갈라지는 상자로 보여 줘요.', when: ['회사 소개와 팀 구조'], vs: [{ id: 'tree-view', diff: '트리 뷰는 폴더처럼 들여 쓴 목록이에요.' }] },
  { id: 'mind-map', drawer: 'chart', ko: '마인드맵', en: 'Mind map', hint: '가운데 낱말에서 사방으로 뻗는 가지', desc: '가운데 주제에서 생각을 가지처럼 사방으로 뻗어 이어 가요.', when: ['아이디어 정리와 회의'], vs: [{ id: 'org-chart', diff: '조직도는 위에서 아래로만 갈라져요.' }] },
  { id: 'activity-rings', drawer: 'chart', ko: '활동 링', en: 'Activity rings', hint: '겹겹이 도는 색 고리 세 개', desc: '움직임, 운동, 서 있기 같은 목표를 겹친 고리가 채워지는 정도로 보여 줘요.', when: ['운동과 건강 앱'], vs: [{ id: 'progress-circular', diff: '원형 진행 표시는 고리 하나예요.' }] },
  { id: 'choropleth', play: true, drawer: 'chart', ko: '지역 색 지도', en: 'Choropleth map', hint: '지역마다 진하기가 다른 지도', desc: '지역마다 값을 색 진하기로 칠해서 어디가 많고 적은지 지도로 보여 줘요.', when: ['지역별 매출, 인구, 투표'], vs: [{ id: 'heatmap-chart', diff: '히트맵은 표 칸을 칠해요.' }] },
  { id: 'outline-text', drawer: 'type', ko: '외곽선 글자', en: 'Outline text', hint: '속이 빈 테두리만 있는 큰 글자', desc: '글자 속은 비우고 테두리만 그려서 큰 제목을 가볍게 꾸며요.', when: ['포스터와 소개 사이트 제목'], vs: [{ id: 'display-font', diff: '디스플레이 글꼴은 큰 제목용 글꼴 자체예요.' }] },
  { id: 'emphasis-dot', drawer: 'type', ko: '드러냄표', en: 'Emphasis dots', hint: '글자 위 작은 점', desc: '강조할 글자 위에 작은 점을 찍어 눈에 띄게 해요. 한글과 한자 글에서 써요.', when: ['교재와 옛 글과 강조'], vs: [{ id: 'font-weight', diff: '굵기는 글자 자체를 두껍게 해요.' }] },
  { id: 'search-overlay', drawer: 'search-screen', ko: '전체 화면 검색', en: 'Search overlay', hint: '돋보기를 누르면 화면을 덮는 검색', desc: '검색을 누르면 화면 전체가 검색 화면으로 바뀌고 최근과 추천 검색어가 보여요.', when: ['쇼핑과 휴대폰 웹'], vs: [{ id: 'search-bar', diff: '검색바는 화면 안 칸 하나예요.' }] },
  { id: 'sticky-filter-bar', drawer: 'search-screen', ko: '붙어 있는 필터 줄', en: 'Sticky filter bar', hint: '내려도 위에 붙은 ‘정렬 · 가격 · 배송’ 칩', desc: '검색 결과를 내려도 필터 칩 줄이 위에 붙어 있어 언제든 조건을 바꿔요.', when: ['쇼핑 검색 결과'], vs: [{ id: 'filter-panel', diff: '필터 판은 조건을 자세히 고르는 큰 판이에요.' }] },
  { id: 'search-tabs', drawer: 'search-screen', ko: '검색 결과 탭', en: 'Search tabs', hint: '‘전체 · 이미지 · 상품 · 지도’', desc: '같은 검색어로 찾은 결과를 종류별 탭으로 나눠 보여 줘요.', when: ['포털과 쇼핑 검색'], vs: [{ id: 'search-scope', diff: '검색 범위는 찾기 전에 어디서 찾을지 골라요.' }] },
  { id: 'zero-query', drawer: 'search-screen', ko: '검색 전 화면', en: 'Zero-query state', hint: '입력 전 ‘요즘 많이 찾는’ 칩', desc: '아직 아무것도 치지 않았을 때 최근 검색과 인기 검색어를 미리 보여 줘요.', when: ['검색 칸을 막 눌렀을 때'], vs: [{ id: 'recent-searches', diff: '최근 검색어는 이 화면의 한 부분이에요.' }] },
  { id: 'tracking-permission', drawer: 'permission', ko: '추적 허용 묻기', en: 'Tracking permission', hint: '‘활동 추적을 허용할까요?’', desc: '다른 앱과 사이트에서의 활동을 광고에 써도 되는지 묻고, 거절도 쉽게 할 수 있어야 해요.', when: ['휴대폰 앱 첫 실행'], vs: [{ id: 'system-permission', diff: '시스템 권한은 카메라 · 위치 같은 기기 기능이에요.' }] },
  { id: 'paste-permission', drawer: 'permission', ko: '붙여넣기 알림', en: 'Paste notice', hint: '‘몽글 앱이 복사한 내용을 붙여넣었어요’', desc: '앱이 복사해 둔 내용을 몰래 읽지 못하게, 붙여넣을 때 허락을 묻거나 알려 줘요.', when: ['휴대폰과 브라우저'], vs: [{ id: 'privacy-indicator', diff: '카메라 점은 카메라가 켜졌다고 알려요.' }] },
  { id: 'stacking-cards', drawer: 'scroll', ko: '쌓이는 카드 스크롤', en: 'Stacking cards', hint: '내리면 카드가 앞 카드 위에 겹침', desc: '스크롤하면 다음 카드가 올라와 앞 카드 위에 겹겹이 쌓여요.', when: ['서비스 소개와 기능 설명'], vs: [{ id: 'scroll-reveal', diff: '스크롤 등장은 나타나기만 해요.' }] },
  { id: 'scroll-pin', drawer: 'scroll', ko: '가로로 넘어가는 고정 구간', en: 'Pinned horizontal scroll', hint: '세로로 내리는데 내용은 옆으로', desc: '한 구간에서 화면이 멈춘 채, 세로로 내리면 내용이 옆으로 넘어가요.', when: ['제품 소개와 포트폴리오'], vs: [{ id: 'horizontal-scroll', diff: '가로 스크롤은 손으로 옆으로 밀어요.' }] },
  { id: 'scroll-zoom', drawer: 'scroll', ko: '스크롤 확대', en: 'Zoom on scroll', hint: '내릴수록 사진이 커지며 화면을 채움', desc: '스크롤하면 작던 사진과 영상이 점점 커져 화면을 꽉 채워요.', when: ['제품 소개 첫 화면'], vs: [{ id: 'zoom-transition', diff: '확대 전환은 화면이 넘어갈 때예요.' }] },
  { id: 'hub-and-spoke', drawer: 'layout', ko: '허브 앤 스포크', en: 'Hub and spoke', hint: '가운데 홈에서 갈라지는 화면들', desc: '홈 화면 하나에서 각 기능으로 들어갔다가 다시 홈으로 돌아오는 구조예요.', when: ['단순한 앱, 설정, 키오스크'], vs: [{ id: 'gnb', diff: 'GNB는 어디서든 다른 메뉴로 바로 가요.' }] },
  { id: 'asymmetric', drawer: 'layout', ko: '비대칭 배치', en: 'Asymmetric layout', hint: '크기 · 위치가 일부러 어긋난 덩어리', desc: '좌우를 일부러 다르게 놓아 시선을 끌고 리듬을 만드는 배치예요.', when: ['패션, 포트폴리오, 잡지'], vs: [{ id: 'grid-system', diff: '그리드는 칸을 고르게 맞춰요.' }] },
  { id: 'sticky-sidebar', drawer: 'layout', ko: '따라오는 옆 칸', en: 'Sticky sidebar', hint: '본문을 내려도 옆 요약 칸은 그대로', desc: '긴 본문을 내려도 옆의 요약과 결제 칸은 화면에 붙어 따라와요.', when: ['상품 상세, 결제, 문서'], vs: [{ id: 'sidebar-layout', diff: '사이드바 배치는 옆 칸이 있는 구조 자체예요.' }] },
  { id: 'full-bleed', drawer: 'layout', ko: '끝까지 꽉 찬 사진', en: 'Full bleed', hint: '여백 없이 화면 끝까지 닿은 사진', desc: '사진과 색 덩어리를 여백 없이 화면 끝까지 채워 시원하고 강하게 보여요.', when: ['소개, 매거진, 상품 상세'], vs: [{ id: 'hero', diff: '히어로는 첫 화면의 큰 덩어리예요.' }] },
  // ─── 0.5.0 더함 3: 사이트에 없던 용어 110장 ───
  { id: 'email-sent', drawer: 'feedback', ko: '메일 보냈어요 화면', en: 'Check your email', hint: '봉투 그림 + ‘메일함을 확인해 주세요’', desc: '인증과 비밀번호 찾기 메일을 보낸 뒤, 어디로 보냈는지와 다시 보내기 방법을 알려 줘요.', when: ['가입 인증과 비밀번호 찾기'], vs: [{ id: 'success-state', diff: '완료 화면은 일이 끝났을 때, 이 화면은 메일을 기다릴 때예요.' }], play: true },
  { id: 'rate-limit', drawer: 'feedback', ko: '잠시 후 다시 시도', en: 'Rate limit', hint: '‘너무 자주 눌렀어요 · 30초 뒤 다시’', desc: '짧은 시간에 너무 많이 요청하면 잠깐 막고, 언제 다시 할 수 있는지 알려 줘요.', when: ['인증번호, 로그인, 검색'], vs: [{ id: 'cooldown-button', diff: '기다렸다 누르는 버튼은 버튼 자체가 막혀요.' }] },
  { id: 'inline-confirm', drawer: 'feedback', ko: '줄 안에서 확인', en: 'Inline confirmation', hint: '목록 줄이 ‘정말 지울까요? 취소 · 지우기’로 바뀜', desc: '창을 띄우지 않고 그 줄 자리에서 바로 확인을 받아요.', when: ['목록 속 삭제와 나가기'], vs: [{ id: 'popconfirm', diff: '팝 확인은 작은 말풍선을 띄워요.' }, { id: 'alert', diff: '얼럿은 화면 가운데 창이에요.' }] },
  { id: 'snooze', drawer: 'feedback', ko: '다시 알림 미루기', en: 'Snooze', hint: '알림의 ‘10분 뒤 · 내일 다시’', desc: '지금은 바쁠 때 알림을 끄지 않고 정한 시간 뒤에 다시 보여 주게 해요.', when: ['알람, 메일, 할 일'], vs: [{ id: 'push-notification', diff: '푸시 알림은 알림 그 자체예요.' }] },
  { id: 'undo-countdown', drawer: 'feedback', ko: '되돌리기 남은 시간', en: 'Undo countdown', hint: '스낵바 오른쪽 줄어드는 원 + 실행 취소', desc: '되돌릴 수 있는 시간이 얼마 남았는지 줄어드는 원으로 보여 줘요.', when: ['메일 보내기 취소와 삭제 취소'], vs: [{ id: 'snackbar', diff: '스낵바는 남은 시간을 보여 주지 않아요.' }] },
  { id: 'download-progress', drawer: 'loading', ko: '내려받기 진행', en: 'Download progress', hint: '파일 이름 · 막대 · ‘12MB / 40MB · 1분 남음’', desc: '내려받는 파일의 크기, 속도, 남은 시간을 함께 보여 줘요.', when: ['앱, 영상, 큰 파일'], vs: [{ id: 'upload-progress', diff: '업로드 진행 목록은 올리는 쪽이에요.' }] },
  { id: 'buffering', drawer: 'loading', ko: '버퍼링', en: 'Buffering', hint: '영상 가운데 도는 고리 + 회색으로 미리 받은 구간', desc: '영상을 미리 받는 동안 멈추고 고리를 돌려요. 진행 막대에 미리 받은 구간이 옅게 보여요.', when: ['영상과 음악 스트리밍'], vs: [{ id: 'spinner', diff: '스피너는 어디에나 쓰는 기다림 표시예요.' }] },
  { id: 'user-picker', drawer: 'input', ko: '사람 고르기', en: 'User picker', hint: '사진 · 이름이 있는 목록에서 사람 고르기', desc: '담당자와 받는 사람을 사진과 이름이 있는 목록에서 찾아 골라요.', when: ['협업 도구와 메일 받는 사람'], vs: [{ id: 'mention', diff: '멘션은 글 속에서 @로 불러요.' }], play: true },
  { id: 'tree-select', drawer: 'input', ko: '폴더 고르기', en: 'Tree select', hint: '접히는 폴더 목록에서 하나 고르기', desc: '폴더와 분류처럼 단계가 있는 것 중 하나를 접고 펼치며 골라요.', when: ['파일 저장 위치와 분류 선택'], vs: [{ id: 'cascader', diff: '단계 선택은 칸을 옆으로 이어 가요.' }, { id: 'tree-view', diff: '트리 뷰는 보여 주기만 해요.' }] },
  { id: 'emoji-slider', drawer: 'input', ko: '기분 슬라이더', en: 'Emoji slider', hint: '😢 ─●─ 😄 끌면 표정이 바뀜', desc: '막대를 끌면 큰 이모지 표정이 바뀌어 지금 느낌을 재미있게 골라요.', when: ['만족도, 기분 기록'], vs: [{ id: 'slider', diff: '슬라이더는 숫자를 골라요.' }, { id: 'emoji-rating', diff: '이모지 평가는 얼굴 몇 개 중 하나를 눌러요.' }] },
  { id: 'hold-to-record', drawer: 'input', ko: '꾹 눌러 녹음', en: 'Hold to record', hint: '마이크를 누르고 있는 동안 녹음 · 시간', desc: '마이크 버튼을 누르고 있는 동안 녹음되고, 떼면 보내져요. 옆으로 밀면 취소돼요.', when: ['채팅 음성 메시지'], vs: [{ id: 'voice-input', diff: '음성 입력은 말을 글로 바꿔요.' }] },
  { id: 'password-rules', drawer: 'input', ko: '비밀번호 조건 목록', en: 'Password requirements', hint: '‘8자 이상 ✓ · 숫자 ✓ · 특수문자 ✗’', desc: '비밀번호를 칠 때 지켜야 할 조건을 목록으로 보여 주고, 맞춘 것마다 체크해요.', when: ['회원 가입'], vs: [{ id: 'password-strength', diff: '비밀번호 강도는 막대 하나로 보여 줘요.' }], play: true },
  { id: 'password-confirm', drawer: 'input', ko: '비밀번호 다시 입력', en: 'Confirm password', hint: '두 번째 칸 옆 ‘일치해요 ✓’', desc: '같은 비밀번호를 한 번 더 쳐서 오타를 막고, 맞으면 바로 알려 줘요.', when: ['회원 가입과 비밀번호 바꾸기'], vs: [{ id: 'live-validation', diff: '실시간 검사의 한 예예요.' }], play: true },
  { id: 'availability-check', drawer: 'input', ko: '중복 확인', en: 'Availability check', hint: '아이디 칸 옆 ‘사용할 수 있어요’', desc: '아이디와 닉네임을 칠 때 이미 쓰는 사람이 있는지 바로 확인해 알려 줘요.', when: ['회원 가입과 가게 주소 만들기'], vs: [{ id: 'live-validation', diff: '실시간 검사는 형식이 맞는지 봐요.' }], play: true },
  { id: 'auto-grow-textarea', drawer: 'input', ko: '늘어나는 글 칸', en: 'Auto-growing textarea', hint: '칠수록 칸이 아래로 늘어남', desc: '글이 길어지면 칸이 스스로 길어져서 스크롤 없이 다 보이게 해요.', when: ['채팅과 댓글 입력'], vs: [{ id: 'textarea', diff: '텍스트 영역은 크기가 정해져 있어요.' }] },
  { id: 'barcode-scan', drawer: 'input', ko: '바코드 · QR 스캔', en: 'Scanner', hint: '카메라 화면 위 네모 틀 + 움직이는 빨간 줄', desc: '카메라로 바코드와 QR을 비추면 틀 안에서 읽어 들여요.', when: ['상품 찾기, 결제, 입장 확인'], vs: [{ id: 'qr-share', diff: 'QR 공유는 내가 QR을 보여 주는 쪽이에요.' }] },
  { id: 'location-picker', play: true, drawer: 'input', ko: '지도에서 위치 고르기', en: 'Location picker', hint: '지도를 움직이면 가운데 핀 아래 주소가 바뀜', desc: '지도를 끌어서 가운데 핀에 맞추면 그 자리의 주소를 골라요.', when: ['배달 주소와 만날 장소'], vs: [{ id: 'map-pin', diff: '지도 핀은 정해진 곳을 보여 줘요.' }] },
  { id: 'sticky-subnav', drawer: 'nav', ko: '붙는 둘째 메뉴', en: 'Sticky sub-navigation', hint: '내려도 머리줄 아래 붙는 작은 탭 줄', desc: '큰 메뉴 아래 그 페이지 안 작은 메뉴가 있고, 내려도 위에 붙어 있어요.', when: ['상품 상세와 긴 안내 페이지'], vs: [{ id: 'sticky-header', diff: '스티키 헤더는 사이트 머리줄이에요.' }] },
  { id: 'wizard-footer', drawer: 'nav', ko: '이전 · 다음 버튼 줄', en: 'Wizard footer', hint: '아래쪽 ‘이전 | 2/4 | 다음’', desc: '여러 단계 신청서 맨 아래에 이전과 다음 버튼과 지금 단계를 함께 둬요.', when: ['신청서, 설정 마법사'], vs: [{ id: 'steps', diff: '단계 표시는 맨 위에 단계 이름을 보여 줘요.' }] },
  { id: 'anchor-tabs', drawer: 'nav', ko: '앵커 탭', en: 'Anchor tabs', hint: '탭을 누르면 같은 페이지 그 자리로 스크롤', desc: '탭처럼 생겼지만 누르면 페이지가 바뀌지 않고 그 부분으로 스크롤돼요.', when: ['상품 상세와 숙소 상세'], vs: [{ id: 'tabs', diff: '탭은 누르면 내용이 바뀌어요.' }, { id: 'scroll-spy', diff: '스크롤 스파이는 지금 위치를 따라 표시해요.' }] },
  { id: 'side-sheet', drawer: 'nav', ko: '사이드 시트', en: 'Side sheet', hint: '오른쪽에서 나오는 세부 정보 판', desc: '목록을 그대로 두고 오른쪽에서 판을 꺼내 고르거나 세부를 보여 줘요.', when: ['필터와 세부 정보와 편집'], vs: [{ id: 'drawer', diff: '드로어는 메뉴가 들어 있는 판이에요.' }] },
  { id: 'faq', drawer: 'content', ko: '자주 묻는 질문', en: 'FAQ', hint: 'Q. 질문 줄을 누르면 A. 답이 펼쳐짐', desc: '자주 받는 질문과 답을 접어 두었다가 누르면 펼쳐 보여 줘요.', when: ['고객센터와 요금제 페이지'], vs: [{ id: 'accordion', diff: '아코디언은 FAQ를 만드는 부품이에요.' }] },
  { id: 'board-list', drawer: 'content', ko: '게시판 목록', en: 'Board list', hint: '번호 · 제목 · 글쓴이 · 날짜 줄', desc: '글을 번호, 제목, 글쓴이, 날짜, 조회수 줄로 늘어놓은 목록이에요.', when: ['공지사항과 커뮤니티'], vs: [{ id: 'table', diff: '테이블의 한 쓰임새예요.' }] },
  { id: 'review-photos', drawer: 'content', ko: '사진 리뷰 모아보기', en: 'Photo reviews', hint: '리뷰 위 사진 줄 + ‘+38’', desc: '리뷰 중 사진이 있는 것만 위쪽에 사진 줄로 모아 먼저 보여 줘요.', when: ['쇼핑과 맛집 리뷰'], vs: [{ id: 'thumbnail-gallery', diff: '썸네일 갤러리는 상품 사진들이에요.' }] },
  { id: 'option-sheet', drawer: 'content', ko: '옵션 고르기 시트', en: 'Option picker sheet', hint: '아래에서 올라와 사이즈 · 개수 고르고 담기', desc: '상품 옵션(크기, 색, 개수)을 아래에서 올라오는 판에서 고르고 바로 담아요.', when: ['쇼핑 상품 상세'], vs: [{ id: 'bottom-sheet', diff: '바텀시트 안에 옵션 고르기를 넣은 것이에요.' }], play: true },
  { id: 'cart-item', drawer: 'content', ko: '장바구니 줄', en: 'Cart line item', hint: '체크 · 사진 · 이름 · 수량 · 삭제', desc: '장바구니 상품 하나를 고르기 체크, 사진, 수량 조절, 삭제와 함께 한 줄에 보여 줘요.', when: ['쇼핑 장바구니'], vs: [{ id: 'list-item', diff: '리스트 줄의 쇼핑 버전이에요.' }], play: true },
  { id: 'order-summary', drawer: 'content', ko: '결제 요약', en: 'Order summary', hint: '상품 · 배송비 · 할인 · 합계 상자', desc: '결제 전에 상품 금액, 배송비, 할인, 최종 금액을 한 상자에 모아 보여 줘요.', when: ['장바구니와 결제 화면'], vs: [{ id: 'receipt', diff: '영수증은 결제가 끝난 뒤예요.' }, { id: 'hidden-costs', diff: '마지막에 갑자기 붙으면 숨은 비용이 돼요.' }], play: true },
  { id: 'address-card', drawer: 'content', ko: '배송지 카드', en: 'Address card', hint: '‘집 · 기본’ 배지 + 주소 + 변경', desc: '저장해 둔 배송지를 이름표, 주소, 연락처 카드로 보여 주고 바꿀 수 있게 해요.', when: ['결제와 내 정보'], vs: [{ id: 'description-list', diff: '항목-값 목록은 정보를 줄로 늘어놓아요.' }], play: true },
  { id: 'event-card', drawer: 'content', ko: '행사 카드', en: 'Event card', hint: '왼쪽 날짜 블록 ‘NOV 22’ + 제목 · 장소', desc: '행사와 일정을 큰 날짜 블록과 제목과 장소로 보여 줘요.', when: ['행사, 강의, 공연 목록'], vs: [{ id: 'calendar-agenda', diff: '일정 목록 보기는 날짜별 목록 전체예요.' }], play: true },
  { id: 'article-card', drawer: 'content', ko: '기사 카드', en: 'Article card', hint: '왼쪽 글 · 오른쪽 작은 사진', desc: '뉴스와 블로그 글을 제목, 요약, 출처와 오른쪽 작은 사진으로 늘어놓아요.', when: ['뉴스와 블로그 목록'], vs: [{ id: 'card', diff: '카드의 글 버전이에요.' }] },
  { id: 'numbered-steps', drawer: 'content', ko: '번호 단계 안내', en: 'Numbered steps', hint: '① ② ③ 동그라미 번호 + 설명', desc: '해야 할 일을 순서대로 번호 동그라미와 함께 늘어놓아요.', when: ['레시피와 설치 방법과 이용 안내'], vs: [{ id: 'steps', diff: '단계 표시는 지금 어디인지 진행을 보여 줘요.' }] },
  { id: 'pros-cons', drawer: 'content', ko: '장단점 비교', en: 'Pros and cons', hint: '왼쪽 초록 ✓ · 오른쪽 빨강 ✗ 두 칸', desc: '좋은 점과 아쉬운 점을 두 칸에 나눠 한눈에 비교해요.', when: ['리뷰와 제품 비교 글'], vs: [{ id: 'comparison-table', diff: '비교표는 여러 상품을 줄로 비교해요.' }] },
  { id: 'hover-zoom', drawer: 'content', ko: '올리면 확대', en: 'Hover zoom', hint: '상품 사진에 올린 자리가 크게 보임', desc: '상품 사진에 마우스를 올리면 그 부분을 크게 확대해 자세히 보여 줘요.', when: ['쇼핑 상품 사진'], vs: [{ id: 'lightbox', diff: '라이트박스는 사진을 화면 가득 띄워요.' }, { id: 'pinch-zoom', diff: '핀치 줌은 손으로 벌려 키워요.' }] },
  { id: 'shortcut-sheet', drawer: 'content', ko: '단축키 도움말', en: 'Keyboard shortcuts', hint: '? 를 누르면 뜨는 단축키 표', desc: '쓸 수 있는 키보드 단축키를 한 판에 모아 보여 줘요. 보통 ? 키로 열어요.', when: ['작업 도구, 메일, 문서'], vs: [{ id: 'kbd', diff: '키 표시는 단축키 글자 모양이에요.' }] },
  { id: 'swipe-up-more', drawer: 'gesture', ko: '위로 밀어 더 보기', en: 'Swipe up for more', hint: '화면 아래 ‘⌃ 위로 밀어 보세요’', desc: '화면을 위로 밀면 숨은 내용과 다음 콘텐츠가 올라와요.', when: ['스토리, 쇼츠, 상품 상세'], vs: [{ id: 'scroll-hint', diff: '아래로 더 있어요 표시는 내리라고 알려요.' }] },
  { id: 'overscroll-glow', drawer: 'gesture', ko: '끝 빛 번짐', en: 'Overscroll glow', hint: '목록 끝에서 당기면 위쪽이 옅게 빛남', desc: '목록 끝에서 더 당기면 끝자리가 옅게 빛나 ‘여기가 끝’이라고 알려요. 안드로이드에서 봐요.', when: ['안드로이드 목록'], vs: [{ id: 'rubber-band', diff: '러버밴드는 화면이 늘어났다 돌아와요.' }] },
  { id: 'hover-video', drawer: 'gesture', ko: '올리면 영상 미리보기', en: 'Hover video preview', hint: '썸네일에 올리면 영상이 소리 없이 재생', desc: '목록의 썸네일에 마우스를 올리면 그 자리에서 영상이 조용히 미리 재생돼요.', when: ['영상과 강의 목록'], vs: [{ id: 'video-player', diff: '영상 플레이어는 재생 화면 전체예요.' }] },
  { id: 'home-icon', drawer: 'icon', ko: '집 아이콘', en: 'Home icon', hint: '지붕 있는 집', desc: '집 모양은 ‘처음 화면으로’예요. 탭 바 맨 왼쪽에 자주 둬요.', when: ['탭 바와 머리줄'], vs: [{ id: 'back-button', diff: '뒤로 가기는 한 단계 전으로 가요.' }] },
  { id: 'download-icon', drawer: 'icon', ko: '내려받기 아이콘', en: 'Download icon', hint: '아래 화살표 + 받침', desc: '아래로 향하는 화살표와 받침은 ‘파일로 내려받기’예요.', when: ['파일, 사진, 영수증'], vs: [{ id: 'share-icon', diff: '공유 아이콘은 다른 곳으로 보내요.' }] },
  { id: 'upload-icon', drawer: 'icon', ko: '올리기 아이콘', en: 'Upload icon', hint: '위 화살표 + 구름 · 받침', desc: '위로 향하는 화살표는 ‘파일 올리기’예요.', when: ['첨부와 프로필 사진'], vs: [{ id: 'download-icon', diff: '내려받기는 화살표가 아래로 가요.' }] },
  { id: 'plus-icon', drawer: 'icon', ko: '더하기 아이콘', en: 'Plus icon', hint: '＋', desc: '더하기는 ‘새로 만들기와 추가’예요. 둥근 버튼에 넣으면 플로팅 버튼이 돼요.', when: ['새 글과 새 항목'], vs: [{ id: 'fab', diff: '플로팅 버튼 안에 자주 들어가요.' }] },
  { id: 'check-circle', drawer: 'icon', ko: '체크 원', en: 'Check circle', hint: '동그라미 안 ✓', desc: '원 안의 체크는 ‘완료와 성공’이에요. 초록색과 자주 짝을 이뤄요.', when: ['완료와 인증 완료'], vs: [{ id: 'check-animation', diff: '체크 애니메이션은 그려지는 움직임이에요.' }] },
  { id: 'warning-icon', drawer: 'icon', ko: '경고 세모', en: 'Warning icon', hint: '세모 안 느낌표', desc: '세모 안 느낌표는 ‘주의’예요. 노란색, 주황색과 함께 써요.', when: ['주의 문구와 오류'], vs: [{ id: 'info-icon', diff: '정보 아이콘은 동그라미 안 i 예요.' }] },
  { id: 'eye-icon', drawer: 'icon', ko: '눈 아이콘', en: 'Eye icon', hint: '뜬 눈 · 줄 그은 눈', desc: '뜬 눈은 ‘보기’, 줄 그은 눈은 ‘숨기기’예요. 비밀번호 칸에서 자주 봐요.', when: ['비밀번호와 공개 범위'], vs: [{ id: 'password-toggle', diff: '비밀번호 보기는 이 아이콘을 쓰는 기능이에요.' }] },
  { id: 'lock-icon', drawer: 'icon', ko: '자물쇠 아이콘', en: 'Lock icon', hint: '잠긴 자물쇠', desc: '자물쇠는 ‘잠김, 비공개, 안전’이에요. 열린 자물쇠는 ‘공개’예요.', when: ['비공개 글과 결제 보안'], vs: [{ id: 'no-access', diff: '접근 불가 화면에 자주 들어가요.' }] },
  { id: 'chat-icon', drawer: 'icon', ko: '말풍선 아이콘', en: 'Chat icon', hint: '꼬리 달린 말풍선', desc: '말풍선은 ‘댓글, 채팅, 문의’예요.', when: ['댓글 수와 고객 문의'], vs: [{ id: 'chat-bubble', diff: '말풍선은 실제 메시지예요.' }] },
  { id: 'location-icon', play: true, drawer: 'icon', ko: '위치 아이콘', en: 'Location icon', hint: '물방울 모양 핀', desc: '물방울 핀은 ‘위치와 지도’예요.', when: ['주소와 매장 찾기'], vs: [{ id: 'map-pin', diff: '지도 핀은 지도 위에 꽂힌 것이에요.' }] },
  { id: 'camera-icon', drawer: 'icon', ko: '카메라 아이콘', en: 'Camera icon', hint: '렌즈 달린 카메라', desc: '카메라는 ‘사진 찍기와 사진 올리기’예요.', when: ['프로필 사진과 리뷰 사진'], vs: [{ id: 'file-upload', diff: '파일 올리기 칸에 자주 들어가요.' }] },
  { id: 'image-generating', drawer: 'ai', ko: '그림 그리는 중', en: 'Image generating', hint: '흐린 그림이 점점 선명해짐', desc: 'AI가 그림을 만드는 동안 흐린 그림이 점점 또렷해지며 진행을 보여 줘요.', when: ['그림 만들기 AI'], vs: [{ id: 'blur-up', diff: '블러 업은 이미 있는 사진을 불러올 때예요.' }] },
  { id: 'ai-diff', drawer: 'ai', ko: 'AI가 고친 부분 표시', en: 'AI edit diff', hint: '지운 글은 줄 · 새 글은 초록', desc: 'AI가 글을 다듬으면 지운 부분과 새로 넣은 부분을 색으로 보여 주고, 받아들일지 고르게 해요.', when: ['글 다듬기와 코드 고치기'], vs: [{ id: 'diff-view', diff: '바뀐 부분 비교의 AI 버전이에요.' }] },
  { id: 'voice-transcript', drawer: 'ai', ko: '말 받아쓰기', en: 'Live transcript', hint: '말하는 동안 글자가 줄줄 나타남', desc: '말하는 내용을 실시간으로 글로 받아써서 보여 줘요.', when: ['회의 기록과 음성 메모'], vs: [{ id: 'voice-input', diff: '음성 입력은 받아쓴 글을 칸에 넣어요.' }] },
  { id: 'deep-research', drawer: 'ai', ko: '깊이 조사', en: 'Deep research', hint: '‘출처 18개 읽는 중’ + 늘어나는 출처', desc: 'AI가 여러 자료를 오래 찾아 읽고 정리해요. 읽은 출처가 늘어나는 걸 보여 줘요.', when: ['보고서, 비교 조사'], vs: [{ id: 'agent-steps', diff: '진행 단계 표시는 할 일 순서를 보여 줘요.' }] },
  { id: 'ai-overview', drawer: 'ai', ko: '검색 위 AI 요약', en: 'AI overview', hint: '검색 결과 맨 위 AI가 정리한 답', desc: '검색 결과 맨 위에 AI가 여러 결과를 정리한 짧은 답을 보여 주고 출처를 붙여요.', when: ['검색 엔진과 쇼핑 검색'], vs: [{ id: 'ai-summary', diff: '요약 카드는 긴 글 하나를 줄여요.' }] },
  { id: 'computer-use', drawer: 'ai', ko: 'AI 화면 조작', en: 'Computer use', hint: 'AI 커서가 화면을 대신 누르고 있음', desc: 'AI가 사람 대신 화면을 보고 누르고 적으며 일해요. 지금 무엇을 하는지 보여 주고 언제든 멈추게 해요.', when: ['예약 대행과 반복 업무'], vs: [{ id: 'approval-request', diff: '실행 허락 묻기로 중요한 순간마다 멈춰요.' }] },
  { id: 'translate-toggle', drawer: 'ai', ko: '원문 · 번역 바꾸기', en: 'Translate toggle', hint: '글 위 ‘번역 보기 ↔ 원문 보기’', desc: '다른 나라 말 글을 자동으로 번역해 보여 주고, 원문과 오가며 볼 수 있게 해요.', when: ['리뷰와 SNS 글과 댓글'], vs: [{ id: 'globe-icon', diff: '언어 아이콘은 사이트 전체 언어를 바꿔요.' }] },
  { id: 'rating-nag', drawer: 'dark', ko: '별점 조르기', en: 'Rating nag', hint: '‘별 5개 주실 거죠?’ 반복 팝업', desc: '쓰는 중간에 계속 별점을 달라고 창을 띄우고, 5점만 앱스토어로 보내요.', when: ['알아 두고 쓰지 말기'], vs: [{ id: 'nagging', diff: '반복 조르기의 별점 버전이에요.' }] },
  { id: 'fine-print', drawer: 'dark', ko: '깨알 글씨 조건', en: 'Fine print', hint: '큰 ‘무료!’ 아래 아주 작은 조건', desc: '중요한 조건을 아주 작고 흐린 글씨로 숨겨 읽지 않게 만들어요.', when: ['알아 두고 쓰지 말기'], vs: [{ id: 'hidden-costs', diff: '숨은 비용은 마지막에 요금이 붙어요.' }] },
  { id: 'fake-discount', drawer: 'dark', ko: '부풀린 원래 가격', en: 'Inflated original price', hint: '언제나 ‘70% 할인’인 줄 그은 가격', desc: '원래 가격을 부풀려 적고 늘 큰 할인처럼 보이게 해요.', when: ['알아 두고 쓰지 말기'], vs: [{ id: 'sale-price', diff: '정직한 할인가 표시와 구별해요.' }, { id: 'anchoring', diff: '앵커링을 나쁘게 쓴 거예요.' }] },
  { id: 'default-public', drawer: 'dark', ko: '기본 공개 설정', en: 'Public by default', hint: '새 글 공개 범위가 처음부터 ‘전체 공개’', desc: '개인 정보와 글이 처음부터 모두에게 보이게 설정해 두고, 바꾸는 곳은 찾기 어렵게 해요.', when: ['알아 두고 쓰지 말기'], vs: [{ id: 'preselection', diff: '기본 선택 함정의 개인 정보 버전이에요.' }] },
  { id: 'retro-terminal', drawer: 'style', ko: '레트로 터미널', en: 'Retro terminal', hint: '검은 바탕에 초록 고정폭 글자 + 깜빡이는 커서', desc: '옛날 컴퓨터 화면처럼 검은 바탕에 초록 글자와 줄무늬로 꾸미는 스타일이에요.', when: ['개발자 도구와 레트로 행사'], vs: [{ id: 'monospace', diff: '고정폭 글꼴을 써요.' }, { id: 'cyberpunk', diff: '사이버펑크는 네온 도시예요.' }] },
  { id: 'riso', drawer: 'style', ko: '리소 인쇄', en: 'Riso print', hint: '겹친 형광 분홍 · 파랑, 살짝 어긋난 망점', desc: '리소 인쇄기처럼 형광 잉크 두세 가지를 겹치고 일부러 살짝 어긋나게 찍은 스타일이에요.', when: ['포스터와 독립 출판과 행사'], vs: [{ id: 'duotone', diff: '듀오톤은 두 색으로 사진을 칠해요.' }] },
  { id: 'paper', drawer: 'style', ko: '종이 질감', en: 'Paper texture', hint: '누런 종이 바탕 · 찢어진 가장자리', desc: '종이 결, 그림자, 찢어진 가장자리로 손으로 만든 느낌을 주는 스타일이에요.', when: ['일기, 레시피, 문구'], vs: [{ id: 'skeuomorphism', diff: '스큐어모피즘은 실제 물건처럼 그려요.' }] },
  { id: 'wireframe-style', drawer: 'style', ko: '선만 있는 UI', en: 'Outline UI', hint: '색 없이 검은 테두리 선만', desc: '면을 칠하지 않고 얇은 선만으로 칸과 버튼을 그리는 담백한 스타일이에요.', when: ['개발자 도구와 포트폴리오'], vs: [{ id: 'minimalism', diff: '미니멀리즘은 덜어내는 생각 전체예요.' }] },
  { id: 'gradient-border', drawer: 'style', ko: '그라데이션 테두리', en: 'Gradient border', hint: '카드 테두리만 무지개처럼 빛남', desc: '카드와 버튼의 테두리만 그라데이션으로 칠해 은근히 돋보이게 해요.', when: ['요금제 강조와 AI 기능'], vs: [{ id: 'aurora', diff: '오로라는 바탕 전체가 빛나요.' }] },
  { id: 'pastel', drawer: 'style', ko: '파스텔', en: 'Pastel', hint: '옅은 분홍 · 하늘 · 민트 색', desc: '채도가 낮고 밝은 파스텔 색으로 부드럽고 편안하게 꾸며요.', when: ['육아, 다이어리, 뷰티'], vs: [{ id: 'kawaii', diff: '귀여운 스타일은 둥근 모양과 표정까지 더해요.' }] },
  { id: 'chrome-type', drawer: 'style', ko: '크롬 글자', en: 'Chrome type', hint: '거울처럼 반짝이는 금속 글자', desc: '금속과 거울처럼 위아래 빛이 갈라진 반짝이는 글자 스타일이에요.', when: ['Y2K, 음악, 패션'], vs: [{ id: 'y2k', diff: 'Y2K 스타일에서 자주 써요.' }] },
  { id: 'flash-sale', drawer: 'price', ko: '타임 세일 띠', en: 'Flash sale bar', hint: '‘타임 세일 02:14:09 남음’ 빨간 띠', desc: '정해진 시간에만 싸게 파는 상품 위에 남은 시간을 띠로 보여 줘요.', when: ['쇼핑 특가'], vs: [{ id: 'false-urgency', diff: '끝나도 다시 시작하면 거짓 긴급성이에요.' }], play: true },
  { id: 'price-drop-alert', drawer: 'price', ko: '가격 내림 알림', en: 'Price drop alert', hint: '‘가격이 내려가면 알려 드릴게요’ 종', desc: '관심 상품 가격이 내려가면 알려 주겠다고 해서 다시 오게 만들어요.', when: ['쇼핑과 항공권'], vs: [{ id: 'notification-optin', diff: '알림 받기 허락을 함께 물어요.' }], play: true },
  { id: 'cashback', drawer: 'price', ko: '캐시백', en: 'Cashback', hint: '‘결제하면 1,200원 돌려받아요’', desc: '산 뒤에 돈 일부를 포인트와 현금으로 돌려준다고 미리 보여 줘요.', when: ['간편결제와 카드 혜택'], vs: [{ id: 'reward-points', diff: '적립금은 가게 안에서만 쓰는 포인트예요.' }], play: true },
  { id: 'subscription-pause', drawer: 'price', ko: '해지 대신 일시정지', en: 'Subscription pause', hint: '‘한 달 쉬기’ · ‘해지하기’ 두 버튼', desc: '해지하려는 사람에게 잠깐 쉬기를 함께 보여 줘요. 해지도 똑같이 쉬워야 정직해요.', when: ['구독 해지 화면'], vs: [{ id: 'roach-motel', diff: '해지 버튼을 숨기면 로치 모텔이 돼요.' }] },
  { id: 'diary-study', drawer: 'research', ko: '일기 연구', en: 'Diary study', hint: '며칠 동안 쓴 사용 일기 카드', desc: '참여자가 며칠과 몇 주 동안 서비스를 쓸 때마다 짧은 일기를 남기게 해 실제 생활 속 사용을 알아봐요.', when: ['오래 쓰는 서비스와 습관 앱'], vs: [{ id: 'user-interview', diff: '인터뷰는 한 번 만나 깊게 물어요.' }] },
  { id: 'tree-test', drawer: 'research', ko: '트리 테스트', en: 'Tree testing', hint: '메뉴 글자 목록만 주고 ‘어디서 찾을까요?’', desc: '그림 없이 메뉴 이름만 보여 주고 원하는 걸 어디서 찾는지 골라 보게 해서 메뉴 구조를 시험해요.', when: ['메뉴 구조 정할 때'], vs: [{ id: 'card-sorting', diff: '카드 소팅은 사람들이 직접 묶어 보게 해요.' }] },
  { id: 'eye-tracking', drawer: 'research', ko: '시선 추적', en: 'Eye tracking', hint: '화면 위 시선이 머문 동그라미와 선', desc: '사람이 화면 어디를 어떤 순서로 보는지 기기로 따라가 기록해요.', when: ['첫 화면, 광고 위치 정할 때'], vs: [{ id: 'heatmap-research', diff: '히트맵은 여러 사람의 시선을 색으로 합쳐요.' }] },
  { id: 'guerrilla-test', drawer: 'research', ko: '게릴라 테스트', en: 'Guerrilla testing', hint: '카페에서 휴대폰 보여 주며 5분 묻기', desc: '카페와 길에서 지나가는 사람에게 짧게 써 보게 하고 바로 의견을 들어요. 싸고 빨라요.', when: ['초기 아이디어 검증'], vs: [{ id: 'usability-test', diff: '사용성 테스트는 정해진 사람과 계획대로 해요.' }] },
  { id: 'deleted-content', drawer: 'empty', ko: '삭제된 글', en: 'Deleted content', hint: '‘삭제된 댓글이에요’ 회색 줄', desc: '지워진 글 자리에 회색 안내를 남겨 대화 흐름이 끊기지 않게 해요.', when: ['댓글, 채팅, 게시판'], vs: [{ id: 'empty-state', diff: '빈 화면은 처음부터 없는 경우예요.' }] },
  { id: 'last-seen', drawer: 'indicator', ko: '마지막 접속', en: 'Last seen', hint: '이름 아래 ‘5분 전 활동’', desc: '그 사람이 마지막으로 언제 접속했는지 글로 보여 줘요.', when: ['채팅과 중고 거래'], vs: [{ id: 'presence-dot', diff: '접속 중 점은 지금 접속했는지만 보여 줘요.' }] },
  { id: 'beta-badge', drawer: 'indicator', ko: '베타 표시', en: 'Beta badge', hint: '메뉴 옆 작은 ‘BETA’ 배지', desc: '아직 시험 중인 기능에 BETA 표시를 붙여 바뀔 수 있다고 알려요.', when: ['새 기능과 실험 기능'], vs: [{ id: 'new-badge', diff: '새 글 표시는 새로 생긴 것을 알려요.' }] },
  { id: 'like-ratio', drawer: 'rating', ko: '좋아요 · 싫어요 비율', en: 'Like ratio', hint: '👍 92% 막대 + 👎', desc: '좋아요와 싫어요 수를 막대 하나의 비율로 보여 줘요.', when: ['영상과 게시글 평가'], vs: [{ id: 'rating', diff: '별점은 1~5점이에요.' }] },
  { id: 'streak-calendar', drawer: 'done', ko: '도장 달력', en: 'Streak calendar', hint: '해낸 날마다 도장이 찍힌 달력', desc: '매일 해낸 날에 도장을 찍어 꾸준함을 한눈에 보여 줘요.', when: ['운동, 공부, 출석 체크'], vs: [{ id: 'contribution-graph', diff: '잔디 그래프는 진하기로 양을 보여 줘요.' }] },
  { id: 'badge-earned', drawer: 'done', ko: '배지 받음', en: 'Badge earned', hint: '빛나는 배지 + ‘첫 주문 배지를 받았어요’', desc: '목표를 이루면 배지를 크게 보여 주며 축하해요.', when: ['게임, 학습, 쇼핑 미션'], vs: [{ id: 'badge-collection', diff: '배지 진열장은 모은 배지 전체예요.' }] },
  { id: 'nearby-share', drawer: 'share', ko: '가까운 기기로 보내기', en: 'Nearby share', hint: '둘레 동그라미 안 주변 사람 얼굴', desc: '가까이 있는 기기를 찾아 동그라미로 보여 주고, 누르면 바로 보내요.', when: ['사진과 파일 주고받기'], vs: [{ id: 'share-sheet', diff: '공유 시트는 보낼 곳 목록 전체예요.' }] },
  { id: 'circle-reveal', drawer: 'transition', ko: '원으로 펼쳐지기', en: 'Circular reveal', hint: '누른 자리에서 원이 커지며 새 화면', desc: '누른 버튼 자리에서 원이 커지며 다음 화면이 드러나요.', when: ['다크 모드 전환과 화면 열기'], vs: [{ id: 'ripple', diff: '물결 퍼짐은 누른 표시일 뿐이에요.' }] },
  { id: 'page-curl', drawer: 'transition', ko: '책장 넘기기', en: 'Page curl', hint: '모서리가 말리며 다음 쪽', desc: '종이 책처럼 모서리가 말려 넘어가며 다음 쪽이 나와요.', when: ['전자책과 잡지 앱'], vs: [{ id: 'flip-transition', diff: '뒤집기 전환은 카드가 통째로 돌아요.' }] },
  { id: 'layout-animation', drawer: 'transition', ko: '모양 바꿈 움직임', en: 'Layout animation', hint: '목록 ↔ 격자로 바꿀 때 칸이 미끄러짐', desc: '보기 방식을 바꿀 때 칸이 순간이동하지 않고 새 자리로 미끄러져 가요.', when: ['목록과 격자 전환과 정렬'], vs: [{ id: 'view-toggle', diff: '보기 바꾸기 버튼과 함께 써요.' }] },
  { id: 'letter-bounce', drawer: 'text-motion', ko: '통통 튀는 글자', en: 'Bouncing letters', hint: '글자가 하나씩 차례로 튀어 오름', desc: '글자 하나하나가 차례로 튀어 올라 즐거운 느낌을 줘요.', when: ['축하, 게임, 아이 서비스'], vs: [{ id: 'stagger-text', diff: '텍스트 스태거는 차례로 나타나기만 해요.' }] },
  { id: 'text-wave', drawer: 'text-motion', ko: '물결 글자', en: 'Wave text', hint: '글자가 물결처럼 오르내림', desc: '글자들이 물결치듯 위아래로 이어서 움직여요.', when: ['로딩 문구와 행사 제목'], vs: [{ id: 'letter-bounce', diff: '통통 튀는 글자는 한 번씩 튀어요.' }] },
  { id: 'button-badge', drawer: 'button-state', ko: '숫자 붙은 버튼', en: 'Button with badge', hint: '‘장바구니’ 버튼 모서리 숫자', desc: '버튼 모서리에 숫자를 붙여 안에 몇 개가 있는지 알려 줘요.', when: ['장바구니, 알림, 메시지'], vs: [{ id: 'badge', diff: '배지 자체의 이름이에요.' }] },
  { id: 'progress-button', drawer: 'button-state', ko: '차오르는 버튼', en: 'Progress button', hint: '‘업로드 중 64%’ 버튼 안이 차오름', desc: '버튼 안이 진행만큼 차올라, 따로 진행 막대 없이 진행을 보여 줘요.', when: ['올리기, 내려받기, 설치'], vs: [{ id: 'loading-button', diff: '로딩 버튼은 얼마나 됐는지 몰라요.' }] },
  { id: 'welcome-back', drawer: 'onboarding', ko: '다시 오셨네요', en: 'Welcome back', hint: '‘몽글님, 다시 반가워요’ + 이어 보기', desc: '오랜만에 온 사람에게 인사하고 하던 일을 이어서 할 수 있게 해요.', when: ['오랜만에 연 앱'], vs: [{ id: 'draft-restore', diff: '쓰던 글 이어 쓰기와 비슷한 생각이에요.' }] },
  { id: 'account-type', drawer: 'onboarding', ko: '가입 유형 고르기', en: 'Account type picker', hint: '‘개인 · 사업자’ 큰 카드 둘', desc: '가입 처음에 개인과 사업자처럼 쓰는 사람 종류를 골라 맞춤 화면으로 보내요.', when: ['가입과 판매자 등록'], vs: [{ id: 'radio-card', diff: '카드형 선택지를 써요.' }] },
  { id: 'week-strip', drawer: 'date', ko: '주간 날짜 띠', en: 'Week strip', hint: '월 화 수 목 금 가로 날짜, 오늘 동그라미', desc: '이번 주 날짜를 가로 띠로 보여 주고 옆으로 넘겨 하루를 골라요.', when: ['예약, 일정, 운동 기록'], vs: [{ id: 'date-picker', diff: '데이트 피커는 한 달을 보여 줘요.' }], play: true },
  { id: 'time-range', drawer: 'date', ko: '시간 범위 고르기', en: 'Time range slider', hint: '9:00 ●━━● 18:00 두 손잡이', desc: '시작과 끝 시간을 손잡이 두 개로 한 번에 골라요.', when: ['영업시간과 알림 받을 시간'], vs: [{ id: 'range-slider', diff: '범위 슬라이더의 시간 버전이에요.' }] },
  { id: 'schedule-picker', drawer: 'date', ko: '시간표에서 끌어 고르기', en: 'Schedule picker', hint: '주간 시간표 칸을 끌어서 색칠', desc: '요일 × 시간 칸을 끌어서 되는 시간을 한 번에 칠해 골라요.', when: ['모임 시간 맞추기와 상담 예약'], vs: [{ id: 'drag-select', diff: '끌어서 여러 개 고르기를 시간표에 쓴 거예요.' }] },
  { id: 'responsive-table', drawer: 'list-view', ko: '카드로 바뀌는 표', en: 'Responsive table', hint: '휴대폰에서 표 한 줄이 카드 한 장으로', desc: '넓은 화면에선 표, 좁은 화면에선 줄마다 카드로 바꿔 옆으로 밀지 않아도 보이게 해요.', when: ['관리자 화면, 주문 목록'], vs: [{ id: 'frozen-column', diff: '고정 열은 표를 그대로 두고 옆으로 밀어요.' }] },
  { id: 'radial-bar', drawer: 'chart', ko: '원형 막대 그래프', en: 'Radial bar chart', hint: '겹겹 원호 길이로 비교', desc: '막대를 원호로 휘어 겹쳐 놓고 길이로 비교해요.', when: ['목표 달성과 항목 비교'], vs: [{ id: 'activity-rings', diff: '활동 링은 목표 세 개를 고리로 보여 줘요.' }] },
  { id: 'histogram', drawer: 'chart', ko: '히스토그램', en: 'Histogram', hint: '붙어 있는 막대로 그린 분포', desc: '값이 어느 구간에 많이 몰렸는지 붙어 있는 막대로 보여 줘요.', when: ['가격대와 나이대 분포'], vs: [{ id: 'bar-chart', diff: '막대 그래프는 항목끼리 비교해요.' }] },
  { id: 'box-plot', drawer: 'chart', ko: '박스 플롯', en: 'Box plot', hint: '상자와 수염으로 그린 분포', desc: '값들의 가운데와 위아래 범위를 상자와 수염으로 요약해요.', when: ['점수와 가격 분포 비교'], vs: [{ id: 'histogram', diff: '히스토그램은 분포를 막대로 보여 줘요.' }] },
  { id: 'bubble-chart', drawer: 'chart', ko: '버블 차트', en: 'Bubble chart', hint: '크기가 다른 동그라미 흩뿌림', desc: '점의 위치에 크기까지 더해 세 가지 값을 한 번에 보여 줘요.', when: ['시장과 상품 비교'], vs: [{ id: 'scatter-plot', diff: '산점도는 점 크기가 같아요.' }] },
  { id: 'fluid-type', drawer: 'type', ko: '화면 따라 크는 글자', en: 'Fluid typography', hint: '넓은 화면에선 크고 좁으면 작아지는 제목', desc: '화면 너비에 따라 글자 크기가 부드럽게 커지고 작아져요 (CSS clamp).', when: ['반응형 사이트 제목'], vs: [{ id: 'type-scale', diff: '타입 스케일은 크기 단계를 정해요.' }] },
  { id: 'middle-truncation', drawer: 'type', ko: '가운데 말줄임', en: 'Middle truncation', hint: '‘여행사진_2026…_최종.jpg’', desc: '긴 파일 이름은 앞뒤를 남기고 가운데를 줄여서 확장자와 구분이 보이게 해요.', when: ['파일 목록과 긴 주소'], vs: [{ id: 'truncation', diff: '보통 말줄임은 끝을 잘라요.' }] },
  { id: 'instant-search', drawer: 'search-screen', ko: '치는 대로 결과', en: 'Instant search', hint: '글자 칠 때마다 아래 결과가 바로 바뀜', desc: '검색 버튼을 누르지 않아도 한 글자 칠 때마다 결과가 바로 바뀌어요.', when: ['사전, 쇼핑, 설정 찾기'], vs: [{ id: 'autocomplete', diff: '자동 완성은 검색어 후보를 보여 줘요.' }] },
  { id: 'voice-search', drawer: 'search-screen', ko: '말로 찾기', en: 'Voice search', hint: '검색칸 마이크 → ‘말해 보세요’ 물결', desc: '마이크를 누르고 말하면 그 말로 검색해요.', when: ['휴대폰 검색과 운전 중'], vs: [{ id: 'voice-input', diff: '음성 입력은 아무 칸에나 말로 적어요.' }] },
  { id: 'permission-settings', drawer: 'permission', ko: '권한 관리 목록', en: 'Permission settings', hint: '카메라 · 위치 · 알림 줄마다 스위치', desc: '앱에 준 권한을 한곳에 모아 보여 주고 언제든 끄고 켜게 해요.', when: ['설정 › 개인정보'], vs: [{ id: 'system-permission', diff: '시스템 권한 창은 처음 한 번 물어요.' }] },
  { id: 'progress-to-top', drawer: 'scroll', ko: '읽은 만큼 차는 맨 위로', en: 'Scroll progress button', hint: '오른쪽 아래 원이 차오르는 ↑ 버튼', desc: '얼마나 읽었는지 원으로 보여 주고, 누르면 맨 위로 가요.', when: ['긴 글과 블로그'], vs: [{ id: 'back-to-top', diff: '맨 위로 버튼에 읽은 양을 더한 거예요.' }, { id: 'reading-progress', diff: '읽기 진행 표시는 위쪽 막대예요.' }] },
  { id: 'sticky-video', drawer: 'scroll', ko: '따라오는 작은 영상', en: 'Sticky mini player', hint: '내리면 영상이 구석 작은 창으로 따라옴', desc: '영상을 보다가 아래로 내리면 영상이 구석 작은 창으로 줄어 계속 재생돼요.', when: ['뉴스, 영상, 강의'], vs: [{ id: 'video-player', diff: '영상 플레이어 자체예요.' }] },
  { id: 'focus-mode', drawer: 'layout', ko: '집중 모드', en: 'Focus mode', hint: '가운데 글만 또렷, 나머지 흐림', desc: '메뉴와 곁가지를 숨기거나 흐리게 해서 지금 하는 일에만 집중하게 해요.', when: ['글쓰기, 읽기, 공부 앱'], vs: [{ id: 'single-column', diff: '한 단 배치는 늘 한 줄로 놓아요.' }] },
  { id: 'layers', drawer: 'layout', ko: '겹 층 (z-index)', en: 'Layers', hint: '바탕 · 카드 · 팝업 · 알림 순서로 쌓인 판', desc: '화면 요소들이 바탕 → 카드 → 떠 있는 판 → 알림 순서로 쌓여 무엇이 위에 오는지 정해요.', when: ['팝업이 가려질 때와 디자인 시스템'], vs: [{ id: 'isometric', diff: '아이소메트릭은 비스듬한 입체 그림 스타일이에요.' }] },
  { id: 'gutter', drawer: 'layout', ko: '거터 (단 사이 여백)', en: 'Gutter', hint: '칸 사이 일정한 빈 줄', desc: '격자 칸과 칸 사이의 일정한 빈 공간이에요. 같게 맞추면 정돈돼 보여요.', when: ['그리드 설계'], vs: [{ id: 'whitespace', diff: '여백은 빈 공간 전체를 말해요.' }] },
  { id: 'breakpoints', drawer: 'layout', ko: '중단점', en: 'Breakpoints', hint: '휴대폰 · 태블릿 · PC 너비 눈금', desc: '화면 너비가 이 값을 넘으면 배치를 바꾸는 기준점이에요. 예: 600, 840, 1200.', when: ['반응형 설계'], vs: [{ id: 'responsive', diff: '반응형은 이 기준으로 배치를 바꾸는 것이에요.' }] },
  { id: 'max-width-container', drawer: 'layout', ko: '최대 너비 칸', en: 'Container', hint: '넓은 화면에서도 가운데 일정 폭', desc: '아주 넓은 화면에서 글이 너무 길어지지 않게 내용 폭을 정해 가운데 두는 칸이에요.', when: ['글 페이지, 쇼핑몰'], vs: [{ id: 'single-column', diff: '한 단 배치와 자주 함께 써요.' }] },
  // ─── 0.5.0 더함 4: 사이트에 없던 용어 112장 ───
  { id: 'acknowledge-dialog', drawer: 'feedback', ko: '이해했어요 확인 창', en: 'Acknowledge dialog', hint: '‘내용을 이해했어요’ 체크해야 켜지는 버튼', desc: '되돌릴 수 없는 일 앞에서 안내를 읽고 체크해야 버튼이 켜져요.', when: ['계정 삭제와 큰 송금'], vs: [{ id: 'type-to-confirm', diff: '이름 입력해 확인은 직접 적게 해요.' }] },
  { id: 'progress-dialog', drawer: 'feedback', ko: '진행 창', en: 'Progress dialog', hint: '‘옮기는 중 64%’ 막대 + 취소', desc: '오래 걸리는 일을 창으로 보여 주며 진행 막대와 취소 버튼을 함께 둬요.', when: ['파일 옮기기와 내보내기'], vs: [{ id: 'background-task', diff: '백그라운드 작업은 구석에서 조용히 해요.' }] },
  { id: 'error-summary', drawer: 'feedback', ko: '오류 모음 상자', en: 'Error summary', hint: '폼 맨 위 빨간 상자에 고칠 곳 목록', desc: '제출했을 때 고쳐야 할 칸들을 맨 위 상자에 모아 보여 주고, 누르면 그 칸으로 가요.', when: ['긴 신청서, 회원 가입'], vs: [{ id: 'inline-error', diff: '인라인 오류는 칸 바로 아래 하나씩이에요.' }] },
  { id: 'helper-text', drawer: 'input', ko: '도움말 글', en: 'Helper text', hint: '칸 아래 작은 회색 설명', desc: '칸 아래에 무엇을 어떻게 적으면 되는지 작게 알려 줘요. 오류가 나면 빨간 글로 바뀌어요.', when: ['입력 칸 대부분'], vs: [{ id: 'inline-error', diff: '인라인 오류는 틀렸을 때만 나와요.' }] },
  { id: 'required-mark', drawer: 'input', ko: '필수 표시', en: 'Required indicator', hint: '라벨 옆 빨간 *', desc: '꼭 채워야 하는 칸 라벨 옆에 * 를 붙이고, 맨 위에 ‘* 필수’라고 알려 줘요.', when: ['신청서, 가입'], vs: [{ id: 'helper-text', diff: '도움말 글은 적는 방법을 알려 줘요.' }] },
  { id: 'new-content-pill', drawer: 'feedback', ko: '새 글 알약', en: 'New content pill', hint: '목록 위 ‘↑ 새 글 3개’ 떠 있는 알약', desc: '읽는 동안 새 글이 오면 화면을 밀지 않고 위에 알약을 띄워, 누르면 맨 위로 가요.', when: ['피드와 타임라인'], vs: [{ id: 'pull-refresh', diff: '당겨서 새로고침은 내가 직접 당겨요.' }] },
  { id: 'update-available', drawer: 'feedback', ko: '새 버전 알림', en: 'Update available', hint: '‘새 버전이 있어요 · 새로고침’ 띠', desc: '앱과 사이트에 새 버전이 나오면 알려 주고 바로 새로고침하게 해요.', when: ['웹 앱과 설치한 앱'], vs: [{ id: 'whats-new', diff: '새 기능 소개 창은 업데이트 뒤에 보여 줘요.' }] },
  { id: 'segmented-progress', play: true, drawer: 'loading', ko: '나뉜 진행 막대', en: 'Segmented progress', hint: '칸으로 나뉜 막대 ‘3 / 5’', desc: '전체를 몇 칸으로 나눠 몇 번째까지 했는지 보여 줘요.', when: ['가입 단계, 스토리, 설문'], vs: [{ id: 'progress', diff: '진행 표시는 한 줄로 이어져 있어요.' }] },
  { id: 'time-remaining', drawer: 'loading', ko: '남은 시간 예측', en: 'Time remaining', hint: '‘약 2분 남음’', desc: '지금 속도로 보면 얼마나 남았는지 짐작해서 글로 알려 줘요.', when: ['설치, 내려받기, 변환'], vs: [{ id: 'progress', diff: '진행 표시에 함께 붙어요.' }] },
  { id: 'combobox', drawer: 'input', ko: '콤보박스', en: 'Combobox', hint: '고르거나 직접 쓰는 칸 + ⌄', desc: '목록에서 고를 수도 있고, 없으면 직접 적을 수도 있는 칸이에요.', when: ['직업, 학교, 도시 입력'], vs: [{ id: 'select', diff: '셀렉트 박스는 목록에서만 골라요.' }, { id: 'searchable-select', diff: '찾아 고르기는 목록에 있는 것만 고를 수 있어요.' }, { id: 'autocomplete', diff: '자동완성은 적는 대로 후보를 보여 줘요.' }] },
  { id: 'min-max-input', drawer: 'input', ko: '최소 ~ 최대 칸', en: 'Min–max input', hint: '‘1만 원 ~ 5만 원’ 두 칸', desc: '범위를 시작과 끝 두 칸에 숫자로 적어요. 범위 슬라이더와 함께 쓰기도 해요.', when: ['가격 필터와 기간'], vs: [{ id: 'range-slider', diff: '범위 슬라이더는 손잡이로 골라요.' }] },
  { id: 'split-input', drawer: 'input', ko: '나뉜 입력 칸', en: 'Split input', hint: '주민번호 ‘900101 - 1●●●●●●’', desc: '하나의 값을 정해진 덩어리 칸으로 나눠 적게 해요. 다 채우면 다음 칸으로 넘어가요.', when: ['주민번호와 카드 유효기간'], vs: [{ id: 'otp-input', diff: '인증번호 칸은 숫자마다 칸이 나뉘어요.' }] },
  { id: 'settings-list', drawer: 'input', ko: '설정 목록', en: 'Settings list', hint: '줄마다 이름 · 설명 · 스위치', desc: '설정 항목을 줄마다 이름과 짧은 설명과 스위치로 늘어놓아요.', when: ['앱 설정 화면'], vs: [{ id: 'toggle', diff: '토글 스위치 하나의 이름이에요.' }], play: true },
  { id: 'slider-with-input', drawer: 'input', ko: '숫자 칸 붙은 슬라이더', en: 'Slider with input', hint: '막대 옆에 ‘72’ 숫자 칸', desc: '슬라이더로 대충 고르고, 옆 칸에 숫자를 직접 적어 정확히 맞춰요.', when: ['음량, 밝기, 편집 도구'], vs: [{ id: 'slider', diff: '슬라이더만 있으면 정확한 값을 맞추기 어려워요.' }] },
  { id: 'image-choice', drawer: 'input', ko: '그림 고르기', en: 'Image choice', hint: '그림 카드 중 하나에 체크', desc: '글 대신 그림 카드로 보기를 보여 주고 하나를 골라요.', when: ['취향 고르기와 테마 고르기'], vs: [{ id: 'radio-card', diff: '카드형 선택지는 글 위주예요.' }] },
  { id: 'consent-detail', drawer: 'input', ko: '약관 펼쳐 보기', en: 'Consent detail', hint: '동의 줄 끝 ‘보기 ›’', desc: '동의 항목마다 ‘보기’를 눌러 전문을 펼치거나 따로 볼 수 있게 해요.', when: ['가입 약관과 개인정보 동의'], vs: [{ id: 'agree-all', diff: '전체 동의 아래 항목마다 붙어요.' }] },
  { id: 'attachment-list', drawer: 'input', ko: '첨부 파일 목록', en: 'Attachment list', hint: '파일 이름 · 크기 · ✕ 줄', desc: '올린 파일을 이름, 크기, 지우기 버튼으로 늘어놓아요.', when: ['메일, 게시글, 신청서'], vs: [{ id: 'upload-progress', diff: '업로드 진행 목록은 올리는 중을 보여 줘요.' }] },
  { id: 'unit-switch', drawer: 'input', ko: '단위 바꾸기', en: 'Unit switch', hint: '‘cm | inch’ 작은 스위치', desc: '같은 값을 다른 단위로 바꿔 보게 해요.', when: ['치수, 온도, 무게'], vs: [{ id: 'segmented', diff: '세그먼트를 단위 전환에 쓴 거예요.' }] },
  { id: 'conditional-field', drawer: 'input', ko: '골라야 나타나는 칸', en: 'Conditional field', hint: '‘기타’를 고르면 아래 칸이 나타남', desc: '앞에서 고른 것에 따라 필요한 칸만 펼쳐 보여 줘요.', when: ['신청서, 설문'], vs: [{ id: 'accordion', diff: '아코디언은 직접 눌러 펼쳐요.' }] },
  { id: 'password-generator', drawer: 'input', ko: '비밀번호 만들어 주기', en: 'Password generator', hint: '‘튼튼한 비밀번호 쓰기’ 제안', desc: '알아서 어려운 비밀번호를 만들어 제안하고, 누르면 칸에 넣어 줘요.', when: ['가입과 비밀번호 관리자'], vs: [{ id: 'password-strength', diff: '강도 표시는 내가 만든 비밀번호를 재요.' }] },
  { id: 'breadcrumb-collapse', drawer: 'nav', ko: '접힌 경로', en: 'Collapsed breadcrumb', hint: '‘홈 › … › 크루아상’', desc: '경로가 길면 가운데를 … 로 접고, 누르면 펼쳐 보여 줘요.', when: ['깊은 쇼핑 분류와 파일 경로'], vs: [{ id: 'breadcrumb', diff: '브레드크럼의 줄인 모양이에요.' }] },
  { id: 'closable-tabs', drawer: 'nav', ko: '닫을 수 있는 탭', en: 'Closable tabs', hint: '탭마다 ✕ 와 맨 끝 +', desc: '탭을 여러 개 열고, ✕ 로 닫고, + 로 새로 여는 브라우저와 편집기 탭이에요.', when: ['브라우저와 코드 편집기와 문서'], vs: [{ id: 'tabs', diff: '보통 탭은 닫을 수 없어요.' }] },
  { id: 'jump-to-page', drawer: 'nav', ko: '쪽 번호로 이동', en: 'Jump to page', hint: '‘12 / 40 쪽 이동’ 칸', desc: '쪽 번호를 직접 적어 그 쪽으로 바로 가요.', when: ['게시판, 전자책, 검색 결과'], vs: [{ id: 'pagination', diff: '페이지네이션은 번호를 눌러 가요.' }] },
  { id: 'category-pills', drawer: 'nav', ko: '카테고리 알약 줄', en: 'Category pills', hint: '‘전체 · 빵 · 케이크 · 음료’ 둥근 버튼 줄', desc: '목록 위에 둥근 버튼으로 분류를 늘어놓고, 누르면 그 분류만 보여 줘요.', when: ['쇼핑, 배달, 뉴스'], vs: [{ id: 'chip', diff: '칩 하나의 이름이에요.' }, { id: 'tabs', diff: '탭은 밑줄로 고른 것을 보여 줘요.' }] },
  { id: 'mega-footer', drawer: 'nav', ko: '큰 푸터', en: 'Fat footer', hint: '맨 아래 링크가 여러 단으로 가득', desc: '페이지 맨 아래에 메뉴와 회사 정보와 고객센터 링크를 여러 단으로 모아 둬요.', when: ['회사와 쇼핑몰 사이트'], vs: [{ id: 'footer', diff: '푸터의 큰 버전이에요.' }, { id: 'sitemap', diff: '사이트맵은 전체 지도를 따로 보여 줘요.' }] },
  { id: 'vertical-steps', drawer: 'nav', ko: '세로 단계 목록', en: 'Vertical stepper', hint: '왼쪽 세로 선에 ✓ 단계들', desc: '단계를 세로로 늘어놓고, 끝난 것은 ✓, 지금 단계는 강조해요.', when: ['설정 마법사, 배송, 신청'], vs: [{ id: 'steps', diff: '단계 표시는 가로로 늘어놓아요.' }] },
  { id: 'stat-group', drawer: 'content', ko: '숫자 묶음', en: 'Stat group', hint: '‘방문 1.2만 · 주문 340 · 리뷰 98’ 나란히', desc: '중요한 숫자 몇 개를 같은 크기로 나란히 놓아 한눈에 보게 해요.', when: ['대시보드와 소개 페이지'], vs: [{ id: 'stat-card', diff: '숫자 카드는 하나씩 따로예요.' }], play: true },
  { id: 'delta-badge', drawer: 'content', ko: '증감 표시', en: 'Change indicator', hint: '숫자 옆 ‘▲ 12%’ 초록 · ‘▼ 3%’ 빨강', desc: '지난번보다 늘었는지 줄었는지 화살표와 색으로 붙여 보여 줘요.', when: ['매출, 통계, 주가'], vs: [{ id: 'stat-card', diff: '숫자 카드에 자주 붙어요.' }], play: true },
  { id: 'figure-caption', drawer: 'content', ko: '사진 설명', en: 'Figure caption', hint: '사진 아래 작은 회색 글', desc: '사진과 그림 아래에 무엇인지, 출처를 작게 적어요.', when: ['기사, 블로그, 문서'], vs: [{ id: 'caption', diff: '캡션은 글자 스타일 이름이에요.' }] },
  { id: 'hashtags', drawer: 'content', ko: '해시태그 목록', en: 'Hashtags', hint: '글 아래 ‘#소금빵 #성수’', desc: '글 아래에 # 붙은 낱말을 늘어놓고, 누르면 같은 태그 글을 모아 봐요.', when: ['SNS, 블로그'], vs: [{ id: 'tag-cloud', diff: '태그 구름은 인기 태그를 크기로 보여 줘요.' }] },
  { id: 'author-byline', drawer: 'content', ko: '글쓴이 줄', en: 'Author byline', hint: '사진 · 이름 · 날짜 · ‘5분 읽기’', desc: '글 위에 누가 언제 썼는지와 읽는 데 걸리는 시간을 한 줄로 보여 줘요.', when: ['블로그, 뉴스, 매거진'], vs: [{ id: 'profile-card', diff: '프로필 카드는 사람을 크게 소개해요.' }] },
  { id: 'related-posts', drawer: 'content', ko: '관련 글', en: 'Related posts', hint: '글 끝 ‘함께 보면 좋은 글’ 3개', desc: '다 읽은 글 아래에 비슷한 글을 몇 개 이어 보여 줘요.', when: ['블로그, 뉴스, 도움말'], vs: [{ id: 'prev-next', diff: '이전 · 다음 글은 순서대로 이어져요.' }] },
  { id: 'feature-list', drawer: 'content', ko: '기능 목록', en: 'Feature list', hint: '✓ 표시가 붙은 장점 줄', desc: '서비스가 할 수 있는 것을 ✓ 표시와 함께 한 줄씩 늘어놓아요.', when: ['요금제와 소개 페이지'], vs: [{ id: 'comparison-table', diff: '비교표는 여러 상품을 나란히 비교해요.' }] },
  { id: 'logo-wall', drawer: 'content', ko: '로고 모음', en: 'Logo wall', hint: '회색 회사 로고 여러 개가 한 줄', desc: '함께하는 회사와 고객사 로고를 회색으로 늘어놓아 믿음을 줘요.', when: ['회사 소개와 랜딩 페이지'], vs: [{ id: 'testimonial', diff: '후기 카드는 사람의 말을 보여 줘요.' }] },
  { id: 'cta-banner', drawer: 'content', ko: '행동 띠', en: 'CTA banner', hint: '페이지 끝 넓은 띠 + 큰 버튼', desc: '페이지 맨 끝에 한 줄 문구와 큰 버튼으로 마지막 행동을 권해요.', when: ['랜딩 페이지 끝'], vs: [{ id: 'sticky-cta', diff: '하단 고정 버튼은 스크롤해도 붙어 있어요.' }] },
  { id: 'chart-tooltip', drawer: 'chart', ko: '그래프 값 말풍선', en: 'Chart tooltip', hint: '선 위 점에 올리면 ‘11/17 · 340’', desc: '그래프 위 한 점에 마우스를 올리면 그 날짜와 값을 말풍선으로 보여 줘요.', when: ['대시보드와 주식'], vs: [{ id: 'tooltip', diff: '툴팁의 그래프 버전이에요.' }] },
  { id: 'legend', drawer: 'chart', ko: '범례', en: 'Legend', hint: '그래프 옆 ● 빵 ● 음료 색 설명', desc: '그래프의 색이 각각 무엇을 뜻하는지 작은 점과 이름으로 알려 줘요.', when: ['모든 여러 색 그래프'], vs: [{ id: 'donut-chart', diff: '도넛 차트에 자주 붙어요.' }] },
  { id: 'chart-annotation', drawer: 'chart', ko: '그래프 메모', en: 'Chart annotation', hint: '그래프 위 ‘할인 시작’ 깃발 표시', desc: '그래프의 특정 지점에 무슨 일이 있었는지 짧은 메모를 꽂아 둬요.', when: ['매출 설명과 보고서'], vs: [{ id: 'chart-tooltip', diff: '값 말풍선은 올렸을 때만 떠요.' }] },
  { id: 'sparkline-table', drawer: 'chart', ko: '작은 그래프 표', en: 'Sparkline table', hint: '표의 줄마다 작은 선 그래프', desc: '표 칸 안에 작은 선 그래프를 넣어 숫자의 흐름을 함께 보여 줘요.', when: ['대시보드와 주식 목록'], vs: [{ id: 'sparkline', diff: '스파크라인 하나의 이름이에요.' }] },
  { id: 'slope-chart', drawer: 'chart', ko: '기울기 그래프', en: 'Slope chart', hint: '두 시점을 잇는 선 여러 개', desc: '전과 후 두 시점의 값을 선으로 이어 무엇이 오르고 내렸는지 보여 줘요.', when: ['순위 변화와 전후 비교'], vs: [{ id: 'line-chart', diff: '선 그래프는 여러 시점을 이어요.' }] },
  { id: 'empty-chart', drawer: 'empty', ko: '빈 그래프', en: 'Empty chart', hint: '축만 있고 ‘아직 기록이 없어요’', desc: '그래프에 보여 줄 데이터가 없을 때 빈 축과 안내 문구, 할 일을 보여 줘요.', when: ['처음 쓰는 대시보드'], vs: [{ id: 'sample-data', diff: '예시 데이터 채우기는 예시를 흐리게 보여 줘요.' }] },
  { id: 'double-tap-zoom', drawer: 'gesture', ko: '두 번 눌러 확대', en: 'Double-tap to zoom', hint: '사진을 톡톡 두 번 누르면 그 자리 확대', desc: '사진과 지도를 두 번 빠르게 누르면 그 자리가 커지고, 다시 두 번 누르면 돌아와요.', when: ['사진 보기와 지도'], vs: [{ id: 'double-tap', diff: '더블 탭은 SNS에서 좋아요로도 써요.' }, { id: 'pinch-zoom', diff: '핀치 줌은 두 손가락으로 키워요.' }] },
  { id: 'jiggle-mode', drawer: 'gesture', ko: '흔들리는 편집 모드', en: 'Jiggle mode', hint: '아이콘들이 흔들리며 ⊖ 표시', desc: '꾹 누르면 아이콘이 흔들리는 편집 모드가 되어, 옮기거나 지울 수 있어요.', when: ['휴대폰 홈 화면, 위젯 편집'], vs: [{ id: 'reorder-list', diff: '끌어서 순서 바꾸기는 목록 줄을 옮겨요.' }] },
  { id: 'error-shake', drawer: 'gesture', ko: '틀리면 흔들림', en: 'Error shake', hint: '비밀번호 칸이 좌우로 떨림', desc: '틀렸을 때 칸과 창이 고개를 젓듯 좌우로 흔들려 바로 알게 해요.', when: ['비밀번호와 잠금 화면'], vs: [{ id: 'shake-undo', diff: '흔들어 되돌리기는 기기를 흔들어요.' }] },
  { id: 'split-pane', drawer: 'gesture', ko: '나뉜 칸 크기 조절', en: 'Resizable split pane', hint: '두 칸 사이 막대를 끌어 넓히기', desc: '두 칸 사이의 막대를 좌우로 끌어 각 칸의 너비를 바꿔요.', when: ['코드 편집기, 메일, 디자인 도구'], vs: [{ id: 'resize-handle', diff: '크기 조절 손잡이는 판 하나의 모서리예요.' }] },
  { id: 'help-icon', drawer: 'icon', ko: '도움말 아이콘', en: 'Help icon', hint: '동그라미 안 ?', desc: '물음표는 ‘도움말과 설명 보기’예요.', when: ['설정과 복잡한 칸 옆'], vs: [{ id: 'info-icon', diff: '정보 아이콘은 i 예요.' }] },
  { id: 'layout-icons', drawer: 'icon', ko: '보기 방식 아이콘', en: 'Layout icons', hint: '네모 넷 · 가로줄 셋', desc: '네모 넷은 ‘격자로 보기’, 가로줄은 ‘목록으로 보기’예요.', when: ['상품 목록과 파일 목록'], vs: [{ id: 'view-toggle', diff: '보기 바꾸기 버튼에 이 아이콘을 써요.' }] },
  { id: 'mute-icon', drawer: 'icon', ko: '알림 끔 아이콘', en: 'Mute icon', hint: '빗금 그은 종', desc: '종에 빗금이 있으면 ‘알림 끔’이에요.', when: ['채팅방과 알림 설정'], vs: [{ id: 'bell-icon', diff: '알림 종은 알림이 켜진 모양이에요.' }] },
  { id: 'star-icon', drawer: 'icon', ko: '별 아이콘', en: 'Star icon', hint: '빈 별 · 채운 별', desc: '별은 ‘즐겨찾기와 중요 표시’예요. 채워지면 표시된 거예요.', when: ['메일과 즐겨찾기'], vs: [{ id: 'bookmark-icon', diff: '북마크는 나중에 볼 것을 저장해요.' }] },
  { id: 'user-icon', drawer: 'icon', ko: '사람 아이콘', en: 'User icon', hint: '머리와 어깨 실루엣', desc: '사람 모양은 ‘내 정보, 계정, 로그인’이에요.', when: ['머리줄과 탭 바'], vs: [{ id: 'default-avatar', diff: '기본 프로필 그림은 사진 자리예요.' }] },
  { id: 'calendar-icon', drawer: 'icon', ko: '달력 아이콘', en: 'Calendar icon', hint: '고리 달린 달력', desc: '달력 모양은 ‘날짜, 일정, 예약’이에요.', when: ['날짜 칸과 예약 메뉴'], vs: [{ id: 'date-picker', diff: '데이트 피커를 여는 버튼에 자주 써요.' }] },
  { id: 'mail-icon', drawer: 'icon', ko: '편지 아이콘', en: 'Mail icon', hint: '봉투', desc: '봉투는 ‘메일, 메시지, 초대’예요.', when: ['문의, 공유, 연락처'], vs: [{ id: 'chat-icon', diff: '말풍선은 채팅 · 댓글이에요.' }] },
  { id: 'phone-icon', drawer: 'icon', ko: '전화 아이콘', en: 'Phone icon', hint: '수화기', desc: '수화기 모양은 ‘전화 걸기와 연락처’예요.', when: ['가게 정보와 고객센터'], vs: [{ id: 'chat-icon', diff: '말풍선은 글로 연락해요.' }] },
  { id: 'link-icon', drawer: 'icon', ko: '링크 아이콘', en: 'Link icon', hint: '이어진 고리 두 개', desc: '고리 두 개는 ‘링크와 주소 복사’예요.', when: ['공유와 글쓰기 도구'], vs: [{ id: 'copy-link', diff: '링크 복사 버튼에 자주 써요.' }] },
  { id: 'attach-icon', drawer: 'icon', ko: '클립 아이콘', en: 'Attach icon', hint: '휘어진 클립', desc: '클립은 ‘파일 첨부’예요.', when: ['메일과 채팅 입력창'], vs: [{ id: 'attachment-chip', diff: '첨부 칩은 붙인 파일을 보여 줘요.' }] },
  { id: 'send-icon', drawer: 'icon', ko: '보내기 아이콘', en: 'Send icon', hint: '종이비행기', desc: '종이비행기는 ‘보내기’예요.', when: ['채팅, 메일, AI 입력창'], vs: [{ id: 'sent-plane', diff: '보냄 종이비행기는 보낸 뒤의 움직임이에요.' }] },
  { id: 'icon-style', drawer: 'icon', ko: '선 아이콘 · 채운 아이콘', en: 'Outline vs filled icons', hint: '같은 모양의 테두리만 · 꽉 채움', desc: '같은 아이콘이라도 선만 있으면 꺼진 상태, 채우면 켜진과 고른 상태로 많이 써요.', when: ['탭 바와 좋아요'], vs: [{ id: 'selected-state', diff: '선택 상태를 아이콘 채움으로 보여 줘요.' }] },
  { id: 'citation-hover', drawer: 'ai', ko: '출처 미리보기', en: 'Citation preview', hint: '답 속 [1]에 올리면 출처 카드', desc: '답 속 출처 번호에 마우스를 올리면 그 출처의 제목과 사이트를 작은 카드로 보여 줘요.', when: ['AI 검색과 조사'], vs: [{ id: 'citation', diff: '출처 표시는 번호 · 칩 자체예요.' }] },
  { id: 'ai-mode-tabs', drawer: 'ai', ko: 'AI 모드 고르기', en: 'AI modes', hint: '입력창 위 ‘묻기 · 만들기 · 조사’', desc: '같은 입력창에서 무엇을 할지 모드를 골라 AI의 일하는 방식을 바꿔요.', when: ['AI 첫 화면'], vs: [{ id: 'reasoning-toggle', diff: '깊게 생각은 켜고 끄는 하나예요.' }] },
  { id: 'usage-meter', drawer: 'ai', ko: '남은 사용량', en: 'Usage meter', hint: '‘오늘 남은 질문 12/40’ 막대', desc: '정해진 사용량 중 얼마나 썼는지 보여 주고, 다 쓰면 언제 다시 되는지 알려 줘요.', when: ['무료 AI, 구독 요금제'], vs: [{ id: 'context-meter', diff: '남은 대화 길이는 한 대화의 길이예요.' }] },
  { id: 'file-analysis', drawer: 'ai', ko: '파일 분석', en: 'File analysis', hint: '올린 엑셀 칩 + ‘표 3개 읽는 중’', desc: '올린 파일을 AI가 읽고 요약, 표, 그래프로 정리해 줘요.', when: ['엑셀과 PDF 요약'], vs: [{ id: 'attachment-chip', diff: '첨부 칩은 붙인 파일만 보여 줘요.' }] },
  { id: 'ai-code-run', drawer: 'ai', ko: 'AI 코드 실행', en: 'Code execution', hint: '‘코드 실행 중’ 상자 + 그래프 결과', desc: 'AI가 계산과 그래프를 위해 코드를 직접 돌리고, 코드와 결과를 함께 보여 줘요.', when: ['데이터 분석과 계산'], vs: [{ id: 'tool-call', diff: '도구 사용 표시의 한 종류예요.' }] },
  { id: 'ai-feedback-reason', drawer: 'ai', ko: '싫어요 이유 고르기', en: 'Feedback reasons', hint: '👎 누르면 ‘틀림 · 너무 김 · 엉뚱함’', desc: '답이 별로라고 누르면 이유를 몇 개 중에서 골라 AI를 고치는 데 써요.', when: ['AI 대화'], vs: [{ id: 'feedback-thumbs', diff: '답 평가는 👍👎 버튼이에요.' }] },
  { id: 'ai-refusal', drawer: 'ai', ko: '도울 수 없어요 안내', en: 'Refusal message', hint: '‘그건 도와드릴 수 없어요’ + 대신 할 수 있는 것', desc: 'AI가 할 수 없는 부탁에 이유를 짧게 말하고, 대신 도울 수 있는 것을 제안해요.', when: ['위험한 부탁과 정책 밖 질문'], vs: [{ id: 'ai-disclaimer', diff: 'AI 안내 문구는 늘 붙는 경고예요.' }] },
  { id: 'shared-chat-link', drawer: 'ai', ko: '대화 공유 링크', en: 'Shared chat link', hint: '‘이 대화 링크 만들기 · 누구나 보기’', desc: 'AI와 나눈 대화를 링크로 만들어 다른 사람이 읽을 수 있게 해요. 공개 범위를 꼭 보여 줘요.', when: ['AI 대화 공유'], vs: [{ id: 'invite-link', diff: '초대 링크는 함께 일할 사람을 불러요.' }] },
  { id: 'forced-app-download', drawer: 'dark', ko: '앱 강요', en: 'Forced app download', hint: '‘앱에서만 볼 수 있어요’ 가림막', desc: '웹에서도 볼 수 있는 내용을 막고 앱을 깔아야만 보이게 해요.', when: ['알아 두고 쓰지 말기'], vs: [{ id: 'signup-wall', diff: '가입 벽은 가입을 강요해요.' }] },
  { id: 'cookie-wall', drawer: 'dark', ko: '쿠키 벽', en: 'Cookie wall', hint: '‘모두 동의’ 안 하면 사이트를 못 씀', desc: '쿠키에 모두 동의하지 않으면 사이트를 아예 쓸 수 없게 막아요. 거절 버튼이 없어요.', when: ['알아 두고 쓰지 말기'], vs: [{ id: 'cookie-banner', diff: '정직한 쿠키 배너는 거절도 쉬워요.' }] },
  { id: 'badge-spam', drawer: 'dark', ko: '빨간 점 남발', en: 'Badge spam', hint: '아무 일도 없는데 메뉴마다 빨간 점', desc: '별일 없는데도 빨간 점과 숫자를 계속 붙여 자꾸 눌러 보게 만들어요.', when: ['알아 두고 쓰지 말기'], vs: [{ id: 'badge', diff: '배지는 정말 새 소식이 있을 때만 써요.' }] },
  { id: 'paywall', drawer: 'price', ko: '페이월', en: 'Paywall', hint: '글 중간부터 흐려지고 ‘구독하고 계속 읽기’', desc: '글 앞부분만 보여 주고 나머지는 구독해야 읽게 해요. 무엇을 얻는지 분명히 보여 줘야 해요.', when: ['뉴스와 유료 강의'], vs: [{ id: 'login-required', diff: '로그인하면 보여요는 돈 없이 로그인만 해요.' }] },
  { id: 'tax-note', drawer: 'price', ko: '부가세 포함 표시', en: 'Tax note', hint: '가격 아래 ‘부가세 포함’', desc: '가격에 세금이 들어 있는지 작게 적어 나중에 놀라지 않게 해요.', when: ['요금제와 기업 결제'], vs: [{ id: 'hidden-costs', diff: '적지 않으면 숨은 비용이 돼요.' }] },
  { id: 'first-purchase-offer', drawer: 'price', ko: '첫 구매 할인', en: 'First-purchase offer', hint: '‘첫 주문 50% 할인’ 리본', desc: '처음 사는 사람에게만 크게 깎아 줘서 첫 경험을 하게 만들어요.', when: ['쇼핑, 배달, 구독'], vs: [{ id: 'free-trial', diff: '무료 체험은 돈을 안 받고 먼저 써 보게 해요.' }] },
  { id: 'stock-meter', drawer: 'price', ko: '남은 수량 막대', en: 'Stock meter', hint: '‘남은 수량 12개’ 줄어드는 막대', desc: '정말 남은 수량을 막대로 보여 줘요. 부풀리면 거짓 품절 임박이 돼요.', when: ['한정 판매와 예약 판매'], vs: [{ id: 'fake-scarcity', diff: '가짜 숫자면 다크 패턴이에요.' }] },
  { id: 'price-history', drawer: 'price', ko: '가격 변화 그래프', en: 'Price history', hint: '최근 3달 가격 선 + ‘지금이 최저가’', desc: '지금 가격이 싼 편인지 지난 가격 변화를 그래프로 보여 줘요.', when: ['가격 비교와 항공권'], vs: [{ id: 'price-drop-alert', diff: '가격 내림 알림과 함께 써요.' }] },
  { id: 'contextual-inquiry', drawer: 'research', ko: '현장 관찰 인터뷰', en: 'Contextual inquiry', hint: '일하는 자리 옆에서 보며 묻기', desc: '사용자가 실제로 일하는 곳에 가서 하는 모습을 보며 그때그때 묻는 조사예요.', when: ['업무 도구, 가게, 병원 서비스'], vs: [{ id: 'user-interview', diff: '인터뷰는 따로 만나 이야기해요.' }] },
  { id: 'competitive-analysis', drawer: 'research', ko: '경쟁 서비스 분석', en: 'Competitive analysis', hint: '우리 vs A · B 비교 표', desc: '비슷한 다른 서비스들의 기능, 가격, 장단점을 표로 비교해 기회를 찾아요.', when: ['기획 초기와 개편'], vs: [{ id: 'comparison-table', diff: '비교표는 사용자에게 보여 주는 표예요.' }] },
  { id: 'affinity-map', drawer: 'research', ko: '생각 묶기', en: 'Affinity mapping', hint: '포스트잇을 비슷한 것끼리 무리 짓기', desc: '조사에서 나온 메모를 포스트잇에 적어 비슷한 것끼리 묶어 공통 문제를 찾아요.', when: ['인터뷰 정리와 워크숍'], vs: [{ id: 'card-sorting', diff: '카드 소팅은 사용자가 직접 묶어요.' }] },
  { id: 'session-replay', drawer: 'research', ko: '화면 다시보기', en: 'Session replay', hint: '사용자 화면 녹화 재생 + 클릭 점', desc: '실제 사용자가 화면을 어떻게 움직였는지 녹화해 다시 보며 막힌 곳을 찾아요. 개인 정보는 가려야 해요.', when: ['전환율 개선과 버그 찾기'], vs: [{ id: 'heatmap-research', diff: '히트맵은 여러 사람을 모아 색으로 보여 줘요.' }] },
  { id: 'empty-cart', drawer: 'empty', ko: '빈 장바구니', en: 'Empty cart', hint: '빈 바구니 그림 + ‘담으러 가기’', desc: '장바구니가 비었을 때 그림과 함께 담을 만한 것을 추천해요.', when: ['쇼핑몰'], vs: [{ id: 'empty-state', diff: '빈 화면 전반의 이름이에요.' }] },
  { id: 'no-notifications', drawer: 'empty', ko: '알림 없음', en: 'No notifications', hint: '종 그림 + ‘새 알림이 없어요’', desc: '알림 목록이 비었을 때 조용히 안내하고, 알림 설정으로 가는 길을 줘요.', when: ['알림 센터'], vs: [{ id: 'all-done-empty', diff: '다 했어요 화면은 할 일을 끝냈을 때예요.' }] },
  { id: 'progress-fraction', drawer: 'indicator', ko: '몇 번째 표시', en: 'Progress fraction', hint: '‘3 / 10’ 작은 글자', desc: '전체 중 지금 몇 번째인지 숫자로 보여 줘요.', when: ['사진 넘기기, 퀴즈, 설문'], vs: [{ id: 'page-dots', diff: '페이지 점은 점으로 보여 줘요.' }] },
  { id: 'recording-indicator', drawer: 'indicator', ko: '녹화 중 표시', en: 'Recording indicator', hint: '깜빡이는 빨간 ● REC + 시간', desc: '녹음과 녹화 중이라는 걸 깜빡이는 빨간 점과 시간으로 알려요.', when: ['회의 녹화와 화면 녹화'], vs: [{ id: 'live-badge', diff: '라이브 표시는 실시간 방송이에요.' }] },
  { id: 'clap', drawer: 'rating', ko: '박수 여러 번', en: 'Clap', hint: '👏 누를수록 +1 +2 +3', desc: '좋아요를 한 번이 아니라 여러 번 눌러 얼마나 좋았는지 보여 줘요.', when: ['블로그와 글 플랫폼'], vs: [{ id: 'like-icon', diff: '좋아요는 한 번만 눌러요.' }] },
  { id: 'order-complete', drawer: 'done', ko: '주문 완료', en: 'Order complete', hint: '✓ + 주문번호 + 도착 예정', desc: '주문이 끝나면 주문 번호와 도착 예정과 다음에 할 일을 한 화면에 보여 줘요.', when: ['쇼핑과 배달'], vs: [{ id: 'success-state', diff: '완료 화면 전반의 이름이에요.' }] },
  { id: 'next-steps', drawer: 'done', ko: '다음에 할 일', en: 'Next steps', hint: '완료 화면 아래 ‘이제 이걸 해 보세요’ 카드', desc: '일을 마친 뒤 이어서 하면 좋은 일을 카드 몇 개로 권해요.', when: ['가입 완료와 결제 완료'], vs: [{ id: 'checklist-progress', diff: '체크리스트는 남은 할 일 전체예요.' }] },
  { id: 'share-preview', drawer: 'share', ko: '공유 미리보기', en: 'Share preview', hint: '보내기 전 ‘이렇게 보여요’ 카드', desc: '공유하기 전에 받는 사람에게 어떻게 보일지 미리 카드로 보여 줘요.', when: ['링크 공유와 SNS 올리기'], vs: [{ id: 'link-preview', diff: '링크 미리보기는 받은 쪽에서 보여요.' }] },
  { id: 'invite-contacts', drawer: 'share', ko: '연락처에서 초대', en: 'Invite from contacts', hint: '연락처 목록에 체크 + ‘3명 초대’', desc: '연락처에서 사람을 골라 한 번에 초대해요. 모두에게 몰래 보내면 안 돼요.', when: ['모임과 협업 앱'], vs: [{ id: 'friend-spam', diff: '몰래 전부 보내면 친구 스팸이에요.' }] },
  { id: 'fade-through', drawer: 'transition', ko: '사라졌다 나타나기', en: 'Fade through', hint: '옛 화면이 사라진 뒤 새 화면이 살짝 커지며 나타남', desc: '관계없는 두 화면을 바꿀 때, 앞 화면이 사라진 다음 새 화면이 살짝 커지며 나타나요.', when: ['탭 바 화면 바꾸기'], vs: [{ id: 'fade-transition', diff: '페이드 전환은 둘이 겹쳐 바뀌어요.' }] },
  { id: 'sheet-expand', drawer: 'transition', ko: '시트가 화면을 채움', en: 'Expanding sheet', hint: '반쯤 올라온 시트를 끌면 전체 화면으로', desc: '반만 올라와 있던 바텀시트를 위로 끌면 전체 화면으로 커져요.', when: ['지도 앱과 음악 앱'], vs: [{ id: 'bottom-sheet', diff: '바텀시트 그 자체예요.' }] },
  { id: 'typewriter-loop', drawer: 'text-motion', ko: '쳤다 지웠다 글자', en: 'Typing loop', hint: '‘빵을 / 케이크를 / 커피를’ 바뀌며 쳐짐', desc: '낱말을 쳤다가 지우고 다른 낱말을 다시 치며 여러 가지를 보여 줘요.', when: ['첫 화면 문구와 검색 칸 예시'], vs: [{ id: 'typewriter', diff: '타자기 효과는 한 번 쳐요.' }, { id: 'word-rotate', diff: '단어 회전은 위아래로 바뀌어요.' }] },
  { id: 'button-group', drawer: 'button-state', ko: '붙은 버튼 묶음', en: 'Button group', hint: '‘왼쪽 | 가운데 | 오른쪽’ 붙어 있는 버튼', desc: '관련된 버튼을 붙여 한 묶음으로 보여 줘요. 하나만 켜지면 세그먼트처럼 써요.', when: ['글 정렬, 보기, 편집 도구'], vs: [{ id: 'segmented', diff: '세그먼트는 하나만 고르는 버튼 묶음이에요.' }] },
  { id: 'disabled-tooltip', drawer: 'button-state', ko: '못 누르는 이유 말풍선', en: 'Disabled reason', hint: '흐린 버튼 위 ‘약관에 동의해야 해요’', desc: '비활성 버튼에 올리면 왜 누를 수 없는지 말풍선으로 알려 줘요.', when: ['가입과 결제 버튼'], vs: [{ id: 'disabled', diff: '비활성 버튼만 있으면 이유를 몰라요.' }] },
  { id: 'trial-banner', drawer: 'onboarding', ko: '체험 기간 띠', en: 'Trial banner', hint: '맨 위 ‘무료 체험 3일 남음 · 업그레이드’', desc: '무료 체험이 며칠 남았는지 띠로 알려 주고 계속 쓸 방법을 보여 줘요.', when: ['구독 서비스'], vs: [{ id: 'free-trial', diff: '무료 체험은 처음 시작할 때예요.' }] },
  { id: 'calendar-dots', drawer: 'date', ko: '일정 점 달력', en: 'Calendar with dots', hint: '날짜 아래 작은 색 점', desc: '달력 날짜 아래에 그날 일정이 있는지 작은 점으로 보여 줘요.', when: ['일정, 운동, 가계부'], vs: [{ id: 'calendar-view', diff: '캘린더는 일정 이름까지 칸에 적어요.' }] },
  { id: 'date-text-input', drawer: 'date', ko: '날짜 직접 입력', en: 'Date text input', hint: '‘2026.11.17’ 칸 + 달력 아이콘', desc: '달력을 열지 않고 날짜를 직접 적을 수 있게 하고, 형식을 칸 안에 보여 줘요.', when: ['생일과 오래된 날짜'], vs: [{ id: 'date-picker', diff: '데이트 피커는 달력에서 골라요.' }] },
  { id: 'age-gate', drawer: 'permission', ko: '나이 확인', en: 'Age gate', hint: '‘만 19세 이상인가요?’ 두 버튼', desc: '나이 제한이 있는 내용 앞에서 나이를 확인해요.', when: ['주류, 게임, 성인 콘텐츠'], vs: [{ id: 'system-permission', diff: '권한 요청은 기기 기능을 물어요.' }] },
  { id: 'pinned-items', drawer: 'list-view', ko: '위에 고정된 항목', en: 'Pinned items', hint: '목록 맨 위 📌 줄 몇 개', desc: '중요한 항목을 목록 맨 위에 고정해 늘 먼저 보이게 해요.', when: ['메모와 채팅 목록과 게시판'], vs: [{ id: 'pinned-message', diff: '고정된 메시지는 채팅방 안 공지예요.' }] },
  { id: 'wallet-stack', drawer: 'list-view', ko: '겹친 카드 목록', en: 'Wallet stack', hint: '카드가 위로 겹겹이 쌓인 지갑', desc: '카드 여러 장을 겹쳐 쌓아 두고, 누르면 한 장이 앞으로 나와요.', when: ['지갑, 멤버십, 탑승권'], vs: [{ id: 'stacking-cards', diff: '쌓이는 카드 스크롤은 내리면서 쌓여요.' }] },
  { id: 'balanced-text', drawer: 'type', ko: '줄 길이 맞춤', en: 'Balanced text', hint: '제목 두 줄이 비슷한 길이로', desc: '긴 제목이 두 줄이 될 때 한 줄만 길지 않게 줄 길이를 고르게 나눠요 (text-wrap: balance).', when: ['제목과 카드 제목'], vs: [{ id: 'line-height', diff: '줄 간격은 줄 사이 높이예요.' }] },
  { id: 'hanging-quote', drawer: 'type', ko: '큰 따옴표 장식', en: 'Decorative quote', hint: '글 앞 크고 옅은 “', desc: '인용 글 앞에 크고 옅은 따옴표를 걸어 인용이라는 걸 멋있게 보여 줘요.', when: ['후기와 인터뷰'], vs: [{ id: 'blockquote', diff: '인용구는 인용 블록 자체예요.' }] },
  { id: 'search-thumbnails', drawer: 'search-screen', ko: '사진 있는 검색어 제안', en: 'Rich suggestions', hint: '검색어 후보마다 작은 사진 · 가격', desc: '검색어 후보에 상품 사진과 가격까지 붙여 바로 고를 수 있게 해요.', when: ['쇼핑과 배달 검색'], vs: [{ id: 'autocomplete', diff: '자동완성은 글자만 보여 줘요.' }] },
  { id: 'saved-search', drawer: 'search-screen', ko: '검색 조건 저장', en: 'Saved search', hint: '‘이 조건 저장 · 새 상품 알림’', desc: '고른 검색어와 필터를 저장해 두고, 맞는 새 것이 나오면 알려 줘요.', when: ['부동산과 중고 거래와 채용'], vs: [{ id: 'recent-searches', diff: '최근 검색어는 저절로 쌓여요.' }] },
  { id: 'install-prompt', drawer: 'permission', ko: '앱 설치 묻기', en: 'Install prompt', hint: '‘홈 화면에 추가할까요?’ 띠', desc: '웹을 앱처럼 홈 화면에 설치할지 물어봐요. 몇 번 쓴 뒤에 묻는 게 좋아요.', when: ['웹 앱 (PWA)'], vs: [{ id: 'notification-optin', diff: '알림 받기 묻기와 비슷한 때 물어요.' }] },
  { id: 'sticky-table-header', drawer: 'scroll', ko: '붙는 표 머리', en: 'Sticky table header', hint: '표를 내려도 맨 위 제목 줄이 붙어 있음', desc: '긴 표를 내려도 열 이름 줄이 위에 붙어 있어 어떤 칸인지 헷갈리지 않아요.', when: ['관리자 표와 가격표'], vs: [{ id: 'frozen-column', diff: '고정 열은 옆으로 밀 때 첫 열이 붙어요.' }] },
  { id: 'collapsing-header', drawer: 'scroll', ko: '접히는 큰 제목', en: 'Collapsing header', hint: '내리면 큰 제목이 작아져 머리줄로', desc: '맨 위의 큰 제목이 내리면 작아지며 머리줄 안으로 들어가요.', when: ['휴대폰 앱 목록 화면'], vs: [{ id: 'hide-on-scroll', diff: '내리면 숨는 머리줄은 아예 사라져요.' }] },
  { id: 'two-column-form', drawer: 'layout', ko: '두 단 입력 폼', en: 'Two-column form', hint: '이름 | 성 · 시 | 구 칸이 두 줄씩', desc: '짧은 칸 둘을 한 줄에 나란히 놓아 폼 길이를 줄여요. 휴대폰에선 한 단으로 바꿔요.', when: ['주소와 회원 정보'], vs: [{ id: 'single-column', diff: '한 단 배치는 한 줄에 하나씩이에요.' }] },
  { id: 'visual-hierarchy', drawer: 'layout', ko: '시각 위계', en: 'Visual hierarchy', hint: '제목 크게 · 설명 작게 · 버튼 진하게', desc: '크기, 굵기, 색으로 무엇을 먼저 볼지 순서를 정해요.', when: ['모든 화면 설계'], vs: [{ id: 'type-scale', diff: '타입 스케일은 글자 크기 단계예요.' }] },
  { id: 'golden-ratio', drawer: 'layout', ko: '황금비', en: 'Golden ratio', hint: '1 : 1.618 로 나뉜 네모와 나선', desc: '보기 좋다고 알려진 1:1.618 비율로 칸과 사진 크기를 나눠요.', when: ['사진 자르기와 레이아웃 비율'], vs: [{ id: 'grid-system', diff: '그리드는 같은 칸으로 나눠요.' }] },
  { id: 'flat-illustration', drawer: 'style', ko: '플랫 일러스트', en: 'Flat illustration', hint: '그림자 없는 단색 도형 그림', desc: '그림자와 입체 없이 단색 도형으로 그린 친근한 그림 스타일이에요.', when: ['빈 화면, 소개 페이지 그림'], vs: [{ id: 'corporate-memphis', diff: '코퍼레이트 멤피스는 팔다리 긴 사람 그림이에요.' }] },
  { id: 'glow-button', drawer: 'style', ko: '빛나는 버튼', en: 'Glow button', hint: '버튼 둘레에 같은 색 빛 번짐', desc: '버튼 둘레에 같은 색 빛을 번지게 해서 가장 중요한 버튼임을 강조해요.', when: ['어두운 화면의 시작 버튼'], vs: [{ id: 'neon', diff: '네온은 화면 전체 스타일이에요.' }] },
  { id: 'soft-shadow', drawer: 'style', ko: '넓은 옅은 그림자', en: 'Soft shadow', hint: '카드 밑에 넓고 흐린 그림자', desc: '진한 그림자 대신 넓고 옅은 그림자로 카드가 살짝 떠 보이게 해요.', when: ['카드와 요즘 앱 화면'], vs: [{ id: 'neumorphism', diff: '뉴모피즘은 밝고 어두운 그림자를 둘 다 써요.' }] },
  { id: 'halftone', drawer: 'style', ko: '망점', en: 'Halftone', hint: '작은 점으로 찍은 그림', desc: '작은 점의 크기로 명암을 표현하는 옛 인쇄 느낌 스타일이에요.', when: ['포스터, 레트로, 만화'], vs: [{ id: 'riso', diff: '리소 인쇄와 함께 자주 써요.' }] },
  { id: 'sticker', drawer: 'style', ko: '스티커', en: 'Sticker', hint: '흰 테두리 두른 그림 · 글자', desc: '흰 테두리와 살짝 그림자를 둘러 붙인 스티커처럼 꾸며요.', when: ['SNS, 굿즈, 귀여운 브랜드'], vs: [{ id: 'collage', diff: '콜라주는 오려 붙인 조각들이에요.' }] },
  { id: 'earcon', drawer: 'gesture', ko: '알림음', en: 'Earcon', aliases: ['알림 소리'], hint: '도착 · 완료를 알리는 짧은 소리', desc: '메시지 도착과 송금 완료처럼 일어난 일을 짧은 소리 한 번으로 알려요.', when: ['메시지 도착과 결제 완료'], vs: [{ id: 'haptic', diff: '햅틱은 소리 대신 손끝 진동이에요.' }] },
  { id: 'success-sound', drawer: 'gesture', ko: '완료 소리', en: 'Success sound', hint: '올라가는 두 음 “띵-동”', desc: '일이 잘 끝났을 때 밝게 올라가는 짧은 소리로 기분 좋게 마무리해요.', when: ['송금, 결제, 업로드 완료'], vs: [{ id: 'error-sound', diff: '오류 소리는 낮게 내려가요.' }] },
  { id: 'error-sound', drawer: 'gesture', ko: '오류 소리', en: 'Error sound', hint: '낮게 내려가는 “뚜둥”', desc: '잘못됐을 때 낮게 내려가는 소리로 화면을 안 봐도 알게 해요. 너무 자주 울리면 짜증 나요.', when: ['비밀번호 틀림과 결제 실패'], vs: [{ id: 'success-sound', diff: '완료 소리는 밝게 올라가요.' }] },
  { id: 'haptic-pattern', drawer: 'gesture', ko: '진동 패턴', en: 'Haptic pattern', hint: '톡 · 토톡 · 길게 — 뜻마다 다른 진동', desc: '성공은 톡, 경고는 토톡, 오류는 길게처럼 뜻마다 다른 진동 박자를 써요.', when: ['결제, 알람, 게임'], vs: [{ id: 'haptic', diff: '햅틱 피드백은 한 번 톡 하는 기본 진동이에요.' }] },
  { id: 'sound-toggle', play: true, drawer: 'gesture', ko: '소리 켜기 · 끄기', en: 'Sound toggle', aliases: ['음소거 버튼'], hint: '스피커에 빗금 친 버튼', desc: '앱의 소리를 한 번에 켜고 꺼요. 저절로 나는 소리가 있다면 꼭 있어야 해요.', when: ['동영상, 게임, 알림음 있는 앱'], vs: [{ id: 'toggle', diff: '토글은 설정 일반 스위치예요.' }] },
  { id: 'click-sound', drawer: 'gesture', ko: '누름 소리', en: 'Click sound', aliases: ['키보드 소리'], hint: '누를 때마다 “톡”', desc: '키보드와 버튼을 누를 때마다 작은 소리로 눌렸다는 걸 알려요. 기기 설정을 따라요.', when: ['키보드와 보안 키패드와 계산기'], vs: [{ id: 'haptic', diff: '햅틱은 같은 일을 진동으로 해요.' }] },
]

/** 손으로 적은 카드(BASE) + 주제별 파일(src/more/)의 카드 */
export const ENTRIES: Entry[] = [...BASE, ...MORE]

export const byId = new Map(ENTRIES.map((e) => [e.id, e]))

/** 주제별 서랍에 같이 보여 줄 기존 카드 (카드는 원래 서랍에도 그대로 있어요) */
export const ALSO: Partial<Record<DrawerId, string[]>> = {
  price: ['sale-price', 'pricing-table', 'false-urgency', 'fake-scarcity', 'hidden-costs'],
  research: ['heatmap-chart'],
  empty: ['empty-state', 'retry-state', 'offline-banner'],
  indicator: ['progress', 'progress-circular', 'spinner', 'steps', 'badge', 'presence-dot', 'top-loading-bar', 'scroll-spy'],
  rating: ['rating', 'feedback-thumbs'],
  done: ['success-state', 'toast', 'live-validation'],
  share: ['share-icon', 'external-link'],
  transition: ['shared-element', 'easing', 'spring'],
  'text-motion': ['streaming', 'marquee', 'typing-indicator'],
  'button-state': ['hover', 'button-hierarchy', 'icon-button'],
  onboarding: ['splash', 'coachmark', 'permission-prompt', 'social-login', 'page-dots'],
  date: ['date-picker', 'time-picker', 'calendar-view'],
  'list-view': ['list-item', 'card', 'table', 'masonry', 'carousel', 'infinite-scroll', 'pagination', 'load-more'],
  chart: ['chart', 'stat-card', 'progress-circular', 'funnel-chart'],
  type: ['truncation', 'blockquote'],
  'search-screen': ['search-bar', 'autocomplete', 'no-results', 'chip', 'empty-state'],
  permission: ['permission-prompt', 'cookie-banner'],
  scroll: ['parallax', 'scroll-snap', 'sticky-header', 'scroll-reveal', 'reading-progress', 'infinite-scroll', 'rubber-band', 'pull-refresh'],
  layout: ['bento-grid', 'master-detail', 'masonry', 'navigation-rail'],
}

/** 이 서랍에 들어 있는 카드 (원래 서랍 + 주제로 함께 보여 주는 카드) */
const BY_DRAWER = new Map<DrawerId, Entry[]>(DRAWERS.map((d) => [d.id, [...ENTRIES.filter((e) => e.drawer === d.id), ...(ALSO[d.id] ?? []).map((id) => byId.get(id)!)]]))
export const inDrawer = (d: DrawerId) => BY_DRAWER.get(d)!

// ─── 찾기 ───
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'

/** 한글을 초성으로 바꿔요: 토스트 → ㅌㅅㅌ */
export function choseong(s: string) {
  return [...s].map((c) => {
    const code = c.charCodeAt(0) - 0xac00
    return code >= 0 && code < 11172 ? CHO[Math.floor(code / 588)] : c
  }).join('')
}

/** 받침이 있으면 앞 조사를, 없으면 뒤 조사를: josa('툴팁', '이에요', '예요') → '툴팁이에요' */
export function josa(word: string, withFinal: string, without: string) {
  const c = word.charCodeAt(word.length - 1) - 0xac00
  return word + (c >= 0 && c < 11172 && c % 28 !== 0 ? withFinal : without)
}

const norm = (s: string) => s.toLowerCase().replace(/[\s·_\-]/g, '')

/** 이름 · 영어 이름 · 다른 이름 · 모양 설명 · 초성으로 찾고, 풀어 적은 말은 낱말로 나눠 찾아요. 이름이 맞을수록 앞에 와요. */
export function search(query: string, list: Entry[] = ENTRIES, alts = true): Entry[] {
  const q = norm(query)
  if (!q) return list
  const onlyCho = /^[ㄱ-ㅎ]+$/.test(q)
  const scored = list.map((e) => {
    const names = [e.ko, e.en, ...(e.aliases ?? [])].map(norm)
    let score = 0
    if (onlyCho) score = names.some((n) => choseong(n).includes(q)) ? 3 : 0
    else if (names.some((n) => n === q)) score = 5
    else if (names.some((n) => n.startsWith(q))) score = 4
    else if (names.some((n) => n.includes(q))) score = 3
    else if (norm(e.hint).includes(q)) score = 2
    else if (norm(e.desc).includes(q)) score = 1
    return { e, score }
  })
  const found = scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score)
  if (!alts || onlyCho) return found.map((s) => s.e)
  // 같은 뜻의 다른 말로도 찾아요 (팝업 → 모달 등). 한 번만 펼쳐요 (‘별점 → 별점’처럼 자기 자신을 가리켜도 끝없이 돌지 않게)
  const alt = (SYNONYMS[q] ?? []).flatMap((w) => search(w, list, false))
  const named = found.filter((s) => s.score >= 3).map((s) => s.e), rest = found.filter((s) => s.score < 3).map((s) => s.e)
  // 이름을 바로 적었으면 여기까지. 이름이 아니면 오타 짐작 · 낱말로 나눠 찾은 것을 앞에 둬요
  const said = named.length && !/\s/.test(query.trim()) && !/^[a-z]{4,}$/.test(q) ? [] : [...(found[0]?.score >= 4 ? [] : guess(query)), ...byWords(query)].filter((e) => list === ENTRIES || list.includes(e))
  return [...new Set(/^[a-z]/.test(q) && said.length ? [...said, ...named, ...rest, ...alt] : [...named, ...said, ...rest, ...alt])]
}

/** 말끝을 떼요: 올라오는거 → 올라오, 사진을 → 사진. 한 글자만 남으면 떼지 않아요 */
const TAIL = /(하는|되는|이런|같은|처럼|으로|에서|에게|한테|까지|부터|이랑|하고|는|은|을|를|이|가|에|로|의|와|과|도|만|면|고|서|게|기|던|거|것|걸|건|꺼|요|함)$/
const stem = (w: string) => { for (;;) { const t = w.replace(TAIL, ''); if (t === w || t.length < 2) return w; w = t } }
/** 뜻 없이 붙는 말 */
const SKIP = /^(그|그거|이거|저거|거|것|걸|건|꺼|거기|뭐|뭐지|뭐라|이름|그런|이런|저런|있|있는|하는|되는|나오는|나오|할|때|할때|때문|좀|막|그냥|그림|모양|인스타|인스타그램|카톡|카카오톡|유튜브|네이버|쿠팡|토스|앱|사이트|에서|ui)$/

/** 풀어 적은 말로 찾기: 낱말마다 비슷한 말까지 모아 찾고, 드문 낱말이 맞을수록 · 이름과 생김새에 맞을수록 앞에 둬요. 한 글자 낱말(핀 · 탭)은 이름의 낱말과 똑같을 때만, 가볍게 봐요 */
let index: { e: Entry; words: string[]; name: string; hint: string; desc: string }[] | undefined
function byWords(query: string): Entry[] {
  index ??= ENTRIES.map((e) => ({ e, words: e.ko.split(' '), name: norm([e.ko, e.en, ...(e.aliases ?? [])].join('|')), hint: norm(e.hint), desc: norm(e.desc) }))
  let text = query.toLowerCase().trim()
  const groups: string[][] = []
  for (const [re, alike] of ALIKE) if (re.test(text)) { groups.push(alike.map(norm)); text = text.replace(re, ' ') }
  for (const w of text.split(/[\s·,?!.>]+/)) { const t = norm(w), b = stem(t); if (t && !SKIP.test(t) && !SKIP.test(b)) groups.push([b]) }
  const hits = groups.map((g) => {
    const m = new Map<Entry, number>()
    for (const x of index!) { const v = g.some((w) => w.length > 1 && x.hint.includes(w)) ? 1.3 : g.some((w) => (w.length > 1 ? x.name.includes(w) : x.words.includes(w))) ? 1.3 : g.some((w) => w.length > 1 && x.desc.includes(w)) ? 1 : 0; if (v) m.set(x.e, v) }
    return { m, weight: Math.log(1 + ENTRIES.length / (m.size + 8)) * (g[0].length > 1 ? 1 : 0.4) }
  }).filter((h) => h.m.size)
  const full = hits.reduce((n, h) => n + h.weight, 0)
  const also = new Set(query.trim().split(/\s+/).flatMap((w) => SYNONYMS[norm(w)] ?? []))
  const out: [Entry, number][] = []
  for (const { e } of index) {
    let sum = 0, got = 0
    for (const h of hits) { const v = h.m.get(e); if (v) { sum += v * h.weight; got += h.weight } }
    // 적은 말이 얼마 안 맞으면 빼요. 직접 그린 기본 카드(pic 없음)를 조금 앞에
    if (got > full * 0.4) out.push([e, sum * (e.pic ? 1 : 1.2) * (also.has(e.ko) ? 1.3 : 1)])
  }
  out.sort((a, b) => b[1] - a[1])
  return out.filter(([, n]) => n >= out[0][1] * 0.6).slice(0, 24).map(([e]) => e)
}

/** 찾기 칸에서 쓰는 찾기: 우리 팀이 부르는 이름으로 적은 카드를 맨 앞에 */
export function findCards(query: string, team: Record<string, string[]>): Entry[] {
  const t = query.trim().replace(/\s/g, '')
  const mine = Object.entries(team).filter(([, names]) => names.some((n) => n.replace(/\s/g, '').includes(t))).map(([id]) => byId.get(id)).filter(Boolean) as Entry[]
  return [...mine, ...search(query).filter((e) => !mine.includes(e))]
}

/** 사람들이 흔히 부르는 다른 말 → 사전의 이름 */
export const SYNONYMS: Record<string, string[]> = {
  팝업: ['모달', '오늘 하루 보지 않기'], 팝업창: ['모달'], 알림창: ['토스트', '스낵바', '얼럿'], 경고창: ['얼럿'], 확인창: ['얼럿', '팝 확인'],
  로딩: ['스피너', '스켈레톤', '프로그레스 바'], 뺑뺑이: ['스피너'], 빙글빙글: ['스피너'], 드롭다운: ['셀렉트 박스', '드롭다운 메뉴'], 콤보박스: ['셀렉트 박스', '자동완성'],
  스위치: ['토글 스위치'], 온오프: ['토글 스위치'], 체크: ['체크박스'], 동그라미선택: ['라디오 버튼'], 사이드바: ['드로어', 'LNB'], 사이드메뉴: ['드로어', 'LNB'], 옆메뉴: ['드로어'],
  메뉴바: ['GNB', '탭 바'], 하단메뉴: ['탭 바'], 하단바: ['탭 바', '하단 앱 바'], 상단바: ['앱 바', 'GNB'], 헤더: ['GNB', '스티키 헤더'], 네비: ['GNB', '탭 바'], 내비: ['GNB', '탭 바'],
  슬라이드: ['캐러셀'], 배너슬라이드: ['캐러셀'], 롤링배너: ['캐러셀', '마퀴'], 흐르는글자: ['마퀴'], 점점점: ['케밥', '미트볼', '점 로딩'], 세로점: ['케밥'], 가로점: ['미트볼'],
  아코디언메뉴: ['아코디언'], 접기: ['아코디언'], 펼치기: ['아코디언', '더보기 버튼'], 더보기: ['더보기 버튼', '말줄임'], 말줄임표: ['말줄임'], 페이지번호: ['페이지네이션'],
  별점: ['별점'], 평점: ['별점'], 좋아요: ['좋아요 하트', '답 평가'], 하트: ['좋아요 하트'], 찜: ['좋아요 하트', '북마크'], 공유: ['공유 시트', '공유 아이콘'],
  달력: ['데이트 피커', '캘린더'], 날짜선택: ['데이트 피커'], 시간선택: ['타임 피커'], 색선택: ['컬러 피커'], 파일첨부: ['파일 업로드'], 업로드: ['파일 업로드'],
  검색창: ['검색바'], 검색어: ['최근 검색어', '인기 검색어'], 자동검색: ['자동완성'], 프로필사진: ['아바타'], 동그란사진: ['아바타'], 숫자뱃지: ['뱃지'], 빨간점: ['뱃지', '안 읽음 점'],
  말풍선: ['말풍선', '툴팁'], 채팅: ['말풍선', '입력 중 표시'], 플로팅: ['플로팅 버튼'], 둥둥버튼: ['플로팅 버튼'], 맨위로: ['맨 위로'], 위로가기: ['맨 위로'],
  아래서올라오는창: ['바텀시트'], 아래창: ['바텀시트', '액션 시트'], 밑에서올라오는: ['바텀시트'], 옆에서나오는창: ['드로어', '사이드 시트'], 반투명배경: ['모달'], 뒷배경어둡게: ['모달', '바텀시트'],
  회색박스로딩: ['스켈레톤'], 깜빡이는로딩: ['스켈레톤'], 진행바: ['프로그레스 바'], 퍼센트: ['프로그레스 바', '원형 프로그레스'], 잠깐뜨는알림: ['토스트', '스낵바'], 되돌리기: ['스낵바', '실행 취소'],
  안내말풍선: ['툴팁', '코치마크'], 처음안내: ['코치마크', '온보딩'], 손가락안내: ['코치마크'], 물음표: ['툴팁', '도움말 글'], 빨간글씨: ['인라인 오류'], 에러메시지: ['인라인 오류', '오류 모음 상자'],
  필터: ['칩', '필터 아이콘'], 태그: ['칩', '태그 입력'], 알약버튼: ['칩', '세그먼티드 컨트롤'], 버튼묶음: ['세그먼티드 컨트롤', '스플릿 버튼'], 숫자올리기: ['스테퍼'], 수량: ['스테퍼'],
  위치표시: ['브레드크럼'], 경로: ['브레드크럼'], 목차: ['목차', '스크롤 스파이'], 맨아래: ['푸터'], 하단정보: ['푸터'], 카드목록: ['카드', '그리드'], 사진넘기기: ['캐러셀', '라이트박스'],
  당겨서새로고침: ['당겨서 새로고침'], 밀어서삭제: ['스와이프'], 꾹누르기: ['길게 누르기'], 끌어놓기: ['드래그 앤 드롭'], 순서바꾸기: ['끌어서 순서 바꾸기'], 무한로딩: ['무한 스크롤'],
  다크모드: ['다크 모드'], 유리효과: ['글래스모피즘'], 볼록: ['뉴모피즘'], 그라데이션: ['메시 그라데이션'], 챗봇: ['프롬프트 입력창', '스트리밍'], 생성중: ['생각 중 표시', '스트리밍'],
  dialog: ['모달'], popup: ['모달'], dropdown: ['셀렉트 박스'], switch: ['토글 스위치'], sidebar: ['드로어'], navbar: ['GNB'], loader: ['스피너'], slider: ['슬라이더'],
}

/** 생김새를 말할 때 섞어 쓰는 말 [적은 말, 카드 글에 적힌 말들] */
const ALIKE: [RegExp, string[]][] = [
  [/맨 ?(밑|아래)\S*/, ['맨아래']], [/맨 ?위\S*|위에(?= |$)|위쪽\S*/, ['맨위', '위쪽']], [/(밑|아래|하단)\S*/, ['아래']], [/옆\S*/, ['옆', '좌우']], [/가운데\S*|중앙\S*/, ['가운데']],
  [/(뱅글|빙글|뺑글|뱅뱅|빙빙)\S*|(돌아가|도는)\S*/, ['빙글', '돌며']], [/(깜빡|깜박|반짝)\S*/, ['깜빡', '반짝']],
  [/점점점\S*|말 ?줄임\S*/, ['줄임', '…']], [/(점|땡땡이) ?(세|3) ?개\S*/, ['점세개']], [/(줄|작대기|막대기?|선) ?(세|3) ?개\S*/, ['줄세개']], [/별 ?(다섯|5) ?개\S*/, ['별다섯개']],
  [/(당기|당겨|끌어내리|잡아당)\S*/, ['당겨', '당기', '끌어내리']], [/새로 ?고침\S*/, ['새로고침']],
  [/(넘기|넘겨|넘어가)\S*/, ['넘기', '넘겨', '넘어가']], [/(펼치|펼쳐|펴지)\S*/, ['펼쳐', '펼치']], [/(접히|접는|접었|접기)\S*/, ['접혀', '접고', '접기']],
  [/(올라오|올라와|튀어 ?나오|튀어 ?나와|밀려)\S*/, ['올라오', '올라와', '밀려나오']], [/(사라지|사라져|없어지|없어져)\S*/, ['사라지', '사라져']], [/(잠깐|잠시)\S*/, ['잠깐']],
  [/(흘러|흐르)\S*/, ['흘러', '흐르']], [/(따라다니|따라다녀|따라오|따라와|떠다니|떠 ?있|둥둥)\S*/, ['따라오', '떠있']], [/(고정|붙어)\S*/, ['고정', '붙어', '붙은']],
  [/(가리|가려|덮|막는|막아)\S*/, ['막고', '덮', '가려']], [/(까만|까맣|검은|검정|어두|어둡)\S*/, ['어둡게', '어두운', '검은']], [/(빨간|빨강|빨갛)\S*/, ['빨간']],
  [/(동그란|동그라미|동글|둥근|원형)\S*/, ['동그란', '동그라미', '둥근']], [/네모\S*/, ['네모', '사각']], [/(플러스|더하기)\S*|\+/, ['+', '＋', '더하기', '플로팅버튼']], [/(마이너스|빼기)\S*/, ['−', '빼기']],
  [/(사진|이미지)\S*/, ['사진', '그림']], [/(글자|글씨|텍스트)\S*/, ['글자', '글씨']], [/숫자\S*|개수\S*/, ['숫자', '개수']], [/(얼마나|퍼센트|%|진행)\S*/, ['얼마나', '진행', '%']],
  [/(켜고|켜는|켜짐|온오프)\S*/, ['켜고', '켜지고']], [/(끄는|끄기|꺼짐)\S*/, ['끄는', '꺼지는']], [/(지우|삭제)\S*/, ['지우', '삭제']], [/(고르|골라|선택)\S*/, ['고르', '고름', '골라']],
  [/마우스\S*|호버\S*/, ['마우스를올리', '마우스']], [/(스크롤|내리면|내릴)\S*/, ['스크롤', '내려', '내리', '내릴']], [/(크게|확대|커지)\S*/, ['크게', '커지']], [/(끌어|끌면|드래그)\S*/, ['끌어', '끌면']],
  [/(비번|패스워드|암호)\S*/, ['비밀번호']], [/(색깔|색상)\S*/, ['색', '컬러']], [/(껐다|켰다)\S*/, ['켜고', '켜지고', '끄는']], [/(자르|잘리|잘려)\S*/, ['자르', '잘라', '줄임']], [/(격자|바둑판)\S*/, ['격자']],
  [/(뜨는|뜨면|떠서|뜬|뜨기)\S*/, ['뜨는', '뜸', '뜬', '떠']], [/(물어|묻는|확인하)\S*/, ['물어', '묻', '확인·취소']], [/(클릭|누르|눌러|탭하)\S*/, ['누르', '눌러']], [/(천천히|느리|느린)\S*/, ['느리', '천천']],
  [/(쓰는 ?중|치는 ?중|타이핑)\S*/, ['입력중', '답을쓰']], [/목록\S*|리스트\S*/, ['목록']], [/(질문|문답)\S*/, ['질문']], [/막대\S*|(?<= )바(?= |$)/, ['막대', '바']], [/(뒤집)\S*/, ['뒤집']], [/(배경)\S*/, ['배경']],
  [/(추천|제안)\S*/, ['추천']], [/(설명|안내|알려주)\S*/, ['안내', '설명']], [/(취소|되돌)\S*/, ['취소', '되돌']], [/(입력|적는)\S*/, ['입력', '적는']], [/(페이지|쪽)\S*/, ['쪽번호', '페이지']],
]

/** 오타 짐작: 한 글자만 다른 이름을 찾아 ‘혹시 이거?’로 보여 줘요 */
export function guess(query: string, max = 4): Entry[] {
  const q = norm(query)
  if (q.length < 2) return []
  const near = (a: string, b: string) => {
    if (Math.abs(a.length - b.length) > 1) return false
    let i = 0, j = 0, diff = 0
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue }
      if (++diff > 1) return false
      if (a.length > b.length) i++
      else if (a.length < b.length) j++
      else { i++; j++ }
    }
    return diff + (a.length - i) + (b.length - j) <= 1
  }
  return ENTRIES.filter((e) => [e.ko, e.en, ...(e.aliases ?? [])].map(norm).some((n) => near(n, q))).slice(0, max)
}
