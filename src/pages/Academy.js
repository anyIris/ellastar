import React, { useState } from 'react';
import './Academy.css';

const Academy = () => {
  const [activeTab, setActiveTab] = useState('ellastar');
  const [selectedFilters, setSelectedFilters] = useState({
    level: 'All',
    format: 'All',
    language: 'ALL'
  });

  // 교육 프로그램 데이터
  const courses = [
    {
      id: 1,
      program: 'ELLASTAR',
      level: 'Foundation',
      title: 'ELLASTAR Foundation — Apparatus & Method',
      duration: '24 hrs',
      ceu: '2.4 CEU',
      language: 'KO / EN',
      format: 'Blended',
      topics: ['인간/뼈대/근육', '물질 구조 & 설치', '리포머/바 기본 레퍼토리'],
      prereq: null,
      exam: true
    },
    {
      id: 2,
      program: 'ELLASTAR',
      level: 'Intermediate',
      title: 'Programming — Multi-Modality Flows',
      duration: '16 hrs',
      ceu: '1.6 CEU',
      language: 'KO / EN',
      format: 'Online',
      topics: ['복합운동 세션 디자인', '바+리프머인 연결', '모듈성 관성'],
      prereq: 'EL-101',
      exam: true
    },
    {
      id: 3,
      program: 'ELLASTAR',
      level: 'Advanced',
      title: 'Clinical & Post-Rehab Applications',
      duration: '20 hrs',
      ceu: '2.0 CEU',
      language: 'EN',
      format: 'In-Person',
      topics: ['급기/무증', '병기도구', '서열기반 프로토콜'],
      prereq: 'EL-201',
      exam: true
    },
    {
      id: 4,
      program: 'ELLASTAR',
      level: 'Educator',
      title: 'Educator/Trainer Certification',
      duration: '32 hrs',
      ceu: '3.2 CEU',
      language: 'KO / EN',
      format: 'Blended',
      topics: ['티칭 프레젠팅', '평가/피드백', '콘래시/커리쿰'],
      prereq: 'EL-301',
      exam: true
    },
    {
      id: 5,
      program: 'GARUDA',
      level: 'Foundation',
      title: 'GARUDA Method Fundamentals',
      duration: '20 hrs',
      ceu: '2.0 CEU',
      language: 'EN / KO',
      format: 'Blended',
      topics: ['철학 & 신골근 체계', '스토립화 모듈', '플로우 프레이징'],
      prereq: null,
      exam: true
    },
    {
      id: 6,
      program: 'GARUDA',
      level: 'Intermediate',
      title: 'GARUDA Standing & Barre Sequences',
      duration: '16 hrs',
      ceu: '1.6 CEU',
      language: 'EN',
      format: 'In-Person',
      topics: ['스탠딩 관절', '바 시퀀스 디자인', '프로그래션'],
      prereq: 'GM-101',
      exam: true
    },
    {
      id: 7,
      program: 'BPM',
      level: 'Foundation',
      title: 'BPM Applied Reformer Essentials',
      duration: '18 hrs',
      ceu: '1.8 CEU',
      language: 'KO',
      format: 'Blended',
      topics: ['BPM 철학', '리포머 응용', '클라이언트 평가'],
      prereq: null,
      exam: true
    },
    {
      id: 8,
      program: 'T2F',
      level: 'Foundation',
      title: 'T2F ISO Training Fundamentals',
      duration: '22 hrs',
      ceu: '2.2 CEU',
      language: 'EN / KO',
      format: 'In-Person',
      topics: ['아이소키네틱 원리', 'BODYFIGHT® 기술', '저항 시스템'],
      prereq: null,
      exam: true
    }
  ];

  // 교육 일정 데이터
  const schedules = [
    {
      id: 1,
      course: 'ELLASTAR Foundation — Apparatus & Method',
      program: 'ELLASTAR',
      date: '2025년 11월 12일',
      level: 'Foundation',
      seats: '정원 14',
      location: 'Seoul, KR - KO'
    },
    {
      id: 2,
      course: 'Programming — Multi-Modality Flows',
      program: 'ELLASTAR',
      date: '2025년 12월 3일',
      level: 'Intermediate',
      seats: '정원 10',
      location: 'Busan, KR - KO'
    },
    {
      id: 3,
      course: 'Clinical & Post-Rehab Applications',
      program: 'ELLASTAR',
      date: '2026년 1월 20일',
      level: 'Advanced',
      seats: '정원 8',
      location: 'Singapore, SG - EN'
    },
    {
      id: 4,
      course: 'ELLASTAR Foundation — Apparatus & Method',
      program: 'ELLASTAR',
      date: '2025년 12월 15일',
      level: 'Foundation',
      seats: '정원 12',
      location: 'LA, US - EN'
    },
    {
      id: 5,
      course: 'GARUDA Method Fundamentals',
      program: 'GARUDA',
      date: '2025년 12월 5일',
      level: 'Foundation',
      seats: '정원 16',
      location: 'Seoul, KR - EN'
    },
    {
      id: 6,
      course: 'GARUDA Standing & Barre Sequences',
      program: 'GARUDA',
      date: '2026년 2월 10일',
      level: 'Intermediate',
      seats: '정원 9',
      location: 'Tokyo, JP - EN'
    },
    {
      id: 7,
      course: 'BPM Applied Reformer Essentials',
      program: 'BPM',
      date: '2025년 11월 28일',
      level: 'Foundation',
      seats: '정원 18',
      location: 'Seoul, KR - KO'
    }
  ];

  // FAQ 데이터
  const faqs = [
    {
      question: '사전 자격 확인은 신청절차에 영향을 주나요?',
      answer: '네, 일부 코스는 선수과목(Prerequisite)이 필요합니다. 신청 시 자격을 확인하고 진행됩니다.'
    },
    {
      question: '무이자 기간 이후에는 어떻게 되나요?',
      answer: '무이자 기간 이후에는 약정된 이자율이 적용됩니다.'
    },
    {
      question: 'B2B 리스와 구매 중 무엇이 유리한가요?',
      answer: '비즈니스 규모와 운영 방식에 따라 다릅니다. 계산기를 통해 비교해보실 수 있습니다.'
    }
  ];

  const filteredCourses = courses.filter(course => {
    if (selectedFilters.level !== 'All' && course.level !== selectedFilters.level) return false;
    if (selectedFilters.format !== 'All' && course.format !== selectedFilters.format) return false;
    if (selectedFilters.language !== 'ALL' && !course.language.includes(selectedFilters.language)) return false;
    return true;
  });

  return (
    <div className="academy-page">
      {/* ELLASTAR Academy Hero */}
      <section className="academy-hero">
        <div className="container">
          <h1 className="academy-title">ELLASTAR Academy</h1>
          <p className="academy-subtitle">
            글로벌 표준 커리큘럼 검증 시험·CEU를 갖춘 교육 플랫폼. 현장에 강한 K-Pilates 전문인을 배출합니다.
          </p>

          <div className="academy-badges">
            <span className="badge">#Global-Standard</span>
            <span className="badge">#CEU</span>
            <span className="badge">#Proctored-Exam</span>
          </div>

          <div className="academy-features">
            <div className="feature-item">
              <div className="feature-icon">🛡️</div>
              <h3>Safety & Ethics</h3>
              <p>윤리·시험준비·리스크 관리</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">✅</div>
              <h3>Assessment</h3>
              <p>검증 시험과 감독 평가 절차</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📏</div>
              <h3>Standards</h3>
              <p>글로벌 기준 표준화</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🌐</div>
              <h3>Multilingual</h3>
              <p>KO/EN 제공</p>
            </div>
          </div>

          <div className="academy-actions">
            <button className="btn-primary">코스 카탈로그</button>
            <button className="btn-secondary">일정</button>
          </div>
        </div>
      </section>

      {/* Partner Methods */}
      <section className="partner-methods">
        <div className="container">
          <h2 className="section-title">Partner Methods</h2>

          <div className="methods-grid">
            {/* BPM */}
            <div className="method-card">
              <div className="method-logo">
                <h3>BPM</h3>
                <p>BODYNOX PILATES METHOD</p>
              </div>
              <h4>BodyNox Pilates Method (BPM)</h4>
              <p className="method-description">
                ELLASTAR Academy는 BPM과의 파트너십을 통해 글로벌 기준의 교육 설계와 평가 체계를 공유합니다.
                커리큘럼 매핑, 인정/검정 코드, 강독 시험, 트레이너 역량 프레임워크를 잇는 적용하여 국내 수강생에게
                산업 기준의 학습 경험을 제공합니다.
              </p>
              <div className="method-tags">
                <span>Joint Curriculum</span>
                <span>Assessment Rubric</span>
                <span>Instructor Pathway</span>
              </div>
            </div>

            {/* GARUDA */}
            <div className="method-card">
              <div className="method-logo">
                <h3>GARUDA</h3>
                <p>The intelligent way to exercise</p>
              </div>
              <h4>GARUDA Method</h4>
              <p className="method-description">
                창시자 James D'Silva에 의해 개발된 가루다 메소드는 필라테스, 요가의 아사나, 펠든크라이스,
                알렉산더 테크닉, 태극권, 자이로토닉등에 움직임과 원리를 이용하여 재해석되고 움직임에 방법을
                새롭게 개발한 프로그램으로 현재 20년간 지속적으로 국제적 강사를 배출하고 있습니다.
              </p>
            </div>

            {/* T2F */}
            <div className="method-card">
              <div className="method-logo">
                <h3>T2F</h3>
                <p>ISO TRAINING</p>
              </div>
              <h4>T2F (ISO Training)</h4>
              <p className="method-description">
                특허받은 BODYFIGHT® 아이소키네틱 기술과 ISO-ELASTIC® 저항 시스템을 비롯해,
                등속성(Isokinetic), 등장성(Isotonic), 등척성(Isometric), 탄성(Elastic),
                서스펜션(Suspended), 진동형 관성파(Oscillating Inertial Wave) 저항 방식을 통합함으로써,
                사용자의 한계를 뛰어넘는 혁신적인 트레이닝 경험을 제공합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 코스 카탈로그 */}
      <section className="course-catalog">
        <div className="container">
          <h2 className="section-title">코스 카탈로그</h2>
          <p className="section-subtitle">글로벌 기준 (Foundation → Educator) 단계별 트레, 파트너별 보기</p>

          {/* 필터 */}
          <div className="course-filters">
            <select
              value={selectedFilters.level}
              onChange={(e) => setSelectedFilters({...selectedFilters, level: e.target.value})}
              className="filter-select"
            >
              <option value="All">All</option>
              <option value="Foundation">Foundation</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Educator">Educator</option>
            </select>

            <select
              value={selectedFilters.format}
              onChange={(e) => setSelectedFilters({...selectedFilters, format: e.target.value})}
              className="filter-select"
            >
              <option value="All">All</option>
              <option value="Blended">Blended</option>
              <option value="In-Person">In-Person</option>
              <option value="Online">Online</option>
            </select>

            <select
              value={selectedFilters.language}
              onChange={(e) => setSelectedFilters({...selectedFilters, language: e.target.value})}
              className="filter-select"
            >
              <option value="ALL">ALL</option>
              <option value="KO">KO</option>
              <option value="EN">EN</option>
              <option value="JP">JP</option>
            </select>
          </div>

          {/* 코스 목록 */}
          <div className="courses-grid">
            {filteredCourses.map(course => (
              <div key={course.id} className="course-card">
                <div className="course-header">
                  <div className="course-badges">
                    <span className={`program-badge ${course.program.toLowerCase()}`}>
                      {course.program}
                    </span>
                    <span className={`level-badge ${course.level.toLowerCase()}`}>
                      {course.level}
                    </span>
                  </div>
                </div>

                <h3 className="course-title">{course.title}</h3>

                <div className="course-meta">
                  <span>⏱ {course.duration}</span>
                  <span>🎓 {course.ceu}</span>
                  <span>🌐 {course.language}</span>
                  <span>📍 {course.format}</span>
                </div>

                <ul className="course-topics">
                  {course.topics.map((topic, idx) => (
                    <li key={idx}>{topic}</li>
                  ))}
                </ul>

                <div className="course-footer">
                  {course.prereq && <span className="prereq">Prereq: {course.prereq}</span>}
                  {course.exam && <span className="exam-badge">Proctored Exam</span>}
                </div>

                <button className="course-btn">상세 & 일정</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 교육 일정 */}
      <section className="training-schedule">
        <div className="container">
          <h2 className="section-title">교육 일정</h2>

          <div className="schedule-table-wrapper">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>코스</th>
                  <th>일자</th>
                  <th>레벨</th>
                  <th>좌석</th>
                  <th>신청</th>
                </tr>
              </thead>
              <tbody>
                {schedules.map(schedule => (
                  <tr key={schedule.id}>
                    <td>
                      <div className="schedule-course">
                        <span className={`schedule-badge ${schedule.program.toLowerCase()}`}>
                          {schedule.program}
                        </span>
                        <span className="schedule-title">{schedule.course}</span>
                      </div>
                      <div className="schedule-location">{schedule.location}</div>
                    </td>
                    <td>{schedule.date}</td>
                    <td>
                      <span className={`level-tag ${schedule.level.toLowerCase()}`}>
                        {schedule.level}
                      </span>
                    </td>
                    <td>{schedule.seats}</td>
                    <td>
                      <button className="apply-btn">신청</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="academy-faq">
        <div className="container">
          <h2 className="section-title">자주 묻는 질문</h2>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <h3 className="faq-question">{faq.question}</h3>
                <p className="faq-answer">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academy;
