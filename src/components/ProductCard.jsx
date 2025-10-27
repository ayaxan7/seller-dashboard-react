import React from 'react';

// Placeholder SVG image for missing/broken images
const placeholderDataUrl = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
    <rect width="100%" height="100%" fill="#f0f0f0"/>
    <g fill="#cfcfcf">
      <rect x="40" y="40" width="520" height="320" rx="12"/>
    </g>
  </svg>
`);

// Format price as currency (INR)
const priceFormatter = new Intl.NumberFormat(undefined, { 
  style: 'currency', 
  currency: 'INR', 
  maximumFractionDigits: 2 
});

// Truncate text to a given length and add ellipsis
function truncate(text, max = 140) {
  if (!text) return '';
  return text.length > max ? text.slice(0, max - 1) + '…' : text;
}

function ProductCard({ product }) {
  const { id, name, price, description, imageUrl, vendorId, email } = product;

  const handleImageError = (e) => {
    e.target.src = placeholderDataUrl;
  };

  // Use email from product document if available, otherwise fall back to vendorId
  const vendorContact = email || vendorId || 'N/A';

  return (
    <article className="product-card" role="article" aria-label={name || 'Product'}>
      <img
        alt={`${name || 'Product image'}`}
        loading="lazy"
        src={imageUrl || placeholderDataUrl}
        onError={handleImageError}
      />
      <div className="product-info">
        <h2 className="product-name">{name || 'Untitled product'}</h2>
        <div className="product-price">
          {typeof price === 'number' ? priceFormatter.format(price) : 'Price unavailable'}
        </div>
        <p className="product-desc">
          {truncate(description || 'No description provided', 140)}
        </p>
        <div className="footer-row">
          <small style={{ color: 'var(--muted)' }}>
            Vendor contact: {vendorContact}
          </small>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
