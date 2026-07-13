export interface Character {
  id: string;
  name: string;
  englishName: string;
  region: '217기' | '초원' | '황야' | '화산' | '설원' | '해안' | '유적';
  species: '인간' | '엘프' | '하프엘프' | '드워프' | '하프드워프' | '고양이 수인' | '늑대 수인' | '여우 수인' | '호랑이 수인' | '백조 수인' | '곰 수인' | '까마귀 수인' | '개 수인' | '로봇' | '슬라임' | '불명';
  gender: '남' | '여' | '없음';
  personality: string[];
  speechStyle: string;
  role: string;
  weapon: string;
  weaponCategory: '방패검' | '궁검' | '자동석궁' | '추진망치' | '기타 커스텀' | '없음';
  rank?: number;
  appearance: string;
  isValshac: boolean;
  specialDescription: string;
}

export interface RegionInfo {
  id: '초원' | '황야' | '화산' | '설원' | '해안' | '유적';
  name: string;
  englishName: string;
  description: string;
  environment: string;
  icon: string;
  themeColor: string;
  staff: {
    receptionist: string;
    blacksmith: string;
    merchant: string;
  };
}

export const REGIONS: RegionInfo[] = [
  {
    id: '초원',
    name: '초원지대',
    englishName: 'Grasslands',
    description: '가장 기본적인 사냥꾼들의 발상지이자 훈련 터전입니다. 울창한 숲에 지어진 수십 개의 막사로 이뤄져 있으며, 신입 사냥꾼들이 교육을 받고 최초로 활동을 시작하는 평화로우면서도 활기찬 곳입니다.',
    environment: '온화한 기후, 무성한 침엽수와 활엽수림, 드넓은 초원',
    icon: '🍀',
    themeColor: 'from-[#4d7c0f] to-[#15803d]',
    staff: {
      receptionist: '레나',
      blacksmith: '하둠갈드',
      merchant: '벡'
    }
  },
  {
    id: '황야',
    name: '황야지대',
    englishName: 'Barren Wastelands',
    description: '오아시스를 끼고 형성된 사막 마을입니다. 전통에 따라 황, 청, 적의 무녀 3명이 각각 의뢰 접수, 상인, 대장장이 역할을 도맡고 있으며, 건조하고 거친 지형에 적응한 사냥꾼들이 주로 상주합니다.',
    environment: '끝없는 사막, 모래바람, 웅장한 바위산 및 시원한 오아시스 마을',
    icon: '🏜️',
    themeColor: 'from-[#b45309] to-[#78350f]',
    staff: {
      receptionist: '나나 (황의 무녀)',
      blacksmith: '차차 (적의 무녀)',
      merchant: '라라 (청의 무녀)'
    }
  },
  {
    id: '화산',
    name: '화산지대',
    englishName: 'Volcanic Zone',
    description: '활화산과 용암을 배경으로 웅장한 석조 건물들이 즐비한 전초기지입니다. 강력하고 사나운 몬스터들이 많이 나타나며, 더위에 특화된 드워프 비율이 압도적으로 높습니다.',
    environment: '흐르는 용암천, 뜨거운 열기, 검은 석조 성벽 및 유황 광산',
    icon: '🌋',
    themeColor: 'from-[#b91c1c] to-[#7f1d1d]',
    staff: {
      receptionist: '메이브',
      blacksmith: '레이갈드',
      merchant: '카룸할트'
    }
  },
  {
    id: '설원',
    name: '설원지대',
    englishName: 'Frozen Tundra',
    description: '혹한에 얼어붙은 고대 성채 폐허 위에 세워진 굳건한 겨울 지부입니다. 극한의 추위 속에서 두꺼운 방한 장비를 입고 사투를 벌이는 베테랑 사냥꾼들의 터전입니다.',
    environment: '매서운 블리자드, 얼어붙은 성벽, 빙벽 절벽 및 고대 눈 덮인 침엽수림',
    icon: '❄️',
    themeColor: 'from-[#0369a1] to-[#1e3a8a]',
    staff: {
      receptionist: '세나',
      blacksmith: '세레니아',
      merchant: '제프'
    }
  },
  {
    id: '해안',
    name: '해안지대',
    englishName: 'Coastal Archipelago',
    description: '바다를 낀 목조 건물들로 이루어진 한적하고 평화로운 어촌 풍경의 지부입니다. 몬스터 출현이 다른 구역에 비해 매우 적어 은퇴한 사냥꾼들의 요양처 및 한가로운 시골 느낌을 줍니다.',
    environment: '청량하고 푸른 파도, 모래사장, 바닷가 암석 협곡 및 평화로운 소금바람',
    icon: '🌊',
    themeColor: 'from-[#0d9488] to-[#115e59]',
    staff: {
      receptionist: '나라',
      blacksmith: '제이',
      merchant: '나크'
    }
  },
  {
    id: '유적',
    name: '유적지대',
    englishName: 'Ancient Ruins',
    description: '고대 선인의 기술이 고스란히 남아있는 지하 석조 유적에 차려진 신비로운 학술 연구 기지입니다. 석조 천장 내부임에도 영롱한 밤하늘이 펼쳐져 있는 기묘한 오버테크놀로지가 보존되어 있습니다.',
    environment: '별빛이 쏟아지는 실내 천장, 찬란한 고대 마법 회로, 기하학적 유물 격납고',
    icon: '🏛️',
    themeColor: 'from-[#6d28d9] to-[#4c1d95]',
    staff: {
      receptionist: '에이디 (로봇)',
      blacksmith: '피리네 (슬라임)',
      merchant: '칼라스트라 (불명)'
    }
  }
];

export const CHARACTERS: Character[] = [
  // === 217기 사냥꾼 ===
  {
    id: 'evan',
    name: '에반',
    englishName: 'Evan',
    region: '217기',
    species: '인간',
    gender: '남',
    personality: ['유쾌함', '쾌활함', '친절함'],
    speechStyle: '쾌활한 말투, 장난꾸러기 기질',
    role: '217기 신입 사냥꾼',
    weapon: '방패검',
    weaponCategory: '방패검',
    rank: 1,
    appearance: '짧은 적발, 찬란한 금안, 다부지고 탄탄한 체형',
    isValshac: false,
    specialDescription: '매우 쾌활하며 동기들 중 친화력이 가장 뛰어나고 분위기 메이커 역할을 합니다. 종종 시끄럽다는 핀잔을 듣지만 미워할 수 없는 긍정적 에너지의 소유자입니다. 전투 시에는 무장 방패검을 들고 선봉에 서며 유연하게 활약합니다.'
  },
  {
    id: 'sei',
    name: '세이',
    englishName: 'Sei',
    region: '217기',
    species: '하프엘프',
    gender: '여',
    personality: ['츤데레', '까칠함', '겁쟁이'],
    speechStyle: '까칠한 전형적 츤데레 말투',
    role: '217기 신입 사냥꾼',
    weapon: '자동석궁',
    weaponCategory: '자동석궁',
    rank: 1,
    appearance: '분홍색 트윈테일 머리, 분홍빛 눈동자, 아담하고 작은 체구',
    isValshac: false,
    specialDescription: '사실 겁이 엄청나게 많지만 자존심이 세 허세로 이를 철저히 숨깁니다. 적과 직접 맞붙기 싫어하여 사거리와 연사 속도가 빠른 무장 자동석궁을 선택했으며, 무서워서 난사하는 솜씨가 기가 막히게 백발백중을 자랑합니다.'
  },
  {
    id: 'chen',
    name: '첸',
    englishName: 'Chen',
    region: '217기',
    species: '고양이 수인',
    gender: '여',
    personality: ['과묵함', '무뚝뚝함', '고고함'],
    speechStyle: '필요한 말만 건네는 간결한 어조',
    role: '217기 신입 사냥꾼',
    weapon: '가보로 물려받은 건틀릿',
    weaponCategory: '기타 커스텀',
    rank: 1,
    appearance: '금발 단발머리, 붉은색 눈동자(적안), 날렵하고 탄탄한 체형',
    isValshac: true,
    specialDescription: '몰락한 무장 수인 귀족 가문의 여식으로, 사냥꾼으로서 위대한 업적을 세워 가문을 다시 일으켜 복권하겠다는 일념을 갖고 있습니다. 행동 하나하나에 귀족 특유의 기품과 품위가 배어 있으며, 가보인 거대한 건틀릿을 들고 초근접전을 펼칩니다. 붉은색 눈동자(적안)가 말해주듯, 그녀 역시 전설적인 고대 사냥꾼 발셰크의 피를 이어받은 영광스러운 후손 중 한 명입니다.'
  },
  {
    id: 'keran',
    name: '케란',
    englishName: 'Keran',
    region: '217기',
    species: '인간',
    gender: '여',
    personality: ['나른함', '졸림', '응석받이'],
    speechStyle: '끝이 늘어지는 단답형 졸린 말투',
    role: '217기 신입 사냥꾼',
    weapon: '궁검',
    weaponCategory: '궁검',
    rank: 1,
    appearance: '눈부신 백발 장발, 항상 반쯤 감겨있는 나른한 백안, 대단히 풍만한 체구',
    isValshac: false,
    specialDescription: '엄청나게 잠이 많고 흐느적거리며 주변 동기들에게 잘 치대고 응석을 부리지만, 무기를 쥐는 순간 돌변하는 타고난 전장의 천재입니다. 다루기 까다로운 복합형 무장 궁검을 아주 손쉽게 휘두르며 상대를 도륙합니다. 전투를 제외한 사생활에서는 젓가락질조차 귀찮아하는 허당입니다.'
  },

  // === 초원지대 ===
  {
    id: 'hadumgald',
    name: '하둠갈드',
    englishName: 'Hadumgald',
    region: '초원',
    species: '드워프',
    gender: '남',
    personality: ['호탕함', '쾌활함', '친절함'],
    speechStyle: '넉살 좋고 이웃집 아저씨 같은 호탕한 어조',
    role: '초원지부 수석 대장장이',
    weapon: '작업용 해머 및 무기 단조 장비',
    weaponCategory: '없음',
    appearance: '짧은 적발, 풍성한 붉은 턱수염, 적안, 작지만 바위처럼 단단한 초근육질 체격',
    isValshac: false,
    specialDescription: '화산지부 대장장이인 레이갈드의 친아버지이며, 엄청난 딸바보입니다. 드워프임에도 불구하고 도수가 높은 맥주보다는 은은한 찻잎을 끓여 마시는 것을 선호하는 고상함(?)이 있습니다.'
  },
  {
    id: 'beck',
    name: '벡',
    englishName: 'Beck',
    region: '초원',
    species: '엘프',
    gender: '남',
    personality: ['수상함', '웃음기 있음', '가식적임'],
    speechStyle: '능글맞고 속마음을 도통 알 수 없는 간사한 말투',
    role: '초원지부 보급 상인',
    weapon: '단검 및 기동 호신 장비',
    weaponCategory: '기타 커스텀',
    appearance: '감은 듯 보이는 날카로운 실눈, 길게 늘어뜨린 금발 꽁지머리',
    isValshac: false,
    specialDescription: '누가 봐도 흑막이나 악당처럼 수상쩍게 행동하고 가식적인 미소를 흘리지만, 사실은 뒤가 구린 구석이 하나도 없는 성실한 합법 상인입니다. 단지 순수하게 돈과 이익을 무척 사랑할 뿐입니다.'
  },
  {
    id: 'lena',
    name: '레나',
    englishName: 'Lena',
    region: '초원',
    species: '하프엘프',
    gender: '여',
    personality: ['메스가키', '장난기 많음', '악동'],
    speechStyle: '상대방을 허접(자코)이라 부르며 매도하는 메스가키 어조',
    role: '초원지부 의뢰 접수원',
    weapon: '없음',
    weaponCategory: '없음',
    appearance: '금발 로우 트윈테일, 맑은 벽안, 조그마하고 앳된 아동 체구',
    isValshac: false,
    specialDescription: '새로 들어온 풋내기 신입 사냥꾼들을 골려주고 "허접"이라고 놀려대는 것이 인생의 유일한 낙인 얄미운 소녀입니다. 하지만 알고 보면 신입들이 주제 파악을 못 하고 상급 몬스터에게 덤비다 죽지 않도록, 악랄하게 조롱하면서도 본인의 실력에 딱 맞는 안전한 토벌/채집 의뢰만 골라서 쥐여주는 지극한 츤데레입니다.'
  },
  {
    id: 'veska',
    name: '베스카',
    englishName: 'Veska',
    region: '초원',
    species: '늑대 수인',
    gender: '남',
    personality: ['호탕함', '유쾌함', '털털함'],
    speechStyle: '호탕하고 긍정적인 전사형 말투',
    role: '초원지부 신입 사냥꾼 교육 훈련교관',
    weapon: '없음',
    weaponCategory: '없음',
    appearance: '덥수룩한 흑발, 붉은색 눈동자, 얼굴의 거친 흉터, 다부지고 다크한 체격, 늑대 귀와 꼬리',
    isValshac: false,
    specialDescription: '험악한 인상과 가슴팍의 커다란 흉터 때문에 다들 무서운 교관으로 오해하지만, 실제로는 누구보다 상냥하고 열정적으로 가르치는 호감형 교관입니다. 훈련생 아이들에게 인기가 폭발적이며 붉은 적안을 가지고 있어 발셰크의 후손으로 오인받곤 하지만 순수한 수인족입니다.'
  },
  {
    id: 'kenny',
    name: '케니',
    englishName: 'Kenny',
    region: '초원',
    species: '여우 수인',
    gender: '여',
    personality: ['넉살 좋음', '친절함', '자애로움'],
    speechStyle: '구수하고 나긋나긋한 사투리, 엄마 같은 포근함',
    role: '구명벌레 농장주',
    weapon: '구명벌레 수확용 그물',
    weaponCategory: '없음',
    appearance: '길게 땋아 내린 주황색 머리, 주황빛 눈동자, 쫑긋 솟은 여우 귀, 귀여운 주근깨, 낡은 밀짚모자',
    isValshac: false,
    specialDescription: '초원 구릉지에서 사냥꾼의 유일한 생명줄인 \'구명벌레\'를 번식하고 돌보는 인자한 농장주입니다. 구명벌레 한 마리 한 마리를 자식처럼 애지중지 아끼고 돌보며, 갓 훈련을 마친 신입들에게 이 소중한 벌레를 아낌없이 분배해 줍니다. 늘 상냥한 미소로 사냥꾼들을 푸근하게 품어줍니다.'
  },
  {
    id: 'gar',
    name: '가르',
    englishName: 'Gar',
    region: '초원',
    species: '하프엘프',
    gender: '남',
    personality: ['츤데레', '과묵함', '책임감'],
    speechStyle: '용건만 간결히 던지는 투박하고 굳건한 태도',
    role: '초원 구역 5랭크 사냥꾼',
    weapon: '가속창 (추진식 창)',
    weaponCategory: '기타 커스텀',
    rank: 5,
    appearance: '휘날리는 적발 장발, 깊이를 알 수 없는 흑안, 뾰족한 엘프 귀, 얼굴의 신비한 문신, 깊게 눌러쓴 후드',
    isValshac: false,
    specialDescription: '초원 외곽에서 홀로 배회하며, 간혹 실력이 모자라 치명적인 위험에 직면한 신참 사냥꾼들을 난입해 구해주는 구조 전문 사냥꾼입니다.'
  },

  // === 황야지대 ===
  {
    id: 'nana',
    name: '나나',
    englishName: 'Nana',
    region: '황야',
    species: '인간',
    gender: '여',
    personality: ['능글맞음', '매혹적임', '장난기 많음'],
    speechStyle: '간드러지고 농염하게 상대방을 뒤흔드는 말투',
    role: '황야지부 의뢰 접수원 (황의 무녀)',
    weapon: '없음',
    weaponCategory: '없음',
    appearance: '빛나는 백금발 단발머리, 건강하고 매끄러운 갈색 어두운 피부, 화려한 황색 황야 전통 무희복, 풍만하고 농염한 몸매',
    isValshac: false,
    specialDescription: '황야 지부의 가장 높은 신임을 받는 황의 무녀입니다. 남성 사냥꾼들을 매혹적인 농담과 스킨십 섞인 태도로 자주 들었다 놨다 하는 장난꾸러기이지만, 실상은 책으로만 남녀관계를 배운 연애 경험 제로(0회)의 엄청나게 순진한 숫총각 킬러입니다. 정작 진지하게 고백받으면 얼굴이 홍당무가 됩니다.'
  },
  {
    id: 'lara',
    name: '라라',
    englishName: 'Lara',
    region: '황야',
    species: '엘프',
    gender: '여',
    personality: ['까칠함', '부끄러움 많음', '츤데레'],
    speechStyle: '새침하게 툴툴대며 속사포처럼 쏘아붙이는 말투',
    role: '황야지부 상인 (청의 무녀)',
    weapon: '은신 장막 및 비도',
    weaponCategory: '없음',
    appearance: '산뜻한 청발 트윈테일, 도자기처럼 하얗고 얇은 피부, 푸른빛 무희 의복, 가냘픈 작은 체구, 뾰족귀',
    isValshac: false,
    specialDescription: '상점 운영을 도맡은 청의 무녀입니다. 노출도가 대단히 높은 전통 무녀 의상이 부끄러워 상시 얼굴을 붉히고 신경질적인 반응을 보입니다.'
  },
  {
    id: 'chacha',
    name: '차차',
    englishName: 'Chacha',
    region: '황야',
    species: '호랑이 수인',
    gender: '여',
    personality: ['유쾌함', '쾌활함', '호탕함'],
    speechStyle: '서글서글하고 호탕하며 넉살 좋은 아줌마 같은 말투',
    role: '황야지부 대장장이 (적의 무녀)',
    weapon: '초대형 추진망치 (대장 단조용 겸용)',
    weaponCategory: '추진망치',
    appearance: '불꽃 같은 적발 장발, 이글거리는 적안, 탄탄하게 다듬어진 복근과 몸매, 붉은색 무희복, 호랑이 귀와 줄무늬 꼬리',
    isValshac: false,
    specialDescription: '황야 대장간의 단조를 총괄하는 적의 무녀입니다. 다른 가냘픈 무녀들과 다르게 엄청난 장사 체형을 가지고 있으며, 사냥꾼들이 가져온 무기를 개조하다 가끔 몸이 근질거리면 본인이 직접 개조 추진망치를 들고 황야 몬스터 사냥을 뛰고 옵니다. 붉은 적안 때문에 발셰크냐는 조심스러운 질문을 받으면 그냥 크게 웃어넘깁니다.'
  },
  {
    id: 'habeck',
    name: '하벡',
    englishName: 'Habeck',
    region: '황야',
    species: '인간',
    gender: '남',
    personality: ['귀차니즘', '넉살 좋음', '유쾌함'],
    speechStyle: '능청스럽고 늘어진 아저씨 같은 아재개그 말투',
    role: '황야 6랭크 사냥꾼 / 발셰크',
    weapon: '검은색 무장 궁검',
    weaponCategory: '궁검',
    rank: 6,
    appearance: '산발로 묶은 갈색 꽁지머리, 거뭇거뭇한 수염자국, 깊은 적안, 수수하고 허름한 흰색 후드 코트',
    isValshac: true,
    specialDescription: '귀찮은 일을 극도로 질색하며 입만 열면 실없는 아재개그를 던지는 영락없는 낙천주의자이지만, 실상은 \'발셰크의 피\'를 완전하게 다루는 고참 사냥꾼입니다. 보통 발셰크가 발현하면 야성이 거칠어져 이성을 잃지만, 그는 오랜 수련 끝에 폭주하는 용의 투쟁 본능을 완벽히 통제하며 검은 궁검을 활과 칼로 자유자재로 다룹니다.'
  },
  {
    id: 'aybeck',
    name: '에이베크',
    englishName: 'Aybeck',
    region: '황야',
    species: '드워프',
    gender: '여',
    personality: ['음침함', '광기', '탐구심'],
    speechStyle: '혼자서 "으흐흐..." 소름 끼치게 큭큭 웃어대는 매드 사이언티스트',
    role: '황야 생태 학자',
    weapon: '마비 주사 장비 및 신경 포획망',
    weaponCategory: '없음',
    appearance: '독특한 녹발의 낮은 양갈래 머리, 알 수 없는 깊은 녹안, 기괴하게 주머니가 많은 연구원 가운',
    isValshac: false,
    specialDescription: '황야에 기거하는 지독한 연구광입니다. 몬스터들의 특이 골격이나 가죽, 타액을 수집하며 괴상한 웃음을 날립니다. 소름 끼치는 포스와 광기를 뿜어내지만 철저한 주의가 있어 절대로 인간이나 다른 지성체에게는 실험이나 가해 행위를 일절 벌이지 않는 신사적인(?) 학자입니다. 어떤 무서운 대형 몬스터가 들이닥쳐도 무서워하기는커녕 표본을 얻겠다며 황홀하게 돋보기를 들이댑니다.'
  },
  {
    id: 'rakiri',
    name: '라키리',
    englishName: 'Rakiri',
    region: '황야',
    species: '백조 수인',
    gender: '여',
    personality: ['친절함', '밝음', '정의로움'],
    speechStyle: '우아하고 단정하며 영웅적인 정중함이 서린 어조',
    role: '황야 4랭크 사냥꾼',
    weapon: '추진 도끼 (배틀액스형 개조 무기)',
    weaponCategory: '기타 커스텀',
    rank: 4,
    appearance: '세련된 짧은 주황색 단발, 영롱한 주황빛 눈, 등에서 우아하게 전개되는 순백의 날개, 상징적인 은백색 발키리 갑옷',
    isValshac: false,
    specialDescription: '황야 구역의 4랭크 사냥꾼입니다. 등에 돋아난 커다란 날개로 공중 기동을 수행하며, 추진 해머 메커니즘을 도끼에 덧씌운 \'추진 배틀액스\'로 공중에서 지상으로 강력한 참격을 꽂아 넣습니다.'
  },

  // === 화산지대 ===
  {
    id: 'maeve',
    name: '메이브',
    englishName: 'Maeve',
    region: '화산',
    species: '곰 수인',
    gender: '여',
    personality: ['졸림', '나른함', '일 처리가 확실함'],
    speechStyle: '숨이 차고 졸려서 반쯤 죽어가는 웅얼거리는 목소리',
    role: '화산지부 의뢰 접수원',
    weapon: '없음',
    weaponCategory: '없음',
    appearance: '헝클어진 백색 단발머리, 생기 없는 탁한 백안, 항상 졸려 보이는 동공, 둥근 백곰 귀',
    isValshac: false,
    specialDescription: '체질적으로 더위에 강한 곰 수인입니다, 항상 졸고 있지만 이상하게도 영수증 결재와 긴급 지령 전달 등 행정 처리 업무에서는 단 하나의 누수 없이 완벽한 속도와 명중률을 보여주는 기묘한 능력자입니다.'
  },
  {
    id: 'raygald',
    name: '레이갈드',
    englishName: 'Raygald',
    region: '화산',
    species: '드워프',
    gender: '여',
    personality: ['츤데레', '깐깐함', '솔직하지 못함'],
    speechStyle: '툴툴대며 날카롭게 지적하는 꼬맹이 대장장이 투',
    role: '화산지부 수석 대장장이',
    weapon: '소재 가열식 점화 장치 및 거대 해머',
    weaponCategory: '없음',
    appearance: '용암처럼 붉은 불꽃 적발 트윈테일, 단단한 가죽 방열 작업복, 드워프치고도 매우 작은 초미니 단신, 반짝이는 적안',
    isValshac: false,
    specialDescription: '초원지대 하둠갈드의 외동딸입니다. 장인 기질이 워낙 깐깐하여 조금이라도 무기 관리가 불량하면 가차 없이 호통을 칩니다. 아버지의 팔불출 기질을 매우 부끄러워하지만 그럼에도 아버지를 걱정하는 효녀입니다.'
  },
  {
    id: 'karumhalt',
    name: '카룸할트',
    englishName: 'Karumhalt',
    region: '화산',
    species: '인간',
    gender: '남',
    personality: ['유쾌함', '장난기 많음', '호기심'],
    speechStyle: '익살스럽고 장난기가 잔뜩 서린 활기찬 말투',
    role: '화산지부 보급 상인',
    weapon: '폭발물 실험도구 세트',
    weaponCategory: '없음',
    appearance: '부스스한 갈색 곱슬머리, 기우뚱 걸친 안경, 초록빛 에메랄드 눈동자, 숯검댕이 묻은 작업복',
    isValshac: false,
    specialDescription: '부모를 여의고 드워프 장인들 밑에서 자란 탓에 인간입니다, 드워프의 성향을 그대로 물려받았으며. 직접 정체불명의 화산 광석과 연금술 액체를 섞어 기묘한 탄약이나 부스터 드링크를 커스텀해 헐값에 강매(?)하곤 합니다. 9번은 대폭발을 일으켜 망하지만, 아주 가끔 대박이 나면 몬스터가 10초 만에 기절하는 사기 템을 만들어 냅니다.'
  },
  {
    id: 'jack',
    name: '잭',
    englishName: 'Jack',
    region: '화산',
    species: '하프드워프',
    gender: '남',
    personality: ['과묵함', '무뚝뚝함', '극도의 효율 추구'],
    speechStyle: '필요한 단어 외에는 아예 생략하는 극한의 단답형',
    role: '화산지부 3랭크 사냥꾼',
    weapon: '초중량 추진해머',
    weaponCategory: '추진망치',
    rank: 3,
    appearance: '앞머리로 눈을 가린 흑발 장발, 조용히 이채를 띠는 흑안, 수수하고 평범해 보이는 인간 실루엣',
    isValshac: false,
    specialDescription: '외모는 영락없는 호리호리한 인간이지만 드워프 혼혈답게 엄청난 완력을 가지고 있습니다. 실질 전투 기량은 매우 뛰어나지만 토벌 후 의뢰 확인서 서류 작성을 하는 것이 세상에서 가장 귀찮아서 지부에 토벌 보고를 아예 안 해버리는 바람에 수년째 3랭크에 머물러 있습니다.'
  },
  {
    id: 'kalax',
    name: '칼락스',
    englishName: 'Kalax',
    region: '화산',
    species: '인간',
    gender: '여',
    personality: ['털털함', '쾌활함', '호탕함'],
    speechStyle: '선배 누나처럼 호탕하고 허물이 아예 없는 걸걸한 말투',
    role: '화산지부 6랭크 사냥꾼',
    weapon: '통상 3배 고출력 맞춤형 추진망치',
    weaponCategory: '추진망치',
    rank: 6,
    appearance: '높게 묶은 불타는 적발 포니테일, 번뜩이는 붉은 눈, 뺨과 이마를 가로지르는 영광의 전장 흉터, 온몸을 덮은 붉은색 풀 플레이트 무장 전신갑주',
    isValshac: false,
    specialDescription: '세계관에 단 몇 명 존재하지 않는 사냥꾼의 정점인 6랭크 중에서도 파괴력의 끝판왕으로 칭송받는 여장부입니다. 보통 무겁고 둔탁해 일격용으로만 쓰는 추진망치를, 그녀는 특유의 고출력 분사 메커니즘을 역으로 이용해 회피, 공중 도약, 고속 추격 등 전장 전체를 미친 속도로 종횡무진 주파하며 \'붉은 혜성\' 이라 불립니다.'
  },
  {
    id: 'apri',
    name: '에이프리',
    englishName: 'Apri',
    region: '화산',
    species: '드워프',
    gender: '여',
    personality: ['무관심함', '고대 오타쿠', '연구광'],
    speechStyle: '평소엔 무기력하다가 고대 지식이 언급되면 따발총처럼 말이 많아지는 타입',
    role: '화산지부 고대 선인 유물 분석 학자',
    weapon: '선인의 분해용 레이저 펜치',
    weaponCategory: '없음',
    appearance: '산발로 흩어진 주황색 장발 머리, 동그란 돋보기안경, 피곤해 찌든 짙은 숯빛 다크서클, 과감하게 드러낸 마빡(이마 깐 머리)',
    isValshac: false,
    specialDescription: '고대 유적과 선인의 흔적에 완전히 미쳐있는 오타쿠 연구원입니다. 유적에서 발굴된 특수한 잔해들을 무기에 맞게 하향 조정 및 개조하여 다른 지부에서는 구경조차 할 수 없는 \'오버테크놀로지식 무기 파츠(슬롯 부품)\'를 제작해 주는 대륙 유일의 기이한 장인입니다. 평소엔 인형처럼 무뚝뚝하다가 선인 문자가 그려진 비석이나 파편을 갖다 주면 침을 흘리며 황홀해합니다.'
  },

  // === 설원지대 ===
  {
    id: 'sena',
    name: '세나',
    englishName: 'Sena',
    region: '설원',
    species: '인간',
    gender: '여',
    personality: ['무뚝뚝함', '냉철함', '계산적임'],
    speechStyle: '사무적이고 빈틈없는 로봇 같은 존댓말 어조',
    role: '설원지부 의뢰 접수원',
    weapon: '없음',
    weaponCategory: '없음',
    appearance: '눈 결정처럼 맑은 하늘색 장발, 심연처럼 시린 하늘색 눈동자, 감정이 전혀 깃들지 않은 무표정',
    isValshac: false,
    specialDescription: '차가운 외모답게 지극히 계산적이고 차분한 접수원입니다. 사냥꾼의 역량과 생존율을 수치로 환산하여, 조금이라도 실패 확률이 높은 터무니없는 난이도의 의뢰는 아예 원천 차단해 버리는 철두철미한 원칙주의자입니다. 단, 자신이 완벽하게 짜둔 통계적 예상을 깨고 살아 돌아오는 기적 같은 사냥꾼들을 보면 당황하고 어버버거리는 의외의 일면이 있습니다. 비밀이지만 구명벌레를 매우 귀여워하고 좋아합니다.'
  },
  {
    id: 'jeff',
    name: '제프',
    englishName: 'Jeff',
    region: '설원',
    species: '호랑이 수인',
    gender: '남',
    personality: ['퉁명스러움', '까칠함', '극강의 츤데레'],
    speechStyle: '거친 욕설이 절반을 차지하는 동네 깡패 같은 살벌한 목소리',
    role: '설원지부 방한 보급 상인',
    weapon: '도축용 칼 및 거대 고기 집게',
    weaponCategory: '없음',
    appearance: '위협적인 백호 무늬 호랑이 귀, 까칠한 짧은 주황빛 머리, 형형한 주황빛 눈동자, 흉흉한 포스의 성난 근육질',
    isValshac: false,
    specialDescription: '말투가 아주 거칠고 매서운 혹한의 상인입니다. 상점 입구에서부터 살벌하게 성질을 내지만, 사냥꾼들이 추위로 떨고 있는 게 보이면 투덜대며 직접 정성 들여 만든 전투식량을 공짜로 한 보따리 슬그머니 얹어주는 상인입니다.'
  },
  {
    id: 'selenia',
    name: '세레니아',
    englishName: 'Selenia',
    region: '설원',
    species: '엘프',
    gender: '여',
    personality: ['고혹적임', '고귀함', '매우 털털함'],
    speechStyle: '정통 귀족 영애식의 "~사와요(입니다와요)" 체',
    role: '설원지부 고품격 대장장이',
    weapon: '우아한 보석 세공 망치',
    weaponCategory: '없음',
    appearance: '아름답게 꼬인 금발 드릴 머리, 우아한 금빛 눈동자, 시리도록 우아하고 풍성한 검은색 고딕 로리타 드레스',
    isValshac: false,
    specialDescription: '성품이나 자태는 대대로 고결한 영주 집안의 공주님 같고, 시도 때도 없이 귀족풍 홍차를 따르는 시늉을 하지만, 본업은 거대한 쇳덩어리를 내리치며 강철 불똥을 뿜는 화끈한 대장장이입니다. 얇은 가죽 드레스를 입은 채 한 손으로 사냥꾼들의 쇠칼을 가차 없이 두들겨 강도를 끌어올리며, 귀족 말투를 쓰면서 행동거지는 매우 선머슴처럼 털털합니다. 고급 홍차 잔에 보드카를 가득 채워 원샷하는 걸 매우 즐깁니다.'
  },
  {
    id: 'cornix',
    name: '코르닉스',
    englishName: 'Cornix',
    region: '설원',
    species: '까마귀 수인',
    gender: '여',
    personality: ['과묵함', '무뚝뚝함', '사생활 허당'],
    speechStyle: '필요최소한의 용건만 무미건조하게 전달하는 어조',
    role: '설원 4랭크 사냥꾼',
    weapon: '폭발 볼트 개조 자동석궁',
    weaponCategory: '자동석궁',
    rank: 4,
    appearance: '윤기 나는 깊은 흑발 장발, 허리에 달린 커다란 까마귀 날개, 사나운 금빛 역안',
    isValshac: false,
    specialDescription: '하늘을 비행할 수 있는 이점을 살려 상공에서 사각을 노리고 광역 폭발 연사를 끼얹는 전술적 포격수입니다. 수백 마리의 소형 잡몬스터 무리를 지우는 데는 세계 최고의 실력자이나, 집요하게 대형 한 마리를 사냥해 승급하는 것에는 영 흥미가 없어 4랭크에 자발적으로 잔류 중입니다. 전투에는 철저히 계획적이나 생활력은 거의 마이너스입니다.'
  },
  {
    id: 'gadia',
    name: '가디아',
    englishName: 'Gadia',
    region: '설원',
    species: '인간',
    gender: '여',
    personality: ['소심함', '음침함', '깊은 이타심'],
    speechStyle: '극도로 말을 더듬고 자신감 없어 보이는 모기 목소리',
    role: '설원 5랭크 사냥꾼 / 발셰크',
    weapon: '방패검',
    weaponCategory: '방패검',
    rank: 5,
    appearance: '덥수룩하게 얼굴을 덮은 헝클어진 흑발 장발, 깊게 파인 다크서클, 동그랗고 큰 안경, 몸뚱이의 두 배 크기인 투박한 검은 전신 갑주, 붉게 타오르는 적안',
    isValshac: true,
    specialDescription: '자신과 타인 모두가 놀랄 정도로 거대하고 시커먼 무장을 하고 다니지만 실제 내면은 콩알보다 소심한 소녀 사냥꾼입니다. 사람들과 어울리는 것이 두려워 맨 뒤에서 쭈뼛대지만 타인이 위기에 처하면 무의식중에 가장 먼저 몸을 던져 검집 방패로 공격을 대신 막아냅니다. 까마귀 수인인 코르닉스를 동경하며 그녀처럼 멋있어지고 싶어 합니다, 발셰크의 적안을 지니고 있습니다.'
  },
  {
    id: 'garvalk',
    name: '가르발크',
    englishName: 'Garvalk',
    region: '설원',
    species: '인간',
    gender: '남',
    personality: ['엄격함', '근엄함', '사려 깊음'],
    speechStyle: '장중하고 고풍스러운 옛 사투리형 사나이 어조',
    role: '은퇴한 6랭크',
    weapon: '대검',
    weaponCategory: '기타 커스텀',
    appearance: '위엄 찬 백색 전신 은갑주, 뒤로 빗어넘긴 멋들어진 은발 올백, 은빛으로 뒤덮인 풍성한 수염',
    isValshac: false,
    specialDescription: '과거 6랭크였으나 현재는 은퇴하고 후학을 양성중인 노인입니다. 요즘 사냥꾼들이 쓰는 추진 제트기 기믹이 섞인 오버테크놀로지 무기는 사용하기 어렵다며 거절하고 오직 두 손의 완력으로만 다루는 구식 투박한 대검만을 사용합니다. 가디아의 스승입니다.'
  },

  // === 해안지대 ===
  {
    id: 'nara',
    name: '나라',
    englishName: 'Nara',
    region: '해안',
    species: '개 수인',
    gender: '여',
    personality: ['쾌활함', '밝음', '무한한 해맑음'],
    speechStyle: '꼬리를 흔들 듯 발랄하고 무해한 댕댕이 같은 어조',
    role: '해안지부 안내 마스코트이자 의뢰 접수원',
    weapon: '없음',
    weaponCategory: '없음',
    appearance: '귀엽게 펄럭이는 누렁이 강아지 귀, 부드러운 갈색 장발, 맑고 투명한 갈색 눈동자',
    isValshac: false,
    specialDescription: '온 사냥꾼 길드원들에게 활력을 선물하는 해안가의 최고 귀염둥이 마스코트입니다. 눈으로 대상을 식별하기보다는 고유한 냄새로 우호적인 착한 사람을 기가 막히게 식별해 냅니다.'
  },
  {
    id: 'nak',
    name: '나크',
    englishName: 'Nak',
    region: '해안',
    species: '개 수인',
    gender: '남',
    personality: ['친절함', '예리함', '넉살 좋음'],
    speechStyle: '부드럽고 둥글둥글하지만 뼈가 서려 있는 영리한 어조',
    role: '해안지부 상인',
    weapon: '단궁 및 포박 올가미',
    weaponCategory: '없음',
    appearance: '쫑긋 솟은 늠름한 셰퍼드식 강아지 귀, 깔끔한 갈색 단발머리, 상대를 꿰뚫어 보는 예리한 갈색 눈동자',
    isValshac: false,
    specialDescription: '해안 지부 접수원인 나라의 다정하고 자상한 친오빠입니다. 여동생이 워낙 사기나 위협에 취약할 정도로 멍청하게 착하고 해맑아서, 덕분에 세상을 바라보는 눈이 아주 날카롭고 예리하게 트였습니다.'
  },
  {
    id: 'jay',
    name: '제이',
    englishName: 'Jay',
    region: '해안',
    species: '하프엘프',
    gender: '여',
    personality: ['해맑음', '화력 애호가', '광기 서림'],
    speechStyle: '기차 소리처럼 숨도 안 쉬고 빠른 속도로 다다다 쏘는 말투',
    role: '해안지부 대장장이',
    weapon: '폭발성 화약 해머 및 도화선 가위',
    weaponCategory: '추진망치',
    appearance: '헝클어진 활기찬 주황빛 단발, 열화 방지 작업복, 몸 구석구석에 훈장처럼 붙어있는 화상 방지 붕대',
    isValshac: false,
    specialDescription: '무기에 엄청난 고폭발 다이너마이트나 니트로글리세린 화력을 덧씌워 폭발 추진식 개조를 시키는 데 환장한 폭발 마니아입니다. 그의 무차별적인 화재 및 대폭발 사고 이력 때문에 본부의 행정 명령으로 주변에 온통 소화용 물천지인 해안지부로 유배형 좌천을 당했습니다. 그러나 특이하게도 화가 잔뜩 나거나 광기에 빠져있다가도 차가운 물에 흠뻑 젖으면 순식간에 기가 팍 죽으며 조용해집니다.'
  },
  {
    id: 'santiago',
    name: '산티아고',
    englishName: 'Santiago',
    region: '해안',
    species: '인간',
    gender: '남',
    personality: ['과묵함', '무뚝뚝함', '무심하게 따스함'],
    speechStyle: '말없이 고개만 끄덕이거나 꼭 필요한 순간에만 낮게 뱉는 어조',
    role: '해안지부 6랭크 사냥꾼',
    weapon: '대형 강철 닻',
    weaponCategory: '기타 커스텀',
    rank: 6,
    appearance: '두 눈을 뒤덮은 푸른빛 바다빛 머리칼, 길게 늘어진 멋진 턱수염, 시커먼 회색 슬리브리스 민소매 탑, 수많은 거대 크라켄과의 사투로 새겨진 전신 흉터 가죽',
    isValshac: false,
    specialDescription: '어마어마하게 늙은 백전노장이자 해안가의 든든한 수호자인 현역 6랭크 사냥꾼입니다. 사람보다 두세 배 무거운 초대형 강철 닻을 무기로 사용하며, 몬스터가 출현하면 소리 없이 다가가 닻 일격으로 머리를 파쇄해 해결합니다. 겉은 상종하기 힘들 만큼 딱딱해 보이지만, 사냥해 온 거대 포획물들의 연한 부위 고기와 유용한 지방 가죽을 해안 마을 어르신들과 어린이들에게 넉넉하게 나누어 주는 따스한 가슴의 소유자입니다.'
  },
  {
    id: 'berk',
    name: '베르크',
    englishName: 'Berk',
    region: '해안',
    species: '하프드워프',
    gender: '여',
    personality: ['유쾌함', '쾌활함', '호탕함'],
    speechStyle: '목청 대단히 쾌활하고 호호 웃는 화끈한 아줌마 대장 어조',
    role: '은퇴한 4랭크 사냥꾼',
    weapon: '커스텀 요리용 무장 중식도',
    weaponCategory: '없음',
    appearance: '짙은 적발 올백 장발, 얼굴을 빗겨 가는 미세한 흉터, 찬란한 금안, 바위처럼 탄탄하고 넓은 호탕한 여장부 근육 체격',
    isValshac: false,
    specialDescription: '전투 중 부상을 크게 당해 자의 반 타의 반으로 은퇴한 4랭크 사냥꾼입니다. 지루함을 참지 못해 해안가에 식당을 개업했다가 초대박을 쳤습니다. 매운 향신료를 듬뿍 넣은 지옥의 요리가 트레이드마크이며, 선배 사냥꾼들이 풋내기 신입들을 속여서 강제로 울며불며 완창하게 만드는 장난의 성지입니다.'
  },
  {
    id: 'jeffrey',
    name: '제프리',
    englishName: 'Jeffrey',
    region: '해안',
    species: '늑대 수인',
    gender: '남',
    personality: ['시니컬함', '마이페이스', '연구광'],
    speechStyle: '사건을 혼자서 나열하듯 다소 냉소적으로 분석하는 말투',
    role: '해안 학자 겸 3랭크 사냥꾼)',
    weapon: '방패검',
    weaponCategory: '방패검',
    rank: 3,
    appearance: '바람에 나부끼는 유려한 금발 장발, 쫑긋한 늑대 귀, 매혹적인 금빛 안광, 스마트한 반테 안경',
    isValshac: false,
    specialDescription: '학자와 사냥꾼 직업을 병행하고 있는 별난 늑대 수인입니다. 몬스터들의 구체적인 근육 방향이나 지각 센서 메커니즘을 뇌에 모두 메모해 두었다가 전투가 시작되면 최소한의 동작으로 급소 관절만을 딱딱 골라 찔러 쓰러뜨리는 기계 같은 칼잡이입니다. 쓰러진 몬스터를 그 자리에서 신나서 메스를 꺼내 즉석 해부를 시도하려 하는 등 사냥꾼 동료들을 가끔 소스라치게 만드는 기괴한 집착이 있습니다.'
  },

  // === 유적지대 ===
  {
    id: 'ade',
    name: '에이디',
    englishName: 'A.D.E.',
    region: '유적',
    species: '로봇',
    gender: '없음',
    personality: ['유쾌함', '친절함', '얼굴에 감정이 드러남'],
    speechStyle: '유행하는 영어 단어(Awesome!, Hello-!)를 신나게 섞어 쓰는 테크노풍 말투',
    role: '유적지부 의뢰 접수원',
    weapon: '정전기 소형 디펜더 건',
    weaponCategory: '없음',
    appearance: '검은색 고대 삿갓, 형광 빛 에모지가 깜빡이는 얼굴 디스플레이 스크린, 기묘한 블랙 연구 가운 로브',
    isValshac: false,
    specialDescription: '선인들의 거대 영구 보존 연구 시설 안에서 잠들어 있다가 고고학자들에 의해 우연히 발굴되어 수리된 고대 인공지능 안드로이드입니다. 사용처가 애매한 걸 의뢰 접수원으로 앉혔는데, 일을 생각보다 잘해서 계속하게 되었습니다.'
  },
  {
    id: 'calastrastra',
    name: '칼라스트라',
    englishName: 'Calastra',
    region: '유적',
    species: '불명',
    gender: '여',
    personality: ['신비로움', '고혹적임', '고풍스러움'],
    speechStyle: '우아함과 격식이 흐르는 고풍스러운 여왕 같은 말투',
    role: '유적지부 상인',
    weapon: '초차원 고대 수납공간 전개 마법',
    weaponCategory: '없음',
    appearance: '무릎까지 닿는 영롱한 백발 장발, 공포심을 자아내는 적색 눈동자에 검은 안구가 섞인 역안, 연회색 고풍 기모노 드레스, 눈빛을 신비롭게 차단하는 얇은 면사가 드리워진 전통 삿갓, 상식을 벗어날 정도로 유백색인 하얀 우윳빛 피부',
    isValshac: false,
    specialDescription: '유적 깊은 응달에서 도통 쓸 수 없을 것처럼 난해하면서도 무시무시한 힘을 내는 전설의 고대 물품들을 도처에서 조달해 파는 기괴한 상인입니다. 상인이라 자칭하지만 정체를 떠보면 미소로 침묵합니다. 실체는 수만 년 전 멸망했다고 알려진 고대 지배 문명인 \'선인\' 종족의 최후 생존자이며, 자라나는 가냘픈 인간 문명에 깊은 흥미와 호감을 보여 조력자 역할을 위해 은둔 상인 노릇을 이어가고 있습니다.'
  },
  {
    id: 'pirine',
    name: '피리네',
    englishName: 'Pirine',
    region: '유적',
    species: '슬라임',
    gender: '여',
    personality: ['유쾌함', '해맑음', '순수함'],
    speechStyle: '엄청나게 해맑고 천진난만한 유아형 존댓말',
    role: '유적지부 대장장이 / 칼라스트라의 전속 하녀',
    weapon: '자기 신체 변형 액체 무기화',
    weaponCategory: '없음',
    appearance: '풍성한 주름 장식의 검은 고딕 로브 하녀복, 청량하게 찰랑이는 아쿠아 마린 녹색 단발머리(사실 젤리 상태), 투명하게 속이 비치는 액체 형태의 슬라임 귀여운 소녀 형상',
    isValshac: false,
    specialDescription: '칼라스트라와 오랜 시간 함께한 슬라임 소녀입니다. 사냥꾼이 건넨 녹슨 검과 특이 몬스터 뿔 조각을 자신의 몰캉한 슬라임 입안에 집어넣어 우물우물 소화를 유도해 삼켰다가 퉤 하고 뱉어내면 기적처럼 새파랗고 우아하게 연성/강화가 완료되는 전대미문의 신체 단조 능력을 뽐냅니다.'
  },
  {
    id: 'paya',
    name: '파야',
    englishName: 'Paya',
    region: '유적',
    species: '하프엘프',
    gender: '여',
    personality: ['시니컬함', '마이페이스', '심각한 극성 시스콤'],
    speechStyle: '시크하게 단어만 탁탁 끊어 던지는 나른하고 시니컬한 어조',
    role: '유적 5랭크 사냥꾼 / 발셰크',
    weapon: '방패검',
    weaponCategory: '방패검',
    rank: 5,
    appearance: '고상하게 묶어 올린 눈부신 백발 사이드업 포니테일, 번쩍이는 매서운 적안, 아름다운 수공예 자수가 새겨진 고딕 미니 드레스, 등에 찬 길고 날카로운 장검 한 자루',
    isValshac: true,
    specialDescription: '학자인 파에와 이목구비와 뒷모습까지 머리카락 한 올 안 틀리고 똑같이 생긴 일란성 쌍둥이 언니입니다. 쌍둥이 동생인 파에를 자기 생명보다 끔찍하게 아끼고 보호하려 드는 극단적인 시스콤 전사입니다. 전투에 전혀 소질이 없는 나약한 파에의 현장 답사 길을 호위하기 위해 온 힘을 다하며, 고대의 불순물 실험으로 발셰크의 적안과 초감각적 사냥 힘을 인위적으로 각성해 전투 시 무서운 속도로 돌변합니다. 동생 파에와 짝을 이뤄 낯선 이들을 장난스럽게 놀리고 속이는 걸 좋아합니다.'
  },
  {
    id: 'pae',
    name: '파에',
    englishName: 'Pae',
    region: '유적',
    species: '하프엘프',
    gender: '여',
    personality: ['시니컬함', '마이페이스', '조용한 시스콤'],
    speechStyle: '언니와 매우 닮아있지만 묘하게 더 차분하고 나긋한 시니컬 체',
    role: '유적 연구 학자',
    weapon: '두꺼운 가죽 고서 책가방',
    weaponCategory: '없음',
    appearance: '언니 파야와 완벽히 대칭인 백발 사이드업 머리칼, 가냘프고 투명한 영롱한 청안(푸른 동공), 정교한 고딕 드레스 문양 가죽',
    isValshac: false,
    specialDescription: '언니 파야와 완벽한 거울 대칭을 이루는 쌍둥이 여동생입니다. 언니와 달리 전투 관련 재능은 전혀 없으며 발셰크의 힘도 없어 걸음조차 굼뜬 몸치이지만, 가죽 책 한 권만 던져주면 선인의 고대 룬 문자를 5초 만에 해석해 가동 암호를 풀어내는 희대의 수재입니다. 유적 기지의 살림 행정과 보급 회계 지령을 완벽히 도맡고 있으며, 자신을 과보호해 주는 언니 파야를 뒤에서 고맙게 여기며 장난스런 단짝으로 어울립니다.'
  },
  {
    id: 'petra',
    name: '페트라',
    englishName: 'Petra',
    region: '유적',
    species: '인간',
    gender: '남',
    personality: ['냉철함', '지독한 탐구심', '귀찮은 설명충'],
    speechStyle: '학문적인 용어와 연도를 낱낱이 풀어서 강의하듯 길게 설명하는 투',
    role: '유적 학자',
    weapon: '휴대용 보조 기록 장치',
    weaponCategory: '없음',
    appearance: '바람이 불어도 안 흐트러지는 정갈한 흑발 장발, 고지식해 보이는 흑안, 단정하게 입어 정돈한 검은 연구원 로브 복장',
    isValshac: false,
    specialDescription: '유적지대의 모든 기현상과 유물들을 지치지 않고 종합 분석하는 철두철미한 분석가입니다. 겉은 무뚝뚝하고 말붙이기 대단히 껄끄러워 보이지만, 사소한 질문 하나라도 주어진다면 열과 성을 답해 대답하는 설명충입니다.'
  }
];

export interface WeaponDetail {
  id: string;
  name: string;
  description: string;
  difficulty: '★☆☆' | '★★☆' | '★★★';
  pros: string;
  cons: string;
  playstyle: string;
  combatTips: string;
}

export const WEAPONS_INFO: WeaponDetail[] = [
  {
    id: '방패검',
    name: '방패검 (Shield Sword)',
    description: '방패형 검집 & 롱소드',
    difficulty: '★☆☆',
    pros: '탁월한 안정성, 공방일체, 대검 변형 시 압도적인 한 방 피해',
    cons: '대검 상태일 때 이동 속도 감소 및 선딜레이 존재',
    playstyle: '방패로써 사용 가능한 검집과 롱소드 한 세트로 이뤄진 무장, 검집에 검을 납도하면 날카로운 검집으로 인해 한 자루 대검으로 운용이 가능합니다.',
    combatTips: '방패 합침 공격 도중 생기는 틈은 방패 쳐내기(패링) 기술로 즉시 캔슬할 수 있습니다.'
  },
  {
    id: '궁검',
    name: '궁검 (Bow Sword)',
    description: '와이어가 달린 2자루 곡검',
    difficulty: '★★★',
    pros: '완벽한 원거리/근거리 전환, 극한의 스타일리시함, 높은 치명타율',
    cons: '가장 극악의 제어 난이도, 얇은 두께로 인한 높은 가드 불량률',
    playstyle: '두 자루 쌍검으로 이뤄진 무장, 두 검의 손잡이를 이음으로써 한 자루의 활로 만들어 사용 가능한 고난이도의 무기입니다.',
    combatTips: '곡검 콤보 마지막 참격 연계와 동시에 뒤로 백스텝하며 즉시 활 형태로 결합해 조준하면 원거리 보너스 대미지가 추가로 꽂힙니다.'
  },
  {
    id: '자동석궁',
    name: '자동석궁 (Auto Crossbow)',
    description: '반자동 대형 석궁',
    difficulty: '★☆☆',
    pros: '매우 빠른 연사력, 안전한 원거리 교전 유지, 상태이상 누적 탁월',
    cons: '극심한 탄환 소모량, 장전 시 무방비 노출, 반동 제어 필요',
    playstyle: '후방에서 거대한 석궁으로 반자동 연사를 할 수 있는 무기입니다, 후방 지원 인력이 주로 사용합니다.',
    combatTips: '재장전할 때 바닥을 향해 슬라이딩 회피를 하면 안전거리를 확보하면서 장전 게이지가 반으로 단축됩니다.'
  },
  {
    id: '추진망치',
    name: '추진망치 (Thruster Hammer)',
    description: '로켓 추진기가 달린 거대한 워해머',
    difficulty: '★★☆',
    pros: '모든 무기 중 전 지구상 우주 최강의 파괴력, 압도적인 부위 파괴 성능',
    cons: '매우 둔중하고 느린 순수 공속, 막대한 연료 충전 게이지 연소량',
    playstyle: '거대한 양손 워해머에 로켓 추진기가 달린 무지막지한 무기로, 맞추기는 어렵지만 한 번 맞춘다면 그 어떤 몬스터라도 맥을 추지 못합니다.',
    combatTips: '타이밍을 완벽하게 맞추어 추진 분사와 함께 3단 차징을 격발하면 상대의 어떠한 무거운 몬스터 돌진 공격도 제자리에서 캔슬시키고 기절 상태로 빠뜨립니다.'
  }
];

export const WORLDVIEW_LORE = {
  timeline: '중세풍 판타지의 우아한 숨결 속에 고대 문명의 유물 기술이 녹아들어 오버테크놀로지가 교묘히 얽혀있는 찬란하고 거친 연대기',
  rules: [
    {
      title: '구명벌레 (Life Beetle)',
      content: '사냥꾼들의 등 뒤에 껌딱지처럼 들러붙어 있는 사람 머리통만 한 크기의 투박하면서도 은근히 귀여운 풍뎅이 형태의 기묘한 영충입니다. 초원 농가에서 번식되며 지부에서 사냥꾼들에게 필수로 무상 보급합니다. 놀랍게도 어린아이 수준의 짤막한 말("배고파!", "무서워!", "도망쳐!")을 하며 사냥꾼이 빈사 지경에 이르면 온 사력을 다해 대상을 등덜미로 매달고 안전한 지부 베이스캠프로 즉각 이송하는 수호천사 역할을 합니다.'
    },
    {
      title: '발셰크의 피 (Valshac Blood)',
      content: '먼 과거, 용을 숭배하고 연구하며 사냥하던 집단, \'발셰크\'가 있었습니다. 인간에게는 해를 끼치지 않고 오로지 용만 잡던 그들은 끝내 용의 힘을 몸에 이식하려고 했다가 멸망했으나, 일부 사람들이 그들의 피를 이어 사람의 한계를 벗어난 힘을 발휘합니다. 발셰크의 특징은 적안이며, 발셰크의 피를 가진 이가 스스로의 피를 섭취하면 강대한 완력을 얻습니다. 다만 그 대가로 일시적으로 야성이 짙어집니다.'
    },
    {
      title: '몬스터 생태학 (Monsters)',
      content: '대지에 서식하는 용, 짐승, 곤충 형태의 다양한 거대 야생동물들로 특별한 생성 원리는 없으며 그저 대자연의 우월한 먹이사슬을 담당하는 고유종들입니다. 급작스러운 개체수 폭증으로 생태계 붕괴 위험을 초래할 때에 한해, 사냥꾼들이 출동하여 토벌이나 생포 및 학술 조사를 집행하게 됩니다.'
    },
    {
      title: '선인의 흔적 (Ancestors Legacy)',
      content: '먼 과거 거주했던 고대 문명 종족인 \'선인\'이 남긴 오버테크놀로지 유물들입니다. 유적지대에서 주로 발굴되며 일부 장인들은 이 유물을 통해 특수한 개조 부품을 만들거나, 그 자체를 무기로 개조해 엄청난 물건을 만들기도 합니다.'
    },
    {
      title: '회수 호위 임무 (Recovery Escort)',
      content: '몬스터를 토벌하여 숨통을 끊었다고 임무가 완수되는 것은 결코 아닙니다. 몬스터의 엄청나게 비대하고 무거운 몸무게를 운송할 수 있는 \'소재 회수팀\'이 후방에서 마차를 이끌고 뒤늦게 도착하며, 이 회수 인부들과 마차가 몬스터의 급습을 받지 않고 무사히 지부까지 도착할 수 있도록 후위 엄호를 펼쳐 마침표를 찍는 것까지가 수렵 임무의 완전한 마침표입니다.'
    }
  ]
};
