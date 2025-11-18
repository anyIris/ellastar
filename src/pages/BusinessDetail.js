import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import './BusinessDetail.css';

const BusinessDetail = () => {
  const { businessType } = useParams();
  const [slotCount, setSlotCount] = useState(10);
  const [classPrice, setClassPrice] = useState(33000);
  const [rotationRate, setRotationRate] = useState(0.8);
  const [operatingDays, setOperatingDays] = useState(26);
  const [costPerUnit, setCostPerUnit] = useState(7200000);
  const [initialCost, setInitialCost] = useState(30000000);

  // ROI 계산
  const slotsPerDay = slotCount;
  const dailyRevenue = slotsPerDay * classPrice * rotationRate;
  const monthlyRevenue = dailyRevenue * operatingDays;
  const monthlyProfit = monthlyRevenue - 2745600;
  const netPayback = monthlyProfit;

  const getBusinessContent = () => {
    switch(businessType) {
      case 'boutique':
        return {
          title: '[Boutique] 고급화된 소형 프리미엄 공간',
          subtitle: '글로벌 트렌드로 지속가능한 비즈니스 모델을 확장하세요! 엘라스타는 그 중심에 있습니다.',
          description: 'What is Boutique Studio?',
          intro: '부티크 스튜디오(Boutique Studio)란, 기존의 대형 헬스클럽과는 달리 특정 운동 분야에 집중하고, 고급화된 소규모 수업 환경을 제공하는 프리미엄 운동 공간을 의미합니다.',
          mainTitle: 'ELLASTAR를 활용한 부티크 스튜디오: 차별화된 프리미엄 경험',
          mainContent: '엘라스타(ELLASTAR)는 단순한 필라테스 기구를 넘어, 당신의 부티크 스튜디오에 혁신적인 경쟁력과 차별화된 고객 경험을 선사합니다. 최적화된 멀티 기능을 구현하는 엘라스타 기구로 그룹 수업의 한계를 극복하고, 공간 활용의 효율성을 극대화하세요.',
          benefits: [
            {
              title: '프로그램의 무한 확장성',
              description: '더 이상 단조로운 그룹 수업은 없습니다. 엘라스타는 필라테스 리포머와 타워의 정교한 움직임은 물론, 바(Barre), TRX, 고강도 인터벌 트레이닝(HIIT), 요가, 피트니스 등 다양한 운동 프로그램을 하나의 기구로 모두 구현할 수 있습니다. 고객들에게 폭넓은 선택지와 다채로운 운동 경험을 제공하며 만족도를 극대화하세요.'
            },
            {
              title: '공간 활용의 혁신',
              description: '좁은 공간에서도 최고의 효율을 자랑합니다. 여러 종류의 기구를 배치할 필요 없이 엘라스타 하나로 다양한 운동이 가능하므로, 스튜디오 공간을 더욱 넓고 유연하게 활용할 수 있습니다. 이는 곧 운영 효율성 증대와 직결됩니다.'
            },
            {
              title: '차별화된 고객 경험',
              description: '기존 필라테스 스튜디오와는 확연히 다른 프리미엄 컨셉을 구축할 수 있습니다. 엘라스타의 다기능성은 고객에게 전에 없던 신선하고 흥미로운 운동 경험을 제공하여, 재등록률을 높이고 스튜디오의 브랜드 이미지를 한층 강화합니다.'
            },
            {
              title: '스튜디오 경쟁력 증폭',
              description: '엘라스타는 단순히 기능을 통합한 것을 넘어, 고객의 만족도를 최우선으로 고려한 설계로 당신의 스튜디오가 시장에서 독보적인 위치를 차지하도록 돕습니다. 새로운 운동 트렌드를 선도하고, 고객들에게 \'엘라스타 스튜디오\'만의 특별함을 선사하세요.'
            }
          ],
          conclusion: '엘라스타와 함께라면 당신의 부티크 스튜디오는 단순한 운동 공간을 넘어, 혁신적인 운동 솔루션을 제공하는 프리미엄 플랫폼으로 거듭날 것입니다.'
        };
      case 'studio':
        return {
          title: '[Studio] 같은 20평, 클래스 슬롯 1.8×',
          subtitle: '작아도 편 0m에 가까이, 벽발 벽 Reformer·Bar·Mat 전환. 타임테이블을 유연성으로 회전율을 최대화로 늘립니다.',
          description: 'Studio (Private & Small)',
          intro: '프라이빗 & 소형평수 운영자님, 엘라스타(ELLASTAR)는 제한된 공간에서 최고의 효율성과 무한한 가능성을 발휘하여 당신의 스튜디오를 더욱 빛나게 할 최적의 선택입니다.',
          mainTitle: '엘라스타(ELLASTAR)로 작지만 강한 스튜디오를 만들다',
          mainContent: '작은 규모에서도 최상급의 재활, 교정, 필라테스 운동 및 다채로운 프로그램을 제공하며, 고객 만족도와 수익성을 동시에 높여보세요.',
          benefits: [
            {
              title: '복잡한 기구 준비의 종결, 공간 효율성의 극대화',
              description: '프라이빗 스튜디오는 재활, 교정, 필라테스 등 다양한 운동을 위해 수많은 기구와 소도구를 준비해야 하는 어려움이 있습니다. 엘라스타는 이러한 문제점을 혁신적으로 해결합니다.'
            },
            {
              title: '재활, 교정, 필라테스, 그리고 그 이상의 프로그램 확장',
              description: '엘라스타의 다기능성은 소규모 스튜디오에서도 프리미엄 필라테스부터 재활, 교정 운동, 그리고 최신 트렌드의 복합 운동까지, 제한 없는 프로그램을 제공할 수 있도록 돕습니다.'
            }
          ],
          conclusion: '엘라스타를 통해 당신의 프라이빗 스튜디오를 작지만 강력한, 프리미엄 웰니스 공간으로 완성하세요.'
        };
      case 'fitness':
        return {
          title: '[Fitness] 고급화된 소형 프리미엄 공간',
          subtitle: '엘라스타와 피트니스를 융합하며 증폭된 팀 트레이닝을 만들어보세요',
          description: '엘라스타(ELLASTAR): 피트니스 클럽의 수익성과 회원 만족도를 동시에 높이는 전략적 선택',
          intro: '피트니스 클럽 운영자님, 당신의 클럽에 경쟁 우위와 지속적인 수익 창출 기회를 선사할 엘라스타(ELLASTAR)를 소개합니다. 단순히 운동 기구를 넘어, 개인 및 그룹 수업의 질을 혁신적으로 향상시키고 회원 유지율을 극대화할 수 있는 강력한 솔루션입니다.',
          mainTitle: '엘라스타가 피트니스 클럽에 제공하는 독보적인 가치',
          mainContent: '피트니스 클럽 운영자님, 당신의 클럽에 경쟁 우위와 지속적인 수익 창출 기회를 선사할 엘라스타를 소개합니다.',
          benefits: [
            {
              title: '그룹 수업의 한계를 뛰어넘는 혁신',
              description: '기존 그룹 수업의 단조로움과 프로그램 부재는 회원 이탈의 주요 원인입니다. 엘라스타는 필라테스 리포머 및 타워, Barre, TRX, HIIT, 요가, 피트니스 등 다양한 운동을 하나의 기구에서 구현하여, 강사들이 차별화되고 역동적인 그룹 클래스를 무한히 개발할 수 있도록 돕습니다. 이는 회원들에게 끊임없이 새로운 경험을 제공하여 수업 참여율과 만족도를 압도적으로 높입니다.'
            },
            {
              title: '개인 PT 프로그램의 프리미엄화',
              description: '엘라스타의 최적화된 멀티 기능은 개인 트레이닝의 수준을 한 단계 끌어올립니다. 한정된 공간에서 다양한 운동 도구를 배치할 필요 없이, 엘라스타 하나로 개인의 목표와 신체 상태에 최적화된 맞춤형 필라테스, 재활, 근력 강화 등 복합적인 PT 프로그램을 제공할 수 있습니다. 이는 개인 PT의 단가를 높이고, 강사의 전문성을 부각시켜 클럽의 프리미엄 이미지를 강화합니다.'
            },
            {
              title: '공간 효율성 및 수익성 극대화',
              description: '여러 운동 기구를 대체할 수 있는 엘라스타의 다기능성은 클럽 공간을 더욱 효율적으로 활용하게 합니다. 적은 면적에서도 다양한 프로그램을 운영할 수 있어 단위 면적당 수익률을 극대화하며, 이는 곧 클럽의 운영 효율성과 매출 증대로 이어집니다.'
            },
            {
              title: '회원 유치 및 유지율 향상',
              description: '엘라스타를 도입하는 것은 단순한 기구 구매를 넘어, 클럽의 차별화된 경쟁력을 확보하는 것입니다. 혁신적인 기구와 그를 통한 다채로운 프로그램은 신규 회원을 유치하고, 만족도 높은 운동 경험은 기존 회원의 장기적인 유지를 돕습니다. 엘라스타는 당신의 클럽을 트렌드를 선도하는 프리미엄 피트니스 공간으로 격상시킬 것입니다.'
            }
          ],
          conclusion: '엘라스타와 함께라면 당신의 피트니스 클럽은 더 이상 평범한 운동 공간이 아닙니다. 회원의 운동 경험을 혁신하고, 클럽의 수익성을 비약적으로 성장시킬 엘라스타의 힘을 직접 경험하십시오.'
        };
      case 'medical':
        return {
          title: '[Medical] 전동 제어로 프로토콜 재현성',
          subtitle: '안전·위생 실적의 재활은 꼼도 제어로 재활 모델에 최적화. 단계별 프로토콜을 운영에 맞은 프로의 콘텐츠 제공.',
          description: '메디컬 센터를 위한 최적의 재활 및 교정 솔루션',
          intro: '엘라스타는 단순히 필라테스 기구를 넘어, 근골격계 통증, 체형 불균형, 재활 운동 등 환자들의 다양한 니즈에 완벽하게 부응하는 프리미엄 솔루션입니다. 당신의 클리닉 센터에 엘라스타 기구를 도입함으로써, 환자들에게 최고 수준의 맞춤형 케어를 제공하고 치료 효과를 극대화할 수 있습니다.',
          mainTitle: '엘라스타가 메디컬 센터에 제공하는 특별한 가치',
          mainContent: '엘라스타는 환자의 빠른 회복과 근본적인 문제 해결을 돕는 가장 진보된 운동 치료 파트너입니다.',
          benefits: [
            {
              title: '정교한 맞춤형 재활 솔루션',
              description: '엘라스타는 필라테스 리포머, 타워의 섬세하고 정교한 움직임을 기본으로 합니다. 이는 환자의 상태에 맞춰 미세한 강도 조절과 정확한 동작 유도를 가능하게 하여, 근골격계 통증 완화, 관절 가동성 증진, 근력 강화 등 재활 운동의 핵심 목표를 효과적으로 달성하도록 돕습니다.'
            },
            {
              title: '체형 교정 및 기능 회복 극대화',
              description: '엘라스타의 다기능성은 단순히 근육을 강화하는 것을 넘어, 신체의 불균형을 해소하고 올바른 자세를 습득하도록 지원합니다. 체형 교정을 위한 섬세한 접근이 가능하며, 신체 기능 회복을 위한 포괄적인 운동 프로그램을 제공하여 환자들의 삶의 질을 향상시킵니다.'
            },
            {
              title: '광범위한 운동 적용성',
              description: '필라테스뿐만 아니라 바(Barre), TRX, 요가, 맨몸 운동 등 다양한 운동 모드를 하나의 기구에서 구현할 수 있습니다. 이는 다양한 환자군과 재활 단계에 맞춰 맞춤형 프로그램을 유연하게 적용할 수 있게 하여, 치료의 효과와 환자 만족도를 동시에 높입니다.'
            },
            {
              title: '공간 효율성 및 전문성 강화',
              description: '여러 종류의 특수 재활 기구를 대체할 수 있는 엘라스타의 멀티 기능성은 클리닉 공간을 효율적으로 활용하게 합니다. 동시에, 최첨단 기술과 인체공학적 설계가 결합된 프리미엄 기구는 당신의 클리닉 센터에 높은 전문성과 신뢰도를 더해줄 것입니다.'
            }
          ],
          conclusion: '엘라스타는 환자의 빠른 회복과 근본적인 문제 해결을 돕는 가장 진보된 운동 치료 파트너입니다. 지금 바로 엘라스타를 도입하여 당신의 클리닉 센터를 차별화된 재활 및 교정 전문 센터로 한 단계 도약시키십시오.'
        };
      default:
        return {
          title: businessType,
          subtitle: '비즈니스 솔루션',
          description: '',
          intro: '',
          mainTitle: '',
          mainContent: '',
          benefits: [],
          conclusion: ''
        };
    }
  };

  const content = getBusinessContent();

  const scrollToROI = (e) => {
    e.preventDefault();
    const roiSection = document.querySelector('.roi-section');
    if (roiSection) {
      roiSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="business-detail-page">
      {/* Hero Section */}
      <section className="business-hero">
        <div className="hero-badge">이모지</div>
        <h1>{content.title}</h1>
        <p>{content.subtitle}</p>
        <div className="hero-actions">
          <button onClick={scrollToROI} className="btn btn-primary">ROI 계산하기</button>
          <Link to="/contact" className="btn btn-secondary">도입 상담</Link>
          <Link to="/support" className="btn btn-outline">사례 보기</Link>
        </div>
      </section>

      {/* Description Section */}
      <section className="description-section">
        <h2>{content.description}</h2>
        <p className="intro-text">{content.intro}</p>
      </section>

      {/* Main Content Section */}
      <section className="main-content-section">
        <h2>{content.mainTitle}</h2>
        <p className="main-description">{content.mainContent}</p>

        <h3>엘라스타가 당신의 스튜디오에 선사하는 가치:</h3>
        <div className="benefits-list">
          {content.benefits.map((benefit, index) => (
            <div key={index} className="benefit-item">
              <h4>• {benefit.title}</h4>
              <p>{benefit.description}</p>
            </div>
          ))}
        </div>

        <p className="conclusion">{content.conclusion}</p>
      </section>

      {/* Operating Scenario Section */}
      <section className="scenario-section">
        <h2>운영 시나리오</h2>
        <div className="scenario-content">
          <div className="timetable">
            <h3>운영시나리오 (예시 타임테이블)</h3>
            <div className="schedule-grid">
              <div className="schedule-item">06:30 Power Pilates (60')</div>
              <div className="schedule-item">07:40 바 클래스 (40')</div>
              <div className="schedule-item">09:00 매트 (50')</div>
              <div className="schedule-item">18:00 리조팅 인터벌 (45')</div>
              <div className="schedule-item">19:00 바 + 매트 서킷 (40')</div>
            </div>
          </div>

          <div className="scenario-visual">
            <h3>운영시나리오 (예시 타임테이블)</h3>
            <div className="schedule-cards">
              <div className="time-card">06:30 Power Pilates</div>
              <div className="time-card">07:30 Total Pilates (Reformer + Barre)</div>
              <div className="time-card">08:30 Barre + Cardio</div>
              <div className="time-card">10:30 Circuit Pilates</div>
              <div className="time-card">11:30 BLAST</div>
              <div className="time-card">19:30 Functional Pilates</div>
            </div>
          </div>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section className="roi-section">
        <h2>ROI 계산기</h2>
        <p>입력 값을 조정해 드실 후 **월 매출 변화**와 **수익률(ROI)**를 확인하세요.</p>

        <div className="roi-calculator">
          <div className="calculator-inputs">
            <div className="input-group">
              <label>
                <span>평 운영시간(슬)</span>
                <div className="slider-container">
                  <input
                    type="range"
                    min="10"
                    max="50"
                    value={slotCount}
                    onChange={(e) => setSlotCount(Number(e.target.value))}
                  />
                  <span className="value">{slotCount}</span>
                </div>
              </label>
            </div>

            <div className="input-group">
              <label>
                <span>수업 참여(명)</span>
                <div className="slider-container">
                  <input
                    type="range"
                    min="10000"
                    max="50000"
                    step="1000"
                    value={classPrice}
                    onChange={(e) => setClassPrice(Number(e.target.value))}
                  />
                  <span className="value">₩{classPrice.toLocaleString()}</span>
                </div>
              </label>
            </div>

            <div className="input-group">
              <label>
                <span>1일 회전율(0~1)</span>
                <div className="slider-container">
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={rotationRate}
                    onChange={(e) => setRotationRate(Number(e.target.value))}
                  />
                  <span className="value">{rotationRate.toFixed(1)}</span>
                </div>
              </label>
            </div>

            <div className="input-group">
              <label>
                <span>월 영업일(일)</span>
                <div className="slider-container">
                  <input
                    type="range"
                    min="20"
                    max="30"
                    value={operatingDays}
                    onChange={(e) => setOperatingDays(Number(e.target.value))}
                  />
                  <span className="value">{operatingDays}</span>
                </div>
              </label>
            </div>

            <div className="input-group">
              <label>
                <span>기구비(원)</span>
                <div className="slider-container">
                  <input
                    type="range"
                    min="2000000"
                    max="10000000"
                    step="100000"
                    value={costPerUnit}
                    onChange={(e) => setCostPerUnit(Number(e.target.value))}
                  />
                  <span className="value">₩{costPerUnit.toLocaleString()}</span>
                </div>
              </label>
            </div>

            <div className="input-group">
              <label>
                <span>월 수익 고정비(원)</span>
                <div className="slider-container">
                  <input
                    type="range"
                    min="10000000"
                    max="50000000"
                    step="1000000"
                    value={initialCost}
                    onChange={(e) => setInitialCost(Number(e.target.value))}
                  />
                  <span className="value">₩{initialCost.toLocaleString()}</span>
                </div>
              </label>
            </div>
          </div>

          <div className="calculator-results">
            <div className="result-card">
              <h4>Slots / day</h4>
              <p className="result-value">{slotCount} → {slotCount}</p>
            </div>

            <div className="result-card highlight">
              <h4>Monthly Revenue</h4>
              <p className="result-value">₩{Math.floor(monthlyRevenue / 10000) * 10000} → ₩{monthlyRevenue.toLocaleString()}</p>
              <p className="result-diff">(Δ ₩{Math.floor(monthlyProfit).toLocaleString()})</p>
            </div>

            <div className="result-card">
              <h4>Net & Payback</h4>
              <p className="result-value">-₩{Math.abs(netPayback).toLocaleString()} /—</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>도입 상담</h2>
          <p>설치, 교육, 운영, A/S까지 한번에 상담하세요</p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-dark">Contact Us</Link>
            <Link to="/contact" className="btn btn-outline">도입 견적</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BusinessDetail;
