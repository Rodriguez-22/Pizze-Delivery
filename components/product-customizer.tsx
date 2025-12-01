"use client"

import { useMemo } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const EXTRAS = [
  { id: "extra-cheese", label: "Queso Extra", price: 1.5 },
  { id: "extra-ham", label: "Jamón Extra", price: 2 },
  { id: "extra-pepperoni", label: "Pepperoni Extra", price: 2 },
  { id: "extra-mushrooms", label: "Champiñones Extra", price: 1.5 },
  { id: "extra-onion", label: "Cebolla Extra", price: 0.5 },
]

interface ProductCustomizerProps {
  product: any
  customizations: any
  onCustomizationsChange: (customizations: any) => void
}

export default function ProductCustomizer({ product, customizations, onCustomizationsChange }: ProductCustomizerProps) {
  const extraPrice = useMemo(() => customizations.extras.length * 1.5, [customizations.extras])

  const glutenPrice = customizations.glutenFree ? 2 : 0
  const totalPrice = product.price + extraPrice + glutenPrice

  const handleExtraToggle = (extraId: string) => {
    const newExtras = customizations.extras.includes(extraId)
      ? customizations.extras.filter((id: string) => id !== extraId)
      : [...customizations.extras, extraId]
    onCustomizationsChange({ ...customizations, extras: newExtras })
  }

  const handleRemoveIngredient = (ingredient: string) => {
    const newRemove = customizations.remove.includes(ingredient)
      ? customizations.remove.filter((ing: string) => ing !== ingredient)
      : [...customizations.remove, ingredient]
    onCustomizationsChange({ ...customizations, remove: newRemove })
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold text-lg mb-3 text-foreground">Personalización</h3>

        {/* Gluten Free */}
        <div className="space-y-3 mb-6 p-4 bg-muted/30 rounded-lg">
          <div className="flex items-center gap-3">
            <Checkbox
              id="gluten-free"
              checked={customizations.glutenFree}
              onCheckedChange={() =>
                onCustomizationsChange({
                  ...customizations,
                  glutenFree: !customizations.glutenFree,
                })
              }
            />
            <Label htmlFor="gluten-free" className="cursor-pointer text-base">
              Sin Gluten (+$2.00)
            </Label>
          </div>
        </div>

        {/* Half Half */}
        {product.category === "pizzas" && (
          <div className="space-y-3 mb-6 p-4 bg-muted/30 rounded-lg">
            <Label className="text-base font-semibold">Mitad y Mitad</Label>
            <RadioGroup
              value={customizations.halfHalf ? "yes" : "no"}
              onValueChange={(value) =>
                onCustomizationsChange({
                  ...customizations,
                  halfHalf: value === "yes",
                })
              }
            >
              <div className="flex items-center gap-3">
                <RadioGroupItem value="no" id="no-half" />
                <Label htmlFor="no-half" className="cursor-pointer">
                  Pizza completa
                </Label>
              </div>
              <div className="flex items-center gap-3">
                <RadioGroupItem value="yes" id="yes-half" />
                <Label htmlFor="yes-half" className="cursor-pointer">
                  Mitad y mitad (sin costo adicional)
                </Label>
              </div>
            </RadioGroup>
          </div>
        )}

        {/* Extras */}
        <div className="space-y-3 p-4 bg-muted/30 rounded-lg">
          <Label className="text-base font-semibold">Añadir Extras</Label>
          {EXTRAS.map((extra) => (
            <div key={extra.id} className="flex items-center gap-3">
              <Checkbox
                id={extra.id}
                checked={customizations.extras.includes(extra.id)}
                onCheckedChange={() => handleExtraToggle(extra.id)}
              />
              <Label htmlFor={extra.id} className="cursor-pointer flex-1">
                {extra.label}
              </Label>
              <span className="text-primary font-semibold">+${extra.price.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Resumen de precio */}
      <div className="bg-accent/10 p-4 rounded-lg border border-accent/30">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Precio base:</span>
            <span>${product.price.toFixed(2)}</span>
          </div>
          {extraPrice > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Extras:</span>
              <span>+${extraPrice.toFixed(2)}</span>
            </div>
          )}
          {glutenPrice > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Sin gluten:</span>
              <span>+${glutenPrice.toFixed(2)}</span>
            </div>
          )}
          <div className="border-t border-accent/30 pt-2 flex justify-between font-bold text-lg text-primary">
            <span>Total:</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
