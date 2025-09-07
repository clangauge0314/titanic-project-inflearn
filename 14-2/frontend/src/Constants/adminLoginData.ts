export const ADMIN_LOGIN_CONFIG = {
    title: '관리자 로그인',
    subtitle: 'Survive The Titanic 관리자 패널',
    formTitle: '계정에 로그인',
    usernameLabel: '사용자명',
    passwordLabel: '비밀번호',
    usernamePlaceholder: '관리자 사용자명을 입력하세요',
    passwordPlaceholder: '비밀번호를 입력하세요',
    loginButtonText: '관리자 로그인',
    loadingText: '로그인 중...',
    authCheckingText: '인증 상태 확인 중...',
    homeLinkText: '← 메인 페이지로 돌아가기',
    helpText: '관리자 계정이 필요하신가요?',
    helpSubtext: 'API 도구를 사용하여 계정을 생성하거나 시스템 관리자에게 문의하세요.'
  } as const;
  
  export const VALIDATION_MESSAGES = {
    requiredFields: '사용자명과 비밀번호를 모두 입력해주세요.',
    apiUrlMissing: 'API URL이 설정되지 않았습니다.',
    loginFailed: '로그인에 실패했습니다.',
    unknownError: '로그인 중 오류가 발생했습니다.',
    tokenCheckFailed: '토큰 확인 실패:'
  } as const;
  
  export const ANIMATION_CONFIG = {
    page: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: 0.8 }
    },
    header: {
      initial: { opacity: 0, y: -20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.6 }
    },
    form: {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.6, delay: 0.2 }
    },
    footer: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: 0.6, delay: 0.4 }
    }
  } as const; 