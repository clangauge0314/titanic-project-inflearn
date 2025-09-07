export const privacyData = {
  privacyPolicyContent: [
    {
      title: "1. 개인정보의 수집 및 이용 목적",
      content: "수집된 개인정보는 아래 목적을 위해 활용됩니다.",
      items: [
        "예측 결과 공유 기능 제공",
        "동일 IP 주소의 중복 요청 관리", 
        "서비스 이용 통계 분석"
      ]
    },
    {
      title: "2. 수집하는 개인정보 항목",
      content: "",
      items: ["IP 주소"]
    },
    {
      title: "3. 개인정보의 보유 및 이용기간",
      content: "",
      items: [
        "IP 주소는 예측 결과와 함께 저장되며, 별도 삭제 요청이 없는 한 보관됩니다.",
        "이용자는 언제든지 개인정보 수집 및 이용에 대한 동의를 철회할 수 있습니다."
      ]
    },
    {
      title: "4. 개인정보의 제3자 제공",
      content: "",
      items: ["수집된 개인정보는 제3자에게 제공되지 않으며, 위의 이용 목적 이외로 사용되지 않습니다."]
    },
    {
      title: "5. 개인정보의 파기 절차 및 방법",
      content: "",
      items: [
        "개인정보는 이용 목적이 달성되거나, 이용자의 삭제 요청이 있는 경우 즉시 파기됩니다.",
        "전자적 파일 형태는 복구할 수 없는 기술적 방법을 통해 삭제합니다."
      ]
    },
    {
      title: "6. 이용자의 권리 및 행사 방법",
      content: "",
      items: [
        "이용자는 언제든지 자신의 개인정보에 대해 열람, 정정, 삭제, 수집 및 이용 동의 철회를 요청할 수 있습니다.",
        "관련 요청은 이메일 또는 홈페이지 내 문의를 통해 가능합니다."
      ]
    },
    {
      title: "7. 개인정보처리방침의 고지 및 변경",
      content: "",
      items: [
        "본 방침은 홈페이지 첫 화면 또는 별도의 메뉴를 통해 누구나 쉽게 확인할 수 있도록 게시됩니다.",
        "개인정보처리방침이 변경되는 경우, 변경 사항은 본 페이지를 통해 공지됩니다."
      ]
    }
  ],
  privacyIntroText: "본 웹사이트(이하 \"서비스\")는 이용자의 개인정보를 소중히 여기며, 아래와 같이 개인정보를 수집, 이용, 보관, 파기함을 알려드립니다.",
  contactEmail: "dakgangjung122@gmail.com"
};

export const getPrivacyData = (language: string) => {
  const data = {
    ko: {
      privacyPolicyContent: [
        {
          title: "1. 개인정보의 수집 및 이용 목적",
          content: "수집된 개인정보는 아래 목적을 위해 활용됩니다.",
          items: [
            "예측 결과 공유 기능 제공",
            "동일 IP 주소의 중복 요청 관리", 
            "서비스 이용 통계 분석"
          ]
        },
        {
          title: "2. 수집하는 개인정보 항목",
          content: "",
          items: ["IP 주소"]
        },
        {
          title: "3. 개인정보의 보유 및 이용기간",
          content: "",
          items: [
            "IP 주소는 예측 결과와 함께 저장되며, 별도 삭제 요청이 없는 한 보관됩니다.",
            "이용자는 언제든지 개인정보 수집 및 이용에 대한 동의를 철회할 수 있습니다."
          ]
        },
        {
          title: "4. 개인정보의 제3자 제공",
          content: "",
          items: ["수집된 개인정보는 제3자에게 제공되지 않으며, 위의 이용 목적 이외로 사용되지 않습니다."]
        },
        {
          title: "5. 개인정보의 파기 절차 및 방법",
          content: "",
          items: [
            "개인정보는 이용 목적이 달성되거나, 이용자의 삭제 요청이 있는 경우 즉시 파기됩니다.",
            "전자적 파일 형태는 복구할 수 없는 기술적 방법을 통해 삭제합니다."
          ]
        },
        {
          title: "6. 이용자의 권리 및 행사 방법",
          content: "",
          items: [
            "이용자는 언제든지 자신의 개인정보에 대해 열람, 정정, 삭제, 수집 및 이용 동의 철회를 요청할 수 있습니다.",
            "관련 요청은 이메일 또는 홈페이지 내 문의를 통해 가능합니다."
          ]
        },
        {
          title: "7. 개인정보처리방침의 고지 및 변경",
          content: "",
          items: [
            "본 방침은 홈페이지 첫 화면 또는 별도의 메뉴를 통해 누구나 쉽게 확인할 수 있도록 게시됩니다.",
            "개인정보처리방침이 변경되는 경우, 변경 사항은 본 페이지를 통해 공지됩니다."
          ]
        }
      ],
      privacyIntroText: "본 웹사이트(이하 \"서비스\")는 이용자의 개인정보를 소중히 여기며, 아래와 같이 개인정보를 수집, 이용, 보관, 파기함을 알려드립니다.",
      contactEmail: "dakgangjung122@gmail.com"
    },
    en: {
      privacyPolicyContent: [
        {
          title: "1. Purpose of Collection and Use of Personal Information",
          content: "The collected personal information is used for the following purposes.",
          items: [
            "Providing prediction result sharing functionality",
            "Managing duplicate requests from the same IP address", 
            "Service usage statistics analysis"
          ]
        },
        {
          title: "2. Personal Information Items Collected",
          content: "",
          items: ["IP Address"]
        },
        {
          title: "3. Retention and Use Period of Personal Information",
          content: "",
          items: [
            "IP addresses are stored with prediction results and retained unless deletion is requested.",
            "Users can withdraw consent for collection and use of personal information at any time."
          ]
        },
        {
          title: "4. Third Party Provision of Personal Information",
          content: "",
          items: ["Collected personal information is not provided to third parties and is not used for purposes other than those stated above."]
        },
        {
          title: "5. Procedures and Methods for Destruction of Personal Information",
          content: "",
          items: [
            "Personal information is immediately destroyed when the purpose of use is achieved or when deletion is requested by the user.",
            "Electronic files are deleted using technical methods that make recovery impossible."
          ]
        },
        {
          title: "6. User Rights and Exercise Methods",
          content: "",
          items: [
            "Users can request access, correction, deletion, and withdrawal of consent for collection and use of their personal information at any time.",
            "Related requests can be made through email or inquiries on the homepage."
          ]
        },
        {
          title: "7. Notification and Changes to Privacy Policy",
          content: "",
          items: [
            "This policy is posted on the homepage's first screen or through a separate menu for easy access by anyone.",
            "When the privacy policy changes, the changes are announced through this page."
          ]
        }
      ],
      privacyIntroText: "This website (hereinafter \"Service\") values users' personal information and informs you that personal information is collected, used, stored, and destroyed as follows.",
      contactEmail: "dakgangjung122@gmail.com"
    },
    ja: {
      privacyPolicyContent: [
        {
          title: "1. 個人情報の収集及び利用目的",
          content: "収集された個人情報は以下の目的のために活用されます。",
          items: [
            "予測結果共有機能の提供",
            "同一IPアドレスの重複リクエスト管理", 
            "サービス利用統計分析"
          ]
        },
        {
          title: "2. 収集する個人情報項目",
          content: "",
          items: ["IPアドレス"]
        },
        {
          title: "3. 個人情報の保有及び利用期間",
          content: "",
          items: [
            "IPアドレスは予測結果と共に保存され、別途削除要求がない限り保管されます。",
            "利用者はいつでも個人情報の収集及び利用に関する同意を撤回できます。"
          ]
        },
        {
          title: "4. 個人情報の第三者提供",
          content: "",
          items: ["収集された個人情報は第三者に提供されず、上記の利用目的以外で使用されません。"]
        },
        {
          title: "5. 個人情報の廃棄手順及び方法",
          content: "",
          items: [
            "個人情報は利用目的が達成されたり、利用者の削除要求がある場合、即座に廃棄されます。",
            "電子的ファイル形態は復旧できない技術的方法を通じて削除します。"
          ]
        },
        {
          title: "6. 利用者の権利及び行使方法",
          content: "",
          items: [
            "利用者はいつでも自分の個人情報に対して閲覧、訂正、削除、収集及び利用同意の撤回を要求できます。",
            "関連要求はメールまたはホームページ内の問い合わせを通じて可能です。"
          ]
        },
        {
          title: "7. 個人情報処理方針の告知及び変更",
          content: "",
          items: [
            "本方針はホームページの最初の画面または別途のメニューを通じて誰でも簡単に確認できるように掲載されます。",
            "個人情報処理方針が変更される場合、変更事項は本ページを通じて公告されます。"
          ]
        }
      ],
      privacyIntroText: "本ウェブサイト（以下「サービス」）は利用者の個人情報を大切にし、以下のように個人情報を収集、利用、保管、廃棄することをお知らせします。",
      contactEmail: "dakgangjung122@gmail.com"
    }
  };
  
  return data[language as keyof typeof data] || data.ko;
};
  