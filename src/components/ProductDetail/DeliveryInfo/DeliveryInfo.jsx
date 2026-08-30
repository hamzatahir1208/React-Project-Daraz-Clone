import { useState } from 'react';
import { CONTENT, EXTERNAL_URLS } from '../../../constants';
import { Link } from 'react-router-dom';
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
  const openDeliveryPopover = () => setActivePopover(POPOVERS.DELIVERY);
  const openLocationPopover = () => setActivePopover(POPOVERS.LOCATION);
  const openWarrantyPopover = () => setActivePopover(POPOVERS.WARRANTY);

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
          onOpen={openDeliveryPopover}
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
            <strong>Standard Delivery</strong>
            <span>Enjoy delivery of the order directly on your door steps</span>
          </div>
          <Link className='delivery-details-link'>Find out more</Link>
          <div className="delivery-overlay-row">
            <img src={collectionPointIcon} alt="" />
            <strong>Standard Collection Point</strong>
            <span>Guaranteed by {delivery?.estimatedDays}</span>
          </div>
          <div className="delivery-overlay-row">
            <img src={cashOnDeliveryIcon} alt="" />
            <strong>{delivery?.cashOnDelivery ? 'Cash on Delivery Available' : 'Cash on Delivery Not Available'}</strong>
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
          onOpen={openLocationPopover}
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
          onOpen={openWarrantyPopover}
          onClose={closePopover}
          trigger={(
            <button type="button" className="info-icon" aria-label="View return and warranty details">
              <img src={infoIcon} alt="" />
            </button>
          )}
        >
          <h3 className="delivery-overlay-title">Return &amp; Warranty</h3>

          <div className="warranty-overlay-row warranty-overlay-row--fixed">
            <img src={returnPolicyIcon} alt="" />
            <div><strong>14 days easy return</strong></div>
          </div>

          <div className="warranty-overlay-scroll">
            <p className="warranty-overlay-text">
              Change of mind is not applicable as a Return Reason for this product due to one or more of the following reasons:
            </p>
            <ul className="warranty-overlay-list">
              <li>Not applicable for overseas seller</li>
              <li>Digital goods such as mobile top up cards</li>
              <li>All grocery categories</li>
              <li>All swimwear and underwear</li>
              <li>All products shipped from overseas</li>
              <li>All products delivered by seller after signing the delivery slip</li>
              <li>Not applicable on Bikes and Cars</li>
            </ul>
            <p className="warranty-overlay-text">
              For more details visit our <a href="#" className="warranty-overlay-link">FAQ</a>
            </p>

            <hr className="warranty-overlay-divider" />

            <div className="warranty-overlay-row">
              <img src={warrantyIcon} alt="" />
              <div><strong>Warranty not available</strong></div>
            </div>
            <p className="warranty-overlay-text">
              If your product does not come with any warranty, then you can still benefit from our return policy. Please read the return policy conditions
            </p>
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
