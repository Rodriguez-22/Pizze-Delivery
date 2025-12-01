"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import OrderSummary from "./order-summary"

interface OrderFormProps {
  cartItems: any[]
  totalPrice: number
  onBack: () => void
}

export default function OrderForm({ cartItems, totalPrice, onBack }: OrderFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    notes: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const WHATSAPP_NUMBER = "34600000000" // Cambia esto por tu número de WhatsApp

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim() || !formData.phone.trim() || !formData.address.trim()) {
      alert("Por favor, completa todos los campos requeridos")
      return
    }

    setIsSubmitting(true)

    // Construir el mensaje para WhatsApp
    const orderMessage = buildWhatsAppMessage()

    // Crear URL de WhatsApp
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderMessage)}`

    // Abrir WhatsApp
    window.open(whatsappURL, "_blank")

    setIsSubmitting(false)
    onBack()
  }

  const buildWhatsAppMessage = () => {
    const header = `*NUEVO PEDIDO - El Tito Pizzería*\n\n`
    const customerInfo = `*Datos del Cliente:*\n• Nombre: ${formData.name}\n• Teléfono: ${formData.phone}\n• Dirección: ${formData.address}\n`

    const items = cartItems
      .map((item) => {
        let itemText = `• ${item.product.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`
        if (item.customizations.extras.length > 0) {
          itemText += ` (${item.customizations.extras.length} extras)`
        }
        if (item.customizations.glutenFree) {
          itemText += ` • Sin gluten`
        }
        if (item.customizations.halfHalf) {
          itemText += ` • Mitad y mitad`
        }
        return itemText
      })
      .join("\n")

    const orderItems = `\n*Productos:*\n${items}\n`
    const total = `\n*TOTAL: $${totalPrice.toFixed(2)}*`
    const notes = formData.notes ? `\n*Notas: ${formData.notes}` : ""

    return header + customerInfo + orderItems + total + notes
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Button onClick={onBack} variant="outline" className="mb-6 bg-transparent">
          ← Volver al carrito
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulario */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-xl shadow-lg border border-border p-8 animate-slide-in-up">
              <h1 className="text-3xl font-bold text-foreground mb-2">Completa tu Pedido</h1>
              <p className="text-muted-foreground mb-8">Ingresa tus datos para que podamos entregarle tu pedido</p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-base font-semibold">
                    Nombre Completo *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Juan García"
                    className="mt-2 py-3"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-base font-semibold">
                    Teléfono Móvil *
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="600 000 000"
                    className="mt-2 py-3"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="address" className="text-base font-semibold">
                    Dirección de Entrega *
                  </Label>
                  <Input
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Calle Principal 123, Apartamento 4B"
                    className="mt-2 py-3"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="notes" className="text-base font-semibold">
                    Notas Especiales (Opcional)
                  </Label>
                  <Textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Ej: Llamar al timbre, dejar en portería, etc."
                    className="mt-2 py-3 resize-none"
                    rows={4}
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-4 text-lg"
                >
                  {isSubmitting ? "Enviando..." : "📱 Enviar Pedido por WhatsApp"}
                </Button>
              </form>
            </div>
          </div>

          {/* Resumen de pedido */}
          <div className="lg:col-span-1">
            <OrderSummary cartItems={cartItems} totalPrice={totalPrice} />
          </div>
        </div>
      </div>
    </main>
  )
}
