import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  ko: {
    translation: {
      nav: {
        home: '홈',
        innovation: '제품',
        business: '비즈니스',
        support: '지원',
        about: '회사소개',
        contact: '문의',
        academy: '아카데미',
        events: '이벤트',
        financing: '금융',
        partners: '글로벌 파트너'
      },
      hero: {
        title: 'One System To Rule Them All',
        subtitle: '벽에 세워 공간을 확보하고, 한 대로 Reformer + Cadillac, Barre, Suspension, Strength+Cardio, Yoga, Meditation 까지',
        description: '평당 매출을 바꾸는 K-필라테스 운영 표준.',
        demoButton: '데모 예약',
        brochureButton: '브로셔 다운로드',
        quoteButton: '견적받기'
      },
      products: {
        ellastar: 'ELLASTAR',
        garuda: 'GARUDA',
        t2f: 'T2F ISO',
        accessory: 'Accessory'
      },
      business: {
        boutique: 'Boutique',
        studio: 'Studio',
        fitness: 'Fitness',
        medical: 'Medical'
      },
      footer: {
        contact: '연락처',
        hours: '평일 09:00 - 18:00 KST',
        address: '서울 강남구',
        email: 'hello@ellastar.com',
        social: '소셜 미디어'
      },
      support: {
        heroSubtitle: '가이드 영상과 지원서비스를 통해 제품의 문제해결을 빠르게 해결해 보세요',
        searchCategory: '카테고리',
        searchPlaceholder: '검색어(예: 소품, 운동, 보관인)',
        search: '검색',
        tabs: {
          videos: '운동영상',
          guides: '가이드 & 영상',
          warranty: '보증 / 시리얼',
          parts: '부품/소품',
          downloads: '다운로드',
          live: '라이브도움'
        },
        uploaded: '업데이트',
        guidesTitle: '가이드 & 영상',
        guidesDescription: '설치 가이드 및 사용 방법 영상을 확인하세요.',
        warrantyTitle: 'Warranty / 시리얼 등록',
        warrantySubtitle: '구입하신 제품의 보증서를 업로드 해주세요',
        serialPlaceholder: '시리얼 번호 (예: ELLA-2025-XXXX)',
        verify: '확인',
        uploadWarranty: '구입하신 제품의 보증서를 업로드 해주세요',
        downloadWarranty: '보증서 업로드',
        partsTitle: '부품 찾기',
        searchBySKU: '부품명 또는 SKU',
        partsName: '이름',
        stock: '재고',
        price: '가격',
        order: '장바구니',
        downloadsTitle: '다운로드',
        download: '다운로드',
        liveTitle: '라이브 도움',
        liveSubtitle: '1~3일 영상과 FixFinder로 더 빠르게 해결하세요. 필요 부품은 견젊된 키 트로로.',
        liveHours: '채팅 (WhatsApp) / 카톡 / 전화상담 : 평일 09:00 ~ 18:00 KST',
        startChat: '라이브 상담'
      }
    }
  },
  en: {
    translation: {
      nav: {
        home: 'Home',
        innovation: 'Innovation',
        business: 'Business',
        support: 'Support',
        about: 'About',
        contact: 'Contact Us',
        academy: 'Academy',
        events: 'Event & New',
        financing: 'Financing',
        partners: 'Global Partners'
      },
      hero: {
        title: 'One System To Rule Them All',
        subtitle: 'Save space by mounting on the wall. One machine for Reformer + Cadillac, Barre, Suspension, Strength+Cardio, Yoga, Meditation',
        description: 'K-Pilates operational standard that changes revenue per square meter.',
        demoButton: 'Book Demo',
        brochureButton: 'Download Brochure',
        quoteButton: 'Get Quote'
      },
      products: {
        ellastar: 'ELLASTAR',
        garuda: 'GARUDA',
        t2f: 'T2F ISO',
        accessory: 'Accessory'
      },
      business: {
        boutique: 'Boutique',
        studio: 'Studio',
        fitness: 'Fitness',
        medical: 'Medical'
      },
      footer: {
        contact: 'Contact',
        hours: 'Weekdays 09:00 - 18:00 KST',
        address: 'Gangnam-gu, Seoul',
        email: 'hello@ellastar.com',
        social: 'Social Media'
      },
      support: {
        heroSubtitle: 'Solve product issues quickly with guide videos and support services',
        searchCategory: 'Category',
        searchPlaceholder: 'Search (e.g., accessories, exercise, storage)',
        search: 'Search',
        tabs: {
          videos: 'Exercise Videos',
          guides: 'Guides & Videos',
          warranty: 'Warranty / Serial',
          parts: 'Parts/Accessories',
          downloads: 'Downloads',
          live: 'Live Support'
        },
        uploaded: 'Uploaded',
        guidesTitle: 'Guides & Videos',
        guidesDescription: 'Check installation guides and usage videos.',
        warrantyTitle: 'Warranty / Serial Registration',
        warrantySubtitle: 'Please upload the warranty certificate of your purchased product',
        serialPlaceholder: 'Serial Number (e.g., ELLA-2025-XXXX)',
        verify: 'Verify',
        uploadWarranty: 'Upload your product warranty certificate',
        downloadWarranty: 'Upload Warranty',
        partsTitle: 'Find Parts',
        searchBySKU: 'Part name or SKU',
        partsName: 'Name',
        stock: 'Stock',
        price: 'Price',
        order: 'Add to Cart',
        downloadsTitle: 'Downloads',
        download: 'Download',
        liveTitle: 'Live Support',
        liveSubtitle: 'Get faster solutions with 1-3 day videos and FixFinder. Required parts delivered to kit.',
        liveHours: 'Chat (WhatsApp) / KakaoTalk / Phone Support: Weekdays 09:00 ~ 18:00 KST',
        startChat: 'Start Live Chat'
      }
    }
  },
  ja: {
    translation: {
      nav: {
        home: 'ホーム',
        innovation: '製品',
        business: 'ビジネス',
        support: 'サポート',
        about: '会社概要',
        contact: 'お問い合わせ',
        academy: 'アカデミー',
        events: 'イベント',
        financing: '金融',
        partners: 'グローバルパートナー'
      },
      hero: {
        title: 'One System To Rule Them All',
        subtitle: '壁に立てかけてスペースを確保し、1台でReformer + Cadillac、Barre、Suspension、Strength+Cardio、Yoga、Meditationまで',
        description: '坪当たりの売上を変えるK-ピラティス運営標準。',
        demoButton: 'デモ予約',
        brochureButton: 'パンフレットダウンロード',
        quoteButton: '見積もり依頼'
      },
      products: {
        ellastar: 'ELLASTAR',
        garuda: 'GARUDA',
        t2f: 'T2F ISO',
        accessory: 'アクセサリー'
      },
      business: {
        boutique: 'ブティック',
        studio: 'スタジオ',
        fitness: 'フィットネス',
        medical: 'メディカル'
      },
      footer: {
        contact: '連絡先',
        hours: '平日 09:00 - 18:00 KST',
        address: 'ソウル江南区',
        email: 'hello@ellastar.com',
        social: 'ソーシャルメディア'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ko',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
