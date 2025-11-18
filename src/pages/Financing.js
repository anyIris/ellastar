import React, { useState } from 'react';
import './Financing.css';

const Financing = () => {
  // 할부 계산기 상태
  const [installmentCalc, setInstallmentCalc] = useState({
    amount: 3900000,
    downPayment: 0,
    months: 12,
    apr: 0.00
  });

  // B2B 리스 계산기 상태
  const [leaseCalc, setLeaseCalc] = useState({
    amount: 3900000,
    quantity: 4,
    months: 36,
    apr: 5.90,
    residualRate: 10.0,
    method: '리스(OPEX)'
  });

  // 할부 옵션
  const installmentOptions = [
    { months: 3, rate: 0, label: '3개월 무이자' },
    { months: 6, rate: 0, label: '6개월 무이자' },
    { months: 12, rate: 0, label: '12개월 무이자' },
    { months: 24, rate: 4.99, label: '24개월 4.99%' },
    { months: 36, rate: 4.99, label: '36개월 4.99%' }
  ];

  // 할부 계산
  const calculateInstallment = () => {
    const principal = installmentCalc.amount - installmentCalc.downPayment;
    const monthlyRate = installmentCalc.apr / 100 / 12;

    let monthlyPayment;
    if (installmentCalc.apr === 0) {
      monthlyPayment = principal / installmentCalc.months;
    } else {
      monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, installmentCalc.months)) /
                       (Math.pow(1 + monthlyRate, installmentCalc.months) - 1);
    }

    const totalPayment = monthlyPayment * installmentCalc.months + installmentCalc.downPayment;

    return {
      monthly: Math.round(monthlyPayment),
      total: Math.round(totalPayment),
      principal: principal
    };
  };

  // B2B 리스 계산
  const calculateLease = () => {
    const totalAmount = leaseCalc.amount * leaseCalc.quantity;
    const monthlyRate = leaseCalc.apr / 100 / 12;
    const residualValue = totalAmount * (leaseCalc.residualRate / 100);
    const depreciableAmount = totalAmount - residualValue;

    let monthlyPayment;
    if (leaseCalc.apr === 0) {
      monthlyPayment = depreciableAmount / leaseCalc.months;
    } else {
      monthlyPayment = depreciableAmount * (monthlyRate * Math.pow(1 + monthlyRate, leaseCalc.months)) /
                       (Math.pow(1 + monthlyRate, leaseCalc.months) - 1);
    }

    const totalPayment = monthlyPayment * leaseCalc.months + residualValue;

    return {
      totalEquipment: totalAmount,
      monthly: Math.round(monthlyPayment),
      total: Math.round(totalPayment),
      residual: Math.round(residualValue)
    };
  };

  const installmentResult = calculateInstallment();
  const leaseResult = calculateLease();

  return (
    <div className="financing-page">
      {/* Hero Section */}
      <section className="financing-hero">
        <div className="container">
          <h1 className="financing-title">Financing</h1>
          <p className="financing-subtitle">
            월 납부액을 먼저 보이주는 투명한 금융 옵션. 0% 무이자(최대 12개월) 또는
            고객과의 장기 중 선택하세요.
          </p>

          <div className="financing-badges">
            <span className="badge">#Transparent</span>
            <span className="badge">#No Hidden Fees</span>
            <span className="badge">#Pre-Qualification</span>
          </div>

          <div className="hero-info-box">
            <h3>💡 주요 포인트</h3>
            <ul>
              <li>월 납부액을 납부액이 국내 제안</li>
              <li>0% 무이자(3/6/12개월) 또는 4.99% 고정(24/36개월)</li>
              <li>사전 자격 확인(신용등급 영향 없음)</li>
            </ul>
          </div>

          <div className="hero-actions">
            <button className="btn-primary">개인 할부</button>
            <button className="btn-secondary">B2B 리스/구매</button>
          </div>
        </div>
      </section>

      {/* 개인 할부 섹션 */}
      <section className="installment-section">
        <div className="container">
          <h2 className="section-title">개인 할부 (Installments)</h2>

          {/* 할부 옵션 */}
          <div className="installment-options">
            {installmentOptions.map((option, index) => (
              <div key={index} className="option-card">
                <h3>{option.label}</h3>
                <p>신용등급 필요 · 빠른 심사(2~7 개월)</p>
              </div>
            ))}
          </div>

          {/* 할부 계산기 */}
          <div className="calculator-card">
            <h3 className="calculator-title">💳 할부 계산기</h3>

            <div className="calculator-form">
              <div className="form-row">
                <div className="form-group">
                  <label>금액(₩)</label>
                  <input
                    type="number"
                    value={installmentCalc.amount}
                    onChange={(e) => setInstallmentCalc({...installmentCalc, amount: Number(e.target.value)})}
                    className="calc-input"
                  />
                </div>

                <div className="form-group">
                  <label>선금액</label>
                  <input
                    type="number"
                    value={installmentCalc.downPayment}
                    onChange={(e) => setInstallmentCalc({...installmentCalc, downPayment: Number(e.target.value)})}
                    className="calc-input"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>기간(개월)</label>
                  <select
                    value={installmentCalc.months}
                    onChange={(e) => {
                      const months = Number(e.target.value);
                      const option = installmentOptions.find(opt => opt.months === months);
                      setInstallmentCalc({
                        ...installmentCalc,
                        months: months,
                        apr: option ? option.rate : 0
                      });
                    }}
                    className="calc-select"
                  >
                    {installmentOptions.map(option => (
                      <option key={option.months} value={option.months}>
                        {option.months}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>연 이자율(APR)</label>
                  <select
                    value={installmentCalc.apr}
                    onChange={(e) => setInstallmentCalc({...installmentCalc, apr: Number(e.target.value)})}
                    className="calc-select"
                  >
                    <option value="0.00">0.00%</option>
                    <option value="4.99">4.99%</option>
                  </select>
                </div>
              </div>

              <div className="calculator-results">
                <div className="result-item">
                  <span className="result-label">원금</span>
                  <span className="result-value">₩{installmentCalc.amount.toLocaleString()}</span>
                </div>
                <div className="result-item">
                  <span className="result-label">월 납부액</span>
                  <span className="result-value">₩{installmentResult.monthly.toLocaleString()}</span>
                </div>
                <div className="result-item">
                  <span className="result-label">총 납부액</span>
                  <span className="result-value">₩{installmentResult.total.toLocaleString()}</span>
                </div>
                <div className="result-item">
                  <span className="result-label">총 이자</span>
                  <span className="result-value">₩0</span>
                </div>
              </div>

              <div className="calculator-tabs">
                <button className="tab-btn active">3개월 무이자</button>
                <button className="tab-btn">6개월 무이자</button>
                <button className="tab-btn">12개월 무이자</button>
                <button className="tab-btn">24개월 4.99%</button>
                <button className="tab-btn">36개월 4.99%</button>
                <button className="tab-btn">KRW</button>
              </div>

              <div className="calculator-note">
                <p>ℹ️ 예시: 제품/서비스별 약정. 신용 심사에 따라 금리가 다를 수 있습니다. 최신값 ≥ 수수료 없이 조기상환.</p>
              </div>

              <div className="calculator-actions">
                <button className="calc-btn-primary">사전자격(신용영향없음)</button>
                <button className="calc-btn-secondary">장바구니로</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B2B 리스/구매 섹션 */}
      <section className="b2b-section">
        <div className="container">
          <h2 className="section-title">B2B — 리스/구매 옵션</h2>

          <div className="b2b-options">
            <div className="b2b-option-card">
              <h3>운영비(OPEX) 리스</h3>
              <p>핸드폴 활용률 · 감세연 신세</p>
            </div>
            <div className="b2b-option-card">
              <h3>자본지출(CapEx) 구매</h3>
              <p>자산 인식 · 감각약점 신세</p>
            </div>
            <div className="b2b-option-card">
              <h3>론칼</h3>
              <p>한눈 파속 ≥ 빠른 심리 검정</p>
            </div>
          </div>

          {/* B2B 계산기 */}
          <div className="calculator-card b2b-calculator">
            <h3 className="calculator-title">🏢 B2B — 리스 vs 구매</h3>

            <div className="calculator-form">
              <div className="form-row">
                <div className="form-group">
                  <label>금액/ 단가</label>
                  <input
                    type="number"
                    value={leaseCalc.amount}
                    onChange={(e) => setLeaseCalc({...leaseCalc, amount: Number(e.target.value)})}
                    className="calc-input"
                  />
                </div>

                <div className="form-group">
                  <label>수량</label>
                  <input
                    type="number"
                    value={leaseCalc.quantity}
                    onChange={(e) => setLeaseCalc({...leaseCalc, quantity: Number(e.target.value)})}
                    className="calc-input"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>기간(개월)</label>
                  <select
                    value={leaseCalc.months}
                    onChange={(e) => setLeaseCalc({...leaseCalc, months: Number(e.target.value)})}
                    className="calc-select"
                  >
                    <option value="36">36</option>
                    <option value="48">48</option>
                    <option value="60">60</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>잔존가(리스)</label>
                  <select
                    value={leaseCalc.residualRate}
                    onChange={(e) => setLeaseCalc({...leaseCalc, residualRate: Number(e.target.value)})}
                    className="calc-select"
                  >
                    <option value="10.0">10.0%</option>
                    <option value="15.0">15.0%</option>
                    <option value="20.0">20.0%</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group full-width">
                  <label>방식</label>
                  <select
                    value={leaseCalc.method}
                    onChange={(e) => setLeaseCalc({...leaseCalc, method: e.target.value})}
                    className="calc-select"
                  >
                    <option value="리스(OPEX)">리스(OPEX)</option>
                    <option value="자본지출(CapEx)">자본지출(CapEx)</option>
                    <option value="론칼">론칼</option>
                  </select>
                </div>
              </div>

              <div className="calculator-results">
                <div className="result-item">
                  <span className="result-label">총 장비가</span>
                  <span className="result-value">₩{leaseResult.totalEquipment.toLocaleString()}</span>
                </div>
                <div className="result-item">
                  <span className="result-label">월 납부액</span>
                  <span className="result-value">₩{leaseResult.monthly.toLocaleString()}</span>
                </div>
                <div className="result-item">
                  <span className="result-label">총 납부액</span>
                  <span className="result-value">₩{leaseResult.total.toLocaleString()}</span>
                </div>
                <div className="result-item">
                  <span className="result-label">잔존가</span>
                  <span className="result-value">₩{leaseResult.residual.toLocaleString()}</span>
                </div>
              </div>

              <div className="calculator-actions">
                <button className="calc-btn-primary">B2B 상담 신청</button>
                <button className="calc-btn-secondary">ROI 계산으로</button>
              </div>
            </div>
          </div>

          <div className="calculator-note">
            <p>ℹ️ 법인/사업자는 리스 시유 서류, 부가세/VAT는 국가 혜택이므써 따라 상이합니다. 본 계산식은 참고용입니다.</p>
          </div>
        </div>
      </section>

      {/* FAQ 섹션 */}
      <section className="financing-faq">
        <div className="container">
          <h2 className="section-title">자주 묻는 질문</h2>

          <div className="faq-list">
            <div className="faq-item">
              <h3 className="faq-question">사전 자격 확인은 신청절차에 영향을 주나요?</h3>
              <p className="faq-answer">
                아니요. 사전 자격 확인(Pre-Qualification)은 신용등급에 영향을 주지 않습니다.
                실제 신청 시에만 신용조회가 이루어집니다.
              </p>
            </div>

            <div className="faq-item">
              <h3 className="faq-question">무이자 기간 이후에는 어떻게 되나요?</h3>
              <p className="faq-answer">
                무이자 기간은 약정된 기간 동안만 적용됩니다.
                24개월, 36개월 옵션은 처음부터 4.99%의 이자율이 적용됩니다.
              </p>
            </div>

            <div className="faq-item">
              <h3 className="faq-question">B2B 리스와 구매 중 무엇이 유리한가요?</h3>
              <p className="faq-answer">
                리스(OPEX)는 운영비 처리로 세제 혜택이 있으며, 구매(CapEx)는 자산으로 인식됩니다.
                기업의 회계 정책과 세무 전략에 따라 선택하시면 됩니다.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Financing;
