import React from 'react';
import { Link } from 'react-router-dom';
import './Business.css';

const Business = () => {
  const businessTypes = [
    {
      id: 'boutique',
      title: 'Boutique Studio',
      description: '고급화된 소형 프리미엄 공간',
      features: ['그룹 클래스 최적화', '프리미엄 운동 프로그램', '공간 효율성']
    },
    {
      id: 'studio',
      title: 'Private & Small Studio',
      description: '개인 및 소형 평수 운영',
      features: ['1:1 개인 레슨', '소그룹 수업', '재활 및 교정']
    },
    {
      id: 'fitness',
      title: 'Fitness Club',
      description: '피트니스 클럽 및 체육관',
      features: ['팀 트레이닝', '다양한 프로그램', '회원 유지율 향상']
    },
    {
      id: 'medical',
      title: 'Medical / Clinic',
      description: '의료 센터 및 재활 클리닉',
      features: ['재활 프로토콜', '치료 운동', '기능 회복']
    }
  ];

  return (
    <div className="business-page">
      <section className="page-hero">
        <h1>Business Solutions</h1>
        <p>당신의 비즈니스에 최적화된 솔루션을 찾아보세요</p>
      </section>

      <div className="business-types-container">
        {businessTypes.map(type => (
          <Link to={`/business/${type.id}`} key={type.id} className="business-type-card">
            <h2>{type.title}</h2>
            <p className="description">{type.description}</p>
            <ul className="features-list">
              {type.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
            <button className="btn btn-primary">자세히 보기</button>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Business;
