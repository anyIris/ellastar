import React, { useState } from 'react';
import './ContactUs.css';
import { inquiryTypes, inquiryTemplates } from '../constants/contactConstants';

const ContactUs = () => {
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: '',
    message: ''
  });

  // 설치 사례 데이터
  const installations = [
    {
      id: 1,
      city: 'Seoul',
      country: 'KR',
      type: 'Studio',
      date: '2025년 3월',
      image: null
    },
    {
      id: 2,
      city: 'Busan',
      country: 'KR',
      type: 'Hotel',
      date: '2025년 10월',
      image: null
    },
    {
      id: 3,
      city: 'Tokyo',
      country: 'JP',
      type: 'Studio',
      date: '2025년 12월',
      image: null
    },
    {
      id: 4,
      city: 'Singapore',
      country: 'SG',
      type: 'Clinic',
      date: '2026년 3월',
      image: null
    },
    {
      id: 5,
      city: 'Los Angeles',
      country: 'US',
      type: 'Studio',
      date: '2025년 10월',
      image: null
    }
  ];

  // 이벤트 데이터
  const events = [
    {
      id: 1,
      title: 'ELLASTAR Academy — EL-101',
      date: '2025년 11월 12일',
      location: 'Seoul, KR',
      category: 'Academy',
      status: 'Upcoming'
    },
    {
      id: 2,
      title: 'Tokyo Studio Grand Opening',
      date: '2025년 12월 8일',
      location: 'Tokyo, JP',
      category: 'Install',
      status: 'Upcoming'
    },
    {
      id: 3,
      title: 'FIBO Asia Showcase',
      date: '2026년 3월 21일',
      location: 'Singapore, SG',
      category: 'Expo',
      status: 'Upcoming'
    }
  ];

  // 커뮤니티 피드
  const communityFeeds = [
    {
      id: 1,
      category: 'Install',
      title: 'Seoul Studio 5호점 오픈',
      description: 'ELLASTAR 6대를 도입한 신규 스튜디오가 강남에 오픈했습니다.',
      date: '2일 전'
    },
    {
      id: 2,
      category: 'Export',
      title: 'DHL 해외 출발',
      description: '미국 서부로 향하는 상품은 주문 10대가 출발했습니다.',
      date: '5일 전'
    },
    {
      id: 3,
      category: 'Academy',
      title: 'EL-101 수료식',
      description: '이번 코호의 24명이 인증을 취득했습니다.',
      date: '1주 전'
    }
  ];

  const countries = ['All', 'KR', 'JP', 'SG', 'US'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // 문의 유형이 변경되면 해당 템플릿을 메시지에 자동 입력
    if (name === 'inquiryType' && value) {
      setFormData(prev => ({
        ...prev,
        [name]: value,
        message: inquiryTemplates[value] || ''
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // 실제 제출 로직 구현
  };

  const filteredInstallations = selectedCountry === 'All'
    ? installations
    : installations.filter(inst => inst.country === selectedCountry);

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1 className="contact-title">Contact & Community</h1>
          <p className="contact-subtitle">
            문의는 빠르고, 대마다 투명하며, 파다수를러디어 커뮤니티를 통 높인
            하세요.
          </p>

          <div className="contact-tags">
            <span>#Real-Response</span>
            <span>#Transparent-Metrics</span>
            <span>#Global-Community</span>
          </div>
        </div>
      </section>

      {/* Installation Cases Section */}
      <section className="installation-cases">
        <div className="container">
          <h2 className="section-title">설치 사례</h2>

          {/* Country Filter */}
          <div className="country-filter">
            {countries.map(country => (
              <button
                key={country}
                className={`filter-btn ${selectedCountry === country ? 'active' : ''}`}
                onClick={() => setSelectedCountry(country)}
              >
                {country}
              </button>
            ))}
          </div>

          {/* Installation Grid */}
          <div className="installations-grid">
            {filteredInstallations.map(installation => (
              <div key={installation.id} className="installation-card">
                <div className="installation-image">
                  <div className="image-placeholder">
                    📍
                  </div>
                </div>
                <div className="installation-info">
                  <h3 className="installation-city">{installation.city}, {installation.country}</h3>
                  <p className="installation-type">{installation.type} · {installation.date}</p>
                  <button className="view-details-btn">갤러의 자료</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calendar Section */}
      <section className="calendar-section">
        <div className="container">
          <h2 className="section-title">캘린더: 설치/교육/박람회</h2>

          <div className="events-list">
            <table className="events-table">
              <thead>
                <tr>
                  <th>이벤트</th>
                  <th>날짜</th>
                  <th>도시</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {events.map(event => (
                  <tr key={event.id}>
                    <td>
                      <div className="event-title-cell">
                        <span className={`event-badge ${event.category.toLowerCase()}`}>
                          {event.category}
                        </span>
                        <span className="event-title">{event.title}</span>
                      </div>
                    </td>
                    <td>{event.date}</td>
                    <td>{event.location}</td>
                    <td>
                      <button className="event-btn">자세히</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Community Feed Section */}
      <section className="community-feed">
        <div className="container">
          <h2 className="section-title">커뮤니티 피드</h2>

          <div className="feed-tabs">
            <button className="feed-tab active">Install</button>
            <button className="feed-tab">Export</button>
            <button className="feed-tab">Academy</button>
          </div>

          <div className="feed-cards">
            {communityFeeds.map(feed => (
              <div key={feed.id} className="feed-card">
                <span className={`feed-category ${feed.category.toLowerCase()}`}>
                  {feed.category}
                </span>
                <h3 className="feed-title">{feed.title}</h3>
                <p className="feed-description">{feed.description}</p>
                <span className="feed-date">{feed.date}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <div className="container">
          <div className="contact-grid">
            {/* Left Side - Form */}
            <div className="form-container">
              <h2 className="form-title">Contact Us</h2>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">이름</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="홍길동"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">이메일</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="inquiryType">문의 유형</label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">문의 유형을 선택해주세요</option>
                    {inquiryTypes.map((type, index) => (
                      <option key={index} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">메시지</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="문의 유형을 선택하시면 템플릿이 자동으로 입력됩니다."
                    rows="12"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="file-upload-label">
                    + 사진 및 영상 첨부
                    <input type="file" accept="image/*,video/*" multiple hidden />
                  </label>
                </div>

                <button type="submit" className="submit-btn">
                  보내기 ✈
                </button>

                <p className="form-note">
                  개인정보 수집·이용에 동의합니다.
                </p>
              </form>
            </div>

            {/* Right Side - Contact Info */}
            <div className="contact-info-container">
              <div className="contact-info-card">
                <h3>본사</h3>
                <p>서울 강남구 (정확 주소 추후 기입)</p>

                <h3>전화</h3>
                <p>+82-2-000-0000</p>

                <h3>이메일</h3>
                <p>hello@ellastar.com</p>

                <h3>글로별 채널</h3>
                <div className="global-channels">
                  <button className="channel-btn kakaotalk">KakaoTalk 상담</button>
                  <button className="channel-btn whatsapp">WhatsApp</button>
                  <button className="channel-btn wechat">WeChat</button>
                </div>

                <div className="contact-info-divider"></div>

                <h3>데모 체험 & 견적</h3>
                <p className="demo-info">
                  서울파이낸스센터 B1에서 체험신청 후 방문해주세요. 견적은 온라인
                  미팅으로도 가능합니다.
                </p>
                <button className="demo-btn">데모 예약</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
