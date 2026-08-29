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
import './DeliveryInfo.css';

export default function DeliveryInfo({ delivery }) {

  return (
    <div className="delivery-card">

      <div className="section-header section-padding">
        <span className="section-title">Delivery Options</span>
        <i className="info-icon">
          <img src={infoIcon} alt="Info" />
        </i>
      </div>

      <div className="location-row section-padding">
        <i className="location-icon">
          <img src={locationIcon} alt="Location" />
        </i>
        <button type="button" className="change-btn">
          CHANGE
        </button>
        <div className="location-text">
          <span className="location-address">{delivery?.location}</span>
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
        <i className="info-icon">
          <img src={infoIcon} alt="Info" />
        </i>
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
