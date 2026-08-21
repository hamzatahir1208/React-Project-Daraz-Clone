import './SellerInfo.css';

export default function SellerInfo({ seller }) {
  return (
    <div className="pdp-seller-info">
      <div className="pdp-seller-info__head">
        <div className="seller-name-box">
          <span className="seller-label">Sold by</span>
          <h4 className="seller-name">{seller?.name }</h4>
        </div>
        <button type="button" className="btn-chat-seller">
          <span className='btn-chat-seller-icon' >
            <i className="seller-icon">
            <svg viewBox="0 0 1024 1024" aria-hidden="true">
              <path fill='#136cff' d="M675.84 499.712c0 4.096 0 8.192-4.096 12.288 0 4.096-4.096 8.192-8.192 12.288-4.096 4.096-8.192 4.096-12.288 8.192-4.096 0-8.192 4.096-12.288 4.096H286.72l-143.36 143.36V180.224c0-4.096 0-8.192 4.096-12.288 0-4.096 4.096-8.192 8.192-12.288 0-4.096 4.096-8.192 8.192-8.192s8.192-4.096 12.288-4.096h462.848c4.096 0 8.192 0 12.288 4.096 4.096 0 8.192 4.096 12.288 8.192 4.096 4.096 4.096 8.192 8.192 12.288 0 4.096 4.096 8.192 4.096 12.288v319.488z m167.936-192.512c4.096 0 8.192 0 12.288 4.096 4.096 0 8.192 4.096 12.288 8.192 4.096 4.096 4.096 8.192 8.192 12.288 0 4.096 4.096 8.192 4.096 12.288v536.576L737.28 737.28H344.064c-4.096 0-8.192 0-12.288-4.096-4.096 0-8.192-4.096-12.288-8.192-4.096-4.096-4.096-8.192-8.192-12.288 0-4.096-4.096-8.192-4.096-12.288v-69.632h466.944V307.2h69.632z"></path>
            </svg>
          </i>
            </span>Chat Now
        </button>
      </div>

      <div className="pdp-seller-info__metrics">
        <div className="seller-metric-item">
          <span className="metric-label">Positive Seller Ratings</span>
          <span className="metric-value">{seller?.sellerRating }</span>
        </div>
        <div className="seller-metric-item">
          <span className="metric-label">Ship on Time</span>
          <span className="metric-value">{seller?.shipOnTime}</span>
        </div>
        <div className="seller-metric-item">
          <span className="metric-label">Chat Response Rate</span>
          <span className="metric-value">{seller?.responseRate}</span>
        </div>
      </div>

      <div className="pdp-seller-info__footer">
        <a href="#visit-store" className="seller-store-link">
          Go to Store
        </a>
      </div>
    </div>
  );
}
