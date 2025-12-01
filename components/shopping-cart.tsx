"use client"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import CartItem from "./cart-item"

interface ShoppingCartProps {
  items: any[]
  totalPrice: number
  onRemoveItem: (itemId: string) => void
  onUpdateQuantity: (itemId: string, quantity: number) => void
  onCheckout: () => void
}

export default function ShoppingCart({
  items,
  totalPrice,
  onRemoveItem,
  onUpdateQuantity,
  onCheckout,
}: ShoppingCartProps) {
  return (
    <div className="sticky top-8 bg-card rounded-xl shadow-lg border border-border p-6 animate-slide-in-up">
      <h2 className="text-2xl font-bold text-foreground mb-4">🛒 Tu Carrito</h2>

      {items.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg mb-2">Tu carrito está vacío</p>
          <p className="text-sm text-muted-foreground">¡Añade algunos productos deliciosos!</p>
        </div>
      ) : (
        <>
          <ScrollArea className="h-[400px] pr-4 mb-4">
            <div className="space-y-4">
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onRemove={() => onRemoveItem(item.id)}
                  onUpdateQuantity={(qty) => onUpdateQuantity(item.id, qty)}
                />
              ))}
            </div>
          </ScrollArea>

          <div className="border-t border-border pt-4 space-y-4">
            <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
              <div className="flex justify-between items-center mb-2">
                <span className="text-muted-foreground">Subtotal:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-sm text-muted-foreground mb-2">
                <span>Delivery:</span>
                <span>Gratis</span>
              </div>
              <div className="border-t border-primary/20 pt-2 flex justify-between items-center font-bold text-lg text-primary">
                <span>Total:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <Button
              onClick={onCheckout}
              disabled={items.length === 0}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 text-lg"
            >
              Continuar a Pago
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
