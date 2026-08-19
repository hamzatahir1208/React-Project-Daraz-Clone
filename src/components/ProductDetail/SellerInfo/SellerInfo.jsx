import React from 'react';
import './SellerInfo.css';

export default function SellerInfo({ seller }) {
  return (
    <div className="pdp-seller-info">
      <div className="pdp-seller-info__head">
        <div className="seller-name-box">
          <span className="seller-label">Sold by</span>
          <h4 className="seller-name">{seller?.name || 'Daraz Store'}</h4>
        </div>
        <button type="button" className="btn-chat-seller">
          <span className='btn-chat-seller-icon' ><i class="bi bi-wechat"></i></span>Chat Now
        </button>
      </div>

      <div className="pdp-seller-info__metrics">
        <div className="seller-metric-item">
          <span className="metric-label">Positive Seller Ratings</span>
          <span className="metric-value">{seller?.sellerRating || '92%'}</span>
        </div>
        <div className="seller-metric-item">
          <span className="metric-label">Ship on Time</span>
          <span className="metric-value">{seller?.shipOnTime || '98%'}</span>
        </div>
        <div className="seller-metric-item">
          <span className="metric-label">Chat Response Rate</span>
          <span className="metric-value">{seller?.responseRate || '95%'}</span>
        </div>
      </div>

      <div className="pdp-seller-info__footer">
        <a href="#visit-store" className="seller-store-link" onClick={(e) => e.preventDefault()}>
          Go to Store
        </a>
      </div>
    </div>
  );
}
