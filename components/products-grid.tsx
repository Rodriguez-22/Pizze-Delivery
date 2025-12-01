"use client"
import ProductCard from "./product-card"

interface ProductsGridProps {
  products: any[]
  onAddToCart: (product: any, customizations: any) => void
}

export default function ProductsGrid({ products, onAddToCart }: ProductsGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 animate-slide-in-up">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  )
}
