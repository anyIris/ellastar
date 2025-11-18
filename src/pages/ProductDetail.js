import React from 'react';
import { useParams } from 'react-router-dom';
import './ProductDetail.css';

const ProductDetail = () => {
  const { productId } = useParams();

  return (
    <div className="product-detail-page">
      <div className="product-detail-container">
        <div className="product-gallery">
          <div className="main-image">
            <div className="image-placeholder">제품 이미지</div>
          </div>
        </div>

        <div className="product-details">
          <h1>ELLASTAR Reformer — Standard</h1>
          <p className="product-sku">SKU: ELLA-REF-STD</p>
          <p className="product-price">정상가 ₩6,000,000</p>

          <div className="vat-table">
            <h3>Vat 포함</h3>
            <table>
              <thead>
                <tr>
                  <th>수량 구간</th>
                  <th>할인율</th>
                  <th>개당 단가</th>
                  <th>할부차(선택 수량)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1~2</td>
                  <td>0%</td>
                  <td>₩6,000,000</td>
                  <td>—</td>
                </tr>
                <tr>
                  <td>3~5</td>
                  <td>5%</td>
                  <td>₩5,700,000</td>
                  <td>₩300,000</td>
                </tr>
                <tr>
                  <td>6~9</td>
                  <td>10%</td>
                  <td>₩5,400,000</td>
                  <td>₩600,000</td>
                </tr>
                <tr>
                  <td>10+</td>
                  <td>15%</td>
                  <td>₩5,100,000</td>
                  <td>₩900,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="quantity-selector">
            <button>-</button>
            <input type="number" value="1" min="1" />
            <button>+</button>
          </div>

          <div className="product-actions">
            <button className="btn btn-dark">장바구니</button>
            <button className="btn btn-primary">구매하기</button>
          </div>
        </div>
      </div>

      <div className="product-tabs">
        <div className="tabs">
          <button className="active">제품 상세</button>
          <button>스펙</button>
          <button>비교</button>
          <button>FAQ</button>
        </div>
        <div className="tab-content">
          <h2>제품 설명</h2>
          <p>ELLASTAR Reformer는 혁신적인 All-in-One 필라테스 기구입니다.</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
