import { useState } from "react";
import { REVIEWS_CONFIG } from "../../../constants";
import Pagination from "../../Pagination/Pagination";
import "./Reviews.css";

const MAX_RATING = REVIEWS_CONFIG.MAX_RATING;

const RATING_LEVELS = [5, 4, 3, 2, 1];

const Stars = ({ rating, className = "" }) => (
  <span className={`rv-star ${className}`}>
    <i className={`bi ${rating >= 1 ? "bi-star-fill" : "bi-star"}`} />
    <i className={`bi ${rating >= 2 ? "bi-star-fill" : "bi-star"}`} />
    <i className={`bi ${rating >= 3 ? "bi-star-fill" : "bi-star"}`} />
    <i className={`bi ${rating >= 4 ? "bi-star-fill" : "bi-star"}`} />
    <i className={`bi ${rating >= 5 ? "bi-star-fill" : "bi-star"}`} />
  </span>
);

const Reviews = ({ product }) => {
  const [currentPage, setCurrentPage] = useState(1);

  if (!product) return null;

  const { title, reviews = [] } = product;

  const ratingStats = reviews.reduce(
    (stats, review) => {
      const rating = review.rating || 0;

      stats.total += rating;

      if (rating >= 1 && rating <= MAX_RATING) {
        stats.counts[rating]++;
      }

      return stats;
    },
    {
      total: 0,
      counts: Array(MAX_RATING + 1).fill(0),
    },
  );

  const totalRatings = reviews.length;
  const avgRating = totalRatings ? ratingStats.total / totalRatings : 0;

  const roundedAvg = Math.round(avgRating);

  const maxCount = Math.max(
    ...RATING_LEVELS.map((star) => ratingStats.counts[star]),
    1,
  );

  return (
    <div className="pdp-mod-review">
      <div className="reviews-card">
        <div className="rv-header">
          <h3 className="rv-title">Ratings &amp; Reviews of {title}</h3>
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
            {RATING_LEVELS.map((star) => {
              const count = ratingStats.counts[star];

              return (
                <div className="rv-breakdown-row" key={star}>
                  <Stars rating={star} className="rv-star-sm" />

                  <div className="rv-bar-track">
                    <div
                      className="rv-bar-fill"
                      style={{
                        width: `${(count / maxCount) * 100}%`,
                      }}
                    />
                  </div>

                  <span className="rv-breakdown-count">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rv-toolbar">
          <span className="rv-toolbar-title">Product Reviews</span>

          <div className="rv-toolbar-actions">
            <button className="rv-toolbar-btn" type="button">
              <i className="bi bi-arrow-down-up" />
              <span>
                Sort: <strong>Relevance</strong>
              </span>
            </button>

            <button className="rv-toolbar-btn" type="button">
              <i className="bi bi-funnel" />
              <span>
                Filter: <strong>All star</strong>
              </span>
            </button>
          </div>
        </div>

        <div className="rv-list">
          {reviews.map((review) => (
            <div className="rv-item" key={review.id}>
              <Stars rating={review.rating} className="rv-star-md" />

              <p className="rv-username">{review.userName}</p>

              <p className="rv-comment">{review.comment}</p>

              {review.images?.length > 0 && (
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
