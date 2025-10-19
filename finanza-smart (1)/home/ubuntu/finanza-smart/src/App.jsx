import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { TrendingUp, Wallet, PiggyBank, LineChart, BookOpen, ArrowRight, Menu, X } from 'lucide-react'
import './App.css'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const articles = [
    {
      id: 1,
      title: "Come Iniziare a Investire con Poco Capitale",
      excerpt: "Scopri le strategie migliori per iniziare a investire anche con budget limitati. Impara a costruire un portafoglio diversificato partendo da zero.",
      category: "Investimenti",
      readTime: "5 min",
      icon: TrendingUp
    },
    {
      id: 2,
      title: "Guida Completa al Risparmio Automatico",
      excerpt: "Automatizza i tuoi risparmi e raggiungi i tuoi obiettivi finanziari senza sforzo. Tecniche e strumenti per risparmiare in modo intelligente.",
      category: "Risparmio",
      readTime: "7 min",
      icon: PiggyBank
    },
    {
      id: 3,
      title: "Budget Familiare: Metodi Efficaci per il 2025",
      excerpt: "Impara a gestire il budget familiare con metodi testati e comprovati. Strumenti digitali e strategie per tenere sotto controllo le spese.",
      category: "Budgeting",
      readTime: "6 min",
      icon: Wallet
    },
    {
      id: 4,
      title: "ETF vs Fondi Comuni: Quale Scegliere?",
      excerpt: "Analisi comparativa tra ETF e fondi comuni di investimento. Vantaggi, svantaggi e quale strumento è più adatto alle tue esigenze.",
      category: "Investimenti",
      readTime: "8 min",
      icon: LineChart
    },
    {
      id: 5,
      title: "Educazione Finanziaria: Da Dove Iniziare",
      excerpt: "Le basi dell'educazione finanziaria spiegate in modo semplice. Concetti fondamentali che tutti dovrebbero conoscere per gestire meglio il proprio denaro.",
      category: "Educazione",
      readTime: "10 min",
      icon: BookOpen
    },
    {
      id: 6,
      title: "Criptovalute: Guida per Principianti",
      excerpt: "Tutto quello che devi sapere sulle criptovalute prima di investire. Rischi, opportunità e come iniziare in sicurezza nel mondo crypto.",
      category: "Investimenti",
      readTime: "9 min",
      icon: TrendingUp
    }
  ]

  const categories = [
    { name: "Investimenti", count: 24 },
    { name: "Risparmio", count: 18 },
    { name: "Budgeting", count: 15 },
    { name: "Criptovalute", count: 12 },
    { name: "Educazione Finanziaria", count: 20 }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-emerald-600" />
              <h1 className="text-2xl font-bold text-slate-900">Finanza Smart</h1>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-slate-700 hover:text-emerald-600 transition-colors font-medium">Home</a>
              <a href="#articoli" className="text-slate-700 hover:text-emerald-600 transition-colors font-medium">Articoli</a>
              <a href="#categorie" className="text-slate-700 hover:text-emerald-600 transition-colors font-medium">Categorie</a>
              <a href="#chi-siamo" className="text-slate-700 hover:text-emerald-600 transition-colors font-medium">Chi Siamo</a>
              <Button className="bg-emerald-600 hover:bg-emerald-700">Newsletter</Button>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 flex flex-col space-y-4">
              <a href="#home" className="text-slate-700 hover:text-emerald-600 transition-colors font-medium">Home</a>
              <a href="#articoli" className="text-slate-700 hover:text-emerald-600 transition-colors font-medium">Articoli</a>
              <a href="#categorie" className="text-slate-700 hover:text-emerald-600 transition-colors font-medium">Categorie</a>
              <a href="#chi-siamo" className="text-slate-700 hover:text-emerald-600 transition-colors font-medium">Chi Siamo</a>
              <Button className="bg-emerald-600 hover:bg-emerald-700 w-full">Newsletter</Button>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            Prendi il Controllo delle Tue <span className="text-emerald-600">Finanze</span>
          </h2>
          <p className="text-xl text-slate-600 mb-8 leading-relaxed">
            Guide pratiche, consigli esperti e strategie comprovate per gestire al meglio il tuo denaro, 
            risparmiare con intelligenza e investire con successo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-lg px-8 py-6">
              Inizia Ora
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2">
              Scopri di Più
            </Button>
          </div>
        </div>

        {/* Ad Space Placeholder - Top */}
        <div className="max-w-4xl mx-auto mt-16">
          <div className="bg-slate-100 border-2 border-dashed border-slate-300 rounded-lg p-8 text-center">
            <p className="text-slate-500 font-medium">Spazio Pubblicitario Google AdSense</p>
            <p className="text-slate-400 text-sm mt-2">728x90 Leaderboard</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-emerald-600 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-emerald-100">Articoli Pubblicati</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50K+</div>
              <div className="text-emerald-100">Lettori Mensili</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-emerald-100">Categorie</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.8/5</div>
              <div className="text-emerald-100">Valutazione Media</div>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Section */}
      <section id="articoli" className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Articoli in Evidenza</h3>
            <p className="text-lg text-slate-600">Le migliori guide per migliorare la tua situazione finanziaria</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => {
              const Icon = article.icon
              return (
                <Card key={article.id} className="hover:shadow-xl transition-all duration-300 cursor-pointer group border-slate-200">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-3">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                        {article.category}
                      </span>
                      <Icon className="h-5 w-5 text-emerald-600" />
                    </div>
                    <CardTitle className="text-xl group-hover:text-emerald-600 transition-colors">
                      {article.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-slate-600 mb-4 leading-relaxed">
                      {article.excerpt}
                    </CardDescription>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-500">{article.readTime} di lettura</span>
                      <ArrowRight className="h-4 w-4 text-emerald-600 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Ad Space Placeholder - Mid Content */}
          <div className="mt-12">
            <div className="bg-slate-100 border-2 border-dashed border-slate-300 rounded-lg p-8 text-center">
              <p className="text-slate-500 font-medium">Spazio Pubblicitario Google AdSense</p>
              <p className="text-slate-400 text-sm mt-2">336x280 Large Rectangle</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" className="border-2">
              Vedi Tutti gli Articoli
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categorie" className="bg-slate-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Esplora per Categoria</h3>
              <p className="text-lg text-slate-600">Trova gli argomenti che ti interessano di più</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categories.map((category, index) => (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-emerald-600 border-2">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{category.name}</CardTitle>
                      <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                        {category.count}
                      </span>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <Card className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-0">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl mb-3">Resta Aggiornato</CardTitle>
              <CardDescription className="text-emerald-50 text-lg">
                Ricevi i migliori consigli finanziari direttamente nella tua casella di posta
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="email" 
                  placeholder="La tua email" 
                  className="flex-1 px-4 py-3 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-300"
                />
                <Button className="bg-white text-emerald-600 hover:bg-emerald-50 font-semibold px-8">
                  Iscriviti
                </Button>
              </div>
              <p className="text-emerald-100 text-sm mt-4 text-center">
                Unisciti a oltre 10.000 lettori. Niente spam, solo contenuti di valore.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <TrendingUp className="h-6 w-6 text-emerald-500" />
                <h4 className="text-white font-bold text-lg">Finanza Smart</h4>
              </div>
              <p className="text-sm leading-relaxed">
                La tua guida affidabile per navigare il mondo della finanza personale e degli investimenti.
              </p>
            </div>
            
            <div>
              <h5 className="text-white font-semibold mb-4">Categorie</h5>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Investimenti</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Risparmio</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Budgeting</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Criptovalute</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="text-white font-semibold mb-4">Risorse</h5>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Guide</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Calcolatori</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Glossario</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">FAQ</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="text-white font-semibold mb-4">Legale</h5>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Termini di Servizio</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Contatti</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 text-center text-sm">
            <p>&copy; 2025 Finanza Smart. Tutti i diritti riservati.</p>
            <p className="mt-2 text-slate-400">
              Le informazioni fornite sono solo a scopo educativo e non costituiscono consulenza finanziaria.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
