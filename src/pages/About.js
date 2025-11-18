import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  const timeline = [
    {
      period: '2010s',
      title: '필라테스 지도자 경력 & 스튜디오 운영',
      description: ''
    },
    {
      period: '2018-2020',
      title: '공간 제약 문제, 물류 구조 연구',
      description: ''
    },
    {
      period: '2021-2024',
      title: '시제품 15회, 바·리조탈 임채형 개발',
      description: ''
    },
    {
      period: '2025',
      title: 'ELLASTAR 공식 — K-필라테스 표준 제안',
      description: ''
    }
  ];

  const brandValues = [
    {
      title: '5년',
      subtitle: '연구 기간'
    },
    {
      title: '15회',
      subtitle: '시제품'
    },
    {
      title: 'Reformer • Cadillac • GARUDA • Barre • TRX • Yoga • Fitness',
      subtitle: '레퍼토리'
    }
  ];

  const whyEllastar = [
    {
      icon: '🏢',
      title: '공간의 혁명',
      description: '벽에 접어 공간을 확보하고, 한 공간에서 Reformer,Tower, Barre, Suspension, GARUDA, Fitness workout, Yoga 레퍼토리를 자유롭게 전환하도록 설계했습니다.'
    },
    {
      icon: '💰',
      title: 'ROI 증대',
      description: '대형평수 리포머 강사 파견지원 수강생의 만족도를 높이고, 평당 매출을 극대화합니다.'
    },
    {
      icon: '🔧',
      title: '안정과 내구성',
      description: '비상적자결과 등 신뢰할 수 있는 견고성을 자랑합니다.'
    },
    {
      icon: '🌱',
      title: '지속가능성',
      description: '내구성 좋은 유지보수로 오랜 시간 동안 사용 가능합니다.'
    }
  ];

  const features = [
    {
      badge: 'Feature #1',
      title: 'K-필라테스와 글선 혁선에 대한 이야기 (생물 복스트)',
      description: ''
    },
    {
      badge: 'Feature #2',
      title: 'K-필라테스와 글선 혁선에 대한 이야기 (생물 복스트)',
      description: ''
    },
    {
      badge: 'Feature #3',
      title: 'K-필라테스와 글선 혁선에 대한 이야기 (생물 복스트)',
      description: ''
    }
  ];

  const stats = {
    domestic: '312대',
    overseas: '148대',
    countries: 'US · CA · SG · JP · AU · DE'
  };

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-grid">
            <div className="about-hero-content">
              <h1 className="about-hero-title">
                움직임의 표준을 다시 쓰다.
              </h1>
              <p className="about-hero-description">
                ELLASTAR는 20년 필라테스 지도자의 현장 고민에서 출발해, 벽에 세우는
                접이식 다기능 운동기구를 결합한 혁신으로 공간의 제약을 없앴습니다.
                <br /><br />
                한공간에서 <strong>Reformer,Tower, Barre, Suspension, GARUDA,
                Fitness workout, Yoga</strong> 레퍼토리를 자유롭게 전환하도록 설계했습니다.
              </p>

              <div className="about-hero-tags">
                <span className="tag">#K-Pilates</span>
                <span className="tag">#All-in-One</span>
                <span className="tag">#Studio-ROI</span>
              </div>

              <div className="about-hero-actions">
                <Link to="/innovation" className="btn-primary">제품 보기</Link>
                <Link to="/support" className="btn-secondary">Support</Link>
              </div>
            </div>

            <div className="about-hero-image">
              <div className="image-placeholder">
                {/* 이미지 플레이스홀더 */}
                <div className="icon-large">✨</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="brand-story">
        <div className="container">
          <h2 className="section-title">Our Brand Story</h2>

          <div className="brand-values">
            {brandValues.map((value, index) => (
              <div key={index} className="brand-value-card">
                <h3 className="value-title">{value.title}</h3>
                <p className="value-subtitle">{value.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="container">
          <h2 className="section-title">타임라인</h2>

          <div className="timeline">
            {timeline.map((item, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-period">{item.period}</div>
                <div className="timeline-content">
                  <h3 className="timeline-title">{item.title}</h3>
                  {item.description && <p className="timeline-description">{item.description}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why ELLASTAR Section */}
      <section className="why-ellastar">
        <div className="container">
          <h2 className="section-title">왜 ELLASTAR인가?</h2>

          <div className="values-grid">
            {whyEllastar.map((item, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{item.icon}</div>
                <h3 className="value-title">{item.title}</h3>
                <p className="value-description">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="philosophy-cards">
            <div className="philosophy-card">
              <h3>창업자 정신</h3>
              <p>
                현장의 문제를 해결하는 창업마인 문제를 바라보다. 우리는 트레이너운동하며
                원 모든을 관찰에서 설계했습니다. 사람을 향한 운동을 추구하고, 안전과 행사가
                지가 되어야 한다고 믿습니다.
              </p>
              <div className="philosophy-tags">
                <span>Human-centered</span>
                <span>Safety-first</span>
                <span>Operator ROI</span>
                <span>Community</span>
              </div>
            </div>

            <div className="philosophy-card">
              <h3>K-Pilates 비전</h3>
              <p>
                뽀때에서 출발한 필라테스를 한국에서 제시하는 K-필라테스 운동 신선에서
                스튜디오 시스템 제공합니다. 엘라스타는 글로별 필라테스교 공동 판매합니다.
                국내 100대 센터 달성 신장입니다.
              </p>
              <div className="philosophy-tags">
                <span>Global Studio Network</span>
                <span>Open Education</span>
                <span>Standardization</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features & News Section */}
      <section className="features-news">
        <div className="container">
          <div className="section-header">
            <div className="tabs">
              <button className="tab active">인종 & 언저</button>
              <button className="tab">보드 & 미디어</button>
              <button className="tab">커뮤니티</button>
            </div>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <span className="feature-badge">{feature.badge}</span>
                <h3 className="feature-title">{feature.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Section */}
      <section className="partnership-section">
        <div className="container">
          <div className="partnership-card">
            <div className="partnership-icon">🤝</div>
            <h2 className="partnership-title">파트너 프로그램</h2>
            <p className="partnership-description">
              호텔/의료기관/아파트 커뮤니티/시니어타워/임직원 운동시설 파트너를 모집합니다.
              교육/ 창업컨설팅 / 콘텐츠 / 위탁운영을 제공합니다
            </p>
            <div className="partnership-actions">
              <Link to="/contact" className="btn-dark">비즈니스 문의</Link>
              <Link to="/contact" className="btn-outline">교육 문의</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Community Stats Section */}
      <section className="community-stats">
        <div className="container">
          <h2 className="section-title">스튜디오의 다음 3년을 설계하세요.</h2>
          <p className="section-subtitle">
            ELLASTAR는 설치,교육,운영,A/S까지 전 과정을 함께합니다.
          </p>

          {/* <div className="stats-grid">
            <div className="stat-card">
              <h3 className="stat-number">{stats.domestic}</h3>
              <p className="stat-label">국내 도입 현황</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number">{stats.overseas}</h3>
              <p className="stat-label">해외 도입 현황</p>
            </div>
            <div className="stat-card wide">
              <h3 className="stat-number">{stats.countries}</h3>
              <p className="stat-label">진출 국가</p>
            </div>
          </div> */}

          <div className="cta-buttons">
            <Link to="/innovation" className="btn-primary large">제품 구성보기</Link>
            <Link to="/contact" className="btn-outline large">도입견적</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
