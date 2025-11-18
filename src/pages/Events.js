import React, { useState } from 'react';
import './Events.css';

const Events = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');

  // 이벤트 데이터
  const events = [
    {
      id: 1,
      date: '2025년 11월 12일',
      status: 'Upcoming',
      title: 'ELLASTAR Academy — EL-101 Seoul',
      location: 'Seoul, KR - Category: Studio',
      category: 'Academy',
      tags: ['Certification']
    },
    {
      id: 2,
      date: '2025년 11월 30일',
      status: 'Upcoming',
      title: 'North America Webinar — Studio ROI',
      location: 'Online, GLOBAL',
      category: 'ROI',
      tags: ['Financing']
    },
    {
      id: 3,
      date: '2025년 12월 8일',
      status: 'Upcoming',
      title: 'Tokyo Studio Grand Opening',
      location: 'Tokyo, JP - Shibuya',
      category: 'Install',
      tags: ['Showcase']
    },
    {
      id: 4,
      date: '2026년 3월 21일',
      status: 'Upcoming',
      title: 'FIBO Asia Showcase',
      location: 'Singapore, SG - Expo Hall A',
      category: 'Expo',
      tags: ['Demo']
    }
  ];

  // 뉴스 데이터
  const news = [
    {
      id: 1,
      date: '2025년 10월 20일',
      type: 'Blog',
      title: '스튜디오 ROI, 수강생 만족을 동시에 잡는 방법',
      description: '수업 회전율 제어 비율로 통한 수강생을 동반 프레임워크를.',
      tags: ['ROI', 'Business'],
      author: '공유'
    },
    {
      id: 2,
      date: '2025년 10월 15일',
      type: 'Press',
      title: 'ELLASTAR, K-Pilates 표준 선언',
      description: '벽면형 리포머의 클래스 성공 교구 표준과 수업 디자인을 통시 대.',
      tags: ['Launch', 'K-Pilates'],
      author: '공유'
    },
    {
      id: 3,
      date: '2025년 9월 28일',
      type: 'Media',
      title: '[피디어] Fitness Asia Weekly — 제품 리뷰',
      description: '내구성과 실전 유연성에서 업장 보도에는 평.',
      tags: ['Review', 'Media'],
      author: '공유'
    }
  ];

  // Press Kit 데이터
  const pressKits = [
    {
      id: 1,
      title: '로고/브랜드 가이드',
      description: '미디어/파트너를 위한 환산 로고와 다운로드.',
      icon: '🎨'
    },
    {
      id: 2,
      title: '제품 사진/영상',
      description: '미디어/파트너를 위한 환산 에셋 다운로드.',
      icon: '📸'
    },
    {
      id: 3,
      title: '회사 소재/스토리',
      description: '미디어/파트너를 위한 환산 에셋 다운로드.',
      icon: '📄'
    }
  ];

  const filteredEvents = events.filter(event => {
    if (selectedCategory !== 'All' && event.category !== selectedCategory) return false;
    return true;
  });

  const filteredNews = news.filter(item => {
    if (selectedType !== 'All' && item.type !== selectedType) return false;
    return true;
  });

  return (
    <div className="events-page">
      {/* Hero Section */}
      <section className="events-hero">
        <div className="container">
          <h1 className="events-title">Events & News</h1>
          <p className="events-subtitle">
            설치,교육,박람,영상,보도글/블로그/미디어 커버리지를 한 곳에서.
          </p>

          <div className="events-tags">
            <span className="tag">#Calendar</span>
            <span className="tag">#Press</span>
            <span className="tag">#Media</span>
          </div>

          <div className="hero-info-box">
            <h3>📅 예약 스케줄</h3>
            <ul>
              <li>다음 호기 클라이언트 집합 프로그램</li>
              <li>신제품/콘탐트는 먼저정보</li>
              <li>콜로그 답변의 신뢰 클래네칸</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 이벤트 섹션 */}
      <section className="events-section">
        <div className="container">
          <h2 className="section-title">이벤트</h2>

          {/* 필터 */}
          <div className="events-filters">
            <input
              type="text"
              placeholder="검색"
              className="search-input"
            />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              <option value="All">전체</option>
              <option value="Academy">Academy</option>
              <option value="ROI">ROI</option>
              <option value="Install">Install</option>
              <option value="Expo">Expo</option>
            </select>
            <select className="filter-select">
              <option value="All">일자</option>
            </select>
          </div>

          {/* 이벤트 카드 */}
          <div className="events-grid">
            {filteredEvents.map(event => (
              <div key={event.id} className="event-card">
                <div className="event-header">
                  <span className="event-date">{event.date}</span>
                  <span className={`event-status ${event.status.toLowerCase()}`}>
                    {event.status}
                  </span>
                </div>

                <h3 className="event-title">{event.title}</h3>
                <p className="event-location">📍 {event.location}</p>

                <div className="event-tags">
                  <span className={`category-badge ${event.category.toLowerCase()}`}>
                    {event.category}
                  </span>
                  {event.tags.map((tag, idx) => (
                    <span key={idx} className="event-tag">{tag}</span>
                  ))}
                </div>

                <div className="event-actions">
                  <button className="event-btn-primary">등록</button>
                  <button className="event-btn-secondary">자세히</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 뉴스 섹션 */}
      <section className="news-section">
        <div className="container">
          <h2 className="section-title">뉴스</h2>

          {/* 필터 */}
          <div className="news-filters">
            <input
              type="text"
              placeholder="검색"
              className="search-input"
            />
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="filter-select"
            >
              <option value="All">전체</option>
              <option value="Blog">Blog</option>
              <option value="Press">Press</option>
              <option value="Media">Media</option>
            </select>
          </div>

          {/* 뉴스 카드 */}
          <div className="news-grid">
            {filteredNews.map(item => (
              <div key={item.id} className="news-card">
                <div className="news-header">
                  <div className="news-meta">
                    <span className="news-date">📅 {item.date}</span>
                    <span className={`news-type ${item.type.toLowerCase()}`}>
                      {item.type}
                    </span>
                  </div>
                </div>

                <h3 className="news-title">{item.title}</h3>
                <p className="news-description">{item.description}</p>

                <div className="news-footer">
                  <div className="news-tags">
                    {item.tags.map((tag, idx) => (
                      <span key={idx} className="news-tag">{tag}</span>
                    ))}
                  </div>
                  <div className="news-actions">
                    <button className="news-btn-read">읽기</button>
                    <button className="news-btn-share">공유 📤</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Kit 섹션 */}
      <section className="press-kit-section">
        <div className="container">
          <h2 className="section-title">Press Kit</h2>

          <div className="press-kit-grid">
            {pressKits.map(kit => (
              <div key={kit.id} className="press-kit-card">
                <div className="press-kit-icon">{kit.icon}</div>
                <h3 className="press-kit-title">{kit.title}</h3>
                <p className="press-kit-description">{kit.description}</p>
                <button className="press-kit-btn">📥 다운로드</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;
