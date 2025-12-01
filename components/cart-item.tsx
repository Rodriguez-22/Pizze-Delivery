"use client"

import { Button } from "@/components/ui/button"
import { X, Plus, Minus } from "lucide-react"

interface CartItemProps {
  item: any
  onRemove: () => void
  onUpdateQuantity: (quantity: number) => void
}

export default function CartItem({ item, onRemove, onUpdateQuantity }: CartItemProps) {
  return (
    <div className="bg-muted/30 p-3 rounded-lg border border-border">
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <h4 className="font-semibold text-foreground">{item.product.name}</h4>
          <p className="text-xs text-muted-foreground mt-1">
            {item.customizations.extras.length > 0 && `Extras: ${item.customizations.extras.length}`}
            {item.customizations.glutenFree && " • Sin gluten"}
            {item.customizations.halfHalf && " • Mitad y mitad"}
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onRemove}
          className="h-auto p-1 hover:bg-destructive/10 hover:text-destructive"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onUpdateQuantity(Math.max(1, item.quantity - 1))}
            className="h-8 w-8 p-0"
          >
            <Minus className="w-3 h-3" />
          </Button>
          <span className="w-6 text-center font-semibold">{item.quantity}</span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onUpdateQuantity(item.quantity + 1)}
            className="h-8 w-8 p-0"
          >
            <Plus className="w-3 h-3" />
          </Button>
        </div>
        <span className="font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</span>
      </div>
    </div>
  )
}
