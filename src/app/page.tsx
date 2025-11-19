"use client"

import { useState, useEffect } from 'react'
import { Clock, CheckCircle, Star, Shield, Zap, TrendingUp, Lock, ArrowRight, AlertCircle } from 'lucide-react'

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 47,
    seconds: 33
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const scrollToCTA = () => {
    document.getElementById('cta-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-white">
      {/* HERO SECTION COM BACKGROUND RESPONSIVO */}
      <section 
        className="relative pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/08adc9e3-c803-4165-b5af-d6cfe53c0f7e.jpg), url(https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/fdafd1ea-4421-407a-adf9-528805c746f5.jpg)',
          backgroundSize: 'cover, cover',
          backgroundPosition: 'center, center'
        }}
      >
        {/* Overlay escuro sutil para manter legibilidade */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/90 md:hidden"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/90 hidden md:block"></div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 py-2 rounded-full font-bold text-sm sm:text-base mb-6 animate-pulse">
            🔥 APENAS 47 VAGAS RESTANTES
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 leading-tight drop-shadow-2xl">
            <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
              PACK EXCLUSIVO
            </span>
            <br />
            <span className="text-white drop-shadow-lg">FAMÍLIA GUY</span>
            <br />
            <span className="text-2xl sm:text-3xl md:text-4xl text-gray-100 drop-shadow-lg">
              Conteúdo Que Você NÃO Vai Encontrar em Lugar Nenhum! 🚀
            </span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-gray-100 mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
            Acesso IMEDIATO a <span className="text-yellow-400 font-bold">+500 VÍDEOS EXCLUSIVOS</span> da Família Guy que vão fazer você rir até não aguentar mais! 
            <span className="block mt-2 text-red-400 font-bold">⚠️ CONTEÚDO LIBERADO POR TEMPO LIMITADO!</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <button 
              onClick={scrollToCTA}
              className="group bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 sm:px-12 py-4 sm:py-5 rounded-2xl font-black text-lg sm:text-xl shadow-2xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-105 w-full sm:w-auto"
            >
              QUERO ACESSO AGORA! 🔥
              <ArrowRight className="inline-block ml-2 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-8 text-sm sm:text-base">
            <div className="flex items-center gap-2 bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="drop-shadow">Acesso Instantâneo</span>
            </div>
            <div className="flex items-center gap-2 bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="drop-shadow">Download Ilimitado</span>
            </div>
            <div className="flex items-center gap-2 bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span className="drop-shadow">Suporte 24/7</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROVA SOCIAL */}
      <section className="py-12 px-4 bg-gradient-to-r from-purple-900/30 to-pink-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
            <div>
              <div className="text-3xl sm:text-5xl font-black text-yellow-400 mb-2">12.847+</div>
              <div className="text-sm sm:text-base text-gray-300">Clientes Satisfeitos</div>
            </div>
            <div>
              <div className="text-3xl sm:text-5xl font-black text-green-400 mb-2">500+</div>
              <div className="text-sm sm:text-base text-gray-300">Vídeos Exclusivos</div>
            </div>
            <div>
              <div className="text-3xl sm:text-5xl font-black text-blue-400 mb-2">4.9★</div>
              <div className="text-sm sm:text-base text-gray-300">Avaliação Média</div>
            </div>
            <div>
              <div className="text-3xl sm:text-5xl font-black text-red-400 mb-2">24/7</div>
              <div className="text-sm sm:text-base text-gray-300">Suporte Online</div>
            </div>
          </div>
        </div>
      </section>

      {/* O QUE VOCÊ VAI RECEBER */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-center mb-4">
            O QUE VOCÊ VAI RECEBER
            <span className="block text-yellow-400 mt-2">HOJE MESMO! ⚡</span>
          </h2>
          <p className="text-center text-gray-300 mb-12 text-lg">
            Conteúdo premium que vale MUITO mais do que você vai pagar!
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Zap className="w-8 h-8" />,
                title: "+500 Vídeos Exclusivos",
                description: "Episódios completos, cenas deletadas, making of e muito mais!",
                value: "R$ 539,00"
              },
              {
                icon: <TrendingUp className="w-8 h-8" />,
                title: "Atualizações Semanais",
                description: "Novos vídeos toda semana direto na sua biblioteca!",
                value: "R$ 197,00"
              },
              {
                icon: <Lock className="w-8 h-8" />,
                title: "Conteúdo Bloqueado",
                description: "Vídeos que foram BANIDOS e você não acha em lugar nenhum!",
                value: "R$ 397,00"
              },
              {
                icon: <Star className="w-8 h-8" />,
                title: "Qualidade 1080HD",
                description: "Todos os vídeos em altíssima qualidade para sua diversão!",
                value: "R$ 247,00"
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Garantia de 7 Dias",
                description: "Não gostou? Devolvemos 100% do seu dinheiro!",
                value: "GRÁTIS"
              }
            ].map((item, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-2xl border-2 border-gray-700 hover:border-yellow-500 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/20"
              >
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 w-16 h-16 rounded-xl flex items-center justify-center mb-4 text-black">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400 mb-4">{item.description}</p>
                <div className="text-green-400 font-bold text-lg">Valor: {item.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gradient-to-r from-red-600 to-orange-600 p-8 rounded-3xl text-center">
            <div className="text-2xl sm:text-3xl font-bold mb-2">VALOR TOTAL DO PACK:</div>
            <div className="text-4xl sm:text-6xl font-black line-through text-gray-300 mb-2">R$ 539,00</div>
            <div className="text-3xl sm:text-5xl font-black text-yellow-300 mb-4">
              HOJE APENAS: R$ 14,27
            </div>
            
            {/* OFERTA EXPIRA EM - LOGO ABAIXO DO PREÇO */}
            <div className="mt-6 bg-black/30 backdrop-blur-sm p-4 rounded-xl inline-block">
              <div className="text-lg sm:text-xl font-bold mb-3">⏰ OFERTA EXPIRA EM:</div>
              <div className="flex gap-3 justify-center">
                <div className="bg-black/50 px-4 py-2 rounded-lg">
                  <span className="text-2xl sm:text-3xl font-black">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="text-xs block mt-1">HORAS</span>
                </div>
                <div className="bg-black/50 px-4 py-2 rounded-lg">
                  <span className="text-2xl sm:text-3xl font-black">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="text-xs block mt-1">MIN</span>
                </div>
                <div className="bg-black/50 px-4 py-2 rounded-lg">
                  <span className="text-2xl sm:text-3xl font-black">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="text-xs block mt-1">SEG</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-center mb-4">
            VEJA O QUE NOSSOS
            <span className="block text-yellow-400 mt-2">CLIENTES DIZEM! ⭐</span>
          </h2>
          <p className="text-center text-gray-300 mb-12 text-lg">
            Mais de 12 mil pessoas já garantiram o pack!
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Carlos M.",
                rating: 5,
                text: "CARA, QUE PACK INSANO! Tem episódio que eu nunca tinha visto na vida! Vale MUITO a pena, comprei ontem e já assisti uns 50 vídeos 😂",
                verified: true
              },
              {
                name: "Amanda S.",
                rating: 5,
                text: "Comprei achando que era golpe, mas é REAL! Conteúdo de qualidade absurda, suporte respondeu em 5 minutos. Recomendo demais! 🔥",
                verified: true
              },
              {
                name: "Rafael P.",
                rating: 5,
                text: "Melhor investimento que fiz esse ano! Por R$14,27 você tem conteúdo pra vida toda. Já indiquei pra galera toda e todo mundo amou!",
                verified: true
              }
            ].map((review, index) => (
              <div 
                key={index}
                className="bg-gray-800 p-6 rounded-2xl border-2 border-gray-700 hover:border-yellow-500 transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">"{review.text}"</p>
                <div className="flex items-center justify-between">
                  <div className="font-bold">{review.name}</div>
                  {review.verified && (
                    <div className="flex items-center gap-1 text-green-400 text-sm">
                      <CheckCircle className="w-4 h-4" />
                      Compra Verificada
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GARANTIA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-green-900/50 to-emerald-900/50 p-8 sm:p-12 rounded-3xl border-4 border-green-500 text-center">
            <Shield className="w-20 h-20 mx-auto mb-6 text-green-400" />
            <h2 className="text-3xl sm:text-4xl font-black mb-4">
              GARANTIA BLINDADA DE 7 DIAS! 🛡️
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 mb-6">
              Você tem <span className="text-green-400 font-bold">7 DIAS COMPLETOS</span> para testar o pack. 
              Se não gostar (o que é IMPOSSÍVEL), devolvemos <span className="text-green-400 font-bold">100% do seu dinheiro</span> sem perguntas!
            </p>
            <p className="text-base sm:text-lg text-yellow-300 font-bold">
              ⚠️ O risco é TODO NOSSO! Você não tem NADA a perder!
            </p>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section id="cta-section" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-600 via-orange-600 to-yellow-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-6">
            ÚLTIMA CHANCE! ⚠️
            <span className="block mt-2">GARANTA SEU ACESSO AGORA!</span>
          </h2>
          
          <div className="bg-black/30 backdrop-blur-sm p-6 sm:p-8 rounded-3xl mb-8">
            <div className="text-xl sm:text-2xl font-bold mb-4">⏰ OFERTA EXPIRA EM:</div>
            <div className="flex gap-4 justify-center mb-6">
              <div className="bg-black/50 px-6 py-4 rounded-xl">
                <span className="text-4xl sm:text-5xl font-black">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="text-sm block mt-1">HORAS</span>
              </div>
              <div className="bg-black/50 px-6 py-4 rounded-xl">
                <span className="text-4xl sm:text-5xl font-black">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="text-sm block mt-1">MINUTOS</span>
              </div>
              <div className="bg-black/50 px-6 py-4 rounded-xl">
                <span className="text-4xl sm:text-5xl font-black">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="text-sm block mt-1">SEGUNDOS</span>
              </div>
            </div>
            
            <div className="mb-6">
              <div className="text-3xl sm:text-4xl font-black line-through text-gray-300 mb-2">R$ 539,00</div>
              <div className="text-5xl sm:text-7xl font-black text-yellow-300 mb-2">R$ 14,27</div>
              <div className="text-xl sm:text-2xl font-bold text-green-300">
                💳 12x de R$ 1,19 no cartão
              </div>
            </div>

            <button 
              onClick={() => window.open('https://pay.cakto.com.br/34x9fnn_657307', '_blank')}
              className="group bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-12 sm:px-16 py-5 sm:py-6 rounded-2xl font-black text-xl sm:text-2xl shadow-2xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-105 w-full sm:w-auto animate-pulse"
            >
              🔥 SIM! QUERO MEU PACK AGORA! 🔥
              <ArrowRight className="inline-block ml-2 group-hover:translate-x-2 transition-transform" />
            </button>

            <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center items-center text-sm">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                <span>Pagamento 100% Seguro</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>Acesso Imediato</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span>Garantia de 7 Dias</span>
              </div>
            </div>
          </div>

          <div className="bg-yellow-400 text-black p-4 rounded-2xl font-bold text-base sm:text-lg">
            ⚠️ ATENÇÃO: Apenas 47 vagas restantes! Depois disso, o preço volta para R$ 539,00!
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-center mb-12">
            PERGUNTAS FREQUENTES 💬
          </h2>

          <div className="space-y-4">
            {[
              {
                q: "Como recebo o acesso?",
                a: "Imediatamente após a confirmação do pagamento! Você recebe um email com login e senha para acessar a plataforma."
              },
              {
                q: "Posso assistir no celular?",
                a: "SIM! Funciona em qualquer dispositivo: celular, tablet, computador, Smart TV. Assista onde e quando quiser!"
              },
              {
                q: "É seguro comprar?",
                a: "100% SEGURO! Usamos a plataforma de pagamento mais segura do Brasil. Seus dados estão protegidos."
              },
              {
                q: "Tem garantia mesmo?",
                a: "SIM! 7 dias de garantia total. Se não gostar, devolvemos TODO seu dinheiro sem perguntas!"
              },
              {
                q: "Vou receber atualizações?",
                a: "SIM! Toda semana adicionamos novos vídeos exclusivos na sua biblioteca. Conteúdo sempre atualizado!"
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-800 p-6 rounded-xl border-2 border-gray-700 hover:border-yellow-500 transition-all">
                <h3 className="text-lg sm:text-xl font-bold mb-2 text-yellow-400">❓ {faq.q}</h3>
                <p className="text-gray-300">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 px-4 bg-black text-center text-gray-400 text-sm">
        <p className="mb-2">© 2024 Pack Família Guy - Todos os direitos reservados</p>
        <p className="mb-4">Este site não é afiliado à Fox ou aos criadores da Família Guy</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
          <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
          <a href="#" className="hover:text-white transition-colors">Contato</a>
        </div>
      </footer>
    </div>
  )
}
