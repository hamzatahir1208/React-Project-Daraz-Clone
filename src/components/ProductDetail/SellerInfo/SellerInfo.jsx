import { chatIcon } from '../../../assets/icons';
import './SellerInfo.css';

export default function SellerInfo({ seller, product }) {
  const handleChatNow = () => {
    window.dispatchEvent(new CustomEvent('openChat', { detail: { seller, product } }));
  };

  return (
    <div className="pdp-seller-info">
      <div className="pdp-seller-info__head">
        <div className="seller-name-box">
          <span className="seller-label">Sold by</span>
          <h4 className="seller-name">{seller?.name }</h4>
        </div>
        <button type="button" className="btn-chat-seller" onClick={handleChatNow}>
          <span className='btn-chat-seller-icon' >
            <i className="seller-icon">
              <img src={chatIcon} alt="Chat" />
            </i>
          </span>Chat Now
        </button>
      </div>

      <div className="pdp-seller-info__metrics">
        <div className="seller-metric-item">
          <span className="metric-label">Positive Seller Ratings</span>
          <span className="metric-value">{seller?.sellerRating }%</span>
        </div>
        <div className="seller-metric-item">
          <span className="metric-label">Ship on Time</span>
          <span className="metric-value">{seller?.shipOnTime}%</span>
        </div>
        <div className="seller-metric-item">
          <span className="metric-label">Chat Response Rate</span>
          <span className="metric-value">{seller?.responseRate}%</span>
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
