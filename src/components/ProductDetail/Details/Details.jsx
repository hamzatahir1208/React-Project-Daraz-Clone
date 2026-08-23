import './Details.css';

const Details = ({ product }) => {
  if (!product) return null;

  const { name, details = [], specifications = [] } = product;

  const specRows = [];
  for (let i = 0; i < specifications.length; i += 2) {
    specRows.push(specifications.slice(i, i + 2));
  }

  return (
    <div className="product-details-card">
      <div className="pd-header">
        <h3 className="pd-title">Product details of {name}</h3>
      </div>

      <div className="pd-body">
        {details.length > 0 && (
          <ul className="pd-bullet-list">
            {details.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        <div className="pd-divider" />

        <p className="pd-name">{name}</p>

        <div className="pd-divider" />
      </div>

      {specifications.length > 0 && (
        <div className="pd-spec-section">
          <h4 className="pd-spec-title">Specifications of {name}</h4>

          <div className="pd-spec-grid">
            {specRows.map((row) => (
              <div className="pd-spec-row" key={row.map((s) => s.label).join('-')}>
                {row.map((spec) => (
                  <div className="pd-spec-item" key={spec.label}>
                    <span className="pd-spec-label">{spec.label}</span>
                    <span className="pd-spec-value">{spec.value}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Details;
