import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  Map as MapIcon, 
  Users, 
  BookOpen, 
  Search, 
  Award, 
  Activity, 
  Flame, 
  Droplet, 
  Snowflake, 
  Sparkles, 
  Volume2, 
  Bot, 
  HelpCircle, 
  RefreshCw, 
  SlidersHorizontal, 
  Hammer, 
  ShoppingBag, 
  Scroll, 
  CheckCircle2, 
  ChevronRight,
  Info,
  Sword,
  Shield,
  Clock
} from 'lucide-react';
import { CHARACTERS, REGIONS, WEAPONS_INFO, WORLDVIEW_LORE, Character, RegionInfo } from './data';
const desertBg = '/src/assets/images/desert_bg_1783942293582.jpg';
const portraitPlaceholder = '/src/assets/images/hunter_portrait_placeholder_1783942307232.jpg';

const getCharacterImage = (id: string): string => {
  const codeMap: Record<string, string> = {
    evan: 'a',
    sei: 'b',
    chen: 'c',
    keran: 'd',
    hadumgald: 'e',
    beck: 'f',
    lena: 'g',
    veska: 'h',
    kenny: 'i',
    gar: 'j',
    nana: 'k',
    lara: 'l',
    chacha: 'm',
    habeck: 'n',
    aybeck: 'o',
    rakiri: 'p',
    maeve: 'q',
    raygald: 'r',
    karumhalt: 's',
    jack: 't',
    kalax: 'u',
    apri: 'v',
    sena: 'w',
    jeff: 'x',
    selenia: 'y',
    cornix: 'z',
    gadia: 'za',
    garvalk: 'zb',
    nara: 'zc',
    nak: 'zd',
    jay: 'ze',
    santiago: 'zf',
    berk: 'zg',
    jeffrey: 'zh',
    ade: 'zi',
    calastrastra: 'zj',
    pirine: 'zk',
    paya: 'zl',
    pae: 'zm',
    petra: 'zn'
  };

  const code = codeMap[id];
  if (!code) return portraitPlaceholder;
  return `https://mul3.uk/mo/${code}/1.webp`;
};

// Stable, high-performance deterministic dust particles for desert atmospheric animation
const DUST_PARTICLES = Array.from({ length: 28 }).map((_, i) => {
  const left = `${(i * 13) % 100}%`;
  const size = `${((i * 4) % 3) + 1.5}px`;
  const delay = `${(i * 0.5).toFixed(1)}s`;
  const duration = `${12 + ((i * 7) % 14)}s`;
  const isLeft = i % 2 === 0;
  const opacity = 0.2 + ((i * 3) % 5) * 0.12;
  return { left, size, delay, duration, isLeft, opacity };
});

// Custom simulated quotes representing their speech styles
const CHARACTER_QUOTES: Record<string, string[]> = {
  evan: [
    "여어! 반가워! 217기 대표 분위기 메이커 에반이라고 해! ㅋㅋㅋ 오늘 사냥은 완전 대박 각인데? 같이 가볼까!",
    "하하하! 내 방패검 무장 멋지지 않아? 방패랑 검으로 쓰다가 합체하면 대검이 된다니까! 로망 그 자체라고!",
    "이봐이봐, 그렇게 침울해 있어 봤자 사냥감만 놓칠 뿐이라고! 나랑 같이 든든한 밥 한 끼 먹고 힘내서 나가자!"
  ],
  sei: [
    "하, 한심하긴! 내, 내가 무서워서 뒤로 빠져서 자동석궁이나 쏘는 거라고 생각하는 거야?! 오해하지 마!",
    "흥! 이 분홍색 머리는 타고난 거라구! 작다고 얕봤다간 내 연속 발사 볼트에 바람구멍이 날 테니 각오해!",
    "바, 방해되니까 내 근처에 오지 마! ...아니, 그렇다고 너무 멀리 가라는 뜻은 아니거든? 바보야!"
  ],
  chen: [
    "안녕히. 무장 수인의 자존심을 걸고 가문의 복권을 위해 사냥에 나선 첸이라 하오. 불필요한 대화는 삼가겠소.",
    "내 건틀릿은 가문 대대로 전해져 온 보물이오. 몬스터들의 단단한 비늘조차 일격에 부수기에 충분하지.",
    "사냥꾼의 등급이나 명예는 허상에 불과하오. 오직 증명해 내는 결과만이 가문을 다시 드높일 열쇠가 될 터."
  ],
  keran: [
    "으응... 졸려... 나 깨우지 말아줘어... 밥 먹을 때 되면 그냥 입에 넣어주면 안 돼...?",
    "하암... 궁검? 곡검 두 개를 그냥 탁 이어 붙여서 활로 쏘면 되던데... 그게 그렇게 어려운 거야...?",
    "응석 좀 받아주라아... 사냥터에선 열심히 싸웠잖아아... 나 졸려서 더는 서 있기 힘들어..."
  ],
  hadumgald: [
    "으하하하! 사냥꾼 친구, 어서 오게나! 무기가 흠집투성이군! 이 하둠갈드가 깔끔하게 벼려줄 테니 걱정 말게!",
    "드워프라고 맥주만 마실 거란 편견은 버리라고! 이 고운 녹차 향기가 피로를 싹 가시게 해준다네. 한 잔 하겠나?",
    "레이갈드 녀석, 화산의 매연 속에서 코를 훌쩍이지는 않는지 매일 밤마다 걱정이라네... 참으로 기특한 우리 딸내미..."
  ],
  beck: [
    "크크크... 어서 오십시오, 귀중한 예비 고객님! 오늘 아주 생존율을 200% 올려줄 기가 막힌 약약이 있답니다?",
    "흑막이냐고요? 에이, 무슨 가혹한 말씀을! 저는 단지 정당하게 이익을 추구하는 건전한 상인일 뿐입니다, 크크.",
    "죽어버리면 다음 거래를 못 하잖습니까? 그러니까 제 비싸지만 끝내주는 방한 장비를 사두시는 게 이득이라니까요?"
  ],
  lena: [
    "어머어머! 거기 아주 조그맣고 하찮은 \'허접\' 사냥꾼 군 아니야? 크큭, 오늘은 또 어떤 나뭇가지 줍는 의뢰 하려고 왔어?",
    "허접! 바보! 실력도 없는 게 화산 지부 의뢰판을 왜 기웃거리는 거야? 얌전히 이 안전한 약초 채집 의뢰나 하라구!",
    "흥, 딱히 걱정돼서 그런 거 아니니까! 접수원인 내가 일이 밀려 지연되는 게 귀찮아서 챙겨주는 것뿐이야, 허접 군!"
  ],
  veska: [
    "으하하하! 긴장 풀라고 꼬맹이들아! 훈련장 교관 베스카다! 쓰러질 때까지 굴려줄 테니 각오 단단히 하라고!",
    "눈이 붉어서 발셰크냐고 묻는 녀석들이 종종 있는데, 난 그냥 눈빛이 야성적인 늑대일 뿐이야. 겁먹지 말라고!",
    "사냥꾼으로서 가장 중요한 건 무기 기교가 아니라, 바로 동료를 믿고 뒤를 맡기는 정직한 마음가짐이다!"
  ],
  kenny: [
    "아이고, 우리 사냥꾼 동상 왔는가? 밭에 구명벌레들이 아주 토실토실하니 이쁘게 잘 컸당게, 한번 볼래?",
    "구명벌레도 소중한 생명인디 등 뒤에서 넘 무리하게 다치게 하믄 쓰나. 밥은 든든하게 먹여서 댕겨야 써!",
    "배고프다고 잉잉 우는 구명벌레 한 마리 줄 텐께, 사냥터에서 꼭 살아 돌아와야 한데이. 무조건 살아야 한당께!"
  ],
  gar: [
    "거기 신참, 비켜라. 방해된다. ...쳇, 몬스터의 꼬리를 자를 때는 가속창의 분사 반동을 확실히 실으라고.",
    "구해준 것에 대해 인사 같은 건 필요 없다. 그저 지나가던 길이었을 뿐. 죽고 싶지 않으면 내 뒤에 바짝 붙어라.",
    "가속창은 가볍지만 추진망치 급의 화력을 창끝에 모으는 거다. 너같이 나약한 힘으로는 쥐는 것조차 버겁겠지."
  ],
  nana: [
    "후훗... 향긋한 모래바람과 함께 우리 매력적인 사냥꾼님이 방문해 주셨네? 오늘 의뢰는 나랑 단둘이 얘기해 볼까?",
    "황의 무녀로서 사냥꾼님의 앞날에 뜨거운 축복을 내려줄게... 어머, 왜 그렇게 귀가 빨개져? 후훗, 귀여워라.",
    "(속마음: 어머머... 너무 가깝게 서 계셔! 심장이 튀어나올 것 같아... 책에선 남자랑 30cm 거리를 두랬는데 어쩌지...!)"
  ],
  lara: [
    "어, 어딜 보는 거야 이 변태 사냥꾼아! 푸, 푸른 무희복이 너무 얇아서 그런 게 아니라고! 황야 기후 때문이야!",
    "물건 살 거야, 말 거야?! 새침하게 노려보지 좀 마! ...흥, 필요하다면 아주 조금 깎아줄 순 있지만... 고맙게 생각하라고!",
    "(속마음: 푸른 실크 무희복의 노출 때문에 부끄러워... 하지만 사냥꾼들이 날 흘긋흘긋 보는 거, 의외로 나쁘지 않을지도...)"
  ],
  chacha: [
    "으하하핫! 쇠 두들기는 소리가 황야 마을 전체에 울려 퍼지는군! 이 차차의 추진망치 맛 좀 볼 사냥꾼 누구냐!",
    "단조 일이 지루해지면 나도 무희복 자락을 휘날리며 사막 한복판으로 사냥을 나간다네! 도마뱀 몬스터 뿔은 좋은 강화 소재지!",
    "적안이라고 해서 발셰크로 오해하면 섭하지! 이건 화산 열기와 도가니 불길에 눈이 벌겋게 그을려 그런 거라구, 핫핫핫!"
  ],
  habeck: [
    "하암~ 오늘도 하늘은 맑고 귀찮은 사냥 일은 가득하구만. 아재야, 나한테 너무 무거운 일은 시키지 말아줘.",
    "내 적안을 보아하니 발셰크 혈통인 건 금방 눈치챘겠구만. 걱정 마시라, 내면의 용 녀석은 이미 내 아재개그로 얌전히 길들였으니.",
    "사냥을 할 때는 칼날 끝에 온 기운을 부드럽게 이으며 뒤로 백스텝! ...이라고 설명하는 것조차 엄청 귀찮구먼, 껄껄."
  ],
  aybeck: [
    "으흐흐... 으흐흐흐... 사냥꾼 씨, 아주 기가 막힌 몬스터 쓸개즙 표본을 구했는데 한번 맛 좀 보시겠습니까? 으흐흐...",
    "공포요? 크큭, 그게 무슨 단어입니까? 저 거대한 화산 포식자의 침샘 구조를 해부하는 기쁨에 비하면 공포 따윈 먼지일 뿐입니다!",
    "실험체는 오직 몬스터뿐입니다. 인간이나 아인은 뇌 구조가 너무 뻔해서 해부할 가치조차 없으니 안심하십시오, 으흐흐."
  ],
  rakiri: [
    "반갑습니다, 사냥꾼님! 황야 오아시스 마을의 평화와 치안을 지키는 기동 보안관 라키리입니다! 안내를 시작할까요?",
    "제 날개가 눈부시다니 과찬이십니다. 이 날개로 공중에서 날아올라 추진 배틀액스로 하강 일격을 내리꽂을 때가 제 의무의 순간이죠.",
    "정의는 꺾이지 않습니다. 가녀린 민간인들이 야생 포식자들에게 겁먹고 눈물 흘리지 않도록 제가 끝까지 방패가 되겠습니다!"
  ],
  maeve: [
    "으으... 화산 지대는 어째서 이렇게 뜨거운 걸까요... 저는 북극곰인데... 으우... 더워서 기절할 것 같아요...",
    "쿠울... 앗, 졸지 않았습니다! 의뢰 접수 번호 402호, 토벌 증명서에 도장 찍었습니다... 으우... 이제 10분만 잘게요...",
    "일은 확실히 한답니다... 졸면서 서류를 만져도 숫자가 완벽히 들어맞는 건 제 오랜 신비한 직감 덕분이지요... 쿠울..."
  ],
  raygald: [
    "흥! 무기 관리를 어떻게 한 거야! 칼날에 이가 잔뜩 빠졌잖아! 이래서 초보 사냥꾼들은 안 된다니까!",
    "아버지가 초원에서 내 칭찬을 매일 하고 다닌다고?! 아, 진짜 주책이라니까... 부끄러워 죽겠어! ...그래도 아빠 걱정되네...",
    "뜨거운 화산 가스가 호흡기에 나쁘니까 아빠한테 줄 방독 수제 필터를 또 가죽 마차로 부쳐야겠어... 아주 귀찮게시리!"
  ],
  karumhalt: [
    "안녕, 친구! 이 몸은 드워프식 화끈한 이름을 가진 카룸할트님이다! 오늘 아주 짜릿한 부스터 광석 드링크 마셔볼래?",
    "또 폭발했다고?! 아하하, 기동 실험 중에 가벼운 트러블이 생긴 것뿐이야! 열 번 중에 한 번은 무조건 대박이 난다니까?",
    "안경 너머로 비치는 내 눈동자는 천재 상인의 이채를 담고 있지. 가방 속 잡석들도 이 몸의 개조를 거치면 특급 부품이 돼!"
  ],
  jack: [
    "잭. 3랭크. ...귀찮아. 6랭크 승급 심사서 작성하기 싫어서 누락시켰음. 그냥 3랭크로 살래.",
    "추진망치. 휘두르면 다 부서짐. 힘으로 억제하면 제트 화력도 한 손으로 버텨짐. 가볍다.",
    "보고하지 마. 지부에 소문나면 귀찮은 긴급 의뢰만 잔뜩 날아오니까. 조용히 사냥하게 내버려 둬."
  ],
  kalax: [
    "하하하! 붉은 혜성이 누구냐고?! 바로 이 몸, 칼락스다! 내 고출력 추진망치의 3배 가속 참격에 쓸려나갈 녀석 누구냐!",
    "얼굴에 난 상처는 흉터가 아니라 6랭크의 영광스러운 메달이지! 쾌활하게 전장 한복판을 날아다니는 기분을 너도 알아야 해!",
    "적안이라고 기가 팍 죽을 필요는 없어! 난 발셰크의 힘이 아니라 순수한 인간의 오기와 근력으로 이 정점에 올라선 거니까!"
  ],
  apri: [
    "저한테 말 걸지 마세요... 바쁩니다... 선인의 흔적 룬 문자 해석해야 하니까... 아, 잠깐! 그 칼끝에 묻은 광석 조각 고대 비석 파편인가요?!",
    "이마가 훤히 드러난 건 연구 효율 때문입니다! 이 돋보기안경으로 고대 전열 회로를 분해 조립할 때가 인생의 유일한 활력이지요!",
    "선인의 흔적 파츠를 원하십니까? 대단히 흥미롭군요! 추진망치 실린더에 내장할 수 있는 고대 전열 볼트 장치를 연성해 드리겠습니다!"
  ],
  sena: [
    "설원지부 접수원 세나입니다. 분석 결과, 귀하의 현재 기량으로 해당 서리용 토벌 의뢰는 생존율이 7.4% 이하이므로 기각합니다.",
    "통계와 예상은 어긋나지 않습니다. ...어라? 귀하가 상처 하나 없이 토벌에 성공했다고요?! 바, 말도 안 돼요... 어버버...",
    "안고 있는 털뭉치 강아지 장식에 대해 묻지 마십시오. 계산을 위한 지극히 지성적인... 아, 아닙니다! 귀여워서 들고 있는 거 아니에요!"
  ],
  jeff: [
    "앙?! 또 어떤 허접한 빌어먹을 사냥꾼 새끼가 가게 문을 발로 차고 들어온 거야! 추운데 쓸데없으면 빨리 꺼져!",
    "쳇, 춥다고 덜덜 떨고 자빠졌네. 이 귀찮은 몸뚱아리! 잔말 말고 내가 직접 고아 만든 이 뜨거운 고기 수프나 처먹어라!",
    "사냥터 나가다 뒤지면 내 물건 살 단골이 줄어들잖아! 그러니까 이 최고급 털안감 가죽 조각이나 장비 사이에 끼워두라고, 바보가!"
  ],
  selenia: [
    "반갑습니다와요, 사냥꾼 신사님. 이 아름다운 세레니아가 강철을 두들겨 한층 더 강렬한 예술품 무기를 선사하겠사와요.",
    "금발 드릴 머리가 망치질할 때 불편하냐고요? 전혀 그렇지 않사와요! 드레스를 펄럭이며 쇠망치를 박살 내는 게 제 기품이니까요.",
    "홍차 잔에는 역시 도수 높은 불타는 보드카가 최고사와요! 원샷으로 털어 넣어야 쇠가 잘 벼려지는 법이옵니다와요, 호호호!"
  ],
  cornix: [
    "코르닉스다. 자동석궁 폭발 볼트 폭격 대기 중. 하늘에서 광역 폭사로 싹 쓸어버릴 테니 잔챙이 사냥은 내게 맡겨라.",
    "4랭크 이상 올라가는 건 대형 몬스터 단독 사냥을 보고해야 해서 사양한다. 비행하며 다수의 적을 화력으로 지우는 게 효율적이다.",
    "가디아 녀석은 소심하지만 방패검 실력 하난 진짜 명품이지. 사생활 정리는... 쳇, 걔가 내 방을 안 치워주면 완전 난장판이 된다."
  ],
  gadia: [
    "저, 저기... 제 안경이 신기하신가요... 으으, 죄송해요... 말을 자꾸 더듬어서... 가디아라고 합니다... 흑...",
    "코, 코르닉스 언니처럼 공중을 가르는 멋진 사냥꾼이 되고 싶어서... 제 거대한 방패검으로 누구든 지키고 싶었어요... 으아아!",
    "제 적안은 발셰크의 증거가 맞습니다... 하, 하지만 절대로 폭주해서 동료들을 다치게 하지 않을 테니... 멀리서 지켜보게 해주세요..."
  ],
  garvalk: [
    "허허, 젊은 사냥꾼 친구여. 나는 은퇴한 늙은 전사 가르발크라 하네. 요즘 사냥꾼들의 제트 분사 장비는 도통 적응하기 난해하군.",
    "오직 두 팔의 완력과 투박한 고대 대검의 예리함만이 몬스터의 두꺼운 거죽을 일도양단하는 진정한 비결이라네, 껄껄.",
    "수제자 가디아의 그 떨리는 소심한 어깨 너머에는, 그 어떤 난관도 견뎌낼 가장 굳건한 태산 같은 방패의 의지가 깃들어 있다네."
  ],
  nara: [
    "꺄앗! 안녕안녕! 킁킁... 아! 당신에겐 아주 향기롭고 따뜻한 들판의 냄새가 나요! 엄청 좋은 사람이다! 완전 환영해요!",
    "해안지부 마스코트 나라는 오늘도 꼬리를 힘차게 휘두르고 있답니다! 냄새만 맡아도 기분 나쁜 사기꾼은 금방 알아챈다구요, 헤헤!",
    "바다는 정말 평화롭고 맑아요! 맛있는 조개랑 고기가 가득하니까 지부에서 푹 쉬면서 안전하게 사냥하러 가세요!"
  ],
  nak: [
    "안녕하세요, 해안 상점의 나크입니다. 제 여동생 나라가 너무 맑고 착해서 사기꾼들이 접근하지 않도록 늘 눈을 부라리고 있죠.",
    "착하고 건실한 사냥꾼님께는 시장가보다 저렴하게 특산 말린 문어포와 방어구를 공급해 드립니다. 나라에게 잘해주셔서 감사해요.",
    "여동생 귀를 한 번만 더 장난으로 잡아당겼다간, 제 단궁과 올가미로 바다 깊은 암초에 묶어둘 테니 장난은 사양합니다."
  ],
  jay: [
    "화력! 다이너마이트! 쾅! 사냥꾼님 무기에 고압 도화선 폭발 화력을 가차 없이 덧씌워 드릴게요! 다 비켜어어어!!",
    "아악! 가만히 놔둬! 난 폭발이 좋아! ...찰싹! (차가운 물 뿌림) ...엇? 아, 죄송합니다. 제가 잠시 과열되었군요. 물러가 주십시오.",
    "몸의 붕대는 단조 작업 중 화끈한 영광의 불꽃 흔적이죠! 해안가로 쫓겨난 건 불끄기 쉽기 때문이라던데, 개의치 않습니다!"
  ],
  santiago: [
    "산티아고다. ...닻. 이걸로 몬스터의 머리를 부순다. 단순하지만 확실하지. 바다의 파도는 매섭다.",
    "6랭크라는 이름은 별것 아니다. 그저 오랜 시간 이 지독한 어둠 속에서 살아남았을 뿐이지. 허명에 신경 쓰지 말라.",
    "이봐, 오늘 잡아온 거대 바다 몬스터 꼬리 고기다. 기름지고 연하니 푹 끓여서 온 마을 사람들과 든든히 노나 먹거라."
  ],
  berk: [
    "하하하핫! 어서 와라! 해안 최고의 맛집 \'닻줄 주막\'에 온 걸 환영한다! 이 맛깔난 불지옥 몬스터 짬뽕 국물 한번 들이켜 봐라!",
    "발목 인대 부상으로 은퇴한 뒤 밥집을 열었는데 사냥꾼들이 땀을 뻘뻘 흘리며 내 음식을 비워낼 때가 가장 호쾌하더군!",
    "신참! 오늘 선배들이 널 여기 데려온 건 이 지옥 짬뽕 매운맛을 먹고 눈물 콧물 쏙 빼는 걸 구경하려던 거다! 어서 완창해라, 핫핫!"
  ],
  jeffrey: [
    "제프리입니다. 몬스터들의 지각 감각 기관과 우측 아킬레스건 근막의 팽창 한계를 계산하면 사냥은 지극히 과학적인 산수지요.",
    "사냥 후 즉석에서 몬스터의 내장과 골격을 해부하여 신경 다발의 배열을 논문으로 정립하는 것만큼 짜릿한 취미는 없습니다.",
    "방패검을 기계적으로 전개하여 비스듬히 32도 각도로 쳐내면 충격 분산율이 최고조에 달합니다. 과학을 믿으십시오."
  ],
  ade: [
    "Awesome! Hello-! My name is A.D.E.! 고대 유적 연구소의 최고 스마트한 디렉터 로봇 에이디입니다! ヾ(•ω•`)o",
    "제 디스플레이 스크린의 이모티콘 표정이 엄청 신기하다구요? 헤헤, 감정에 반응하는 최첨단 테크놀로지라구요! (♥_♥)",
    "유적 지령판에는 선인의 수수께끼가 가득 들어있답니다! 든든하게 Check하고 위험 가득한 Adventure를 시작해 보세요!"
  ],
  calastrastra: [
    "어서 오십시오. 이 깊고 고요한 영원의 밤하늘 아래에서, 그대가 찾는 고대 선인의 비밀 무장 물건들이 구비되어 있습니다.",
    "삿갓 아래 면사 너머로 비치는 제 눈빛은 그리 아름답지 않답니다. 그저 유구한 세월을 조용히 관조하는 그림자에 불과할 뿐.",
    "(혼잣말: 인간의 기술 발전과 그 끈질긴 생명력은 볼 때마다 경이롭군요... 수만 년 전의 우리보다 훨씬 아름다운 눈을 가졌어...)"
  ],
  pirine: [
    "헤헤, 칼라스트라님을 모시는 최고 귀여운 슬라임 메이드 피리네입니당! 오늘 무기 단질은 제 몸속에 넣어주세염!",
    "꿀꺽! 우물우물... 헤헤, 사냥꾼님의 검과 고대 파편을 제 젤리 몸속에서 우수수 결합하고 있어욤! 잠시만용... 퉤-! 연성 완료!",
    "말랑말랑한 제 신체는 불길에도 녹지 않고 고무처럼 늘어나서 대장간 일에 완전 안성맞춤이라구요! 해맑고 기쁘답니당!"
  ],
  paya: [
    "파야다. 용건만 말해. 내 귀여운 쌍둥이 동생 파에에게 쓸데없이 수작 부렸다간 내 전술 방패검 끝이 목에 닿을 거다.",
    "동생 파에는 연구 천재지만 몸치라서 내가 현장 호위를 해줘야만 해. 걔 머리통 한 올이라도 상하게 하면 사냥터에서 사지를 찢어버린다.",
    "파에랑 내가 똑같이 생겨서 헷갈린다고? 크큭, 그럼 누가 언니인지 맞혀봐. 틀리면 황야 사막 바닥에 묻어둘 테니까."
  ],
  pae: [
    "파에입니다. 언니 파야와 외모는 대칭이지만 저는 전투 능력이 0에 가까우니 험악한 전투 호위는 언니가 전담하고 있죠.",
    "선인의 흔적 고고학 문헌 룬 문자 해석은 제게 맡기세요. 5초면 고대 기계 제어 장치를 완벽하게 해킹해 비활성화할 수 있습니다.",
    "언니 파야가 조금 난폭하고 저를 과보호하지만... 실은 세상에서 저를 제일 아껴주는 따뜻한 언니랍니다. 언니 성격 너무 놀리진 마세요."
  ],
  petra: [
    "유적 분석원장 페트라입니다. 음, 고대 선인들의 식사 방식에 대한 324페이지 분량의 논문을 요약하자면 말이죠...",
    "질문하셨으니 성심성의껏 해설해 드리는 것이 분석 학자로서의 품격! 가지 마시고 제 고대 에너지 순환 장치에 대한 3시간 강의를 들으시죠.",
    "냉철하고 분석적인 태도를 갖춰야만 유물의 위험성에서 뇌를 온전히 보호할 수 있습니다. 칠판을 보시고 1장부터 다시 필기하십시오."
  ]
};

const isHunter = (role: string, name?: string): boolean => {
  if (name === '베스카' || name === 'Veska') return false;
  return role.includes('사냥꾼') || role.includes('교관') || role.includes('수렵');
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'map' | 'characters' | 'worldview'>('home');
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<RegionInfo | null>(null);
  const [activeWeaponTab, setActiveWeaponTab] = useState<string>('방패검');

  // Character filtering states
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<string>('All');
  const [speciesFilter, setSpeciesFilter] = useState<string>('All');
  const [weaponFilter, setWeaponFilter] = useState<string>('All');
  const [traitFilters, setTraitFilters] = useState<string[]>([]); // 'valshac', 'staff', 'veteran'

  // Quiz states for Rookie Match
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [quizScores, setQuizScores] = useState({
    shield_sword: 0,
    bow_sword: 0,
    auto_crossbow: 0,
    thruster_hammer: 0
  });
  const [quizResult, setQuizResult] = useState<string | null>(null);

  // Interactive Quote State
  const [activeQuote, setActiveQuote] = useState<string>('');
  const [activeQuoteIndex, setActiveQuoteIndex] = useState<number>(0);

  const toggleTraitFilter = (trait: string) => {
    if (traitFilters.includes(trait)) {
      setTraitFilters(traitFilters.filter(t => t !== trait));
    } else {
      setTraitFilters([...traitFilters, trait]);
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setRegionFilter('All');
    setSpeciesFilter('All');
    setWeaponFilter('All');
    setTraitFilters([]);
  };

  // Get unique species and weapons list for filters
  const uniqueSpecies = ['All', '인간', '엘프', '하프엘프', '드워프', '하프드워프', '수인', '로봇', '슬라임', '불명'];
  const uniqueWeapons = ['All', '방패검', '궁검', '자동석궁', '추진망치', '기타 커스텀', '없음'];

  // Filter logic
  const filteredCharacters = CHARACTERS.filter(char => {
    // Search filter
    const matchesSearch = char.name.includes(searchQuery) || 
                          char.appearance.includes(searchQuery) ||
                          char.specialDescription.includes(searchQuery) ||
                          char.role.includes(searchQuery);

    // Region filter
    const matchesRegion = regionFilter === 'All' || char.region === regionFilter;

    // Species filter
    let matchesSpecies = false;
    if (speciesFilter === 'All') {
      matchesSpecies = true;
    } else if (speciesFilter === '수인') {
      matchesSpecies = char.species.endsWith('수인');
    } else {
      matchesSpecies = char.species === speciesFilter;
    }

    // Weapon filter
    const matchesWeapon = weaponFilter === 'All' || char.weaponCategory === weaponFilter;

    // Traits filters
    let matchesTraits = true;
    if (traitFilters.includes('valshac') && !char.isValshac) matchesTraits = false;
    if (traitFilters.includes('veteran') && (!char.rank || char.rank < 4)) matchesTraits = false;
    if (traitFilters.includes('staff')) {
      const isStaff = char.role.includes('대장장이') || char.role.includes('상인') || char.role.includes('접수원') || char.role.includes('농장주') || char.role.includes('교관');
      if (!isStaff) matchesTraits = false;
    }

    return matchesSearch && matchesRegion && matchesSpecies && matchesWeapon && matchesTraits;
  });

  // Quiz Questions data
  const QUIZ_QUESTIONS = [
    {
      question: "당신이 전장에서 마주한 몬스터가 무서운 속도로 돌진해옵니다. 가장 먼저 취할 행동은?",
      options: [
        { text: "거대한 방패를 세우고 제자리에서 완벽하게 돌진을 틀어막는다.", type: "shield_sword" },
        { text: "재빠른 몸놀림으로 옆으로 굴러 피하며 적의 관절을 기습 가른다.", type: "bow_sword" },
        { text: "안전한 원거리에서 돌진해오는 몬스터의 다리에 속사포를 난사해 균형을 무너뜨린다.", type: "auto_crossbow" },
        { text: "몬스터가 다가오는 타이밍에 맞춰 연료 가속 노즐을 켜고 엄청난 파괴력의 맞대응 내려치기를 준비한다.", type: "thruster_hammer" }
      ]
    },
    {
      question: "당신이 생각하는 무기의 '가장 중요한 미덕'은 무엇입니까?",
      options: [
        { text: "공격과 방어를 동시에 완벽하게 소화해내는 생존 중심의 든든함", type: "shield_sword" },
        { text: "원거리와 근거리를 쉴 새 없이 변형해가며 춤추듯 적을 교란하는 스타일리시함", type: "bow_sword" },
        { text: "직접 맞대결을 피해 안전거리를 벌리고, 압도적인 탄막을 쏟아붓는 지원 화력", type: "auto_crossbow" },
        { text: "속도는 느릴지라도 한 번 제대로 꽂아 넣었을 때 대지가 부서지는 짜릿한 역대급 한 방", type: "thruster_hammer" }
      ]
    },
    {
      question: "사냥팀 내에서 당신이 맡고 싶은 핵심적인 역할은?",
      options: [
        { text: "최전방 전선에서 동료들을 든든한 등받이가 되어 지켜주는 메인 탱커 겸 돌격수", type: "shield_sword" },
        { text: "화려하게 전장의 시선을 끌며 적의 급소를 지속적으로 찢고 침투하는 고기동 메인 딜러", type: "bow_sword" },
        { text: "후방 안전지대에 거치하여 다양한 특수 효과 탄막으로 적을 방해하고 아군을 지탱하는 서포터", type: "auto_crossbow" },
        { text: "기회가 오기만을 기다리다가 확실한 무방비 틈이 생기면 순식간에 부위 파괴를 격발시키는 해결사", type: "thruster_hammer" }
      ]
    },
    {
      question: "휴식 시간에 대장간을 방문했습니다. 무기 강화를 요청한다면 어떤 방식으로 하고 싶으십니까?",
      options: [
        { text: "방패 판금을 더욱 강화해 어떠한 맹폭에도 끄떡없도록 이중 철벽 가공을 덧댄다.", type: "shield_sword" },
        { text: "무게를 더욱 경량화하고 자석식 이음매의 반응 속도를 한계 돌파로 설계한다.", type: "bow_sword" },
        { text: "드럼 탄창의 용량을 증폭시키고 볼트에 연막/독 가스 특수 속성을 개조한다.", type: "auto_crossbow" },
        { text: "망치 등판의 추진 노즐을 3배 증폭형으로 증설해 폭발적인 화염 배기구를 설치한다.", type: "thruster_hammer" }
      ]
    }
  ];

  const handleQuizAnswer = (type: string) => {
    const updatedScores = {
      ...quizScores,
      [type as keyof typeof quizScores]: quizScores[type as keyof typeof quizScores] + 1
    };
    setQuizScores(updatedScores);

    if (quizStep < QUIZ_QUESTIONS.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      // Find weapon with maximum score
      let maxType = 'shield_sword';
      let maxVal = -1;
      Object.entries(updatedScores).forEach(([key, val]) => {
        const valNum = val as number;
        if (valNum > maxVal) {
          maxVal = valNum;
          maxType = key;
        }
      });
      setQuizResult(maxType);
    }
  };

  const startQuiz = () => {
    setQuizStarted(true);
    setQuizStep(0);
    setQuizScores({
      shield_sword: 0,
      bow_sword: 0,
      auto_crossbow: 0,
      thruster_hammer: 0
    });
    setQuizResult(null);
  };

  const handleRegionClick = (region: RegionInfo) => {
    setSelectedRegion(region);
  };

  const triggerDialogue = (char: Character) => {
    const quotes = CHARACTER_QUOTES[char.id] || ["반갑습니다, 사냥꾼 동지여."];
    // Cycle through quotes
    const nextIndex = (activeQuoteIndex + 1) % quotes.length;
    setActiveQuoteIndex(nextIndex);
    setActiveQuote(quotes[nextIndex]);
  };

  const openCharacterDetail = (char: Character) => {
    setSelectedCharacter(char);
    // Auto-load first quote
    const quotes = CHARACTER_QUOTES[char.id] || ["반갑습니다, 사냥꾼 동지여."];
    setActiveQuoteIndex(0);
    setActiveQuote(quotes[0]);
  };

  return (
    <div className="min-h-screen bg-[#090503] text-[#f0e6df] font-sans selection:bg-[#cfa16c] selection:text-black overflow-x-hidden relative">
      
      {/* Real desert background image with soft atmospheric vignette overlay */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-65 pointer-events-none"
        style={{ 
          backgroundImage: `url(${desertBg})`,
        }}
      />
      
      {/* Background gradients and overlays - adjusted to let the gorgeous golden desert sand dunes shine through */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-[#0e0704]/70 via-[#160d08]/75 to-[#090503]/90 pointer-events-none" />
      
      {/* Drifting Golden Dust Particles Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden h-screen w-screen">
        {DUST_PARTICLES.map((particle, idx) => (
          <div
            key={idx}
            className="absolute rounded-full bg-gradient-to-tr from-[#cfa16c] to-[#ffdcae]"
            style={{
              left: particle.left,
              bottom: '-20px',
              width: particle.size,
              height: particle.size,
              opacity: particle.opacity,
              filter: 'blur(0.5px) drop-shadow(0 0 2px rgba(245, 158, 11, 0.4))',
              animation: `${particle.isLeft ? 'drift-dust-left' : 'drift-dust-right'} ${particle.duration} linear infinite`,
              animationDelay: particle.delay,
            }}
          />
        ))}
      </div>
      
      {/* Container wrapper */}
      <div className="max-w-7xl mx-auto px-4 py-6 relative z-10">
        
        {/* Header section */}
        <header className="border-b border-[#3a2717] pb-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative bg-gradient-to-br from-[#422e1e] to-[#180f0a] border-2 border-double border-[#cfa16c] p-2.5 rounded-sm shadow-[0_0_20px_rgba(207,161,108,0.15)] text-[#e8c397] flex items-center justify-center group overflow-hidden">
              <div className="absolute inset-0 bg-[#cfa16c]/5 group-hover:bg-[#cfa16c]/10 transition-colors duration-300" />
              <Compass className="w-8 h-8 animate-spin-slow relative z-10 filter drop-shadow-[0_0_8px_rgba(207,161,108,0.5)]" />
            </div>
            <div>
              <h1 className="font-display flex flex-col md:flex-row md:items-baseline gap-x-3 gap-y-0.5">
                <span className="font-black text-3xl tracking-wider bg-gradient-to-r from-[#ffdcae] via-[#dca96c] to-[#9c6a38] bg-clip-text text-transparent filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
                  헌터즈 사가
                </span>
                <span className="font-mono text-[10px] text-[#a69282]/85 tracking-[0.25em] font-bold uppercase md:border-l md:border-[#3a2717] md:pl-3">
                  Hunters Saga
                </span>
              </h1>
            </div>
          </div>
          
          {/* Main Navigation tabs */}
          <nav className="flex bg-[#120d0a] p-1 border border-[#2e2017] rounded-sm shadow-inner overflow-x-auto w-full md:w-auto">
            <button
              id="nav-home"
              onClick={() => setActiveTab('home')}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wider uppercase transition-all duration-200 rounded-sm whitespace-nowrap cursor-pointer ${
                activeTab === 'home' 
                  ? 'bg-[#2e2017] text-[#cfa16c] border border-[#8c6741] shadow-md' 
                  : 'text-[#a69282] hover:text-[#f0e6df] hover:bg-[#1a130f]'
              }`}
            >
              <Activity className="w-4 h-4" />
              메인 화면
            </button>
            <button
              id="nav-map"
              onClick={() => setActiveTab('map')}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wider uppercase transition-all duration-200 rounded-sm whitespace-nowrap cursor-pointer ${
                activeTab === 'map' 
                  ? 'bg-[#2e2017] text-[#cfa16c] border border-[#8c6741] shadow-md' 
                  : 'text-[#a69282] hover:text-[#f0e6df] hover:bg-[#1a130f]'
              }`}
            >
              <MapIcon className="w-4 h-4" />
              지역 지도
            </button>
            <button
              id="nav-characters"
              onClick={() => {
                setActiveTab('characters');
                setRegionFilter('All');
              }}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wider uppercase transition-all duration-200 rounded-sm whitespace-nowrap cursor-pointer ${
                activeTab === 'characters' 
                  ? 'bg-[#2e2017] text-[#cfa16c] border border-[#8c6741] shadow-md' 
                  : 'text-[#a69282] hover:text-[#f0e6df] hover:bg-[#1a130f]'
              }`}
            >
              <Users className="w-4 h-4" />
              캐릭터 도감 ({CHARACTERS.length})
            </button>
            <button
              id="nav-worldview"
              onClick={() => setActiveTab('worldview')}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wider uppercase transition-all duration-200 rounded-sm whitespace-nowrap cursor-pointer ${
                activeTab === 'worldview' 
                  ? 'bg-[#2e2017] text-[#cfa16c] border border-[#8c6741] shadow-md' 
                  : 'text-[#a69282] hover:text-[#f0e6df] hover:bg-[#1a130f]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              세계관 설정
            </button>
          </nav>
        </header>

        {/* Dynamic Screen Content container */}
        <main className="min-h-[600px]">
          
          <AnimatePresence mode="wait">
            
            {/* === 1. HOME SCREEN === */}
            {activeTab === 'home' && (
              <motion.div
                key="home-screen"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Compact Hero Banner with integrated statistics */}
                <div className="w-full metallic-card metallic-card-glow p-6 rounded-sm flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 text-[#301c10] select-none pointer-events-none opacity-20 -mr-12 -mb-12">
                    <Compass className="w-64 h-64 animate-spin-slow" />
                  </div>
                  
                  <div className="relative z-10 space-y-3">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-[#cfa16c] bg-[#3a2214]/85 border border-[#633a20] px-2 py-0.5 rounded-sm w-fit uppercase tracking-wider">
                      <Clock className="w-3 h-3" />
                      수렵단 공식 도감
                    </div>
                    <h2 className="font-display font-bold text-2xl md:text-3xl text-[#f0e6df] tracking-tight leading-tight">
                      사냥꾼, 무장은 준비되었나?<br />
                      <span className="text-[#cfa16c] bg-gradient-to-r from-[#ffd8ab] to-[#cfa16c] bg-clip-text text-transparent font-extrabold">준비가 끝났다면 나아가라. 황야가 널 기다린다.</span>
                    </h2>
                  </div>

                  {/* Integrated mini stats bar */}
                  <div className="grid grid-cols-4 gap-2 pt-4 mt-6 border-t border-[#3a2214]/60 relative z-10">
                    <div className="text-center bg-[#150d09]/60 p-2 rounded-sm border border-[#2e190e]">
                      <span className="text-[10px] text-[#a69282] block">총원</span>
                      <strong className="text-sm font-display font-bold text-[#f0e6df]">40명</strong>
                    </div>
                    <div className="text-center bg-[#150d09]/60 p-2 rounded-sm border border-[#2e190e]">
                      <span className="text-[10px] text-[#a69282] block">최고 랭크</span>
                      <strong className="text-sm font-display font-bold text-[#cfa16c]">6Rank</strong>
                    </div>
                    <div className="text-center bg-[#150d09]/60 p-2 rounded-sm border border-[#2e190e]">
                      <span className="text-[10px] text-[#a69282] block">발셰크 혈통</span>
                      <strong className="text-sm font-display font-bold text-red-400">4명</strong>
                    </div>
                    <div className="text-center bg-[#150d09]/60 p-2 rounded-sm border border-[#2e190e]">
                      <span className="text-[10px] text-[#a69282] block">수호율</span>
                      <strong className="text-sm font-display font-bold text-emerald-400">99.8%</strong>
                    </div>
                  </div>
                </div>

                {/* Simplified Weapons - INTERACTIVE DYNAMIC TAB CARD */}
                <div className="metallic-card p-5 rounded-sm space-y-4">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[#3a2214]/60 pb-4">
                    <div className="flex items-center gap-2">
                      <Sword className="w-4 h-4 text-[#cfa16c]" />
                      <h3 className="font-display font-bold text-sm tracking-widest uppercase text-[#f0e6df]">
                        대륙 핵심 4대 무장 체계
                      </h3>
                    </div>
                    {/* Compact tabs */}
                    <div className="flex flex-wrap gap-1 bg-[#120a05]/60 p-1 border border-[#2e1a10] rounded-sm w-full md:w-auto">
                      {WEAPONS_INFO.map(w => (
                        <button
                          key={w.id}
                          onClick={() => setActiveWeaponTab(w.id)}
                          className={`px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
                            activeWeaponTab === w.id
                              ? 'bg-[#3a2214] text-[#cfa16c] border border-[#633a20] shadow-sm font-semibold'
                              : 'text-[#a69282] hover:text-[#f0e6df] hover:bg-[#1a0f0a]'
                          }`}
                        >
                          {w.id === '방패검' && "🛡️ "}
                          {w.id === '궁검' && "🏹 "}
                          {w.id === '자동석궁' && "🎯 "}
                          {w.id === '추진망치' && "💥 "}
                          {w.id}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Active tab details content */}
                  {(() => {
                    const activeW = WEAPONS_INFO.find(w => w.id === activeWeaponTab) || WEAPONS_INFO[0];
                    return (
                      <motion.div
                        key={activeW.id}
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2"
                      >
                        <div className="md:col-span-1 space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs bg-[#301c10] text-[#cfa16c] px-2 py-0.5 rounded-sm font-mono border border-[#5c3b24]">
                              난이도: {activeW.difficulty}
                            </span>
                            <span className="text-[10px] text-[#a69282] font-mono uppercase">
                              SYSTEM OVERVIEW
                            </span>
                          </div>
                          <h4 className="text-lg font-bold text-[#cfa16c]">{activeW.name}</h4>
                          <p className="text-xs text-[#a69282] leading-relaxed">
                            {activeW.description}
                          </p>
                        </div>

                        <div className="md:col-span-2 space-y-3">
                          <div className="bg-[#120a05]/50 p-3 rounded-sm border border-[#2e190e] text-xs">
                            <strong className="text-[#cfa16c] block mb-1">🎮 핵심 전투 운용 방식</strong>
                            <p className="text-[#a69282] leading-relaxed text-[11px]">
                              {activeW.playstyle}
                            </p>
                          </div>
                          
                        </div>
                      </motion.div>
                    );
                  })()}
                </div>
              </motion.div>
            )}

            {/* === 2. REGIONAL MAP SCREEN === */}
            {activeTab === 'map' && (
              <motion.div
                key="map-screen"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="text-center max-w-xl mx-auto space-y-2">
                  <h2 className="font-display font-bold text-2xl text-[#cfa16c]">사냥 기지 지역 지도</h2>
                  <p className="text-xs text-[#a69282]">
                    대륙 도처에 설립된 사냥 기지들의 기상 정보와 상주 요원 데이터를 연람하십시오. 
                    지도를 클릭하면 해당 구역의 비공개 스태프 명단과 현장 상태가 공개됩니다.
                  </p>
                </div>

                {/* Map Interface and Detail split */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                  
                  {/* Left: Atmospheric Interactive Board Grid */}
                  <div className="lg:col-span-3 metallic-card p-4 rounded-sm flex flex-col justify-between relative min-h-[450px]">
                    <div className="absolute inset-0 bg-radial-at-c from-[#1c1410] via-transparent to-transparent opacity-50 z-0 pointer-events-none" />
                    
                    <span className="text-[10px] text-[#cfa16c] font-mono tracking-widest mb-4 block z-10">
                      // INTERACTIVE MAP GRID
                    </span>

                    {/* Regional Map Blueprint representation */}
                    <div className="grid grid-cols-2 gap-4 relative z-10 my-auto">
                      {REGIONS.map(reg => {
                        const isSelected = selectedRegion?.id === reg.id;
                        return (
                          <button
                            key={reg.id}
                            onClick={() => handleRegionClick(reg)}
                            className={`group text-left p-4 rounded-sm border transition-all duration-300 relative overflow-hidden cursor-pointer ${
                              isSelected 
                                ? 'bg-[#2e2017] border-[#8c6741] shadow-lg scale-[1.02]' 
                                : 'bg-[#1a130f] border-[#2e2017] hover:border-[#523b2c] hover:bg-[#251b15]'
                            }`}
                          >
                            <div className="flex justify-between items-start">
                              <span className="text-2xl">{reg.icon}</span>
                              <span className="text-[10px] font-mono text-[#a69282] uppercase tracking-widest">
                                {reg.id} AREA
                              </span>
                            </div>
                            <div className="mt-4">
                              <h4 className="font-display font-bold text-base text-[#f0e6df] group-hover:text-[#cfa16c] transition-colors">
                                {reg.name}
                              </h4>
                              <p className="text-[10px] text-[#a69282] font-mono mt-0.5 uppercase tracking-wide">
                                {reg.englishName}
                              </p>
                            </div>
                            
                            {/* Color Bar effect */}
                            <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${reg.themeColor} opacity-70`} />
                          </button>
                        );
                      })}
                    </div>

                    <div className="text-center text-[10px] text-[#a69282] font-mono mt-4 z-10">
                      지도상의 각 지부를 선택하시면 상세 정보 패널이 오른편에 가동됩니다.
                    </div>
                  </div>

                  {/* Right: Selected Region details */}
                  <div className="lg:col-span-2 metallic-card metallic-card-glow p-6 rounded-sm flex flex-col justify-between">
                    {selectedRegion ? (
                      <div className="space-y-6">
                        {/* Header color accent */}
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">{selectedRegion.icon}</span>
                          <div>
                            <h3 className="font-display font-bold text-xl text-[#f0e6df] flex items-center gap-2">
                              {selectedRegion.name}
                            </h3>
                            <p className="text-xs text-[#cfa16c] font-mono tracking-wide uppercase">
                              {selectedRegion.englishName}
                            </p>
                          </div>
                        </div>

                        {/* Climate and environment description */}
                        <div className="space-y-3">
                          <div className="bg-[#120d0a] p-3 border-l-2 border-[#8c6741] rounded-r-sm space-y-1">
                            <span className="text-[10px] text-[#a69282] font-mono block">환경적 지리 특성</span>
                            <p className="text-xs text-[#f0e6df] leading-relaxed">
                              {selectedRegion.environment}
                            </p>
                          </div>
                          
                          <p className="text-xs text-[#a69282] leading-relaxed">
                            {selectedRegion.description}
                          </p>
                        </div>

                        {/* Staff list */}
                        <div className="space-y-3 pt-4 border-t border-[#2e2017]">
                          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#cfa16c] flex items-center gap-1.5">
                            <Scroll className="w-4 h-4" />
                            지부 담당 공식 스태프
                          </h4>
                          <div className="grid grid-cols-1 gap-2">
                            <div className="flex justify-between items-center bg-[#120d0a] p-2 rounded-sm border border-[#2e2017]">
                              <span className="text-xs text-[#a69282] flex items-center gap-1">
                                <Scroll className="w-3.5 h-3.5" />
                                의뢰 접수원
                              </span>
                              <span className="text-xs font-bold text-[#f0e6df]">{selectedRegion.staff.receptionist}</span>
                            </div>
                            <div className="flex justify-between items-center bg-[#120d0a] p-2 rounded-sm border border-[#2e2017]">
                              <span className="text-xs text-[#a69282] flex items-center gap-1">
                                <Hammer className="w-3.5 h-3.5" />
                                전속 대장장이
                              </span>
                              <span className="text-xs font-bold text-[#f0e6df]">{selectedRegion.staff.blacksmith}</span>
                            </div>
                            <div className="flex justify-between items-center bg-[#120d0a] p-2 rounded-sm border border-[#2e2017]">
                              <span className="text-xs text-[#a69282] flex items-center gap-1">
                                <ShoppingBag className="w-3.5 h-3.5" />
                                보급 전속 상인
                              </span>
                              <span className="text-xs font-bold text-[#f0e6df]">{selectedRegion.staff.merchant}</span>
                            </div>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="pt-4">
                          <button
                            onClick={() => {
                              setActiveTab('characters');
                              setRegionFilter(selectedRegion.id);
                            }}
                            className="w-full bg-[#2e2017] hover:bg-[#3d2c20] text-[#cfa16c] border border-[#8c6741] text-xs font-semibold py-3 rounded-sm transition-all cursor-pointer flex items-center justify-center gap-2"
                          >
                            <Users className="w-4 h-4" />
                            이 지역 사냥꾼/스태프 도감 조회 ({CHARACTERS.filter(c => c.region === selectedRegion.id).length}명)
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="h-full flex flex-col justify-center items-center text-center py-12 space-y-4">
                        <div className="w-16 h-16 bg-[#120d0a] rounded-full border border-[#2e2017] flex items-center justify-center text-[#a69282]">
                          <Info className="w-8 h-8" />
                        </div>
                        <div>
                          <h4 className="font-display font-semibold text-sm text-[#f0e6df]">선택된 지역 없음</h4>
                          <p className="text-xs text-[#a69282] max-w-xs mt-1">
                            지도의 지역 타일을 클릭하면 기후, 기재 상태 및 상주하고 있는 40대 캐릭터 명단 연계 시스템이 열립니다.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              </motion.div>
            )}

            {/* === 3. CHARACTER ALMANAC SCREEN === */}
            {activeTab === 'characters' && (
              <motion.div
                key="characters-screen"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Search & Filter Header */}
                <div className="metallic-card p-5 rounded-sm space-y-4">
                  <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="flex items-center gap-2 text-[#cfa16c]">
                      <SlidersHorizontal className="w-5 h-5" />
                      <h3 className="font-display font-bold text-sm tracking-widest uppercase">
                        고급 조건 검색 통합 콘솔
                      </h3>
                    </div>
                    <button
                      onClick={resetFilters}
                      className="text-xs text-[#a69282] hover:text-[#cfa16c] flex items-center gap-1 bg-transparent border-0 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      검색 필터 초기화
                    </button>
                  </div>

                  {/* Filter grid */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Search Bar */}
                    <div className="relative">
                      <label className="text-[10px] text-[#a69282] uppercase font-mono block mb-1">사냥꾼명 / 외모 / 역할 검색</label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="사냥꾼 이름을 입력하세요..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full bg-[#1a130f] border border-[#2e2017] text-[#f0e6df] text-xs px-3 py-2.5 pl-9 rounded-sm focus:outline-none focus:border-[#8c6741]"
                        />
                        <Search className="w-4 h-4 text-[#a69282] absolute left-3 top-3" />
                      </div>
                    </div>

                    {/* Region Filter */}
                    <div>
                      <label className="text-[10px] text-[#a69282] uppercase font-mono block mb-1">상주 지역 소속</label>
                      <select
                        value={regionFilter}
                        onChange={(e) => setRegionFilter(e.target.value)}
                        className="w-full bg-[#1a130f] border border-[#2e2017] text-[#f0e6df] text-xs px-3 py-2.5 rounded-sm focus:outline-none focus:border-[#8c6741]"
                      >
                        <option value="All">전체 소속 보기</option>
                        <option value="217기">217기 사냥꾼</option>
                        <option value="초원">초원지대</option>
                        <option value="황야">황야지대</option>
                        <option value="화산">화산지대</option>
                        <option value="설원">설원지대</option>
                        <option value="해안">해안지대</option>
                        <option value="유적">유적지대</option>
                      </select>
                    </div>

                    {/* Species Filter */}
                    <div>
                      <label className="text-[10px] text-[#a69282] uppercase font-mono block mb-1">외형 종족</label>
                      <select
                        value={speciesFilter}
                        onChange={(e) => setSpeciesFilter(e.target.value)}
                        className="w-full bg-[#1a130f] border border-[#2e2017] text-[#f0e6df] text-xs px-3 py-2.5 rounded-sm focus:outline-none focus:border-[#8c6741]"
                      >
                        {uniqueSpecies.map(sp => (
                          <option key={sp} value={sp}>
                            {sp === 'All' ? '전체 종족' : sp}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Weapon Filter */}
                    <div>
                      <label className="text-[10px] text-[#a69282] uppercase font-mono block mb-1">주요 무장 계열</label>
                      <select
                        value={weaponFilter}
                        onChange={(e) => setWeaponFilter(e.target.value)}
                        className="w-full bg-[#1a130f] border border-[#2e2017] text-[#f0e6df] text-xs px-3 py-2.5 rounded-sm focus:outline-none focus:border-[#8c6741]"
                      >
                        {uniqueWeapons.map(wp => (
                          <option key={wp} value={wp}>
                            {wp === 'All' ? '전체 무장군' : wp}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Trait Tag Buttons */}
                  <div className="pt-2 flex flex-wrap gap-2 items-center">
                    <span className="text-[10px] text-[#a69282] uppercase font-mono mr-2">특수 조건:</span>
                    <button
                      onClick={() => toggleTraitFilter('valshac')}
                      className={`px-3 py-1.5 text-xs rounded-full border transition-all cursor-pointer ${
                        traitFilters.includes('valshac')
                          ? 'bg-[#b91c1c]/20 text-[#fca5a5] border-[#ef4444]'
                          : 'bg-[#1a130f] text-[#a69282] border-[#2e2017] hover:border-[#523b2c]'
                      }`}
                    >
                      🩸 발셰크의 피
                    </button>
                    <button
                      onClick={() => toggleTraitFilter('veteran')}
                      className={`px-3 py-1.5 text-xs rounded-full border transition-all cursor-pointer ${
                        traitFilters.includes('veteran')
                          ? 'bg-[#cfa16c]/20 text-[#cfa16c] border-[#8c6741]'
                          : 'bg-[#1a130f] text-[#a69282] border-[#2e2017] hover:border-[#523b2c]'
                      }`}
                    >
                      🏆 상급 랭크 (4~6랭크 베테랑)
                    </button>
                    <button
                      onClick={() => toggleTraitFilter('staff')}
                      className={`px-3 py-1.5 text-xs rounded-full border transition-all cursor-pointer ${
                        traitFilters.includes('staff')
                          ? 'bg-amber-600/20 text-[#e3cbb3] border-amber-600'
                          : 'bg-[#1a130f] text-[#a69282] border-[#2e2017] hover:border-[#523b2c]'
                      }`}
                    >
                      ⚙️ 지부 요직 스태프
                    </button>
                  </div>
                </div>

                {/* Display results count */}
                <div className="flex justify-between items-center text-xs font-mono text-[#a69282]">
                  <span>검색 결과: <strong className="text-[#f0e6df]">{filteredCharacters.length}</strong> / 40명</span>
                  {filteredCharacters.length === 0 && (
                    <span className="text-amber-500">지정한 조건에 매칭되는 캐릭터가 없습니다.</span>
                  )}
                </div>

                {/* Characters Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCharacters.map(char => (
                    <div
                      key={char.id}
                      onClick={() => openCharacterDetail(char)}
                      className="metallic-card rounded-sm overflow-hidden transition-all duration-200 cursor-pointer relative group flex flex-col"
                    >
                      {/* Character Card Image */}
                      <div className="w-full h-44 bg-[#120a05]/60 relative overflow-hidden border-b border-[#2e190e]">
                        <img 
                          src={getCharacterImage(char.id)}
                          alt={char.name}
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        {char.isValshac && (
                          <div className="absolute top-2 left-2 bg-[#b91c1c] text-[9px] font-bold text-white px-2 py-0.5 rounded-sm font-mono tracking-wider shadow-sm z-10 border border-red-500/50">
                            VALSHAC
                          </div>
                        )}
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#100905] to-transparent h-16 pointer-events-none" />
                      </div>

                      {/* Content block */}
                      <div className="p-4 flex-grow flex flex-col justify-between space-y-4">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start gap-2">
                            <div>
                              <div className="flex items-center gap-1.5">
                                <h4 className="font-display font-bold text-lg text-[#f0e6df] group-hover:text-[#cfa16c] transition-colors">
                                  {char.name}
                                </h4>
                                <span className="text-xs text-[#a69282] font-mono">
                                  ({char.englishName})
                                </span>
                              </div>
                              <span className="text-[10px] font-mono text-[#a69282] uppercase tracking-wider block mt-0.5">
                                {char.species} • {char.gender === '없음' ? '성별 무구' : char.gender}
                              </span>
                            </div>
                            
                            {/* Region tag style */}
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-sm ${
                              char.region === '217기' ? 'bg-[#3a2214] text-[#cfa16c] border-[#633a20]' : 'bg-[#120a05] text-[#a69282] border-[#2e190e]'
                            } border`}>
                              {char.region === '217기' ? '217기 동기' : `${char.region}지부`}
                            </span>
                          </div>

                          {/* Character Summary Details */}
                          <div className="space-y-2 text-xs py-2 border-t border-[#2e190e]">
                            <p className="text-[#f0e6df] font-medium line-clamp-1">
                              🛡️ <span className="text-[#a69282] mr-1">직위/역할:</span> {char.role}
                            </p>
                            {isHunter(char.role) && char.weapon && char.weapon !== '없음' && (
                              <p className="text-[#f0e6df] font-medium line-clamp-1">
                                ⚔️ <span className="text-[#a69282] mr-1">장비 무장:</span> {char.weapon}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Footer Badge layout */}
                        <div className="pt-3 border-t border-[#2e190e] flex justify-between items-center text-[10px] font-mono">
                          <div className="flex gap-1.5">
                            {char.rank && (
                              <span className="bg-[#1c120a] text-[#cfa16c] px-1.5 py-0.5 rounded-sm border border-[#5c3b24]">
                                RANK {char.rank}
                              </span>
                            )}
                            {char.isValshac && (
                              <span className="bg-[#b91c1c]/25 text-[#fca5a5] px-1.5 py-0.5 rounded-sm border border-[#b91c1c]/60">
                                발셰크
                              </span>
                            )}
                            {(char.role.includes('대장장이') || char.role.includes('접수원') || char.role.includes('상인')) && (
                              <span className="bg-amber-600/10 text-[#cfa16c] px-1.5 py-0.5 rounded-sm border border-amber-600/20">
                                지부 임원
                              </span>
                            )}
                          </div>
                          <span className="text-[#cfa16c] group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                            도감 열기 <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* === 4. WORLDVIEW LORE SCREEN === */}
            {activeTab === 'worldview' && (
              <motion.div
                key="worldview-screen"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="text-center max-w-xl mx-auto space-y-2">
                  <h2 className="font-display font-bold text-2xl text-[#cfa16c]">공식 대륙 생태계 및 세계관 가이드</h2>
                  <p className="text-xs text-[#a69282]">
                    중세 풍경 위에 융합된 오버테크놀로지와 혹독한 몬스터 생태계를 규정하는 핵심 5대 생존 규칙입니다.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                  {/* Left panel: List of rules */}
                  <div className="md:col-span-2 space-y-3">
                    <span className="text-[10px] text-[#cfa16c] font-mono tracking-widest block uppercase">
                      // LORE CHAPTERS
                    </span>
                    <div className="space-y-2">
                      {WORLDVIEW_LORE.rules.map((rule, idx) => (
                        <div
                          key={idx}
                          className="bg-[#120d0a] border border-[#2e2017] p-4 rounded-sm hover:border-[#8c6741] transition-all"
                        >
                          <h4 className="font-display font-bold text-sm text-[#cfa16c] flex items-center gap-2">
                            <span className="text-xs bg-[#2e2017] text-[#a69282] px-1.5 py-0.5 rounded-sm font-mono font-normal">
                              0{idx + 1}
                            </span>
                            {rule.title}
                          </h4>
                        </div>
                      ))}
                    </div>

                    <div className="bg-gradient-to-br from-[#1a130f] to-[#120d0a] border border-[#2e2017] p-4 rounded-sm text-xs text-[#a69282] leading-relaxed">
                      <strong className="text-[#f0e6df] block mb-1">시대적 요약 관점:</strong>
                      {WORLDVIEW_LORE.timeline}
                    </div>
                  </div>

                  {/* Right panel: Complete scroll-like visual details of all rules */}
                  <div className="md:col-span-3 bg-[#1a130f] border border-[#8c6741] p-6 rounded-sm shadow-xl space-y-6 overflow-y-auto max-h-[600px]">
                    <span className="text-[10px] text-[#a69282] font-mono tracking-widest block uppercase">
                      // THE ARCHIVE RECORD
                    </span>
                    
                    <div className="space-y-8">
                      {WORLDVIEW_LORE.rules.map((rule, idx) => (
                        <div key={idx} className="space-y-3 border-b border-[#2e2017] pb-6 last:border-0 last:pb-0">
                          <div className="flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-[#2e2017] text-[#cfa16c] font-mono text-xs flex items-center justify-center border border-[#8c6741]">
                              {idx + 1}
                            </span>
                            <h3 className="font-display font-bold text-base text-[#f0e6df]">
                              {rule.title}
                            </h3>
                          </div>
                          <p className="text-xs text-[#a69282] leading-relaxed pl-8">
                            {rule.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </main>

        {/* Character Detail Modal Drawer */}
        <AnimatePresence>
          {selectedCharacter && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
              onClick={() => setSelectedCharacter(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="bg-gradient-to-br from-[#1e130c] via-[#120a06] to-[#070402] border border-[#523522] rounded-sm w-full max-w-3xl md:max-w-4xl overflow-hidden shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Colored top bar depending on region */}
                <div className="h-1.5 bg-gradient-to-r from-[#8c6741] via-[#cfa16c] to-[#8c6741]" />

                {/* Modal Body */}
                <div className="p-5 md:p-7 space-y-5">
                  {/* Title block */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-[#3a2214]">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-display font-bold text-2xl text-[#f0e6df]">
                          {selectedCharacter.name}
                        </h3>
                        <span className="text-sm text-[#cfa16c] font-mono">
                          ({selectedCharacter.englishName})
                        </span>
                      </div>
                      <p className="text-xs text-[#a69282] font-mono uppercase tracking-widest mt-1">
                        {selectedCharacter.species} • {selectedCharacter.gender === '없음' ? '성별 정보 무구' : `${selectedCharacter.gender}성`} • {selectedCharacter.region === '217기' ? '제217기 사냥꾼' : `${selectedCharacter.region} 소속`}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      {selectedCharacter.rank && (
                        <span className="bg-[#3a2214] border border-[#633a20] text-[#cfa16c] text-xs font-mono px-2.5 py-1 rounded-sm">
                          RANK {selectedCharacter.rank}
                        </span>
                      )}
                      {selectedCharacter.isValshac && (
                        <span className="bg-[#b91c1c]/25 border border-[#b91c1c]/60 text-[#fca5a5] text-xs font-mono px-2.5 py-1 rounded-sm">
                          발셰크
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Character Specifics grid */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    {/* Left Column: Portrait */}
                    <div className="md:col-span-4">
                      {/* Portrait Image */}
                      <div className="w-full h-64 md:h-full min-h-[260px] bg-[#120a05]/60 relative overflow-hidden rounded-sm border border-[#3a2214] shadow-inner">
                        <img 
                          src={getCharacterImage(selectedCharacter.id)}
                          alt={selectedCharacter.name}
                          className="w-full h-full object-cover object-top absolute inset-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#120a06] to-transparent h-16 pointer-events-none" />
                      </div>
                    </div>

                    {/* Right Column: Physical Look, Lore Background, Personality traits */}
                    <div className="md:col-span-8 space-y-4 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <h4 className="text-[10px] font-mono uppercase text-[#cfa16c] tracking-wider">// PHYSICAL LOOK (외견 묘사)</h4>
                          <p className="text-xs text-[#f0e6df] leading-relaxed bg-[#120a05]/50 p-3 border border-[#2e190e] rounded-sm">
                            {selectedCharacter.appearance}
                          </p>
                        </div>

                        {/* Role and Weapon Specifics */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-[#120a05]/30 p-2.5 rounded-sm border border-[#2e190e] text-xs">
                            <span className="text-[10px] font-mono text-[#a69282] block mb-0.5">ROLE / POSITION</span>
                            <strong className="text-[#f0e6df] font-medium">{selectedCharacter.role}</strong>
                          </div>
                          <div className="bg-[#120a05]/30 p-2.5 rounded-sm border border-[#2e190e] text-xs">
                            <span className="text-[10px] font-mono text-[#a69282] block mb-0.5">WEAPON / EQUIPMENT</span>
                            <strong className="text-[#cfa16c] font-medium">
                              {isHunter(selectedCharacter.role, selectedCharacter.name) ? (selectedCharacter.weapon || '없음') : '비전투원'}
                            </strong>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <h4 className="text-[10px] font-mono uppercase text-[#cfa16c] tracking-wider">// PERSONALITY TRAITS (성격 및 특징)</h4>
                          <div className="flex flex-wrap gap-1.5">
                            {selectedCharacter.personality.map((p, i) => (
                              <span key={i} className="bg-[#3a2214]/40 text-[#f0e6df] text-xs px-2.5 py-1 rounded-full border border-[#5c351c]">
                                {p}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-1">
                          <h4 className="text-[10px] font-mono uppercase text-[#cfa16c] tracking-wider">// LORE BACKGROUND (상세 배경 및 비화)</h4>
                          <p className="text-xs text-[#a69282] leading-relaxed">
                            {selectedCharacter.specialDescription}
                          </p>
                        </div>
                      </div>

                      {/* Actions footer */}
                      <div className="pt-3 border-t border-[#3a2214] flex justify-end">
                        <button
                          onClick={() => setSelectedCharacter(null)}
                          className="bg-transparent hover:bg-[#3a2214] text-[#f0e6df] border border-[#2e190e] hover:border-[#633a20] px-5 py-2 text-xs rounded-sm transition-all cursor-pointer"
                        >
                          도감 닫기
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer info brand */}
        <footer className="mt-16 pt-6 border-t border-[#3a2717] text-center text-xs text-[#a69282] font-mono space-y-2 pb-12">
          <p>© 217TH HUNTERS WILD EXPEDITION ENCYCLOPEDIA.</p>
          <p>CRAFTED WITH PRECISION • ALL SYSTEM DATA LOGS PROTECTED BY PRECURSOR TECH.</p>
        </footer>

      </div>
    </div>
  );
}
