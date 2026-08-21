import React, { useState } from 'react';
import './QnaSection.css';

export default function QnaSection({ product }) {
  const [qnaList, setQnaList] = useState(product?.qna || []);

  return (
    <div className="pdp-block pdp-block__qna">
      <div className="pdp-qna-card">
        <div className="pdp-qna-header">
          <h2 className="pdp-qna-title">
            Questions About This Product ({qnaList.length})
          </h2>

        </div>


        {qnaList.length > 0 ? (
          <div className="pdp-qna-list">
            {qnaList.map((item) => (
              <div key={item.id} className="pdp-qna-item">
                <div className="pdp-qna-row pdp-qna-question">
                  <i className="qa-icon">
                    <svg viewBox="0 0 1024 1024" aria-hidden="true">
                      <path fill='#13849c' d="M170.666667 85.333333c-46.933333 0-85.333333 38.4-85.333334 85.333334v768l170.666667-170.666667h597.333333c46.933333 0 85.333333-38.4 85.333334-85.333333V170.666667c0-46.933333-38.4-85.333333-85.333334-85.333334H170.666667z m512 320c0 34.133333-4.266667 64-17.066667 89.6-12.8 25.6-25.6 42.666667-46.933333 59.733334l59.733333 46.933333-34.133333 38.4-76.8-59.733333c-8.533333 4.266667-21.333333 4.266667-34.133334 4.266666-29.866667 0-55.466667-8.533333-76.8-21.333333s-38.4-34.133333-51.2-59.733333c-12.8-29.866667-21.333333-59.733333-21.333333-93.866667v-21.333333c0-34.133333 4.266667-64 17.066667-93.866667 12.8-25.6 29.866667-46.933333 51.2-59.733333s51.2-21.333333 81.066666-21.333334 55.466667 8.533333 76.8 21.333334 38.4 34.133333 51.2 59.733333 21.333333 59.733333 21.333334 93.866667v17.066666z m-64-17.066666c0-38.4-8.533333-72.533333-21.333334-93.866667-17.066667-21.333333-38.4-29.866667-64-29.866667s-46.933333 12.8-64 34.133334c-12.8 21.333333-21.333333 51.2-21.333333 89.6v21.333333c0 38.4 8.533333 68.266667 21.333333 89.6s38.4 34.133333 64 34.133333c29.866667 0 51.2-8.533333 64-29.866666 12.8-21.333333 21.333333-51.2 21.333334-93.866667v-21.333333z" fill="#1A9CB7"></path>
                    </svg>
                  </i>
                  <div className="qna-content">
                    <p className="qna-text">{item.question}</p>
                    <span className="qna-user-meta">
                      {item.user} - {item.date}
                    </span>
                  </div>
                </div>

                <div className="pdp-qna-row pdp-qna-answer">
                  <i className="qa-icon">
                    <svg viewBox="0 0 1024 1024" aria-hidden="true">
                      <path d="M853.333333 85.333333H170.666667c-46.933333 0-85.333333 38.4-85.333334 85.333334v768l170.666667-170.666667h597.333333c46.933333 0 85.333333-38.4 85.333334-85.333333V170.666667c0-46.933333-38.4-85.333333-85.333334-85.333334z m-260.266666 439.466667h-140.8l-29.866667 85.333333H358.4l136.533333-362.666666h55.466667l136.533333 362.666666h-64l-29.866666-85.333333zM469.333333 473.6h106.666667l-51.2-149.333333-55.466667 149.333333z" fill="#9E9E9E"></path>
                    </svg>
                  </i>
                  <div className="qna-content">
                    <p className="qna-text">
                      {item.answer || 'No answer yet'}
                    </p>
                    <span className="qna-seller-meta">
                      {product?.seller?.name } - {item.date}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="pdp-qna-empty">
            <div className="qna-empty-icon">?</div>
            <p className="qna-empty-title">There are no questions yet.</p>
            <p className="qna-empty-subtitle">
              Ask the seller now and their answer will show here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
