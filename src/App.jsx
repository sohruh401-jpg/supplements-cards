import ProductCard from './components/ProductCard.jsx'
import { products } from './data.js'

function App() {
  return (
    <main className="page">
      <section className="supplements">
        <h2 className="supplements__title">Supplements</h2>

        <div className="cards">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              image={product.image}
              title={product.title}
              rating={product.rating}
              reviews={product.reviews}
              description={product.description}
              tags={product.tags}
              servingSize={product.servingSize}
              totalServings={product.totalServings}
              affordability={product.affordability}
              price={product.price}
            />
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
