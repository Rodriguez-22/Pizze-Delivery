"use client"

import { useState, useMemo } from "react"
import Header from "@/components/header"
import CategoriesNav from "@/components/categories-nav"
import ProductsGrid from "@/components/products-grid"
import ShoppingCart from "@/components/shopping-cart"
import OrderForm from "@/components/order-form"
import { products } from "@/lib/products"

type Category = "pizzas" | "montaditos" | "compartir" | "bebidas" | "infantil" | "bocadillos"

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("pizzas")
  const [cartItems, setCartItems] = useState<any[]>([])
  const [showOrderForm, setShowOrderForm] = useState(false)

  const filteredProducts = useMemo(() => products.filter((p) => p.category === selectedCategory), [selectedCategory])

  const handleAddToCart = (product: any, customizations: any) => {
    const newItem = {
      id: `${product.id}-${Date.now()}`,
      product,
      customizations,
      quantity: 1,
      price: calculatePrice(product.price, customizations),
    }
    setCartItems([...cartItems, newItem])
  }

  const handleRemoveFromCart = (itemId: string) => {
    setCartItems(cartItems.filter((item) => item.id !== itemId))
  }

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    setCartItems(cartItems.map((item) => (item.id === itemId ? { ...item, quantity } : item)))
  }

  const calculatePrice = (basePrice: number, customizations: any) => {
    let total = basePrice
    if (customizations.extras) {
      total += customizations.extras.length * 1.5
    }
    if (customizations.glutenFree) total += 2
    return total
  }

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (showOrderForm) {
    return <OrderForm cartItems={cartItems} totalPrice={totalPrice} onBack={() => setShowOrderForm(false)} />
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sección principal de productos */}
          <div className="lg:col-span-3">
            <CategoriesNav selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
            <ProductsGrid products={filteredProducts} onAddToCart={handleAddToCart} />
          </div>

          {/* Carrito de compra */}
          <div className="lg:col-span-1">
            <ShoppingCart
              items={cartItems}
              totalPrice={totalPrice}
              onRemoveItem={handleRemoveFromCart}
              onUpdateQuantity={handleUpdateQuantity}
              onCheckout={() => setShowOrderForm(true)}
            />
          </div>
        </div>
      </div>
    </main>
  )
}
