import React, { useState } from 'react';
import './QnaSection.css';

export default function QnaSection({ product }) {
  const [qnaList, setQnaList] = useState(
    product?.qna || product?.questions || []
  );
  const [showInput, setShowInput] = useState(false);
  const [newQuestionText, setNewQuestionText] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState(false);

  const handleAskSubmit = (e) => {
    e.preventDefault();
    if (!newQuestionText.trim()) return;

    const newQ = {
      id: `q-${Date.now()}`,
      user: 'You',
      question: newQuestionText.trim(),
      answer: 'No answer yet. The seller will respond shortly.',
      date: 'Just now'
    };

    setQnaList([newQ, ...qnaList]);
    setNewQuestionText('');
    setShowInput(false);
    setSubmittedMessage(true);
    setTimeout(() => setSubmittedMessage(false), 4000);
  };

  return (
    <div className="pdp-block pdp-block__qna">
      <div className="pdp-qna-card">
        {/* Section Header */}
        <div className="pdp-qna-header">
          <h2 className="pdp-qna-title">
            Questions About This Product ({qnaList.length})
          </h2>
          <button
            type="button"
            className="btn-ask-question"
            onClick={() => setShowInput(!showInput)}
          >
            {showInput ? 'Cancel' : 'ASK QUESTION'}
          </button>
        </div>

        {/* Question Submission Form */}
        {showInput && (
          <form className="qna-ask-form" onSubmit={handleAskSubmit}>
            <textarea
              className="qna-ask-input"
              placeholder="Enter your question(s) here"
              rows={3}
              value={newQuestionText}
              onChange={(e) => setNewQuestionText(e.target.value)}
              required
            />
            <div className="qna-ask-actions">
              <span className="qna-ask-tips">
                Question should not contain details like email, phone or web links.
              </span>
              <button type="submit" className="btn-submit-question">
                Submit Question
              </button>
            </div>
          </form>
        )}

        {submittedMessage && (
          <div className="qna-success-alert">
            Your question has been submitted successfully!
          </div>
        )}

        {/* Q&A Items List */}
        {qnaList.length > 0 ? (
          <div className="pdp-qna-list">
            {qnaList.map((item, idx) => (
              <div key={item.id || idx} className="pdp-qna-item">
                {/* Question Row */}
                <div className="pdp-qna-row pdp-qna-question">
                  <span className="qna-badge qna-badge-q">Q</span>
                  <div className="qna-content">
                    <p className="qna-text">{item.question}</p>
                    <span className="qna-user-meta">
                      {item.user} - {item.date}
                    </span>
                  </div>
                </div>

                {/* Answer Row */}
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
            <div className="qna-empty-icon">❓</div>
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
