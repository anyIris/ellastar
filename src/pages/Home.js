import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Home.css';

const Home = () => {
  const { t } = useTranslation();

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>{t('hero.title')}</h1>
          <p className="hero-subtitle">{t('hero.subtitle')}</p>
          <p className="hero-description">{t('hero.description')}</p>
          <div className="hero-buttons">
            <Link to="/contact" className="btn btn-primary">{t('hero.demoButton')}</Link>
            <a href="/brochure.pdf" className="btn btn-secondary" download>
              {t('hero.brochureButton')}
            </a>
            <Link to="/contact" className="btn btn-outline">{t('hero.quoteButton')}</Link>
          </div>
        </div>
        <div className="hero-video">
          <div className="video-placeholder">
            <p>메인 영상 또는 슬라이드</p>
          </div>
        </div>
      </section>

      {/* All-in-One Modes Section */}
      <section className="modes-section">
        <h2>All-in-One Modes</h2>
        <div className="modes-grid">
          {['Reformer + Cadillac', 'Mat + Barre', 'Suspension / HIIT', 'Stretch & Mobility', 'Functional Training', 'Hot & Flow'].map((mode, index) => (
            <div key={index} className="mode-card">
              <div className="video-thumbnail">
                <div className="play-button">▶</div>
              </div>
              <h3>{mode}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* ELLASTAR Product Section */}
      <section className="product-showcase">
        <div className="product-showcase-header">
          <div className="header-text">
            <h2>ELLASTAR — All-In-One Apparatus</h2>
            <p>리포머 · Barre · Mat | 그룹클래스 정량 | 소득/일정관리</p>
          </div>
          <Link to="/innovation" className="btn btn-primary btn-sm">상세보기</Link>
        </div>
        <div className="product-details">
          <div className="product-image">
            <div className="image-placeholder">제품 이미지</div>
          </div>
          <div className="product-info">
            <div className="price-calculator">
              <div className="price-options">
                <div className="price-option">
                  <h4>정상가</h4>
                  <p className="price">₩3,900,000</p>
                </div>
                <div className="price-option">
                  <h4>할부가(예상)</h4>
                  <p className="price">₩3,900,000</p>
                </div>
              </div>
              <div className="installment-info">
                <p>할인율: 0%</p>
                <p>총 결제액: ₩0</p>
              </div>
              <div className="quantity-selector">
                <label>수량: </label>
                <button>-</button>
                <input type="number" value="1" min="1" />
                <button>+</button>
              </div>
              <div className="action-buttons">
                <button className="btn btn-dark">장바구니</button>
                <button className="btn btn-secondary">데모신청</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Solutions Section */}
      <section className="business-section">
        <h2>Business</h2>
        <div className="business-grid">
          <Link to="/business/boutique" className="business-card">
            <h3>Studio</h3>
            <p>부티크 프리미엄 소형 스튜디오 운영</p>
            <button className="btn btn-sm">바로가기</button>
          </Link>
          <Link to="/business/studio" className="business-card">
            <h3>Studio</h3>
            <p>개인 스튜디오 운영 프로그램</p>
            <button className="btn btn-sm">바로가기</button>
          </Link>
          <Link to="/business/fitness" className="business-card">
            <h3>Hotel/Resort</h3>
            <p>패키지형 프로그램 운영 제공</p>
            <button className="btn btn-sm">바로가기</button>
          </Link>
          <Link to="/business/medical" className="business-card">
            <h3>Medical/Clinic</h3>
            <p>운동과 치료를 통한 환자 치료 프로토콜</p>
            <button className="btn btn-sm">바로가기</button>
          </Link>
        </div>
      </section>

      {/* Financing Section */}
      <section className="financing-preview">
        <div className="financing-content">
          <h2>월 ₩100,000부터, 0% 무이자 12개월.</h2>
          <p>사전 지각 확인(신용정보 없음)으로 내 조건을 빠르게 확인하세요.</p>
          <div className="financing-buttons">
            <Link to="/financing" className="btn btn-dark">페이먼트 보기</Link>
            <button className="btn btn-outline">정보구니</button>
          </div>
        </div>
      </section>

      {/* Academy & Support Section */}
      <section className="info-section">
        <div className="info-grid">
          <div className="info-card">
            <h3>Academy</h3>
            <p>글로벌 기준의 커리큘럼 CEU 프로바이더 시행, BPM(BodyNox 보기)</p>
            <Link to="/academy" className="btn btn-sm">자세히</Link>
          </div>
          <div className="info-card">
            <h3>Support</h3>
            <p>FixFinder(온상+배경), 시리얼/수출, 부품 관례, 1~3년 영상 가이드</p>
            <Link to="/support" className="btn btn-sm">바로 가기</Link>
          </div>
        </div>
      </section>

      {/* Community Stats Section */}
      <section className="community-section">
        <h2>커뮤니티</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>국내 도입 현황</h3>
            <p className="stat-number">312대</p>
          </div>
          <div className="stat-card">
            <h3>해외 도입 현황</h3>
            <p className="stat-number">148대</p>
          </div>
          <div className="stat-card">
            <h3>진출국</h3>
            <p className="stat-number">US · CA · SG · JP · AU · DE</p>
          </div>
        </div>
      </section>

      {/* Demo & Consultation Section */}
      <section className="consultation-section">
        <h2>데모 & 견적 문의</h2>
        <p>설치, 교육,운영,A/S까지 관련 상담하세요.</p>
        <p>체험, 교육, 구매, 운영, 유통, A/S 까지 한번에 상담하세요</p>
        <div className="cta-buttons">
          <Link to="/contact" className="btn btn-dark">Contact Us</Link>
          <Link to="/contact" className="btn btn-outline">도입 견적</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
