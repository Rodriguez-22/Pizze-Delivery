export default function Header() {
  return (
    <header className="bg-gradient-to-r from-primary to-accent py-8 shadow-lg animate-slide-in-down">
      <div className="container mx-auto px-4 text-center">
        <div className="inline-block">
          <h1 className="text-5xl font-bold text-primary-foreground mb-2 tracking-tight">🍕 El Tito Pizzería</h1>
          <p className="text-primary-foreground/90 text-lg">
            Las mejores pizzas y comidas caseras. ¡Pide tu delivery ahora!
          </p>
        </div>
      </div>
    </header>
  )
}
