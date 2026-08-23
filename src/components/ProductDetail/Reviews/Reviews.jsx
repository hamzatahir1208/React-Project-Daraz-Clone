import { useState } from 'react';
import { REVIEWS_CONFIG } from '../../../constants';
import Pagination from '../../Pagination/Pagination';
import './Reviews.css';

const Stars = ({ rating, className = '' }) => (
  <span className={`rv-star ${className}`}>
    {[1, 2, 3, 4, 5].map((i) => (
      <i key={i} className={`bi ${i <= rating ? 'bi-star-fill' : 'bi-star'}`} />
    ))}
  </span>
);
const MAX_RATING = REVIEWS_CONFIG.MAX_RATING;

const Reviews = ({ product }) => {
  const [currentPage, setCurrentPage] = useState(1);

  if (!product) return null;

  const { name, reviews = [] } = product;

  let totalRating = 0;
  const ratingCounts = Array(MAX_RATING + 1).fill(0);

  for (const review of reviews) {
    const rating = review.rating || 0;

    totalRating += rating;

    if (rating >= 1 && rating <= MAX_RATING) {
      ratingCounts[rating]++;
    }
  }

  const totalRatings = reviews.length;
  const avgRating = totalRatings ? totalRating / totalRatings : 0;
  const roundedAvg = Math.round(avgRating);

  const breakdown = [];

  for (let star = MAX_RATING; star >= 1; star--) {
    breakdown.push({
      star,
      count: ratingCounts[star],
    });
  }

  const maxCount = Math.max(...breakdown.map((item) => item.count), 1);
  return (
    <div className="pdp-mod-review">
      <div className="reviews-card">
        <div className="rv-header">
          <h3 className="rv-title">Ratings &amp; Reviews of {name}</h3>
        </div>

        <div className="rv-summary">
          <div className="rv-summary-left">
            <div className="rv-score">
              {avgRating.toFixed(1)}
              <span className="rv-score-out">/5</span>
            </div>
            <Stars rating={roundedAvg} className="rv-star-lg" />
            <p className="rv-count">{totalRatings} Ratings</p>
          </div>

          <div className="rv-breakdown">
            {breakdown.map(({ star, count }) => (
              <div className="rv-breakdown-row" key={star}>
                <Stars rating={star} className="rv-star-sm" />
                <div className="rv-bar-track">
                  <div
                    className="rv-bar-fill"
                    style={{ width: `${(count / maxCount) * 100}%` }}
                  />
                </div>
                <span className="rv-breakdown-count">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rv-toolbar">
          <span className="rv-toolbar-title">Product Reviews</span>
          <div className="rv-toolbar-actions">
            <button className="rv-toolbar-btn" type="button">
              <i className="bi bi-arrow-down-up" />
              <span>Sort: <strong>Relevance</strong></span>
            </button>
            <button className="rv-toolbar-btn" type="button">
              <i className="bi bi-funnel" />
              <span>Filter: <strong>All star</strong></span>
            </button>
          </div>
        </div>

        <div className="rv-list">
          {reviews.map((review) => (
            <div className="rv-item" key={review.id}>
              <Stars rating={review.rating} className="rv-star-md" />
              <p className="rv-username">{review.userName}</p>
              <p className="rv-comment">{review.comment}</p>

              {review.images && review.images.length > 0 && (
                <div className="rv-images">
                  {review.images.map((src) => (
                    <img className="rv-image" src={src} alt="" key={src} />
                  ))}
                </div>
              )}

              <div className="rv-footer">
                <span className="rv-helpful">
                  <i className="bi bi-hand-thumbs-up" />
                  {review.helpfulCount || 0}
                </span>
                <i className="bi bi-three-dots-vertical rv-menu" />
              </div>
            </div>
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={1201}
          onPageChange={setCurrentPage}
          className="review-pagination"
        />
      </div>
    </div>
  );
};

export default Reviews;
