"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import ProductCustomizer from "./product-customizer"

interface ProductCardProps {
  product: any
  onAddToCart: (product: any, customizations: any) => void
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [customizations, setCustomizations] = useState({
    extras: [],
    remove: [],
    glutenFree: false,
    halfHalf: false,
  })

  const handleAddToCart = () => {
    onAddToCart(product, customizations)
    setIsOpen(false)
    setCustomizations({
      extras: [],
      remove: [],
      glutenFree: false,
      halfHalf: false,
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <div className="bg-card rounded-xl shadow-md border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden group">
          <div className="h-48 bg-gradient-to-br from-accent to-primary relative overflow-hidden">
            <div className="w-full h-full flex items-center justify-center text-6xl">{product.emoji}</div>
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
          </div>
          <div className="p-4">
            <h3 className="font-bold text-lg text-foreground mb-1 line-clamp-2">{product.name}</h3>
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</span>
              <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">{product.category}</span>
            </div>
          </div>
        </div>
      </DialogTrigger>

      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {product.emoji} {product.name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <ProductCustomizer
            product={product}
            customizations={customizations}
            onCustomizationsChange={setCustomizations}
          />

          <div className="flex gap-4 pt-4 border-t border-border">
            <Button variant="outline" onClick={() => setIsOpen(false)} className="flex-1">
              Cancelar
            </Button>
            <Button onClick={handleAddToCart} className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
              Añadir al carrito
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
