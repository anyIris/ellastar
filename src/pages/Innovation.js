import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Innovation.css';

const Innovation = () => {
  const [filter, setFilter] = useState('all');

  const products = [
    {
      id: 'ellastar-standard',
      category: 'ellastar',
      name: 'ELLASTAR Reformer — Standard',
      price: 6000000,
      image: '/images/products/ellastar-standard.jpg'
    },
    {
      id: 'ellastar-pro',
      category: 'ellastar',
      name: 'ELLASTAR Reformer — Pro',
      price: 7600000,
      image: '/images/products/ellastar-pro.jpg'
    },
    {
      id: 'garuda-unit',
      category: 'garuda',
      name: 'GARUDA Unit',
      price: 5500000,
      image: '/images/products/garuda.jpg'
    },
    {
      id: 't2f-iso',
      category: 't2f',
      name: 'T2F ISO Training System',
      price: 8000000,
      image: '/images/products/t2f.jpg'
    }
  ];

  const filteredProducts = filter === 'all'
    ? products
    : products.filter(p => p.category === filter);

  return (
    <div className="innovation-page">
      <section className="page-hero">
        <h1>Innovation</h1>
        <p>ELLASTAR의 혁신적인 제품 라인업을 만나보세요</p>
      </section>

      <div className="products-container">
        <div className="filter-bar">
          <button
            className={filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            전체
          </button>
          <button
            className={filter === 'ellastar' ? 'active' : ''}
            onClick={() => setFilter('ellastar')}
          >
            ELLASTAR
          </button>
          <button
            className={filter === 'garuda' ? 'active' : ''}
            onClick={() => setFilter('garuda')}
          >
            GARUDA
          </button>
          <button
            className={filter === 't2f' ? 'active' : ''}
            onClick={() => setFilter('t2f')}
          >
            T2F ISO
          </button>
          <button
            className={filter === 'accessory' ? 'active' : ''}
            onClick={() => setFilter('accessory')}
          >
            Accessory
          </button>
        </div>

        <div className="products-grid">
          {filteredProducts.map(product => (
            <Link to={`/innovation/${product.id}`} key={product.id} className="product-card">
              <div className="product-image">
                <div className="image-placeholder">제품 이미지</div>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-price">₩{product.price.toLocaleString()}</p>
                <button className="btn btn-primary">배터 담기</button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Innovation;
