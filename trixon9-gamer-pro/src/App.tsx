import { useState } from 'react'
import {
  Gamepad2,
  Youtube,
  Download,
  Star,
  Play,
  ChevronRight,
  Trophy,
  Users,
  Zap,
  Monitor,
  Smartphone,
  Globe
} from 'lucide-react'

function App() {
  const [activeVideo, setActiveVideo] = useState<number | null>(null)

  const featuredVideos = [
    {
      title: "Atletico Madrid vs Manchester City",
      league: "UEFA Champions League",
      duration: "18:45",
      views: "125K"
    },
    {
      title: "Barcelona vs Real Madrid",
      league: "La Liga",
      duration: "22:30",
      views: "89K"
    },
    {
      title: "Liverpool vs Bayern Munich",
      league: "Champions League",
      duration: "19:15",
      views: "156K"
    }
  ]

  const gameFeatures = [
    {
      icon: <Download className="w-6 h-6" />,
      title: "Transferências 2026",
      description: "Elencos atualizados com todas as contratações da temporada"
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "UEFA Champions League",
      description: "Modo UCL com apresentação cinematográfica"
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Uniformes Oficiais",
      description: "Camisas e logos das equipes atualizados"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "60 FPS Suave",
      description: "Jogabilidade otimizada para Android"
    }
  ]

  const supportedDevices = [
    { icon: <Smartphone className="w-5 h-5" />, name: "Samsung Galaxy S21/S22/S23" },
    { icon: <Smartphone className="w-5 h-5" />, name: "Xiaomi Redmi Note 10/11/12" },
    { icon: <Smartphone className="w-5 h-5" />, name: "POCO X3/X4/X5" },
    { icon: <Smartphone className="w-5 h-5" />, name: "Realme 8/9/10 Pro" },
    { icon: <Smartphone className="w-5 h-5" />, name: "OnePlus Nord Series" },
    { icon: <Smartphone className="w-5 h-5" />, name: "Motorola Moto G Series" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        {/* Navigation */}
        <nav className="relative z-10 flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-xl flex items-center justify-center">
              <Gamepad2 className="w-6 h-6 text-gray-900" />
            </div>
            <span className="text-xl font-bold text-white">TRIXON9 <span className="text-emerald-400">GAMER PRO</span></span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#videos" className="text-gray-400 hover:text-white transition-colors">Vídeos</a>
            <a href="#recursos" className="text-gray-400 hover:text-white transition-colors">Recursos</a>
            <a href="#download" className="text-gray-400 hover:text-white transition-colors">Download</a>
            <button className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg font-medium transition-colors">
              <Youtube className="w-5 h-5" />
              Inscreva-se
            </button>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                NOVO: PES 2026 COM CÂMERA PS5
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                O Melhor Game de <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Futebol</span> no seu Android
              </h1>
              <p className="text-gray-400 text-lg mb-8">
                Experimente o eFootball PES 2026 PPSSPP com transferências atualizadas 2026, uniformes oficiais, câmera PS5 e 60 FPS de fluidez!
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-gray-900 px-6 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-emerald-500/25 transition-all">
                  <Play className="w-5 h-5" />
                  Ver Gameplay
                </button>
                <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-xl font-medium transition-colors border border-gray-700">
                  <Download className="w-5 h-5" />
                  Baixar Agora
                </button>
              </div>
              <div className="flex items-center gap-8 mt-10">
                <div>
                  <p className="text-3xl font-bold text-white">50K+</p>
                  <p className="text-gray-500 text-sm">Inscritos</p>
                </div>
                <div className="w-px h-12 bg-gray-700"></div>
                <div>
                  <p className="text-3xl font-bold text-white">200+</p>
                  <p className="text-gray-500 text-sm">Vídeos</p>
                </div>
                <div className="w-px h-12 bg-gray-700"></div>
                <div>
                  <p className="text-3xl font-bold text-white">1M+</p>
                  <p className="text-gray-500 text-sm">Visualizações</p>
                </div>
              </div>
            </div>
            <div className="relative">
              {/* Game Preview Card */}
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-1">
                <div className="bg-gray-900 rounded-3xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-cyan-500 to-emerald-500"></div>
                  <img
                    src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop"
                    alt="PES 2026 Gameplay"
                    className="w-full h-64 object-cover rounded-2xl mb-4"
                  />
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-white font-bold text-lg">Atletico vs Barcelona</h3>
                      <p className="text-gray-400 text-sm">UEFA Champions League • 4K 60FPS</p>
                    </div>
                    <button className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center hover:bg-emerald-400 transition-colors">
                      <Play className="w-5 h-5 text-gray-900 ml-1" />
                    </button>
                  </div>
                </div>
              </div>
              {/* Floating Badges */}
              <div className="absolute -top-4 -right-4 bg-emerald-500 text-gray-900 px-4 py-2 rounded-full font-bold text-sm shadow-lg shadow-emerald-500/25">
                NOVO 2026
              </div>
              <div className="absolute -bottom-4 -left-4 bg-cyan-500 text-gray-900 px-4 py-2 rounded-full font-bold text-sm shadow-lg shadow-cyan-500/25">
                CÂMERA PS5
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Videos Section */}
      <section id="videos" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Vídeos em Destaque</h2>
              <p className="text-gray-400">Assista aos melhores momentos dos nossos jogos</p>
            </div>
            <button className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium">
              Ver todos <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredVideos.map((video, index) => (
              <div
                key={index}
                className="group bg-gray-900/50 backdrop-blur border border-gray-800 rounded-2xl overflow-hidden hover:border-emerald-500/50 transition-all cursor-pointer"
                onClick={() => setActiveVideo(index)}
              >
                <div className="relative">
                  <img
                    src={`https://images.unsplash.com/photo-${index === 0 ? '1574629810360-7efbbe195018' : index === 1 ? '1551958219-acbc608c6377' : '1489945050610-96c4b1a0cf7e'}?w=400&h=250&fit=crop`}
                    alt={video.title}
                    className="w-full h-44 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-all">
                    <div className="w-14 h-14 bg-emerald-500/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 text-gray-900 ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/80 text-white px-2 py-1 rounded text-sm font-medium">
                    {video.duration}
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded text-xs font-medium">
                      {video.league}
                    </span>
                  </div>
                  <h3 className="text-white font-semibold mb-2 group-hover:text-emerald-400 transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{video.views} visualizações</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="recursos" className="py-20 px-6 bg-gradient-to-b from-transparent via-emerald-950/20 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full text-sm font-medium mb-4 inline-block">
              RECURSOS DO JOGO
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Por que o PES 2026 é o <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">melhor</span>?
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Descubra todos os recursos que fazem nosso mod ser o mais baixado do Brasil
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {gameFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-900/50 backdrop-blur border border-gray-800 rounded-2xl p-6 hover:border-emerald-500/50 transition-all group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center text-emerald-400 mb-4 group-hover:from-emerald-500/30 group-hover:to-cyan-500/30 transition-all">
                  {feature.icon}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="mt-16 bg-gray-900/50 backdrop-blur border border-gray-800 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">Comparativo de Versões</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left py-4 px-4 text-gray-400 font-medium">Recurso</th>
                    <th className="text-center py-4 px-4 text-gray-400 font-medium">Versão Normal</th>
                    <th className="text-center py-4 px-4 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20">
                      <span className="text-emerald-400 font-bold">NOSSA VERSÃO 2026</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="text-white">
                  <tr className="border-b border-gray-800/50">
                    <td className="py-4 px-4">Transferências</td>
                    <td className="text-center py-4 px-4 text-gray-500">2019-2023</td>
                    <td className="text-center py-4 px-4 bg-emerald-500/10">
                      <span className="text-emerald-400 font-bold">2026 Atualizadas</span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-800/50">
                    <td className="py-4 px-4">Uniformes</td>
                    <td className="text-center py-4 px-4 text-gray-500">Obsoletos</td>
                    <td className="text-center py-4 px-4 bg-emerald-500/10">
                      <span className="text-emerald-400 font-bold">Temporada 25/26</span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-800/50">
                    <td className="py-4 px-4">Câmera</td>
                    <td className="text-center py-4 px-4 text-gray-500">Padrão PSP</td>
                    <td className="text-center py-4 px-4 bg-emerald-500/10">
                      <span className="text-emerald-400 font-bold">PS5 Style</span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-800/50">
                    <td className="py-4 px-4">FPS</td>
                    <td className="text-center py-4 px-4 text-gray-500">30 FPS</td>
                    <td className="text-center py-4 px-4 bg-emerald-500/10">
                      <span className="text-emerald-400 font-bold">60 FPS Suave</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 px-4">Rostos</td>
                    <td className="text-center py-4 px-4 text-gray-500">Genéricos</td>
                    <td className="text-center py-4 px-4 bg-emerald-500/10">
                      <span className="text-emerald-400 font-bold">Realistas HD</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Devices */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="bg-cyan-500/20 text-cyan-400 px-4 py-2 rounded-full text-sm font-medium mb-4 inline-block">
                COMPATIBILIDADE
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Testado em <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Centenas de Dispositivos</span>
              </h2>
              <p className="text-gray-400 mb-8">
                Nosso mod foi otimizado e testado nos smartphones mais populares do mercado brasileiro. Garanta a melhor experiência de jogo!
              </p>
              <div className="grid grid-cols-2 gap-4">
                {supportedDevices.map((device, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-gray-900/50 backdrop-blur border border-gray-800 rounded-xl px-4 py-3"
                  >
                    <div className="text-emerald-400">{device.icon}</div>
                    <span className="text-gray-300 text-sm">{device.name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 rounded-3xl p-8 border border-emerald-500/20">
                <div className="text-center mb-8">
                  <Monitor className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Configurações Recomendadas</h3>
                  <p className="text-gray-400">Para a melhor experiência</p>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center bg-gray-900/80 rounded-xl px-4 py-3">
                    <span className="text-gray-300">Renderização</span>
                    <span className="text-emerald-400 font-bold">OpenGL / Vulkan</span>
                  </div>
                  <div className="flex justify-between items-center bg-gray-900/80 rounded-xl px-4 py-3">
                    <span className="text-gray-300">Resolução</span>
                    <span className="text-emerald-400 font-bold">2x ou 4x PSP</span>
                  </div>
                  <div className="flex justify-between items-center bg-gray-900/80 rounded-xl px-4 py-3">
                    <span className="text-gray-300">Anti-Aliasing</span>
                    <span className="text-emerald-400 font-bold">Ativado</span>
                  </div>
                  <div className="flex justify-between items-center bg-gray-900/80 rounded-xl px-4 py-3">
                    <span className="text-gray-300">VSync</span>
                    <span className="text-emerald-400 font-bold">Ligado</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="download" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-emerald-600 to-cyan-600 rounded-3xl p-1">
            <div className="bg-gray-900 rounded-3xl p-8 md:p-12 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <Gamepad2 className="w-10 h-10 text-gray-900" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Pronto para Jogar?
              </h2>
              <p className="text-gray-300 mb-8 max-w-xl mx-auto">
                Assista ao tutorial completo de instalação no nosso canal do YouTube e comece a jogar o melhor mod de PES para Android agora!
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="https://www.youtube.com/@trixon9gamerpro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-xl font-bold transition-all hover:scale-105"
                >
                  <Youtube className="w-6 h-6" />
                  Ver Tutorial no YouTube
                </a>
                <button className="flex items-center gap-3 bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-xl font-medium transition-all border border-gray-700 hover:border-gray-600">
                  <Users className="w-6 h-6" />
                  Entrar no Discord
                </button>
              </div>
              <p className="text-gray-500 text-sm mt-6">
                Junte-se a nossa comunidade de +50 mil fãs de jogos de futebol!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-xl flex items-center justify-center">
                <Gamepad2 className="w-6 h-6 text-gray-900" />
              </div>
              <span className="text-xl font-bold text-white">TRIXON9 <span className="text-emerald-400">GAMER PRO</span></span>
            </div>
            <div className="flex items-center gap-6 text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Sobre</a>
              <a href="#" className="hover:text-white transition-colors">Contato</a>
              <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            </div>
            <p className="text-gray-500 text-sm">
              © 2025 TRIXON9 GAMER PRO. Todos os direitos reservados.
            </p>
          </div>
          <div className="mt-8 text-center">
            <p className="text-gray-600 text-xs">
              AVISO: Este conteúdo é criado apenas para fins educacionais. O jogo pertence à Konami.
              Este é um mod feito por fãs. Nenhuma violação de direitos autorais pretendida.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App