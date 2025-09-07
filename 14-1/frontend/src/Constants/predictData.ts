export const embarkedOptions = [
  { value: "C", label: "C - Cherbourg (셰르부르)" },
  { value: "Q", label: "Q - Queenstown (퀸스타운)" },
  { value: "S", label: "S - Southampton (사우샘프턴)" },
];

export const getEmbarkedOptions = (language: string) => {
  const options = {
    ko: [
      { value: "C", label: "C - Cherbourg (셰르부르)" },
      { value: "Q", label: "Q - Queenstown (퀸스타운)" },
      { value: "S", label: "S - Southampton (사우샘프턴)" },
    ],
    en: [
      { value: "C", label: "C - Cherbourg" },
      { value: "Q", label: "Q - Queenstown" },
      { value: "S", label: "S - Southampton" },
    ],
    ja: [
      { value: "C", label: "C - Cherbourg (シェルブール)" },
      { value: "Q", label: "Q - Queenstown (クイーンズタウン)" },
      { value: "S", label: "S - Southampton (サウサンプトン)" },
    ],
  };
  
  return options[language as keyof typeof options] || options.ko;
};

export const AVERAGE_SURVIVAL_RATE = 0.383;

export const GENDER_SURVIVAL_RATES = {
  FEMALE: 0.742,
  MALE: 0.189,
} as const;

export const CHART_ANIMATION_DELAYS = {
  YOUR_RESULT: 1.0,
  TITANIC_AVERAGE: 1.3,
  FEMALE_CHART: 1.6,
  MALE_CHART: 1.8,
} as const;

export const CHART_ANIMATION_DURATIONS = {
  PROGRESS_BAR: 1.5,
  TITANIC_AVERAGE: 1.2,
  GENDER_CHART: 1.0,
} as const;

export const fareOptionsData = [
  {
    class: 1,
    name: "1등석 (스위트)",
    description: "최고급 프라이빗 스위트",
    originalPrice: "£870.00",
    usdPrice: "$167,385.99",
    features: [
      "50피트 전용 프롬나드",
      "침실 2개 + 응접실",
      "개인 집사 서비스",
      "최고급 프랑스 요리",
    ],
  },
  {
    class: 1,
    name: "1등석 (일반)",
    description: "호텔급 럭셔리",
    originalPrice: "£84.15",
    usdPrice: "$16,200.72",
    features: [
      "헬스장 & 스쿼시 코트",
      "수영장 & 터키식 목욕탕",
      "고급 식당 & 알라카르트",
      "셔플보드 & 체스",
    ],
  },
  {
    class: 2,
    name: "2등석",
    description: "중산층의 편안한 여행",
    originalPrice: "£20.66",
    usdPrice: "$$3,977.17",
    features: [
      "개인 선실 (공용 욕실)",
      "도서관 이용",
      "남성 전용 흡연실",
      "프롬나드 데크",
    ],
  },
  {
    class: 3,
    name: "3등석",
    description: "이민자들의 새로운 시작",
    originalPrice: "£13.68",
    usdPrice: "$2,634.33",
    features: [
      "신선한 빵과 과일 제공",
      "공용 식당 2곳",
      "야외 데크 이용",
      "당시 다른 선박 2등석 수준",
    ],
  },
];

export const getFareOptionsData = (language: string) => {
  const data = {
    ko: [
      {
        class: 1,
        name: "1등석 (스위트)",
        description: "최고급 프라이빗 스위트",
        originalPrice: "£870.00",
        usdPrice: "$167,385.99",
        features: [
          "50피트 전용 프롬나드",
          "침실 2개 + 응접실",
          "개인 집사 서비스",
          "최고급 프랑스 요리",
        ],
      },
      {
        class: 1,
        name: "1등석 (일반)",
        description: "호텔급 럭셔리",
        originalPrice: "£84.15",
        usdPrice: "$16,200.72",
        features: [
          "헬스장 & 스쿼시 코트",
          "수영장 & 터키식 목욕탕",
          "고급 식당 & 알라카르트",
          "셔플보드 & 체스",
        ],
      },
      {
        class: 2,
        name: "2등석",
        description: "중산층의 편안한 여행",
        originalPrice: "£20.66",
        usdPrice: "$3,977.17",
        features: [
          "개인 선실 (공용 욕실)",
          "도서관 이용",
          "남성 전용 흡연실",
          "프롬나드 데크",
        ],
      },
      {
        class: 3,
        name: "3등석",
        description: "이민자들의 새로운 시작",
        originalPrice: "£13.68",
        usdPrice: "$2,634.33",
        features: [
          "신선한 빵과 과일 제공",
          "공용 식당 2곳",
          "야외 데크 이용",
          "당시 다른 선박 2등석 수준",
        ],
      },
    ],
    en: [
      {
        class: 1,
        name: "First Class (Suite)",
        description: "Luxury Private Suite",
        originalPrice: "£870.00",
        usdPrice: "$167,385.99",
        features: [
          "50-foot private promenade",
          "2 bedrooms + drawing room",
          "Personal butler service",
          "Fine French cuisine",
        ],
      },
      {
        class: 1,
        name: "First Class (General)",
        description: "Hotel-grade luxury",
        originalPrice: "£84.15",
        usdPrice: "$16,200.72",
        features: [
          "Gym & squash court",
          "Swimming pool & Turkish bath",
          "Fine dining & à la carte",
          "Shuffleboard & chess",
        ],
      },
      {
        class: 2,
        name: "Second Class",
        description: "Comfortable middle-class travel",
        originalPrice: "£20.66",
        usdPrice: "$3,977.17",
        features: [
          "Private cabin (shared bathroom)",
          "Library access",
          "Men's smoking room",
          "Promenade deck",
        ],
      },
      {
        class: 3,
        name: "Third Class",
        description: "New beginning for immigrants",
        originalPrice: "£13.68",
        usdPrice: "$2,634.33",
        features: [
          "Fresh bread and fruit provided",
          "2 communal dining rooms",
          "Outdoor deck access",
          "Equivalent to other ships' second class",
        ],
      },
    ],
    ja: [
      {
        class: 1,
        name: "1等席 (スイート)",
        description: "最高級プライベートスイート",
        originalPrice: "£870.00",
        usdPrice: "$167,385.99",
        features: [
          "50フィート専用プロムナード",
          "寝室2室 + 応接室",
          "個人執事サービス",
          "最高級フランス料理",
        ],
      },
      {
        class: 1,
        name: "1等席 (一般)",
        description: "ホテル級のラグジュアリー",
        originalPrice: "£84.15",
        usdPrice: "$16,200.72",
        features: [
          "ジム & スカッシュコート",
          "プール & トルコ風呂",
          "高級レストラン & アラカルト",
          "シャッフルボード & チェス",
        ],
      },
      {
        class: 2,
        name: "2等席",
        description: "中産階級の快適な旅行",
        originalPrice: "£20.66",
        usdPrice: "$3,977.17",
        features: [
          "個室 (共用バスルーム)",
          "図書館利用",
          "男性専用喫煙室",
          "プロムナードデッキ",
        ],
      },
      {
        class: 3,
        name: "3等席",
        description: "移民たちの新しい始まり",
        originalPrice: "£13.68",
        usdPrice: "$2,634.33",
        features: [
          "新鮮なパンとフルーツ提供",
          "共用食堂2箇所",
          "屋外デッキ利用",
          "当時の他の船舶2等席レベル",
        ],
      },
    ],
  };
  
  return data[language as keyof typeof data] || data.ko;
};

export const galleryData = [
  {
    1: {
      suite: [
        {
          src: "/titanic_reference/FirstClass_Suite_1.webp",
          title: "B58 1등석 스위트룸",
          description: "최고급 스위트룸의 실제 모습",
          source: "https://www.titanicandco.com/titanic/images/1stclassaccom.jpg"
        },
        {
          src: "/titanic_reference/FirstClass_Suite_2.webp",
          title: "1등석 흡연실",
          description: "신사들을 위한 전용 흡연실",
          source: "https://www.titanicandco.com/titanic/images/1stclasssmokingroom.jpg"
        },
        {
          src: "/titanic_reference/FirstClass_Suite_3.webp",
          title: "1등석 퍼스트 클래스 라운지",
          description: "우아한 1등석 승객 전용 라운지",
          source: "https://www.titanicandco.com/titanic/images/1stclasslounge.jpg"
        }
      ],
      stateroom: [
        {
          src: "/titanic_reference/FirstClass_Stateroom_1.webp",
          title: "B59 1등석 침실",
          description: "1등석 일반 침실의 모습",
          source: "https://www.titanicandco.com/titanic/images/1stclassaccom.jpg"
        },
        {
          src: "/titanic_reference/FirstClass_Stateroom_2.webp",
          title: "1등석 점심 메뉴 (1912년 4월 14일)",
          description: "카나페, 굴, 양고기와 오리 등 값비싼 고기 요리, 다양한 치즈 보드, 프렌치 페이스트리를 포함한 고급 음식",
          source: "https://commons.wikimedia.org/wiki/File:The_first_class_menus_of_R.M.S.TITANIC_%28April_14._1912%29.jpg"
        },
        {
          src: "/titanic_reference/FirstClass_Stateroom_3.webp",
          title: "1등석 알라카르트 레스토랑",
          description: "별도 요금의 고급 레스토랑",
          source: "https://www.titanicandco.com/titanic/images/alacarterestaurant.jpg"
        },
        {
          src: "/titanic_reference/FirstClass_Stateroom_4.webp",
          title: "1등석 전용 온수 수영장",
          description: "1등석 승객만 이용 가능한 온수 수영장",
          source: "https://www.titanicpages.com/swimmingpool"
        }
      ]
    },
    2: {
      cabin: [
        {
          src: "/titanic_reference/SecondClass_Cabin_1.webp",
          title: "2등석 침실",
          description: "개인 선실이지만 욕실은 공용",
          source: "https://titanic.fandom.com/wiki/Second_Class_Cabins"
        },
        {
          src: "/titanic_reference/SecondClass_Cabin_2.webp",
          title: "2등석 식사 메뉴 (1912년 4월 14일)",
          description: "치킨 카레, 봄 양고기 또는 구운 칠면조가 메인, 디저트로 치즈와 비스킷, 미국 아이스크림, 자두 푸딩",
          source: "https://commons.wikimedia.org/wiki/File:The_second_class_menus_of_R.M.S.TITANIC_%28April_14._1912%EF%BC%89.jpg"
        },
        {
          src: "/titanic_reference/SecondClass_Cabin_3.webp",
          title: "2등석 식당",
          description: "2등석 승객들을 위한 식당",
          source: "https://titanic.fandom.com/wiki/Second_Class_Dining_Saloon"
        }
      ]
    },
    3: {
      cabin: [
        {
          src: "/titanic_reference/ThirdClass_Cabin_1.webp",
          title: "3등석 침실",
          description: "여러 명이 함께 사용하는 3등석 침실",
          source: "https://www.reddit.com/r/titanic/comments/yxds06/the_titanic_exhibit_nyc_3rd_class_vs_1st_class/"
        },
        {
          src: "/titanic_reference/ThirdClass_Cabin_2.webp",
          title: "3등석 식사 메뉴 (1912년 4월 14일)",
          description: "갓 구운 빵, 과일, 채소, 고기와 해산물이 포함된 식단",
          source: "https://www.cruisemummy.co.uk/wp-content/uploads/The_third_class_menus_of_R.M.S.TITANIC_April_14._1912%EF%BC%89.jpg"
        },
        {
          src: "/titanic_reference/ThirdClass_Cabin_3.webp",
          title: "3등석 식당",
          description: "3등석 승객들을 위한 공용 식당",
          source: "https://medium.com/@TVRPGhistory/it-was-a-grand-time-96879ede2136"
        }
      ]
    }
  }
];

export const getGalleryData = (language: string) => {
  const data = {
    ko: [
      {
        1: {
          suite: [
            {
              src: "/titanic_reference/FirstClass_Suite_1.webp",
              title: "B58 1등석 스위트룸",
              description: "최고급 스위트룸의 실제 모습",
              source: "https://www.titanicandco.com/titanic/images/1stclassaccom.jpg"
            },
            {
              src: "/titanic_reference/FirstClass_Suite_2.webp",
              title: "1등석 흡연실",
              description: "신사들을 위한 전용 흡연실",
              source: "https://www.titanicandco.com/titanic/images/1stclasssmokingroom.jpg"
            },
            {
              src: "/titanic_reference/FirstClass_Suite_3.webp",
              title: "1등석 퍼스트 클래스 라운지",
              description: "우아한 1등석 승객 전용 라운지",
              source: "https://www.titanicandco.com/titanic/images/1stclasslounge.jpg"
            }
          ],
          stateroom: [
            {
              src: "/titanic_reference/FirstClass_Stateroom_1.webp",
              title: "B59 1등석 침실",
              description: "1등석 일반 침실의 모습",
              source: "https://www.titanicandco.com/titanic/images/1stclassaccom.jpg"
            },
            {
              src: "/titanic_reference/FirstClass_Stateroom_2.webp",
              title: "1등석 점심 메뉴 (1912년 4월 14일)",
              description: "카나페, 굴, 양고기와 오리 등 값비싼 고기 요리, 다양한 치즈 보드, 프렌치 페이스트리를 포함한 고급 음식",
              source: "https://commons.wikimedia.org/wiki/File:The_first_class_menus_of_R.M.S.TITANIC_%28April_14._1912%29.jpg"
            },
            {
              src: "/titanic_reference/FirstClass_Stateroom_3.webp",
              title: "1등석 알라카르트 레스토랑",
              description: "별도 요금의 고급 레스토랑",
              source: "https://www.titanicandco.com/titanic/images/alacarterestaurant.jpg"
            },
            {
              src: "/titanic_reference/FirstClass_Stateroom_4.webp",
              title: "1등석 전용 온수 수영장",
              description: "1등석 승객만 이용 가능한 온수 수영장",
              source: "https://www.titanicpages.com/swimmingpool"
            }
          ]
        },
        2: {
          cabin: [
            {
              src: "/titanic_reference/SecondClass_Cabin_1.webp",
              title: "2등석 침실",
              description: "개인 선실이지만 욕실은 공용",
              source: "https://titanic.fandom.com/wiki/Second_Class_Cabins"
            },
            {
              src: "/titanic_reference/SecondClass_Cabin_2.webp",
              title: "2등석 식사 메뉴 (1912년 4월 14일)",
              description: "치킨 카레, 봄 양고기 또는 구운 칠면조가 메인, 디저트로 치즈와 비스킷, 미국 아이스크림, 자두 푸딩",
              source: "https://commons.wikimedia.org/wiki/File:The_second_class_menus_of_R.M.S.TITANIC_%28April_14._1912%EF%BC%89.jpg"
            },
            {
              src: "/titanic_reference/SecondClass_Cabin_3.webp",
              title: "2등석 식당",
              description: "2등석 승객들을 위한 식당",
              source: "https://titanic.fandom.com/wiki/Second_Class_Dining_Saloon"
            }
          ]
        },
        3: {
          cabin: [
            {
              src: "/titanic_reference/ThirdClass_Cabin_1.webp",
              title: "3등석 침실",
              description: "여러 명이 함께 사용하는 3등석 침실",
              source: "https://www.reddit.com/r/titanic/comments/yxds06/the_titanic_exhibit_nyc_3rd_class_vs_1st_class/"
            },
            {
              src: "/titanic_reference/ThirdClass_Cabin_2.webp",
              title: "3등석 식사 메뉴 (1912년 4월 14일)",
              description: "갓 구운 빵, 과일, 채소, 고기와 해산물이 포함된 식단",
              source: "https://www.cruisemummy.co.uk/wp-content/uploads/The_third_class_menus_of_R.M.S.TITANIC_April_14._1912%EF%BC%89.jpg"
            },
            {
              src: "/titanic_reference/ThirdClass_Cabin_3.webp",
              title: "3등석 식당",
              description: "3등석 승객들을 위한 공용 식당",
              source: "https://medium.com/@TVRPGhistory/it-was-a-grand-time-96879ede2136"
            }
          ]
        }
      }
    ],
    en: [
      {
        1: {
          suite: [
            {
              src: "/titanic_reference/FirstClass_Suite_1.webp",
              title: "B58 First Class Suite",
              description: "Actual appearance of the finest suite",
              source: "https://www.titanicandco.com/titanic/images/1stclassaccom.jpg"
            },
            {
              src: "/titanic_reference/FirstClass_Suite_2.webp",
              title: "First Class Smoking Room",
              description: "Exclusive smoking room for gentlemen",
              source: "https://www.titanicandco.com/titanic/images/1stclasssmokingroom.jpg"
            },
            {
              src: "/titanic_reference/FirstClass_Suite_3.webp",
              title: "First Class Lounge",
              description: "Elegant lounge exclusively for first class passengers",
              source: "https://www.titanicandco.com/titanic/images/1stclasslounge.jpg"
            }
          ],
          stateroom: [
            {
              src: "/titanic_reference/FirstClass_Stateroom_1.webp",
              title: "B59 First Class Bedroom",
              description: "Appearance of first class general bedroom",
              source: "https://www.titanicandco.com/titanic/images/1stclassaccom.jpg"
            },
            {
              src: "/titanic_reference/FirstClass_Stateroom_2.webp",
              title: "First Class Lunch Menu (April 14, 1912)",
              description: "High-end food including canapés, oysters, lamb and duck, various cheese boards, and French pastries",
              source: "https://commons.wikimedia.org/wiki/File:The_first_class_menus_of_R.M.S.TITANIC_%28April_14._1912%29.jpg"
            },
            {
              src: "/titanic_reference/FirstClass_Stateroom_3.webp",
              title: "First Class À La Carte Restaurant",
              description: "High-end restaurant with separate charges",
              source: "https://www.titanicandco.com/titanic/images/alacarterestaurant.jpg"
            },
            {
              src: "/titanic_reference/FirstClass_Stateroom_4.webp",
              title: "First Class Heated Swimming Pool",
              description: "Heated swimming pool available only to first class passengers",
              source: "https://www.titanicpages.com/swimmingpool"
            }
          ]
        },
        2: {
          cabin: [
            {
              src: "/titanic_reference/SecondClass_Cabin_1.webp",
              title: "Second Class Cabin",
              description: "Private cabin but shared bathroom",
              source: "https://titanic.fandom.com/wiki/Second_Class_Cabins"
            },
            {
              src: "/titanic_reference/SecondClass_Cabin_2.webp",
              title: "Second Class Dining Menu (April 14, 1912)",
              description: "Main course: chicken curry, spring lamb or roasted turkey, dessert: cheese and biscuits, American ice cream, plum pudding",
              source: "https://commons.wikimedia.org/wiki/File:The_second_class_menus_of_R.M.S.TITANIC_%28April_14._1912%EF%BC%89.jpg"
            },
            {
              src: "/titanic_reference/SecondClass_Cabin_3.webp",
              title: "Second Class Dining Room",
              description: "Dining room for second class passengers",
              source: "https://titanic.fandom.com/wiki/Second_Class_Dining_Saloon"
            }
          ]
        },
        3: {
          cabin: [
            {
              src: "/titanic_reference/ThirdClass_Cabin_1.webp",
              title: "Third Class Cabin",
              description: "Third class cabin shared by multiple people",
              source: "https://www.reddit.com/r/titanic/comments/yxds06/the_titanic_exhibit_nyc_3rd_class_vs_1st_class/"
            },
            {
              src: "/titanic_reference/ThirdClass_Cabin_2.webp",
              title: "Third Class Dining Menu (April 14, 1912)",
              description: "Diet including freshly baked bread, fruits, vegetables, meat and seafood",
              source: "https://www.cruisemummy.co.uk/wp-content/uploads/The_third_class_menus_of_R.M.S.TITANIC_April_14._1912%EF%BC%89.jpg"
            },
            {
              src: "/titanic_reference/ThirdClass_Cabin_3.webp",
              title: "Third Class Dining Room",
              description: "Communal dining room for third class passengers",
              source: "https://medium.com/@TVRPGhistory/it-was-a-grand-time-96879ede2136"
            }
          ]
        }
      }
    ],
    ja: [
      {
        1: {
          suite: [
            {
              src: "/titanic_reference/FirstClass_Suite_1.webp",
              title: "B58 1等席スイートルーム",
              description: "最高級スイートルームの実際の写真",
              source: "https://www.titanicandco.com/titanic/images/1stclassaccom.jpg"
            },
            {
              src: "/titanic_reference/FirstClass_Suite_2.webp",
              title: "1等席喫煙室",
              description: "紳士のための専用喫煙室",
              source: "https://www.titanicandco.com/titanic/images/1stclasssmokingroom.jpg"
            },
            {
              src: "/titanic_reference/FirstClass_Suite_3.webp",
              title: "1等席ラウンジ",
              description: "1等席乗客専用の優雅なラウンジ",
              source: "https://www.titanicandco.com/titanic/images/1stclasslounge.jpg"
            }
          ],
          stateroom: [
            {
              src: "/titanic_reference/FirstClass_Stateroom_1.webp",
              title: "B59 1等席寝室",
              description: "1等席一般寝室の様子",
              source: "https://www.titanicandco.com/titanic/images/1stclassaccom.jpg"
            },
            {
              src: "/titanic_reference/FirstClass_Stateroom_2.webp",
              title: "1等席昼食メニュー (1912年4月14日)",
              description: "カナペ、カキ、ラムとアヒルなど高価な肉料理、様々なチーズボード、フレンチペイストリーを含む高級料理",
              source: "https://commons.wikimedia.org/wiki/File:The_first_class_menus_of_R.M.S.TITANIC_%28April_14._1912%29.jpg"
            },
            {
              src: "/titanic_reference/FirstClass_Stateroom_3.webp",
              title: "1等席アラカルトレストラン",
              description: "別途料金の高級レストラン",
              source: "https://www.titanicandco.com/titanic/images/alacarterestaurant.jpg"
            },
            {
              src: "/titanic_reference/FirstClass_Stateroom_4.webp",
              title: "1等席専用温水プール",
              description: "1等席乗客のみ利用可能な温水プール",
              source: "https://www.titanicpages.com/swimmingpool"
            }
          ]
        },
        2: {
          cabin: [
            {
              src: "/titanic_reference/SecondClass_Cabin_1.webp",
              title: "2等席客室",
              description: "個室だが浴室は共用",
              source: "https://titanic.fandom.com/wiki/Second_Class_Cabins"
            },
            {
              src: "/titanic_reference/SecondClass_Cabin_2.webp",
              title: "2等席食事メニュー (1912年4月14日)",
              description: "メイン: チキンカレー、春のラムまたはローストターキー、デザート: チーズとビスケット、アメリカンアイスクリーム、プラムプディング",
              source: "https://commons.wikimedia.org/wiki/File:The_second_class_menus_of_R.M.S.TITANIC_%28April_14._1912%EF%BC%89.jpg"
            },
            {
              src: "/titanic_reference/SecondClass_Cabin_3.webp",
              title: "2等席食堂",
              description: "2等席乗客のための食堂",
              source: "https://titanic.fandom.com/wiki/Second_Class_Dining_Saloon"
            }
          ]
        },
        3: {
          cabin: [
            {
              src: "/titanic_reference/ThirdClass_Cabin_1.webp",
              title: "3等席客室",
              description: "複数の人が一緒に使用する3等席客室",
              source: "https://www.reddit.com/r/titanic/comments/yxds06/the_titanic_exhibit_nyc_3rd_class_vs_1st_class/"
            },
            {
              src: "/titanic_reference/ThirdClass_Cabin_2.webp",
              title: "3等席食事メニュー (1912年4月14일)",
              description: "焼きたてのパン、フルーツ、野菜、肉とシーフードを含む食事",
              source: "https://www.cruisemummy.co.uk/wp-content/uploads/The_third_class_menus_of_R.M.S.TITANIC_April_14._1912%EF%BC%89.jpg"
            },
            {
              src: "/titanic_reference/ThirdClass_Cabin_3.webp",
              title: "3等席食堂",
              description: "3等席乗客のための共用食堂",
              source: "https://medium.com/@TVRPGhistory/it-was-a-grand-time-96879ede2136"
            }
          ]
        }
      }
    ],
  };
  
  return data[language as keyof typeof data] || data.ko;
};