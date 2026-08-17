import React, { useState } from 'react';
import './DeliveryInfo.css';

export default function DeliveryInfo({ delivery }) {
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(
    delivery?.location || 'Sindh, Karachi - Gulshan-e-Iqbal, Block 15'
  );
  const [selectedCity, setSelectedCity] = useState(delivery?.city || 'Karachi');

  const handleSaveLocation = (e) => {
    e.preventDefault();
    setShowLocationModal(false);
  };

  return (
    <div className="pdp-delivery-option">
      <div className="pdp-delivery-option__head">
        <span className="pdp-delivery-option__title">Delivery Options</span>
        <span className="pdp-delivery-option__info-icon">ⓘ</span>
      </div>

      <div className="pdp-delivery-option__body">
        {/* Location Selector */}
        <div className="pdp-delivery-option__item pdp-delivery-option__location">
          <div className="location__icon">📍</div>
          <div className="location__body">
            <span className="location__address">{currentLocation}</span>
          </div>
          <button
            type="button"
            className="location__link-change"
            onClick={() => setShowLocationModal(true)}
          >
            CHANGE
          </button>
        </div>

        {/* Standard Delivery */}
        <div className="pdp-delivery-option__item pdp-delivery-option__standard">
          <div className="delivery-icon">🚚</div>
          <div className="delivery__body">
            <div className="delivery__title">Standard Delivery</div>
            <div className="delivery__time">
              Get by {delivery?.estimatedDays || '3-5 Days'}
            </div>
          </div>
          <div className="delivery__price">
            Rs. {delivery?.fee !== undefined ? delivery.fee : 119}
          </div>
        </div>

        {/* Cash on Delivery */}
        <div className="pdp-delivery-option__item pdp-delivery-option__cod">
          <div className="delivery-icon">💵</div>
          <div className="delivery__body">
            <div className="delivery__title">
              {delivery?.cashOnDelivery !== false
                ? 'Cash on Delivery Available'
                : 'Cash on Delivery Not Available'}
            </div>
          </div>
        </div>
      </div>

      {/* Return & Warranty Section */}
      <div className="pdp-delivery-option__head pdp-warranty__head">
        <span className="pdp-delivery-option__title">Return & Warranty</span>
        <span className="pdp-delivery-option__info-icon">ⓘ</span>
      </div>

      <div className="pdp-delivery-option__body">
        {/* Return Policy */}
        <div className="pdp-delivery-option__item pdp-delivery-option__return">
          <div className="delivery-icon">↺</div>
          <div className="delivery__body">
            <div className="delivery__title">
              {delivery?.returnPolicy || '7 Days Return'}
            </div>
            <div className="delivery__subtitle">Change of mind is not applicable</div>
          </div>
        </div>

        {/* Warranty */}
        <div className="pdp-delivery-option__item pdp-delivery-option__warranty">
          <div className="delivery-icon">🛡️</div>
          <div className="delivery__body">
            <div className="delivery__title">
              {delivery?.warranty || 'Warranty Not Available'}
            </div>
          </div>
        </div>
      </div>

      {/* Location Change Modal */}
      {showLocationModal && (
        <div className="location-modal-backdrop" onClick={() => setShowLocationModal(false)}>
          <div className="location-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="location-modal-header">
              <h3>Select Delivery Location</h3>
              <button type="button" className="close-btn" onClick={() => setShowLocationModal(false)}>×</button>
            </div>
            <form onSubmit={handleSaveLocation} className="location-modal-form">
              <label style={{ fontSize: '13px', fontWeight: 500 }}>City</label>
              <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)} className="location-select">
                <option value="Karachi">Karachi</option>
                <option value="Lahore">Lahore</option>
                <option value="Islamabad">Islamabad</option>
                <option value="Rawalpindi">Rawalpindi</option>
                <option value="Faisalabad">Faisalabad</option>
                <option value="Peshawar">Peshawar</option>
              </select>

              <label style={{ fontSize: '13px', fontWeight: 500, marginTop: '12px' }}>Full Address / Area</label>
              <input
                type="text"
                className="location-input"
                value={currentLocation}
                onChange={(e) => setCurrentLocation(e.target.value)}
                required
              />

              <div className="location-modal-footer">
                <button type="submit" className="btn-save-location">SAVE LOCATION</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
