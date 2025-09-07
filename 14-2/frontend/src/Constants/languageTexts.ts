export const languageTexts = {
  ko: {
    languageChanging: "언어 변경 중...",
    languageChangeWait: "잠시만 기다려주세요",
    navbar: {
      home: "홈",
      community: "커뮤니티",
      predict: "예측하기",
      menu: "메뉴",
      navigationMenu: "네비게이션 메뉴"
    },
    footer: {
      intro: "PyTorch와 React를 활용하여 만든 타이타닉 생존 확률 예측 AI 서비스입니다. 실제 역사적 데이터를 통해 머신러닝의 힘을 체험해보세요.",
      copyright: "© 2025 Survive The Titanic.",
      links: {
        project: {
          title: "프로젝트",
          about: "소개",
          predict: "예측하기",
          community: "커뮤니티",
          admin: "관리자"
        },
        tech: {
          title: "기술스택",
          pytorch: "PyTorch",
          react: "React",
          fastapi: "FastAPI",
          tailwind: "Tailwind CSS"
        }
      },
      project: "프로젝트",
      about: "소개",
      predict: "예측하기",
      community: "커뮤니티",
      admin: "관리자",
      techStack: "기술스택",
      contact: "연락처",
    },
    hero: {
      title: {
        part1: "내가 ",
        part2: "타이타닉",
        part3: "에 탔다면?!"
      },
      subtitle: {
        part1: "PyTorch",
        part2: "React",
        part3: "로 만든"
      },
      description: "AI 생존 확률 예측 웹 서비스",
      buttons: {
        predict: "예측 시작하기",
        learnMore: "자세히 보기"
      },
      scrollIndicator: "자세히 보기"
    },
    disaster: {
      title: "타이타닉 재난의 실태",
      subtitle: "1912년 4월 15일, 인류사상 가장 비극적인 해난 사고 중 하나가 발생했습니다. 이 데이터는 우리에게 무엇을 말하고 있을까요?",
      stats: {
        passengers: {
          label: "승객 수",
          description: "타이타닉호에 승선한 총 승객 수"
        },
        survivors: {
          label: "생존자",
          description: "재난에서 생존한 승객 수"
        },
        casualties: {
          label: "사망자",
          description: "재난으로 사망한 승객 수"
        },
        survivalRate: {
          label: "생존률",
          description: "전체 승객 대비 생존률"
        }
      },
      survivalRates: {
        title: "등급별 생존률의 잔인한 현실",
        classes: {
          first: "1등석",
          second: "2등석",
          third: "3등석",
          crew: "승무원"
        },
        description: "생존자 약 {survived}명 / 총 {total}명"
      },
      genderAgeStats: {
        title: "데이터가 말하는 불평등",
        subtitle: "타이타닉 재난은 단순한 사고가 아니었습니다. 사회적 계층, 성별, 나이에 따른 생존률의 극명한 차이는 당시 사회의 불평등을 그대로 보여줍니다.",
        categories: {
          female: {
            name: "여성",
            description: "여성 승객의 생존률"
          },
          male: {
            name: "남성",
            description: "남성 승객의 생존률"
          },
          children: {
            name: "아동",
            description: "아동 승객의 생존률"
          }
        },
        disclaimer: "※ 위 수치는 여러 역사적 자료를 바탕으로 한 대략적인 값이며, 연구자에 따라 약간 다른 수치를 제시하는 경우가 있습니다."
      }
    },
    about: {
      title: "웹사이트 제작 과정",
      subtitle: "실제 타이타닉 데이터를 활용하여 AI 모델을 학습시키고, 모던 웹 기술로 사용자 친화적인 예측 서비스를 구축했습니다.",
      techStack: {
        pytorch: {
          name: "PyTorch",
          description: "딥러닝 모델 개발·학습"
        },
        react: {
          name: "React",
          description: "모던 웹 프론트엔드 개발"
        },
        fastapi: {
          name: "FastAPI",
          description: "고성능 백엔드 API 서버"
        },
        tailwind: {
          name: "Tailwind CSS",
          description: "유틸리티 기반 CSS 프레임워크"
        }
      },
      processSteps: {
        title: "개발 단계별 프로세스",
        steps: [
          {
            title: "데이터 분석",
            description: "타이타닉 데이터셋 분석·전처리"
          },
          {
            title: "모델 개발",
            description: "PyTorch를 활용한 딥러닝 모델 구축"
          },
          {
            title: "웹 서비스",
            description: "React와 FastAPI로 웹 서비스 구현"
          }
        ]
      }
    },
    predict: {
      header: {
        backToHome: "홈으로 돌아가기",
        title: "타이타닉 생존 확률 예측",
        subtitle: "승객 정보를 입력하여 AI가 예측한 생존 확률을 확인해보세요"
      },
      form: {
        title: "승객 정보 입력",
        description: "타이타닉 승객의 정보를 입력해주세요",
        ticketSelection: "탑승권 선택",
        gender: "성별",
        genderPlaceholder: "성별을 선택하세요",
        male: "남성",
        female: "여성",
        age: "나이",
        siblingsSpouse: "형제/배우자 수",
        parentsChildren: "부모/자녀 수",
        embarked: "승선항",
        embarkedPlaceholder: "승선항을 선택하세요",
        submitButton: "예측하기",
        predicting: "예측 중..."
      },
      predictionResult: {
        title: "예측 결과",
        description: "AI 모델이 분석한 승객의 생존 확률입니다"
      },
      results: {
        survived: "생존",
        died: "사망",
        survivalProbability: "생존 확률"
      },
      passengerInfo: {
        title: "탑승 정보 확인",
        class: "등석",
        male: "남성",
        female: "여성",
        age: "세",
        family: "가족",
        people: "명"
      },
      analysisChart: {
        title: "생존률 비교 분석",
        yourResult: "당신의 예측결과",
        titanicAverage: "타이타닉 전체 평균",
        femaleAverage: "여성 평균",
        maleAverage: "남성 평균",
        comparison: {
          higherProbability: "평균보다",
          lowerProbability: "평균보다",
          percentagePoints: "%p",
          higherSurvival: "높은 생존 확률",
          lowerSurvival: "낮은 생존 확률",
          favorableConditions: "당신의 조건들이 생존에 유리하게 작용했습니다.",
          difficultConditions: "당시 상황에서는 어려운 조건들이 있었습니다."
        }
      },
      analysisAlert: {
        title: "분석"
      },
      shareCountdown: {
        title: "공유하기",
        description: "초 후에 개인정보 수집 동의 창이 나타납니다."
      },
      privacyModal: {
        title: "다른 사람에게 공유할까요?",
        description: "예측 결과를 공유하기 위해 개인정보 수집에 대한 동의가 필요합니다.",
        closeButton: "닫기",
        policy: {
          title: "개인정보 수집 및 이용 동의",
          content: "예측 결과를 공유하기 위해 다음과 같은 개인정보를 수집합니다: 승객 정보(성별, 나이, 등급 등). 이 정보는 공유 기능에만 사용되며, 서버에 저장되지 않습니다."
        },
        agreement: {
          title: "개인정보 수집 및 이용에 동의합니다",
          description: "위 내용을 모두 읽고 이해했으며, 개인정보 수집 및 이용에 동의합니다."
        },
        actions: {
          agree: "동의하고 공유하기",
          disagree: "동의하지 않음",
          cancel: "취소"
        },
        warning: "개인정보처리방침에 동의해주셔야 예측 결과를 공유할 수 있습니다.",
        agreementRequired: "동의 필요"
      },
      ticketModal: {
        title: "타이타닉호 탑승권 선택",
        description: "1912년 4월 10일 출항 | 사우샘프턴 → 뉴욕",
        priceInfo: "💰 파운드: 1912년 당시 가격 | 달러: 2025년 기준 가치 | 원화/엔화: 실시간 환율",
        selectTicket: "탑승권을 선택하세요",
        closeButton: "닫기",
        priceUpdate: "가격 업데이트",
        updating: "업데이트 중...",
        facilities: "시설 및 서비스",
        selectButton: "선택하기",
        viewPhotos: "실제사진",
        gallery: {
          closeButton: "닫기",
          suite: {
            title: "1등석 스위트 갤러리",
            subtitle: "최고급 스위트룸과 전용 시설들의 실제 모습"
          },
          stateroom: {
            title: "1등석 일반 갤러리",
            subtitle: "1등석 일반 객실과 시설들의 실제 모습"
          },
          cabin: {
            title: "등석 갤러리",
            subtitle: "등석 객실과 시설들의 실제 모습"
          }
        }
      },
      imageGallery: {
        noImage: "이미지를 불러올 수 없습니다.",
        viewSource: "이미지 출처 보기"
      },
      privacyPolicy: {
        title: "개인정보처리방침",
        contact: "문의처:"
      }
    },
    community: {
      header: {
        backToHome: "홈으로 돌아가기",
        title: "커뮤니티 예측 결과",
        subtitle: "다른 사용자들의 타이타닉 생존 예측 결과를 확인해보세요."
      },
      filter: {
        label: "필터",
        all: "전체",
        survived: "생존",
        perished: "사망",
        totalResults: "총 {count}개의 결과"
      },
      predictionCard: {
        class: "등석",
        male: "남성",
        female: "여성",
        age: "세",
        survivalProbability: "생존 확률",
        familyCount: "가족 수",
        embarkedPort: "승선 항구",
        cherbourg: "셰르부르",
        queenstown: "퀸스타운",
        southampton: "사우샘프턴",
        people: "명",
        createdAt: "생성 시간"
      },
      detail: {
        backToCommunity: "커뮤니티로 돌아가기",
        passenger: "승객",
        survivalPrediction: "생존 예측 결과",
        passengerInfo: "승객 정보",
        gender: "성별",
        age: "나이",
        cabinClass: "객실 등급",
        fare: "요금",
        siblingsSpouse: "형제자매/배우자",
        parentsChildren: "부모/자녀",
        embarkedPort: "탑승 항구",
        familyInfo: "가족 정보",
        alone: "혼자 탑승",
        predictionInfo: "예측 정보",
        predictionCreated: "예측 생성 시간",
        lastUpdated: "마지막 업데이트",
        modelVersion: "모델 버전",
        apiVersion: "API 버전",
        modelConfidence: "모델 신뢰도",
        survivalProbabilityPrediction: "생존 확률 예측",
        survivalProbability: "생존 확률",
        averageComparison: "평균 생존률 비교",
        thisPassenger: "이 승객",
        titanicOverall: "타이타닉 전체 평균",
        aiAnalysis: "AI 분석 결과"
      },
      loading: {
        communityDetail: "커뮤니티 상세 정보를 불러오는 중..."
      },
      error: {
        title: "오류가 발생했습니다",
        retry: "다시 시도"
      },
      noResults: {
        title: "결과가 없습니다.",
        description: "검색 조건에 맞는 예측 결과를 찾을 수 없습니다.",
        tryAgain: "다시 시도해 보세요."
      },
      pagination: {
        previous: "이전",
        next: "다음"
      }
    }
  },
  en: {
    languageChanging: "Changing language...",
    languageChangeWait: "Please wait a moment",
    navbar: {
      home: "Home",
      community: "Community",
      predict: "Predict",
      menu: "Menu",
      navigationMenu: "Navigation Menu"
    },
    footer: {
      intro: "AI service for predicting Titanic survival probability using PyTorch and React. Experience the power of machine learning through real historical data.",
      copyright: "© 2025 Survive The Titanic.",
      links: {
        project: {
          title: "Project",
          about: "About",
          predict: "Predict",
          community: "Community",
          admin: "Admin"
        },
        tech: {
          title: "Tech Stack",
          pytorch: "PyTorch",
          react: "React",
          fastapi: "FastAPI",
          tailwind: "Tailwind CSS"
        }
      },
      project: "Project",
      about: "About",
      predict: "Predict",
      community: "Community",
      admin: "Admin",
      techStack: "Tech Stack",
      contact: "Contact",
    },
    hero: {
      title: {
        part1: "What if I was on the ",
        part2: "Titanic",
        part3: "?!"
      },
      subtitle: {
        part1: "PyTorch",
        part2: "React",
        part3: " powered"
      },
      description: "AI Survival Probability Prediction Web Service",
      buttons: {
        predict: "Start Predicting",
        learnMore: "Learn More"
      },
      scrollIndicator: "Learn More"
    },
    disaster: {
      title: "The Reality of the Titanic Disaster",
      subtitle: "On April 15, 1912, one of the most tragic maritime accidents in human history occurred. What does this data tell us?",
      stats: {
        passengers: {
          label: "Passengers",
          description: "Total number of passengers aboard the Titanic"
        },
        survivors: {
          label: "Survivors",
          description: "Number of passengers who survived the disaster"
        },
        casualties: {
          label: "Casualties",
          description: "Number of passengers who died in the disaster"
        },
        survivalRate: {
          label: "Survival Rate",
          description: "Survival rate compared to total passengers"
        }
      },
      survivalRates: {
        title: "The Brutal Reality of Survival Rates by Class",
        classes: {
          first: "First Class",
          second: "Second Class",
          third: "Third Class",
          crew: "Crew"
        },
        description: "Survivors: ~{survived} / Total: {total}"
      },
      genderAgeStats: {
        title: "Inequality Revealed by Data",
        subtitle: "The Titanic disaster was not just an accident. The stark differences in survival rates based on social class, gender, and age clearly show the inequality of society at that time.",
        categories: {
          female: {
            name: "Female",
            description: "Female passenger survival rate"
          },
          male: {
            name: "Male",
            description: "Male passenger survival rate"
          },
          children: {
            name: "Children",
            description: "Children passenger survival rate"
          }
        },
        disclaimer: "※ The above figures are approximate values based on various historical sources and may vary slightly depending on the researcher."
      }
    },
    about: {
      title: "Website Development Process",
      subtitle: "We built a user-friendly prediction service using modern web technologies by training AI models with real Titanic data.",
      techStack: {
        pytorch: {
          name: "PyTorch",
          description: "Deep Learning Model Development & Training"
        },
        react: {
          name: "React",
          description: "Modern Web Frontend Development"
        },
        fastapi: {
          name: "FastAPI",
          description: "High-Performance Backend API Server"
        },
        tailwind: {
          name: "Tailwind CSS",
          description: "Utility-First CSS Framework"
        }
      },
      processSteps: {
        title: "Development Process by Stage",
        steps: [
          {
            title: "Data Analysis",
            description: "Titanic dataset analysis and preprocessing"
          },
          {
            title: "Model Development",
            description: "Deep learning model construction using PyTorch"
          },
          {
            title: "Web Service",
            description: "Web service implementation with React and FastAPI"
          }
        ]
      }
    },
    predict: {
      header: {
        backToHome: "Back to Home",
        title: "Titanic Survival Probability Prediction",
        subtitle: "Enter passenger information to see the survival probability predicted by AI"
      },
      form: {
        title: "Passenger Information Input",
        description: "Please enter the information of the Titanic passenger",
        ticketSelection: "Ticket Selection",
        gender: "Gender",
        genderPlaceholder: "Select gender",
        male: "Male",
        female: "Female",
        age: "Age",
        siblingsSpouse: "Siblings/Spouse Count",
        parentsChildren: "Parents/Children Count",
        embarked: "Port of Embarkation",
        embarkedPlaceholder: "Select port of embarkation",
        submitButton: "Predict",
        predicting: "Predicting..."
      },
      predictionResult: {
        title: "Prediction Result",
        description: "This is the survival probability of the passenger analyzed by the AI model."
      },
      results: {
        survived: "Survived",
        died: "Died",
        survivalProbability: "Survival Probability"
      },
      passengerInfo: {
        title: "Passenger Information Check",
        class: "Class",
        male: "Male",
        female: "Female",
        age: "Years",
        family: "Family",
        people: "People"
      },
      analysisChart: {
        title: "Survival Rate Comparison Analysis",
        yourResult: "Your Prediction Result",
        titanicAverage: "Titanic Overall Average",
        femaleAverage: "Female Average",
        maleAverage: "Male Average",
        comparison: {
          higherProbability: "Above Average",
          lowerProbability: "Below Average",
          percentagePoints: "%p",
          higherSurvival: "Higher Survival Probability",
          lowerSurvival: "Lower Survival Probability",
          favorableConditions: "Your conditions have worked in your favor for survival.",
          difficultConditions: "In that situation, there were difficult conditions."
        }
      },
      analysisAlert: {
        title: "Analysis"
      },
      shareCountdown: {
        title: "Share",
        description: "After seconds, the personal information collection consent window will appear."
      },
      privacyModal: {
        title: "Would you like to share with others?",
        description: "You need to agree to the collection of personal information to share the prediction results.",
        closeButton: "Close",
        policy: {
          title: "Agreement on Collection and Use of Personal Information",
          content: "We collect the following personal information to share the prediction results: passenger information (gender, age, class, etc.). This information is only used for the sharing function and is not stored on the server."
        },
        agreement: {
          title: "I agree to the collection and use of personal information",
          description: "I have read and understood the above and agree to the collection and use of personal information."
        },
        actions: {
          agree: "Agree and Share",
          disagree: "Disagree",
          cancel: "Cancel"
        },
        warning: "You must agree to the privacy policy to share the prediction results.",
        agreementRequired: "Agreement Required"
      },
      ticketModal: {
        title: "Titanic Ticket Selection",
        description: "April 10, 1912 departure | Southampton → New York",
        priceInfo: "💰 Pound: Current price in 1912 | Dollar: Value based on 2025 | Won/Yen: Real-time exchange rate",
        selectTicket: "Select a ticket",
        closeButton: "Close",
        priceUpdate: "Price Update",
        updating: "Updating...",
        facilities: "Facilities and Services",
        selectButton: "Select",
        viewPhotos: "View Photos",
        gallery: {
          closeButton: "Close",
          suite: {
            title: "First Class Suite Gallery",
            subtitle: "Actual images of the finest suites and exclusive facilities"
          },
          stateroom: {
            title: "First Class General Gallery",
            subtitle: "Actual images of first class general cabins and facilities"
          },
          cabin: {
            title: "Cabin Gallery",
            subtitle: "Actual images of cabins and facilities"
          }
        }
      },
      imageGallery: {
        noImage: "Could not load image.",
        viewSource: "View image source"
      },
      privacyPolicy: {
        title: "Privacy Policy",
        contact: "Contact:"
      }
    },
    community: {
      header: {
        backToHome: "Back to Home",
        title: "Community Prediction Results",
        subtitle: "Check out the survival prediction results of other users."
      },
      filter: {
        label: "Filter",
        all: "All",
        survived: "Survived",
        perished: "Perished",
        totalResults: "Total {count} results"
      },
      predictionCard: {
        class: "Class",
        male: "Male",
        female: "Female",
        age: "Age",
        survivalProbability: "Survival Probability",
        familyCount: "Family Count",
        embarkedPort: "Embarkation Port",
        cherbourg: "Cherbourg",
        queenstown: "Queenstown",
        southampton: "Southampton",
        people: "People",
        createdAt: "Created At"
      },
      detail: {
        backToCommunity: "Back to Community",
        passenger: "Passenger",
        survivalPrediction: "Survival Prediction Result",
        passengerInfo: "Passenger Information",
        gender: "Gender",
        age: "Age",
        cabinClass: "Cabin Class",
        fare: "Fare",
        siblingsSpouse: "Siblings/Spouse",
        parentsChildren: "Parents/Children",
        embarkedPort: "Embarkation Port",
        familyInfo: "Family Information",
        alone: "Traveling alone",
        predictionInfo: "Prediction Information",
        predictionCreated: "Prediction Created At",
        lastUpdated: "Last Updated",
        modelVersion: "Model Version",
        apiVersion: "API Version",
        modelConfidence: "Model Confidence",
        survivalProbabilityPrediction: "Survival Probability Prediction",
        survivalProbability: "Survival Probability",
        averageComparison: "Average Survival Rate Comparison",
        thisPassenger: "This Passenger",
        titanicOverall: "Titanic Overall Average",
        aiAnalysis: "AI Analysis Result"
      },
      loading: {
        communityDetail: "Loading community detail information..."
      },
      error: {
        title: "An error occurred",
        retry: "Try again"
      },
      noResults: {
        title: "No results found.",
        description: "Could not find a prediction result matching your search criteria.",
        tryAgain: "Try again."
      },
      pagination: {
        previous: "Previous",
        next: "Next"
      }
    }
  },
  ja: {
    languageChanging: "言語を変更中...",
    languageChangeWait: "少々お待ちください",
    navbar: {
      home: "ホーム",
      community: "コミュニティ",
      predict: "予測",
      menu: "メニュー",
      navigationMenu: "ナビゲーションメニュー"
    },
    footer: {
      intro: "PyTorchとReactを活用して作ったタイタニック生存確率予測AIサービスです。実際の歴史的データを通じて機械学習の力を体験してください。",
      copyright: "© 2025 Survive The Titanic.",
      links: {
        project: {
          title: "プロジェクト",
          about: "紹介",
          predict: "予測",
          community: "コミュニティ",
          admin: "管理者"
        },
        tech: {
          title: "技術スタック",
          pytorch: "PyTorch",
          react: "React",
          fastapi: "FastAPI",
          tailwind: "Tailwind CSS"
        }
      },
      project: "プロジェクト",
      about: "紹介",
      predict: "予測",
      community: "コミュニティ",
      admin: "管理者",
      techStack: "技術スタック",
      contact: "連絡先",
    },
    hero: {
      title: {
        part1: "私が",
        part2: "タイタニック",
        part3: "に乗っていたら?!"
      },
      subtitle: {
        part1: "PyTorch",
        part2: "React",
        part3: "で作った"
      },
      description: "AI生存確率予測ウェブサービス",
      buttons: {
        predict: "予測を始める",
        learnMore: "詳しく見る"
      },
      scrollIndicator: "詳しく見る"
    },
    disaster: {
      title: "タイタニック災害の実態",
      subtitle: "1912年4月15日、人類史上最も悲劇的な海難事故の一つが発生しました。このデータは私たちに何を語っているのでしょうか？",
      stats: {
        passengers: {
          label: "乗客数",
          description: "タイタニック号に乗船した総乗客数"
        },
        survivors: {
          label: "生存者",
          description: "災害で生存した乗客数"
        },
        casualties: {
          label: "死者",
          description: "災害で死亡した乗客数"
        },
        survivalRate: {
          label: "生存率",
          description: "全乗客に対する生存率"
        }
      },
      survivalRates: {
        title: "等級別生存率の残酷な現実",
        classes: {
          first: "1等席",
          second: "2等席",
          third: "3等席",
          crew: "乗務員"
        },
        description: "生存者約{survived}名 / 総{total}名"
      },
      genderAgeStats: {
        title: "データが語る不平等",
        subtitle: "タイタニック災害は単純な事故ではありませんでした。社会的階層、性別、年齢による生存率の極めて大きな差は、当時の社会の不平等をそのまま示しています。",
        categories: {
          female: {
            name: "女性",
            description: "女性乗客の生存率"
          },
          male: {
            name: "男性",
            description: "男性乗客の生存率"
          },
          children: {
            name: "子供",
            description: "子供乗客の生存率"
          }
        },
        disclaimer: "※ 上記の数値は、様々な歴史的資料に基づく概算値であり、研究者によって若干異なる数値を提示する場合があります。"
      }
    },
    about: {
      title: "ウェブサイト制作過程",
      subtitle: "実際のタイタニックデータを活用してAIモデルを学習させ、モダンなウェブ技術でユーザーフレンドリーな予測サービスを構築しました。",
      techStack: {
        pytorch: {
          name: "PyTorch",
          description: "ディープラーニングモデル開発・学習"
        },
        react: {
          name: "React",
          description: "モダンなウェブフロントエンド開発"
        },
        fastapi: {
          name: "FastAPI",
          description: "高性能バックエンドAPIサーバー"
        },
        tailwind: {
          name: "Tailwind CSS",
          description: "ユーティリティベースのCSSフレームワーク"
        }
      },
      processSteps: {
        title: "開発段階別プロセス",
        steps: [
          {
            title: "データ分析",
            description: "タイタニックデータセット分析・前処理"
          },
          {
            title: "モデル開発",
            description: "PyTorchを活用したディープラーニングモデル構築"
          },
          {
            title: "ウェブサービス",
            description: "ReactとFastAPIでウェブサービス実装"
          }
        ]
      }
    },
    predict: {
      header: {
        backToHome: "ホームに戻る",
        title: "タイタニック生存確率予測",
        subtitle: "乗客情報を入力してAIが予測した生存確率を確認してください"
      },
      form: {
        title: "乗客情報入力",
        description: "タイタニック乗客の情報を入力してください",
        ticketSelection: "チケット選択",
        gender: "性別",
        genderPlaceholder: "性別を選択してください",
        male: "男性",
        female: "女性",
        age: "年齢",
        siblingsSpouse: "兄弟/配偶者数",
        parentsChildren: "親/子供数",
        embarked: "乗船港",
        embarkedPlaceholder: "乗船港を選択してください",
        submitButton: "予測する",
        predicting: "予測中..."
      },
      predictionResult: {
        title: "予測結果",
        description: "AIモデルが分析した乗客の生存確率です"
      },
      results: {
        survived: "生存",
        died: "死亡",
        survivalProbability: "生存確率"
      },
      passengerInfo: {
        title: "乗客情報確認",
        class: "等級",
        male: "男性",
        female: "女性",
        age: "歳",
        family: "家族",
        people: "名"
      },
      analysisChart: {
        title: "生存率比較分析",
        yourResult: "あなたの予測結果",
        titanicAverage: "タイタニック全体平均",
        femaleAverage: "女性平均",
        maleAverage: "男性平均",
        comparison: {
          higherProbability: "平均より",
          lowerProbability: "平均より",
          percentagePoints: "%p",
          higherSurvival: "高い生存確率",
          lowerSurvival: "低い生存確率",
          favorableConditions: "あなたの条件は生存に有利に働きました。",
          difficultConditions: "当時の状況では、困難な条件がありました。"
        }
      },
      analysisAlert: {
        title: "分析"
      },
      shareCountdown: {
        title: "共有",
        description: "秒後に個人情報収集同意画面が表示されます。"
      },
      privacyModal: {
        title: "他の人に共有しますか？",
        description: "予測結果を共有するために、個人情報の収集に同意する必要があります。",
        closeButton: "閉じる",
        policy: {
          title: "個人情報の収集及び利用に関する同意",
          content: "予測結果を共有するために、以下の個人情報を収集します：乗客情報（性別、年齢、等級など）。この情報は共有機能にのみ使用され、サーバーには保存されません。"
        },
        agreement: {
          title: "個人情報の収集及び利用に同意します",
          description: "上記の内容を読み、理解し、個人情報の収集及び利用に同意します。"
        },
        actions: {
          agree: "同意して共有",
          disagree: "同意しない",
          cancel: "キャンセル"
        },
        warning: "個人情報保護方針に同意している必要があります。",
        agreementRequired: "同意が必要"
      },
      ticketModal: {
        title: "タイタニック号チケット選択",
        description: "1912年4月10日出発 | サウサンプトン → ニューヨーク",
        priceInfo: "💰 ポンド: 1912年当時の価格 | ドル: 2025年基準の価値 | 円/韓国円: 実時間為替レート",
        selectTicket: "チケットを選択",
        closeButton: "閉じる",
        priceUpdate: "価格更新",
        updating: "更新中...",
        facilities: "施設及びサービス",
        selectButton: "選択",
        viewPhotos: "実際の写真",
        gallery: {
          closeButton: "閉じる",
          suite: {
            title: "1等席スイートギャラリー",
            subtitle: "最高級スイートルームと専用施設の実際の写真"
          },
          stateroom: {
            title: "1等席一般ギャラリー",
            subtitle: "1等席一般客室と施設の実際の写真"
          },
          cabin: {
            title: "客室ギャラリー",
            subtitle: "客室と施設の実際の写真"
          }
        }
      },
      imageGallery: {
        noImage: "画像を読み込めませんでした。",
        viewSource: "画像出典を表示"
      },
      privacyPolicy: {
        title: "個人情報保護方針",
        contact: "お問い合わせ:"
      }
    },
    community: {
      header: {
        backToHome: "ホームに戻る",
        title: "コミュニティ予測結果",
        subtitle: "他のユーザーのタイタニック生存予測結果を確認してください。"
      },
      filter: {
        label: "フィルター",
        all: "全て",
        survived: "生存",
        perished: "死亡",
        totalResults: "合計{count}件の結果"
      },
      predictionCard: {
        class: "等級",
        male: "男性",
        female: "女性",
        age: "年齢",
        survivalProbability: "生存確率",
        familyCount: "家族数",
        embarkedPort: "乗船港",
        cherbourg: "シェルブル",
        queenstown: "クイーンズタウン",
        southampton: "サウサンプトン",
        people: "人",
        createdAt: "作成時間"
      },
      detail: {
        backToCommunity: "コミュニティに戻る",
        passenger: "乗客",
        survivalPrediction: "生存予測結果",
        passengerInfo: "乗客情報",
        gender: "性別",
        age: "年齢",
        cabinClass: "客室等級",
        fare: "運賃",
        siblingsSpouse: "兄弟/配偶者",
        parentsChildren: "親/子供",
        embarkedPort: "乗船港",
        familyInfo: "家族情報",
        alone: "一人で乗船",
        predictionInfo: "予測情報",
        predictionCreated: "予測作成時間",
        lastUpdated: "最終更新",
        modelVersion: "モデルバージョン",
        apiVersion: "APIバージョン",
        modelConfidence: "モデル信頼度",
        survivalProbabilityPrediction: "生存確率予測",
        survivalProbability: "生存確率",
        averageComparison: "平均生存率比較",
        thisPassenger: "この乗客",
        titanicOverall: "タイタニック全体平均",
        aiAnalysis: "AI分析結果"
      },
      loading: {
        communityDetail: "コミュニティ詳細情報を読み込み中..."
      },
      error: {
        title: "エラーが発生しました",
        retry: "もう一度試す"
      },
      noResults: {
        title: "結果が見つかりませんでした。",
        description: "検索条件に一致する予測結果が見つかりませんでした。",
        tryAgain: "もう一度試してください。"
      },
      pagination: {
        previous: "前へ",
        next: "次へ"
      }
    }
  }
};