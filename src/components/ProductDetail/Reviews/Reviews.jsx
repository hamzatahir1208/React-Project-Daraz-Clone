import { useMemo, useState } from "react";
import Popover from "../../Popover/Popover";
import Pagination from "../../Pagination/Pagination";
import FilterMenu from "./FilterMenu";
import SortMenu from "./SortMenu";
import ReviewOptionsMenu from "./ReviewOptionsMenu";
import "./Reviews.css";

const REVIEWS_CONFIG = {
  MAX_RATING: 5,
};

const MAX_RATING = REVIEWS_CONFIG.MAX_RATING;
const REVIEWS_PER_PAGE = 2;

const RATING_LEVELS = [5, 4, 3, 2, 1];
const EMPTY_REVIEWS = [];

const SORT_LABELS = {
  relevance: "Relevance",
  recent: "Recent",
  "rating-high": "Rating: High to Low",
  "rating-low": "Rating: Low to High",
};

const FILTER_LABELS = {
  all: "All star",
  5: "5 star",
  4: "4 star",
  3: "3 star",
  2: "2 star",
  1: "1 star",
};

const REVIEW_POPOVERS = {
  SORT: "sort",
  FILTER: "filter",
};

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
  const [sortBy, setSortBy] = useState("relevance");
  const [filterByStar, setFilterByStar] = useState("all");
  const [activePopover, setActivePopover] = useState(null);
  const [notHelpfulReviews, setNotHelpfulReviews] = useState({});

  const { title, reviews = EMPTY_REVIEWS } = product || {};

  const displayedReviews = useMemo(() => {
    const filteredReviews = filterByStar === "all"
      ? reviews
      : reviews.filter((review) => review.rating === filterByStar);

    const sortedReviews = [...filteredReviews];

    if (sortBy === "recent") {
      sortedReviews.sort((firstReview, secondReview) => (
        new Date(secondReview.date).getTime() - new Date(firstReview.date).getTime()
      ));
    } else if (sortBy === "rating-high") {
      sortedReviews.sort((firstReview, secondReview) => secondReview.rating - firstReview.rating);
    } else if (sortBy === "rating-low") {
      sortedReviews.sort((firstReview, secondReview) => firstReview.rating - secondReview.rating);
    }

    return sortedReviews;
  }, [reviews, sortBy, filterByStar]);

  const totalPages = Math.ceil(displayedReviews.length / REVIEWS_PER_PAGE);
  const displayedPage = Math.min(currentPage, totalPages || 1);

  const paginatedReviews = useMemo(() => {
    const firstReviewIndex = (displayedPage - 1) * REVIEWS_PER_PAGE;
    return displayedReviews.slice(firstReviewIndex, firstReviewIndex + REVIEWS_PER_PAGE);
  }, [displayedReviews, displayedPage]);

  const handleSortSelect = (value) => {
    setSortBy(value);
    setCurrentPage(1);
    setActivePopover(null);
  };

  const handleFilterSelect = (value) => {
    setFilterByStar(value);
    setCurrentPage(1);
    setActivePopover(null);
  };

  const handleToggleNotHelpful = (reviewId) => {
    setNotHelpfulReviews((prev) => ({
      ...prev,
      [reviewId]: !prev[reviewId],
    }));
    setActivePopover(null);
  };

  const handleReportAbuse = (reviewId) => {
    // TODO: Integrate with report abuse endpoint / modal flow when available
    console.log(`[Report Abuse] Review ID: ${reviewId}`);
    setActivePopover(null);
  };

  const openSortPopover = () => setActivePopover(REVIEW_POPOVERS.SORT);
  const openFilterPopover = () => setActivePopover(REVIEW_POPOVERS.FILTER);
  const closePopover = () => setActivePopover(null);

  if (!product) return null;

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
            <Popover
              className="rv-toolbar-popover"
              contentClassName="rv-dropdown-menu rv-sort-menu"
              isOpen={activePopover === REVIEW_POPOVERS.SORT}
              onOpen={openSortPopover}
              onClose={closePopover}
              trigger={(
                <button className="rv-toolbar-btn" type="button">
                  <i className="bi bi-arrow-down-up" />
                  <span>
                    Sort: <strong>{SORT_LABELS[sortBy]}</strong>
                  </span>
                </button>
              )}
            >
              <SortMenu selectedValue={sortBy} onSelect={handleSortSelect} />
            </Popover>

            <Popover
              className="rv-toolbar-popover"
              contentClassName="rv-dropdown-menu rv-filter-menu"
              isOpen={activePopover === REVIEW_POPOVERS.FILTER}
              onOpen={openFilterPopover}
              onClose={closePopover}
              trigger={(
                <button className="rv-toolbar-btn" type="button">
                  <i className="bi bi-funnel" />
                  <span>
                    Filter: <strong>{FILTER_LABELS[filterByStar]}</strong>
                  </span>
                </button>
              )}
            >
              <FilterMenu selectedValue={filterByStar} onSelect={handleFilterSelect} />
            </Popover>
          </div>
        </div>

        <div className="rv-list">
          {paginatedReviews.length > 0 ? (
            paginatedReviews.map((review) => {
              const isNotHelpful = Boolean(notHelpfulReviews[review.id]);
              const popoverId = `review-options-${review.id}`;

              return (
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

                    <Popover
                      className="rv-review-popover"
                      contentClassName="rv-dropdown-menu rv-review-options-menu"
                      isOpen={activePopover === popoverId}
                      onOpen={() => setActivePopover(popoverId)}
                      onClose={closePopover}
                      trigger={(
                        <button
                          type="button"
                          className="rv-menu-btn"
                          aria-label="More options"
                        >
                          <i className="bi bi-three-dots-vertical rv-menu" />
                        </button>
                      )}
                    >
                      <ReviewOptionsMenu
                        isNotHelpful={isNotHelpful}
                        onToggleNotHelpful={() => handleToggleNotHelpful(review.id)}
                        onReportAbuse={() => handleReportAbuse(review.id)}
                      />
                    </Popover>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="rv-empty">No reviews match this star filter.</p>
          )}
        </div>

        <Pagination
          currentPage={displayedPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          className="review-pagination"
        />
      </div>
    </div>
  );
};

export default Reviews;
