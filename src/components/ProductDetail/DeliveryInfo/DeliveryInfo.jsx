import { useState } from 'react';
import { CONTENT, EXTERNAL_URLS } from '../../../constants';
import {
  infoIcon,
  locationIcon,
  deliveryTruckIcon,
  collectionPointIcon,
  cashOnDeliveryIcon,
  returnPolicyIcon,
  warrantyIcon,
} from '../../../assets/icons';
import Popover from '../../Popover/Popover';
import LocationPickerContent from './LocationPickerContent';
import './DeliveryInfo.css';

const POPOVERS = {
  DELIVERY: 'delivery',
  LOCATION: 'location',
  WARRANTY: 'warranty',
};

export default function DeliveryInfo({ delivery, selectedAddress, onSelectAddress }) {
  const [activePopover, setActivePopover] = useState(null);

  const closePopover = () => setActivePopover(null);

  const handleAddressSelect = (address) => {
    onSelectAddress(address);
    closePopover();
  };

  return (
    <div className="delivery-card">

      <div className="section-header section-padding">
        <span className="section-title">Delivery Options</span>
        <Popover
          className="info-popover-trigger"
          contentClassName="delivery-info-overlay delivery-options-overlay"
          isOpen={activePopover === POPOVERS.DELIVERY}
          onOpen={() => setActivePopover(POPOVERS.DELIVERY)}
          onClose={closePopover}
          trigger={(
            <button type="button" className="info-icon" aria-label="View delivery option details">
              <img src={infoIcon} alt="" />
            </button>
          )}
        >
          <h3 className="delivery-overlay-title">Delivery Options</h3>
          <div className="delivery-overlay-row">
            <img src={deliveryTruckIcon} alt="" />
            <div>
              <strong>Standard Delivery</strong>
              <span>Guaranteed by {delivery?.estimatedDays}</span>
            </div>
            <b>{CONTENT.CURRENCY} {delivery?.fee}</b>
          </div>
          <div className="delivery-overlay-row">
            <img src={collectionPointIcon} alt="" />
            <div>
              <strong>Standard Collection Point</strong>
              <span>Guaranteed by {delivery?.estimatedDays}</span>
            </div>
            <b>{CONTENT.CURRENCY} {delivery?.fee}</b>
          </div>
          <div className="delivery-overlay-note">
            {delivery?.cashOnDelivery ? 'Cash on Delivery Available' : 'Cash on Delivery Not Available'}
          </div>
        </Popover>
      </div>

      <div className="location-row section-padding">
        <i className="location-icon">
          <img src={locationIcon} alt="Location" />
        </i>
        <Popover
          className="location-popover-trigger"
          contentClassName="delivery-info-overlay location-picker-overlay"
          isOpen={activePopover === POPOVERS.LOCATION}
          onOpen={() => setActivePopover(POPOVERS.LOCATION)}
          onClose={closePopover}
          trigger={<button type="button" className="change-btn">CHANGE</button>}
        >
          <LocationPickerContent onSelectAddress={handleAddressSelect} />
        </Popover>
        <div className="location-text">
          <span className="location-address">{selectedAddress}</span>
        </div>
      </div>

      <div className="delivery-options section-padding">

        <div className="delivery-row ">
          <i className="delivery-icon">
            <img src={deliveryTruckIcon} alt="Standard Delivery" />
          </i>
          <div className="delivery-price">{CONTENT.CURRENCY} {delivery?.fee}</div>
          <div className="delivery-text">
            <div className="delivery-title">Standard Delivery</div>
            <div className="delivery-date">Guaranteed by {delivery?.estimatedDays}</div>
          </div>
        </div>

        <div className="delivery-row standeard-row">
          <i className="delivery-icon">
            <img src={collectionPointIcon} alt="Collection Point" />
          </i>
          <div className="delivery-price">{CONTENT.CURRENCY} {delivery?.fee}</div>
          <div className="delivery-text">
            <div className="delivery-title">Standard Collection Point</div>
            <div className="delivery-date-at">Guaranteed by {delivery?.estimatedDays}</div>
          </div>
        </div>

        <div className="delivery-row delivery-row-last">
          <i className="delivery-icon">
            <img src={cashOnDeliveryIcon} alt="Cash on Delivery" />
          </i>
          <div className="cod-text">
            {delivery?.cashOnDelivery ? 'Cash on Delivery Available' : 'Cash on Delivery Not Available'}
          </div>
        </div>

      </div>

      <div className="section-header warranty-block section-padding">
        <span className="section-title">Return & Warranty</span>
        <Popover
          className="info-popover-trigger"
          contentClassName="delivery-info-overlay warranty-info-overlay"
          isOpen={activePopover === POPOVERS.WARRANTY}
          onOpen={() => setActivePopover(POPOVERS.WARRANTY)}
          onClose={closePopover}
          trigger={(
            <button type="button" className="info-icon" aria-label="View return and warranty details">
              <img src={infoIcon} alt="" />
            </button>
          )}
        >
          <h3 className="delivery-overlay-title">Return &amp; Warranty</h3>
          <div className="warranty-overlay-row">
            <img src={returnPolicyIcon} alt="" />
            <div>
              <strong>Return policy</strong>
              <span>{delivery?.returnPolicy}</span>
            </div>
          </div>
          <div className="warranty-overlay-row">
            <img src={warrantyIcon} alt="" />
            <div>
              <strong>Warranty</strong>
              <span>{delivery?.warranty}</span>
            </div>
          </div>
        </Popover>
      </div>

      <div className="warranty-row section-padding">
        <i className="warranty-icon">
          <img src={returnPolicyIcon} alt="Return Policy" />
        </i>
        <div className="warranty-text">
          <div className="warranty-title">{delivery?.returnPolicy}</div>
        </div>
      </div>

      <div className="warranty-row warranty-row-last section-padding">
        <i className="warranty-icon">
          <img src={warrantyIcon} alt="Warranty" />
        </i>
        <div className="warranty-text">
          <div className="warranty-title">{delivery?.warranty}</div>
        </div>
      </div>

      <div className="module ">
        <div className="guideApp">
          <div className='d-flex'>
            <div className="guideApp-qrcode">
              <img src="/images/QR.png" alt="" />
            </div>
            <div className="wrap-guideApp">
              <img src={EXTERNAL_URLS.DELIVERY_GUIDE_QR} alt="QR code" />
              <p>Download app to enjoy exclusive discounts!</p>
            </div>
          </div>
          <p className="guideApp-mobile"><i ></i> Scan with mobile</p>
        </div>
      </div>

    </div>
  );
}
