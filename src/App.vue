<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// Links oficiais de conversão via WhatsApp
const whatsappBase = 'https://wa.me/559581153371?text='
const whatsappUrl =
  whatsappBase +
  encodeURIComponent(
    'Olá! Quero entender como a NexQA pode proteger os fluxos críticos do nosso produto.'
  )
const raioXUrl =
  whatsappBase +
  encodeURIComponent(
    'Olá! Quero solicitar o Raio-X gratuito de 1 fluxo crítico. Nosso produto é: '
  )

const contactEmail = 'contato@nexqa.tech'
const linkedinUrl = 'https://www.linkedin.com/company/nexqa'
const githubUrl = 'https://github.com/nexqa'

// Estado de navegação e UI
const isMobileMenuOpen = ref(false)
const isScrolled = ref(false)
const emailCopied = ref(false)

const navLinks = [
  { label: 'Para quem é', href: '#para-quem' },
  { label: 'Como funciona', href: '#caixa-preta' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Raio-X grátis', href: '#raio-x' },
  { label: 'Contato', href: '#contato' },
]

// Seção: Para quem é (ICP + dor de cada perfil)
const audiences = [
  {
    title: 'Software Houses e Fábricas',
    pain: 'Vários projetos em paralelo, nenhum QA dedicado e bug encontrado pelo cliente na homologação.',
    gain: 'Entregas com qualidade comprovada, sem contratar QA CLT para cada projeto.',
    icon: 'layers',
  },
  {
    title: 'Startups SaaS B2B',
    pain: 'De 5 a 25 devs testando o próprio código antes do deploy, sem critérios de aceite claros.',
    gain: 'Releases com confiança e histórias refinadas antes de virar código.',
    icon: 'chart',
  },
  {
    title: 'E-commerce, Agendamento e Delivery',
    pain: 'Checkout, pagamento ou agenda quebrados significam venda perdida na mesma hora.',
    gain: 'Os fluxos que dão dinheiro verificados a cada release, antes do cliente perceber.',
    icon: 'server',
  },
]

// Seção: Como funciona (a "Caixa Preta" — resultado primeiro, tecnologia como apoio)
const blackBoxFeatures = [
  {
    title: 'Fluxos críticos cobertos',
    description:
      'Mapeamos o que dá dinheiro no seu produto (login, cadastro, checkout, pagamento, agendamento) e automatizamos esses caminhos como um usuário real faria.',
    badge: 'Testes E2E',
    icon: 'layers',
  },
  {
    title: 'Relatório que o PO entende',
    description:
      'Cada execução gera um relatório visual com o que passou, o que quebrou, onde e com evidência (screenshot e vídeo). Sem precisar abrir código.',
    badge: 'Relatório visual',
    icon: 'chart',
  },
  {
    title: 'Roda na sua estrutura',
    description:
      'Entregamos tudo pronto para rodar com um comando na sua máquina, servidor ou pipeline. Sem dependências para configurar e sem custo extra de CI na nuvem.',
    badge: 'Plug & Play',
    icon: 'server',
  },
]

// Seção: Como funciona — etapas da jornada
const steps = [
  {
    number: '01',
    title: 'Raio-X ou QA Audit',
    description: 'Entendemos o produto e apontamos onde estão os riscos que mais custam.',
  },
  {
    number: '02',
    title: 'Setup da Caixa Preta',
    description: 'Automatizamos os fluxos críticos e entregamos a suíte rodando na sua estrutura.',
  },
  {
    number: '03',
    title: 'Acompanhamento mensal',
    description: 'Mantemos os testes, cobrimos funcionalidades novas e reportamos a cada release.',
  },
]

// Seção: Serviços
const services = [
  {
    tag: 'Diagnóstico',
    title: 'QA Audit',
    description:
      'Auditoria e testes exploratórios para descobrir, antes do lançamento, os bugs e riscos que mais custam ao seu negócio.',
    highlights: [
      'Mapeamento dos fluxos críticos do negócio',
      'Testes exploratórios pré-release',
      'Relatório executivo com riscos priorizados',
    ],
    featured: false,
    icon: 'shield',
  },
  {
    tag: 'Implantação',
    title: 'Setup Caixa Preta',
    description:
      'Automação dos seus fluxos críticos, entregue pronta para rodar com um comando na sua infraestrutura.',
    highlights: [
      'Fluxos críticos automatizados de ponta a ponta',
      'Relatório visual com evidências de cada execução',
      'Roda local, em servidor próprio ou no seu pipeline',
    ],
    featured: false,
    icon: 'cube',
  },
  {
    tag: 'Parceria contínua',
    title: 'QAaaS Mensal',
    description:
      'Seu time de QA sob demanda: mantemos a automação, testamos o que é novo e reportamos a cada release. Começa após o Setup.',
    highlights: [
      'Manutenção dos fluxos críticos automatizados',
      'Novos fluxos e testes exploratórios todo mês',
      'Triagem de falhas em até 2 dias úteis',
      'Relatório mensal e call de acompanhamento quinzenal',
    ],
    featured: true,
    icon: 'sync',
  },
]

// Seção: Raio-X gratuito
const raioXItems = [
  '2 horas de teste exploratório em 1 fluxo público do seu produto',
  'Resumo de 1 página com bugs, evidências e riscos',
  'Entrega em até 48 horas, sem acesso a nada interno',
]

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(contactEmail)
    emailCopied.value = true
    setTimeout(() => {
      emailCopied.value = false
    }, 2500)
  } catch {
    window.location.href = `mailto:${contactEmail}`
  }
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

/**
 * Diretiva customizada v-reveal para aplicar animações suaves
 * de "fade-in" e "slide-up" conforme o usuário faz scroll pelas seções.
 */
const vReveal = {
  mounted(el, binding) {
    const delay = binding.value?.delay || 0
    el.style.transitionDelay = `${delay}ms`
    el.classList.add(
      'opacity-0',
      'translate-y-8',
      'transition-all',
      'duration-700',
      'ease-out'
    )

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.remove('opacity-0', 'translate-y-8')
            el.classList.add('opacity-100', 'translate-y-0')
            observer.unobserve(el)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    observer.observe(el)
  },
}
</script>

<template>
  <div class="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-cyan-400 selection:text-slate-950 overflow-x-hidden">
    <!-- Background Decorativo Global (Grid Técnico + Glow Ciano/Azul) -->
    <div class="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div
        class="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-tr from-cyan-500/15 via-blue-500/10 to-transparent rounded-full blur-3xl"
      ></div>
      <div
        class="absolute top-1/3 -right-48 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl"
      ></div>
      <div
        class="absolute bottom-0 left-1/4 w-[600px] h-[400px] bg-cyan-400/5 rounded-full blur-3xl"
      ></div>
      <!-- Malha sutil estilo blueprint -->
      <div
        class="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35"
      ></div>
    </div>

    <!-- ==========================================
         HEADER / NAVEGAÇÃO
    =========================================== -->
    <header
      :class="[
        'fixed top-0 inset-x-0 z-50 transition-all duration-300 ease-in-out',
        isScrolled
          ? 'bg-slate-900/85 backdrop-blur-xl border-b border-slate-800/80 shadow-lg shadow-slate-950/50 py-3.5'
          : 'bg-transparent py-5',
      ]"
    >
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between">
          <!-- Logo Oficial NexQA -->
          <a
            href="#"
            class="flex items-center gap-3 group focus:outline-none"
            aria-label="NexQA Home"
          >
            <div
              class="w-11 h-11 rounded-xl overflow-hidden border border-cyan-400/30 bg-[#222936] shadow-md shadow-cyan-500/10 flex items-center justify-center group-hover:border-cyan-400/70 transition-all duration-300 ease-in-out"
            >
              <img
                src="/logo.jpg"
                alt="Logo NexQA"
                class="w-full h-full object-cover scale-150 transition-transform duration-300 ease-in-out group-hover:scale-[1.65]"
              />
            </div>
            <span class="text-2xl font-extrabold tracking-tight text-slate-100">
              Nex<span class="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">QA</span>
            </span>
          </a>

          <!-- Navegação Desktop -->
          <nav class="hidden md:flex items-center gap-8" aria-label="Navegação Principal">
            <a
              v-for="link in navLinks"
              :key="link.href"
              :href="link.href"
              class="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors duration-300"
            >
              {{ link.label }}
            </a>
          </nav>

          <!-- Botão CTA Compacto no Header Desktop -->
          <div class="hidden md:flex items-center gap-4">
            <a
              :href="whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 shadow-md shadow-cyan-500/20 hover:shadow-cyan-400/40 hover:-translate-y-0.5 transition-all duration-300 ease-in-out"
            >
              <span>Falar com um Especialista</span>
              <svg
                class="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </a>
          </div>

          <!-- Botão Menu Mobile -->
          <button
            type="button"
            @click="isMobileMenuOpen = !isMobileMenuOpen"
            class="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-300 hover:text-cyan-400 hover:bg-slate-800/70 focus:outline-none transition-colors duration-300"
            :aria-expanded="isMobileMenuOpen"
            aria-label="Abrir menu de navegação"
          >
            <svg
              v-if="!isMobileMenuOpen"
              class="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            <svg
              v-else
              class="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <!-- Dropdown Navegação Mobile -->
        <transition
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 -translate-y-2"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-150 ease-in"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-2"
        >
          <div
            v-if="isMobileMenuOpen"
            class="md:hidden mt-4 pt-4 pb-6 border-t border-slate-800/90 bg-slate-900/95 backdrop-blur-xl rounded-2xl px-4 space-y-3"
          >
            <a
              v-for="link in navLinks"
              :key="link.href"
              :href="link.href"
              @click="isMobileMenuOpen = false"
              class="block py-2.5 px-3 rounded-lg text-base font-medium text-slate-200 hover:text-cyan-400 hover:bg-slate-800/60 transition-all duration-300"
            >
              {{ link.label }}
            </a>
            <div class="pt-2">
              <a
                :href="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-lg shadow-cyan-500/25 transition-all duration-300 ease-in-out"
              >
                Falar com um Especialista
              </a>
            </div>
          </div>
        </transition>
      </div>
    </header>

    <main class="relative z-10">
      <!-- ==========================================
           SEÇÃO 1: HERO (APRESENTAÇÃO)
      =========================================== -->
      <section class="relative pt-32 pb-20 md:pt-40 md:pb-28 lg:pt-44 lg:pb-32">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <!-- Coluna de Conteúdo Principal -->
            <div class="lg:col-span-7 text-left" v-reveal>
              <!-- Pill Tecnológica -->
              <div
                class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-cyan-500/30 text-cyan-400 text-xs sm:text-sm font-medium mb-6 shadow-sm"
              >
                <span class="relative flex h-2 w-2">
                  <span
                    class="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"
                  ></span>
                  <span class="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                </span>
                <span>QA as a Service para software houses, SaaS e e-commerce</span>
              </div>

              <!-- Headline (H1) -->
              <h1
                class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-100 leading-[1.12] mb-6"
              >
                Seus fluxos críticos testados
                <span
                  class="block bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent"
                >
                  a cada release.
                </span>
              </h1>

              <!-- Subheadline -->
              <p
                class="text-lg sm:text-xl text-slate-400 leading-relaxed max-w-2xl mb-9 font-normal"
              >
                Sem contratar QA CLT. Automatizamos o que dá dinheiro no seu produto (login, checkout, pagamento, agendamento) e entregamos relatórios que o time e o PO entendem, para o bug aparecer antes do cliente.
              </p>

              <!-- Botão CTA Principal + Âncora Secundária -->
              <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  :href="whatsappUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl text-base font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_30px_-5px_rgba(34,211,238,0.55)] hover:shadow-[0_0_40px_-5px_rgba(34,211,238,0.8)] hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300 ease-in-out"
                >
                  <!-- Ícone WhatsApp -->
                  <svg
                    class="w-5 h-5 fill-current transition-transform duration-300 group-hover:scale-110"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12 0 2.126.556 4.124 1.529 5.855l-1.529 5.585 5.716-1.5c1.693.924 3.633 1.46 5.696 1.46 6.627 0 12-5.373 12-12s-5.373-11.4-11.412-11.4z"
                    />
                  </svg>
                  <span>Falar com um Especialista</span>
                  <svg
                    class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2.5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </a>

                <a
                  href="#raio-x"
                  class="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-base font-semibold text-slate-200 bg-slate-800/60 hover:bg-slate-800 border border-slate-700/80 hover:border-cyan-400/50 hover:text-cyan-400 transition-all duration-300 ease-in-out"
                >
                  <span>Raio-X gratuito de 1 fluxo</span>
                </a>
              </div>

              <!-- Benefícios em destaque -->
              <div
                class="mt-12 pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl"
              >
                <div>
                  <p class="text-2xl sm:text-3xl font-extrabold text-cyan-400 font-mono">
                    Antes
                  </p>
                  <p class="text-xs sm:text-sm text-slate-400 mt-1">
                    do cliente encontrar o bug
                  </p>
                </div>
                <div>
                  <p class="text-2xl sm:text-3xl font-extrabold text-slate-100 font-mono">
                    0 CLT
                  </p>
                  <p class="text-xs sm:text-sm text-slate-400 mt-1">
                    QA sob demanda, sem contratação
                  </p>
                </div>
                <div>
                  <p class="text-2xl sm:text-3xl font-extrabold text-blue-400 font-mono">
                    R$ 0
                  </p>
                  <p class="text-xs sm:text-sm text-slate-400 mt-1">
                    em minutos extras de CI
                  </p>
                </div>
              </div>
            </div>

            <!-- Coluna Direita: Mockup Visual da "Caixa Preta" em Execução -->
            <div class="lg:col-span-5" v-reveal="{ delay: 150 }">
              <div
                class="relative rounded-2xl bg-slate-950/90 border border-slate-800 shadow-2xl shadow-cyan-500/10 overflow-hidden group hover:border-cyan-500/40 transition-all duration-300 ease-in-out"
              >
                <!-- Brilho de topo -->
                <div
                  class="h-1 w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400"
                ></div>

                <!-- Barra da Janela do Terminal -->
                <div
                  class="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800"
                >
                  <div class="flex items-center gap-2">
                    <span class="w-3 h-3 rounded-full bg-rose-500/80"></span>
                    <span class="w-3 h-3 rounded-full bg-amber-400/80"></span>
                    <span class="w-3 h-3 rounded-full bg-emerald-400/80"></span>
                  </div>
                  <span class="text-xs font-mono text-slate-400">
                    nexqa — regressão dos fluxos críticos
                  </span>
                  <span
                    class="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded"
                  >
                    Release 2.4
                  </span>
                </div>

                <!-- Corpo do Terminal (exemplo ilustrativo) -->
                <div class="p-5 sm:p-6 font-mono text-xs sm:text-sm space-y-3.5 leading-relaxed">
                  <div class="flex items-center gap-2 text-slate-300">
                    <span class="text-cyan-400 font-bold">$</span>
                    <span>nexqa run --fluxos criticos</span>
                  </div>

                  <div class="text-slate-400 space-y-1.5 pl-3 border-l-2 border-slate-800">
                    <p class="text-cyan-300/90">
                      ▸ Testando como um usuário real...
                    </p>
                    <p class="text-emerald-400">
                      ✓ Login e cadastro
                    </p>
                    <p class="text-emerald-400">
                      ✓ Busca e carrinho
                    </p>
                    <p class="text-emerald-400">
                      ✓ Checkout com PIX
                    </p>
                    <p class="text-rose-400">
                      ✗ Checkout com cupom: total cobrado incorreto
                    </p>
                  </div>

                  <!-- Resumo da execução -->
                  <div
                    class="mt-4 p-3.5 rounded-xl bg-slate-900/90 border border-slate-800/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <span class="text-[11px] uppercase tracking-wider text-slate-400 block">
                        Relatório gerado
                      </span>
                      <span class="text-slate-200 font-semibold">
                        <span class="text-emerald-400">47 ok</span> •
                        <span class="text-rose-400">1 falha crítica</span>
                      </span>
                    </div>
                    <div
                      class="px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-400/30 text-right"
                    >
                      <span class="text-[10px] uppercase tracking-wider text-rose-300 block">
                        Deploy
                      </span>
                      <span class="text-rose-300 font-bold text-sm">Bloqueado a tempo</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ==========================================
           SEÇÃO 2: PARA QUEM É (ICP)
      =========================================== -->
      <section id="para-quem" class="relative py-20 md:py-28">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl mx-auto text-center mb-16" v-reveal>
            <span
              class="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-cyan-500/10 text-cyan-400 border border-cyan-500/25 mb-4"
            >
              Para quem é
            </span>
            <h2
              class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-100 tracking-tight mb-6"
            >
              Para times que entregam rápido
              <span
                class="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
              >
                e não podem errar
              </span>
            </h2>
            <p class="text-lg sm:text-xl text-slate-400 leading-relaxed">
              Se ainda é o dev quem testa o próprio código, ou o cliente quem encontra o bug, a NexQA foi feita para você.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              v-for="(audience, index) in audiences"
              :key="audience.title"
              v-reveal="{ delay: index * 120 }"
              class="group relative rounded-2xl bg-slate-900/80 border border-slate-800 p-8 hover:border-cyan-400/50 hover:bg-slate-800/50 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300 ease-in-out"
            >
              <h3
                class="text-xl font-bold text-slate-100 mb-5 group-hover:text-cyan-400 transition-colors duration-300"
              >
                {{ audience.title }}
              </h3>
              <p class="text-xs uppercase tracking-wider text-rose-300/90 font-semibold mb-1.5">
                A dor
              </p>
              <p class="text-slate-400 leading-relaxed text-base mb-5">
                {{ audience.pain }}
              </p>
              <p class="text-xs uppercase tracking-wider text-cyan-400 font-semibold mb-1.5">
                Com a NexQA
              </p>
              <p class="text-slate-200 leading-relaxed text-base">
                {{ audience.gain }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- ==========================================
           SEÇÃO 3: COMO FUNCIONA (A CAIXA PRETA)
      =========================================== -->
      <section
        id="caixa-preta"
        class="relative py-20 md:py-28 bg-slate-950/60 border-y border-slate-800/80"
      >
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <!-- Cabeçalho da Seção -->
          <div class="max-w-3xl mx-auto text-center mb-16" v-reveal>
            <span
              class="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-cyan-500/10 text-cyan-400 border border-cyan-500/25 mb-4"
            >
              Como funciona
            </span>
            <h2
              class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-100 tracking-tight mb-6"
            >
              A "Caixa Preta" NexQA:
              <span
                class="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
              >
                qualidade pronta para usar
              </span>
            </h2>
            <p class="text-lg sm:text-xl text-slate-400 leading-relaxed">
              Não entregamos scripts soltos. Entregamos seus fluxos críticos protegidos, um relatório claro a cada execução e um time que cuida de tudo isso com você.
            </p>
          </div>

          <!-- Grid de Características (3 pilares) -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              v-for="(feature, index) in blackBoxFeatures"
              :key="feature.title"
              v-reveal="{ delay: index * 120 }"
              class="group relative rounded-2xl bg-slate-900/90 border border-slate-800 p-8 hover:border-cyan-400/50 hover:bg-slate-800/50 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-300 ease-in-out"
            >
              <!-- Badge superior -->
              <div class="flex items-center justify-between mb-6">
                <div
                  class="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-all duration-300 ease-in-out"
                >
                  <!-- Ícone 1: Execução Local ou On-Premise -->
                  <svg
                    v-if="feature.icon === 'server'"
                    class="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
                    />
                  </svg>
                  <!-- Ícone 2: Relatórios Visuais (Allure) -->
                  <svg
                    v-else-if="feature.icon === 'chart'"
                    class="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                  <!-- Ícone 3: Pronto para Escalar -->
                  <svg
                    v-else
                    class="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>

                <span
                  class="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-800 text-cyan-400 border border-slate-700"
                >
                  {{ feature.badge }}
                </span>
              </div>

              <h3
                class="text-xl font-bold text-slate-100 mb-3 group-hover:text-cyan-400 transition-colors duration-300"
              >
                {{ feature.title }}
              </h3>
              <p class="text-slate-400 leading-relaxed text-base">
                {{ feature.description }}
              </p>
            </div>
          </div>

          <!-- Jornada em 3 etapas -->
          <ol class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <li
              v-for="(step, index) in steps"
              :key="step.number"
              v-reveal="{ delay: index * 120 }"
              class="relative rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
            >
              <span class="font-mono text-sm font-bold text-cyan-400">{{ step.number }}</span>
              <h3 class="mt-2 text-lg font-bold text-slate-100">{{ step.title }}</h3>
              <p class="mt-2 text-sm text-slate-400 leading-relaxed">{{ step.description }}</p>
            </li>
          </ol>

          <!-- Convite para demonstração -->
          <div
            v-reveal="{ delay: 250 }"
            class="mt-12 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-900 border border-slate-800 p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6"
          >
            <div class="flex items-center gap-4">
              <div
                class="hidden sm:flex w-14 h-14 rounded-xl overflow-hidden bg-[#222936] border border-cyan-400/35 items-center justify-center shrink-0 shadow-md shadow-cyan-500/10"
              >
                <img
                  src="/logo.jpg"
                  alt="Caixa Preta NexQA"
                  class="w-full h-full object-cover scale-150"
                />
              </div>
              <div>
                <h4 class="text-base sm:text-lg font-bold text-slate-100">
                  Veja a Caixa Preta encontrando um bug em tempo real
                </h4>
                <p class="text-sm text-slate-400">
                  Uma demonstração de 20 minutos com uma loja de exemplo: os fluxos rodando, a falha detectada e o relatório que o seu time receberia.
                </p>
              </div>
            </div>
            <a
              :href="whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-cyan-400 bg-cyan-400/10 hover:bg-cyan-400 hover:text-slate-950 border border-cyan-400/30 transition-all duration-300 ease-in-out"
            >
              <span>Solicitar Demonstração</span>
              <svg
                class="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <!-- ==========================================
           SEÇÃO 4: NOSSOS SERVIÇOS (CARDS DE OFERTA)
      =========================================== -->
      <section id="servicos" class="relative py-20 md:py-28">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <!-- Cabeçalho da Seção -->
          <div class="max-w-3xl mx-auto text-center mb-16" v-reveal>
            <span
              class="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-blue-500/10 text-cyan-400 border border-cyan-500/25 mb-4"
            >
              Nossos Serviços
            </span>
            <h2
              class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-100 tracking-tight mb-4"
            >
              Do diagnóstico ao
              <span
                class="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
              >
                QA contínuo
              </span>
            </h2>
            <p class="text-lg text-slate-400">
              Comece com um diagnóstico, implante a automação e conte com um time de QA sob demanda todo mês.
            </p>
          </div>

          <!-- Grid dos 3 Cards de Oferta -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            <div
              v-for="(service, index) in services"
              :key="service.title"
              v-reveal="{ delay: index * 140 }"
              :class="[
                'group relative flex flex-col justify-between rounded-2xl p-8 transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-[1.01]',
                service.featured
                  ? 'bg-gradient-to-b from-slate-800/90 to-slate-900/95 border-2 border-cyan-400/60 shadow-xl shadow-cyan-500/10 hover:shadow-cyan-400/25'
                  : 'bg-slate-900/75 border border-slate-800 hover:border-cyan-400/40 hover:bg-slate-800/50 hover:shadow-xl hover:shadow-cyan-500/10',
              ]"
            >
              <!-- Selo Mais Procurado no Card Central -->
              <div
                v-if="service.featured"
                class="absolute -top-3.5 right-6 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-md"
              >
                Recomendado
              </div>

              <div>
                <!-- Ícone + Tag -->
                <div class="flex items-center justify-between gap-4 mb-6">
                  <div
                    :class="[
                      'w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ease-in-out',
                      service.featured
                        ? 'bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/30'
                        : 'bg-slate-800 text-cyan-400 border border-slate-700 group-hover:bg-cyan-400 group-hover:text-slate-950 group-hover:border-cyan-400',
                    ]"
                  >
                    <!-- Ícone Card 1: QA Audit -->
                    <svg
                      v-if="service.icon === 'shield'"
                      class="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                    <!-- Ícone Card 2: Setup Caixa Preta -->
                    <svg
                      v-else-if="service.icon === 'cube'"
                      class="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                      />
                    </svg>
                    <!-- Ícone Card 3: QAaaS Mensal -->
                    <svg
                      v-else
                      class="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                      />
                    </svg>
                  </div>

                  <span class="text-xs font-medium text-slate-400">
                    {{ service.tag }}
                  </span>
                </div>

                <!-- Título do Card -->
                <h3
                  class="text-2xl font-extrabold text-slate-100 mb-3 group-hover:text-cyan-400 transition-colors duration-300"
                >
                  {{ service.title }}
                </h3>

                <!-- Texto Exato do Card -->
                <p class="text-slate-300 leading-relaxed mb-6">
                  {{ service.description }}
                </p>

                <!-- Entregáveis / Destaques -->
                <ul class="space-y-3 mb-8 border-t border-slate-800/80 pt-6">
                  <li
                    v-for="item in service.highlights"
                    :key="item"
                    class="flex items-start gap-2.5 text-sm text-slate-400"
                  >
                    <svg
                      class="w-5 h-5 text-cyan-400 shrink-0 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>

              <!-- CTA do Card -->
              <a
                :href="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                :class="[
                  'w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold transition-all duration-300 ease-in-out',
                  service.featured
                    ? 'bg-cyan-400 text-slate-950 hover:bg-cyan-300 shadow-lg shadow-cyan-500/25'
                    : 'bg-slate-800 text-slate-100 hover:bg-cyan-400 hover:text-slate-950 border border-slate-700 hover:border-cyan-400',
                ]"
              >
                <span>Consultar Disponibilidade</span>
                <svg
                  class="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- ==========================================
           SEÇÃO 5: RAIO-X GRATUITO (ISCA DE ENTRADA)
      =========================================== -->
      <section id="raio-x" class="relative pb-20 md:pb-28">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            v-reveal
            class="rounded-3xl border-2 border-cyan-400/40 bg-gradient-to-br from-slate-900 to-slate-950 p-8 sm:p-12 shadow-xl shadow-cyan-500/10 grid grid-cols-1 lg:grid-cols-5 gap-8 items-center"
          >
            <div class="lg:col-span-3">
              <span
                class="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-cyan-500/10 text-cyan-400 border border-cyan-500/25 mb-4"
              >
                Gratuito
              </span>
              <h2 class="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight mb-4">
                Raio-X de 1 fluxo crítico
              </h2>
              <p class="text-slate-400 text-lg leading-relaxed mb-6">
                Escolha um fluxo público do seu produto (cadastro, login, checkout ou agendamento) e veja o que a gente encontra antes de qualquer proposta.
              </p>
              <ul class="space-y-3">
                <li
                  v-for="item in raioXItems"
                  :key="item"
                  class="flex items-start gap-2.5 text-sm text-slate-300"
                >
                  <svg
                    class="w-5 h-5 text-cyan-400 shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>
            <div class="lg:col-span-2 flex flex-col gap-3">
              <a
                :href="raioXUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-base font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_25px_-5px_rgba(34,211,238,0.5)] hover:-translate-y-0.5 transition-all duration-300 ease-in-out"
              >
                Quero meu Raio-X gratuito
              </a>
              <p class="text-xs text-slate-500 text-center">
                Vagas limitadas por semana. Sem compromisso.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- ==========================================
           SEÇÃO 6: SOBRE NÓS & CONTATO
      =========================================== -->
      <section
        id="contato"
        class="relative py-20 md:py-28 bg-slate-950/75 border-t border-slate-800/80"
      >
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            class="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden"
          >
            <!-- Glow Decorativo Interno -->
            <div
              class="absolute -right-24 -bottom-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"
              aria-hidden="true"
            ></div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
              <!-- Coluna Sobre Nós / Liderança Técnica Global -->
              <div class="lg:col-span-7 space-y-6" v-reveal>
                <span
                  class="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-cyan-500/10 text-cyan-400 border border-cyan-500/25"
                >
                  Sobre Nós &amp; Contato
                </span>

                <h2
                  class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-100 tracking-tight"
                >
                  Um time de QA completo, sob demanda
                </h2>

                <p class="text-lg sm:text-xl text-slate-300 leading-relaxed">
                  A NexQA reúne liderança de qualidade, engenharia de automação e operação de testes. Cuidamos do produto, da automação e do dia a dia de QA para o seu time focar em entregar.
                </p>

                <!-- Papéis do time -->
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div
                    class="p-4 rounded-xl bg-slate-950/70 border border-slate-800/90 hover:border-cyan-400/40 transition-all duration-300 ease-in-out"
                  >
                    <p class="font-bold text-slate-100 text-sm">Produto &amp; Qualidade</p>
                    <p class="text-xs text-slate-400 mt-1">Critérios de aceite, estratégia de testes e acompanhamento</p>
                  </div>
                  <div
                    class="p-4 rounded-xl bg-slate-950/70 border border-slate-800/90 hover:border-cyan-400/40 transition-all duration-300 ease-in-out"
                  >
                    <p class="font-bold text-slate-100 text-sm">Engenharia de Automação</p>
                    <p class="text-xs text-slate-400 mt-1">Arquitetura da Caixa Preta e testes E2E</p>
                  </div>
                  <div
                    class="p-4 rounded-xl bg-slate-950/70 border border-slate-800/90 hover:border-cyan-400/40 transition-all duration-300 ease-in-out"
                  >
                    <p class="font-bold text-slate-100 text-sm">QA Ops</p>
                    <p class="text-xs text-slate-400 mt-1">Testes exploratórios, triagem e documentação</p>
                  </div>
                </div>

                <!-- Perfis atendidos -->
                <div class="flex flex-wrap items-center gap-2.5 pt-2">
                  <span class="text-xs uppercase tracking-wider text-slate-400 mr-1">
                    Atendemos:
                  </span>
                  <span
                    class="px-3 py-1 rounded-full text-xs font-medium bg-slate-800/90 text-slate-200 border border-slate-700"
                  >
                    Software Houses
                  </span>
                  <span
                    class="px-3 py-1 rounded-full text-xs font-medium bg-slate-800/90 text-slate-200 border border-slate-700"
                  >
                    Startups SaaS B2B
                  </span>
                  <span
                    class="px-3 py-1 rounded-full text-xs font-medium bg-slate-800/90 text-slate-200 border border-slate-700"
                  >
                    E-commerce, Agendamento e Delivery
                  </span>
                </div>
              </div>

              <!-- Coluna Área de Contato Direto -->
              <div class="lg:col-span-5" v-reveal="{ delay: 150 }">
                <div
                  class="rounded-2xl bg-slate-950/90 border border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl"
                >
                  <div>
                    <h3 class="text-xl font-bold text-slate-100 mb-1">
                      Qual fluxo mais dói quando quebra?
                    </h3>
                    <p class="text-sm text-slate-400">
                      Conte para a gente e marcamos 20 minutos para entender o seu cenário.
                    </p>
                  </div>

                  <!-- Botão de WhatsApp em Destaque (mesmo link do CTA principal) -->
                  <a
                    :href="whatsappUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="w-full group inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl text-base font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_25px_-5px_rgba(34,211,238,0.5)] hover:shadow-[0_0_35px_-5px_rgba(34,211,238,0.8)] hover:-translate-y-0.5 transition-all duration-300 ease-in-out"
                  >
                    <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path
                        d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12 0 2.126.556 4.124 1.529 5.855l-1.529 5.585 5.716-1.5c1.693.924 3.633 1.46 5.696 1.46 6.627 0 12-5.373 12-12s-5.373-11.4-11.412-11.4z"
                      />
                    </svg>
                    <span>Falar com um Especialista</span>
                  </a>

                  <!-- Email de Contato Exato: contato@nexqa.tech -->
                  <div
                    class="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-3"
                  >
                    <div class="flex items-center gap-3 min-w-0">
                      <div
                        class="w-10 h-10 rounded-lg bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center text-cyan-400 shrink-0"
                      >
                        <svg
                          class="w-5 h-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          stroke-width="2"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                      <div class="truncate">
                        <span class="text-xs text-slate-400 block">E-mail Corporativo</span>
                        <a
                          :href="`mailto:${contactEmail}`"
                          class="text-sm sm:text-base font-mono font-semibold text-slate-100 hover:text-cyan-400 transition-colors"
                        >
                          {{ contactEmail }}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      @click="copyEmail"
                      class="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-cyan-400 border border-slate-700 transition-all duration-300 shrink-0"
                    >
                      {{ emailCopied ? 'Copiado!' : 'Copiar' }}
                    </button>
                  </div>

                  <!-- Botões com links placeholders para LinkedIn e GitHub -->
                  <div class="pt-2">
                    <span class="text-xs text-slate-400 block mb-3">
                      Conecte-se com a NexQA:
                    </span>
                    <div class="grid grid-cols-2 gap-3">
                      <a
                        :href="linkedinUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl text-sm font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-cyan-400/50 hover:text-cyan-400 hover:-translate-y-0.5 transition-all duration-300 ease-in-out"
                      >
                        <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path
                            d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
                          />
                        </svg>
                        <span>LinkedIn</span>
                      </a>

                      <a
                        :href="githubUrl"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl text-sm font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-cyan-400/50 hover:text-cyan-400 hover:-translate-y-0.5 transition-all duration-300 ease-in-out"
                      >
                        <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                          />
                        </svg>
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- ==========================================
         FOOTER
    =========================================== -->
    <footer class="relative z-10 border-t border-slate-800/80 bg-slate-950 py-10">
      <div
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400"
      >
        <div class="flex items-center gap-3">
          <div
            class="w-8 h-8 rounded-lg overflow-hidden border border-cyan-400/30 bg-[#222936] flex items-center justify-center"
          >
            <img
              src="/logo.jpg"
              alt="Logo NexQA"
              class="w-full h-full object-cover scale-150"
            />
          </div>
          <span class="font-extrabold text-slate-100 tracking-tight">
            Nex<span class="text-cyan-400">QA</span>
          </span>
          <span class="text-slate-700">|</span>
          <span>Quality Assurance as a Service (QAaaS)</span>
        </div>
        <p>© {{ new Date().getFullYear() }} NexQA. Todos os direitos reservados.</p>
      </div>
    </footer>
  </div>
</template>
