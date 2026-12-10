import './ProductCard.css'

// Yulduzchalar: rating nechta bo'lsa, shuncha sariq yulduz
function Stars({ rating, max = 5 }) {
  return (
    <div className="stars" aria-label={`${rating} / ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < rating ? 'star star--on' : 'star'}>
          ★
        </span>
      ))}
    </div>
  )
}

// Narx darajasi: $ belgilarining bir qismi qora, qolgani och rangda
function Affordability({ level, max = 4 }) {
  return (
    <span className="afford">
      <span className="afford__on">{'$'.repeat(level)}</span>
      <span className="afford__off">{'$'.repeat(max - level)}</span>
    </span>
  )
}

function ProductCard({
  image,
  title,
  rating,
  reviews,
  description,
  tags = [],
  servingSize,
  totalServings,
  affordability,
  price,
}) {
  return (
    <article className="card">
      <div className="card__image">
        <img src={image} alt={title} loading="lazy" />
      </div>

      <div className="card__body">
        <h3 className="card__title">{title}</h3>

        <div className="card__rating">
          <Stars rating={rating} />
          <span className="card__reviews">({reviews})</span>
        </div>

        <p className="card__desc">{description}</p>

        <ul className="card__tags">
          {tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>

        <dl className="card__info">
          <div className="info-row">
            <dt>Serving Size</dt>
            <dd>{servingSize}</dd>
          </div>
          <div className="info-row">
            <dt>Total Servings</dt>
            <dd>{totalServings}</dd>
          </div>
          <div className="info-row">
            <dt>Affordability</dt>
            <dd>
              <Affordability level={affordability} />
            </dd>
          </div>
        </dl>

        <button className="card__btn" type="button">
          Buy now - ${price}
        </button>
      </div>
    </article>
  )
}

export default ProductCard
