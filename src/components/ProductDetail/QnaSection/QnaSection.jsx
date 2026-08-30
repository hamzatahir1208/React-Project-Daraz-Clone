import { useState } from 'react';
import { questionIcon, answerIcon, nullIcon } from '../../../assets/icons';
import Pagination from '../../Pagination/Pagination';
import './QnaSection.css';

const QUESTIONS_PER_PAGE = 2;

export default function QnaSection({ product }) {
  const [currentPage, setCurrentPage] = useState(1);
  const qnaList = product?.qna || [];
  const totalPages = Math.ceil(qnaList.length / QUESTIONS_PER_PAGE);
  const displayedPage = Math.min(currentPage, totalPages || 1);
  const firstQuestionIndex = (displayedPage - 1) * QUESTIONS_PER_PAGE;
  const paginatedQuestions = qnaList.slice(
    firstQuestionIndex,
    firstQuestionIndex + QUESTIONS_PER_PAGE,
  );

  return (
      <div className="pdp-qna-card">
        <div className="pdp-qna-header">
          <h2 className="pdp-qna-title">
            Questions About This Product ({qnaList.length})
          </h2>
        </div>
        {qnaList.length > 0 ? (
          <>
            <div className="pdp-qna-list">
              {paginatedQuestions.map((item) => (
                <div key={item.id} className="pdp-qna-item">
                  <div className="pdp-qna-row pdp-qna-question">
                    <i className="qa-icon">
                      <img src={questionIcon} alt="Question" />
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
                      <img src={answerIcon} alt="Answer" />
                    </i>
                    <div className="qna-content">
                      <p className="qna-text">
                        {item.answer || 'No answer yet'}
                      </p>
                      <span className="qna-seller-meta">
                        {product?.seller?.name} - {item.date}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {totalPages > 1 && (
              <div className="qna-footer">
                <Pagination
                  currentPage={displayedPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                  className="qna-pagination"
                />
              </div>
            )}
          </>
        ) : (
          <div className="pdp-qna-empty">
            <div className="qa-null-wrap">
              <i className="qa-null-icon">
                <img src={nullIcon} alt="Answer" />
              </i>
            </div>
            <p className="qna-empty-title">There are no questions yet.</p>
            <p className="qna-empty-subtitle">
              <a href="#">Login</a> or <a href="#">Register</a> to ask the seller now and answer will show here.
            </p>
          </div>
        )}
      </div>
  );
}
