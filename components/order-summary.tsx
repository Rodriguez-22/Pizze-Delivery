"use client"

import { ScrollArea } from "@/components/ui/scroll-area"

interface OrderSummaryProps {
  cartItems: any[]
  totalPrice: number
}

export default function OrderSummary({ cartItems, totalPrice }: OrderSummaryProps) {
  return (
    <div className="sticky top-8 bg-card rounded-xl shadow-lg border border-border p-6 animate-slide-in-up">
      <h2 className="text-xl font-bold text-foreground mb-4">Resumen de Pedido</h2>

      <ScrollArea className="h-[300px] pr-4 mb-4">
        <div className="space-y-3">
          {cartItems.map((item) => (
            <div key={item.id} className="bg-muted/30 p-3 rounded-lg">
              <div className="flex justify-between items-start mb-1">
                <div className="flex-1">
                  <p className="font-semibold text-sm text-foreground">{item.product.name}</p>
                  <p className="text-xs text-muted-foreground">Cantidad: {item.quantity}</p>
                </div>
                <span className="font-bold text-primary text-sm">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
              {(item.customizations.extras.length > 0 ||
                item.customizations.glutenFree ||
                item.customizations.halfHalf) && (
                <p className="text-xs text-muted-foreground border-t border-border pt-1 mt-1">
                  {item.customizations.extras.length > 0 && `${item.customizations.extras.length} extras • `}
                  {item.customizations.glutenFree && `Sin gluten • `}
                  {item.customizations.halfHalf && `Mitad y mitad`}
                </p>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="border-t border-border pt-4 space-y-3">
        <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Subtotal:</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Delivery:</span>
            <span>Gratis 🎉</span>
          </div>
          <div className="border-t border-primary/20 pt-2 flex justify-between font-bold text-lg text-primary">
            <span>Total:</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
