import React, { useState } from 'react';
import './QnaSection.css';

export default function QnaSection({ product }) {
  const [qnaList, setQnaList] = useState( product?.qna || [] );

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
            {qnaList.map((item, idx) => (
              <div key={item.id || idx} className="pdp-qna-item">
                <div className="pdp-qna-row pdp-qna-question">
                  <span className="qna-badge qna-badge-q">Q</span>
                  <div className="qna-content">
                    <p className="qna-text">{item.question}</p>
                    <span className="qna-user-meta">
                      {item.user} - {item.date}
                    </span>
                  </div>
                </div>

                <div className="pdp-qna-row pdp-qna-answer">
                  <span className="qna-badge qna-badge-a">A</span>
                  <div className="qna-content">
                    <p className="qna-text">
                      {item.answer || 'No answer yet'}
                    </p>
                    <span className="qna-seller-meta">
                      {product?.seller?.name || 'Seller'} - {item.date}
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
