import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Support.css';

const Support = () => {
  const { t } = useTranslation();
  const [activeEquipment, setActiveEquipment] = useState('ELLASTAR');
  const [activeTab, setActiveTab] = useState('videos');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // 운동 영상 더미 데이터
  const videos = [
    {
      id: 1,
      title: '벽 브릿지 실력 — 10초 컷',
      category: '입문 · 2분 · 초급',
      date: '2025-10-15',
      tags: ['#리포머', '#초급'],
      equipment: 'ELLASTAR'
    },
    {
      id: 2,
      title: '코덕 분동 & 슈바이더 협력',
      category: '중급 · 3분 · 중상',
      date: '2025-10-12',
      tags: ['#코덕', '#중급'],
      equipment: 'ELLASTAR'
    },
    {
      id: 3,
      title: '비상 앞지& 주축 분헌',
      category: '심자 · 1분 · 초상',
      date: '2025-10-10',
      tags: ['#비상', '#불헌'],
      equipment: 'ELLASTAR'
    },
    {
      id: 4,
      title: '구긴 물소 우비(강도)',
      category: '칫소 · 1분 · 초상',
      date: '2025-10-20',
      tags: ['#물소', '#우긴'],
      equipment: 'ELLASTAR'
    },
    {
      id: 5,
      title: '보응 정핵 & RMA 점하',
      category: '디오도크 · 0분 · 초상',
      date: '2025-10-01',
      tags: ['#분응', '#RMA'],
      equipment: 'ELLASTAR'
    },
    {
      id: 6,
      title: '파인 스리 — 90초 배길',
      category: '트래클공소 · 2분 · 초상',
      date: '2025-10-22',
      tags: ['#스응', '#불핵'],
      equipment: 'ELLASTAR'
    }
  ];

  // 부품 더미 데이터
  const parts = [
    { sku: 'PR-RAIL-001', name: '슬라이더 레일 키트', stock: 12, price: 180000 },
    { sku: 'PR-COVER-002', name: '상판 커버 세트', stock: 4, price: 90000 },
    { sku: 'PR-LUBE-003', name: '관절 문헌제(200ml)', stock: 120, price: 12000 }
  ];

  // 다운로드 파일 더미 데이터
  const downloads = [
    { name: '브로셔(ko)', size: '3.2MB', type: 'PDF' },
    { name: '설치 가이드(pdf)', size: '1.1MB', type: 'PDF' },
    { name: '안전 지침(ko)', size: '0.6MB', type: 'PDF' }
  ];

  const equipmentTypes = ['ELLASTAR', 'GARUDA', 'T2 ISO', 'ETC'];
  const tabs = [
    { id: 'videos', label: t('support.tabs.videos') },
    { id: 'guides', label: t('support.tabs.guides') },
    { id: 'warranty', label: t('support.tabs.warranty') },
    { id: 'parts', label: t('support.tabs.parts') },
    { id: 'downloads', label: t('support.tabs.downloads') },
    { id: 'live', label: t('support.tabs.live') }
  ];

  return (
    <div className="support-page">
      {/* Hero Section */}
      <section className="support-hero">
        <div className="container">
          <h1 className="support-title">
            ELLASTAR Lab —<br />
            Support
          </h1>
          <p className="support-subtitle">
            {t('support.heroSubtitle')}
          </p>

          {/* Search Bar */}
          <div className="search-bar-container">
            <div className="search-bar">
              <select
                className="search-category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="all">{t('support.searchCategory')}</option>
                <option value="product">제품</option>
                <option value="guide">가이드</option>
                <option value="parts">부품</option>
              </select>
              <input
                type="text"
                placeholder={t('support.searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <button className="search-button">{t('support.search')}</button>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment Type Selector */}
      <section className="equipment-selector">
        <div className="container">
          <div className="equipment-tabs">
            {equipmentTypes.map(equipment => (
              <button
                key={equipment}
                className={`equipment-tab ${activeEquipment === equipment ? 'active' : ''}`}
                onClick={() => setActiveEquipment(equipment)}
              >
                {equipment}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content Tabs */}
      <section className="content-tabs-section">
        <div className="container">
          <div className="content-tabs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`content-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="tab-content">
            {/* Videos Tab */}
            {activeTab === 'videos' && (
              <div className="videos-grid">
                {videos.filter(v => v.equipment === activeEquipment).map(video => (
                  <div key={video.id} className="video-card">
                    <div className="video-thumbnail">
                      <div className="play-icon">▶</div>
                    </div>
                    <div className="video-info">
                      <h3 className="video-title">{video.title}</h3>
                      <p className="video-meta">{video.category} · {t('support.uploaded')} {video.date}</p>
                      <div className="video-tags">
                        {video.tags.map(tag => (
                          <span key={tag} className="tag">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Guides Tab */}
            {activeTab === 'guides' && (
              <div className="guides-content">
                <h2>{t('support.guidesTitle')}</h2>
                <p>{t('support.guidesDescription')}</p>
              </div>
            )}

            {/* Warranty Tab */}
            {activeTab === 'warranty' && (
              <div className="warranty-content">
                <h2>{t('support.warrantyTitle')}</h2>
                <p className="warranty-subtitle">{t('support.warrantySubtitle')}</p>

                <div className="warranty-section">
                  <div className="serial-input-group">
                    <input
                      type="text"
                      placeholder={t('support.serialPlaceholder')}
                      className="serial-input"
                    />
                    <button className="verify-button">{t('support.verify')}</button>
                  </div>

                  <div className="warranty-actions">
                    <button className="upload-button">
                      {t('support.uploadWarranty')}
                    </button>
                    <button className="download-button">
                      {t('support.downloadWarranty')}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Parts Tab */}
            {activeTab === 'parts' && (
              <div className="parts-content">
                <h2>{t('support.partsTitle')}</h2>

                <div className="parts-search">
                  <input
                    type="text"
                    placeholder={t('support.searchBySKU')}
                    className="sku-search"
                  />
                  <button className="search-button">{t('support.search')}</button>
                </div>

                <table className="parts-table">
                  <thead>
                    <tr>
                      <th>SKU</th>
                      <th>{t('support.partsName')}</th>
                      <th>{t('support.stock')}</th>
                      <th>{t('support.price')}</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {parts.map(part => (
                      <tr key={part.sku}>
                        <td>{part.sku}</td>
                        <td>{part.name}</td>
                        <td>{part.stock}</td>
                        <td>₩{part.price.toLocaleString()}</td>
                        <td>
                          <button className="order-button">{t('support.order')}</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Downloads Tab */}
            {activeTab === 'downloads' && (
              <div className="downloads-content">
                <h2>{t('support.downloadsTitle')}</h2>

                <div className="downloads-grid">
                  {downloads.map((file, index) => (
                    <div key={index} className="download-card">
                      <div className="download-icon">📄</div>
                      <div className="download-info">
                        <h3>{file.name}</h3>
                        <p>{file.size}</p>
                      </div>
                      <button className="download-btn">{t('support.download')}</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Live Support Tab */}
            {activeTab === 'live' && (
              <div className="live-support-content">
                <h2>{t('support.liveTitle')}</h2>
                <p className="live-subtitle">{t('support.liveSubtitle')}</p>

                <div className="support-hours">
                  <p>{t('support.liveHours')}</p>
                </div>

                <button className="live-chat-button">
                  {t('support.startChat')}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Support;
