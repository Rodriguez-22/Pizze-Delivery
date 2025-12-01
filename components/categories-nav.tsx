"use client"

type Category = "pizzas" | "montaditos" | "compartir" | "bebidas" | "infantil" | "bocadillos"

const CATEGORIES: { label: string; value: Category }[] = [
  { label: "🍕 Pizzas", value: "pizzas" },
  { label: "🥖 Montaditos", value: "montaditos" },
  { label: "🍽️ Para Compartir", value: "compartir" },
  { label: "🥤 Bebidas", value: "bebidas" },
  { label: "🧒 Menú Infantil", value: "infantil" },
  { label: "🌮 Bocadillos", value: "bocadillos" },
]

interface CategoriesNavProps {
  selectedCategory: Category
  onSelectCategory: (category: Category) => void
}

export default function CategoriesNav({ selectedCategory, onSelectCategory }: CategoriesNavProps) {
  return (
    <nav className="mb-10 animate-slide-in-up">
      <div className="flex flex-wrap gap-3 bg-card p-4 rounded-xl shadow-md border border-border">
        {CATEGORIES.map((category) => (
          <button
            key={category.value}
            onClick={() => onSelectCategory(category.value)}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
              selectedCategory === category.value
                ? "bg-primary text-primary-foreground shadow-lg scale-105"
                : "bg-muted text-foreground hover:bg-accent hover:text-accent-foreground"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
