<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue'

// ------------------------------------------------------------
// Contato
// ------------------------------------------------------------
const whatsappNumber = '559581153371'
const contactEmail = 'contato@nexqa.tech'
const linkedinUrl = 'https://www.linkedin.com/company/nexqa'

const waLink = (text) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`
const whatsappUrl = waLink(
  'Olá! Quero entender como a NexQA pode proteger os fluxos críticos do nosso produto.'
)

// ------------------------------------------------------------
// UI
// ------------------------------------------------------------
const isMobileMenuOpen = ref(false)
const isScrolled = ref(false)
const showStickyCta = ref(false)

const navLinks = [
  { label: 'Para quem é', href: '#para-quem' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Dúvidas', href: '#duvidas' },
]

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
  const form = document.getElementById('raio-x')
  const formTop = form ? form.getBoundingClientRect().top : Infinity
  const formBottom = form ? form.getBoundingClientRect().bottom : -Infinity
  const formOnScreen = formTop < window.innerHeight && formBottom > 0
  showStickyCta.value = window.scrollY > 600 && !formOnScreen
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})
onUnmounted(() => window.removeEventListener('scroll', handleScroll))

// ------------------------------------------------------------
// Hero: relatório de release (o produto em ação)
// ------------------------------------------------------------
const releaseChecks = [
  { name: 'Cadastro de novo cliente', time: '4,2 s', ok: true },
  { name: 'Login e recuperação de senha', time: '3,1 s', ok: true },
  { name: 'Busca e filtros do catálogo', time: '5,8 s', ok: true },
  { name: 'Carrinho com 3 itens', time: '2,9 s', ok: true },
  { name: 'Checkout com PIX', time: '6,4 s', ok: true },
  { name: 'Checkout com cupom de desconto', time: '7,0 s', ok: false },
]

// ------------------------------------------------------------
// Para quem é
// ------------------------------------------------------------
const audiences = [
  {
    title: 'Software houses e fábricas de software',
    pain: 'Vários projetos ao mesmo tempo, ninguém dedicado a QA, e o bug aparece na homologação do cliente.',
    gain: 'Cada entrega chega ao cliente com os fluxos principais verificados e um relatório para anexar.',
  },
  {
    title: 'Startups SaaS B2B',
    pain: 'Entre 5 e 25 devs testando o próprio código, sem critério de aceite claro, e cada release sobe com medo.',
    gain: 'Histórias refinadas antes do código e uma regressão que roda antes de cada deploy.',
  },
  {
    title: 'E-commerce, agendamento e delivery',
    pain: 'Se o checkout, o pagamento ou a agenda quebram, a venda se perde na hora e ninguém percebe até o cliente reclamar.',
    gain: 'Os caminhos que geram receita testados a cada release, como um cliente real faria.',
  },
]

// ------------------------------------------------------------
// Comparativo
// ------------------------------------------------------------
const comparison = [
  {
    label: 'Quem testa',
    devs: 'O mesmo dev que escreveu o código',
    clt: 'Uma pessoa, depois de meses de contratação',
    nexqa: 'Um time com liderança de QA, automação e operação',
  },
  {
    label: 'Fluxos críticos',
    devs: 'Testados quando sobra tempo',
    clt: 'Depende da senioridade de quem foi contratado',
    nexqa: 'Mapeados, automatizados e rodando a cada release',
  },
  {
    label: 'Visibilidade',
    devs: 'Nenhuma além do "funcionou na minha máquina"',
    clt: 'Planilhas e prints soltos',
    nexqa: 'Relatório visual com evidência de cada falha',
  },
  {
    label: 'Custo',
    devs: 'Hora de dev cara e bugs em produção',
    clt: 'Salário, encargos, benefícios e férias',
    nexqa: 'Mensalidade fixa, sem vínculo e sem encargos',
  },
  {
    label: 'Se o volume mudar',
    devs: 'Releases atrasam',
    clt: 'Contratar ou demitir',
    nexqa: 'Ajusta o pacote no mês seguinte',
  },
]

// ------------------------------------------------------------
// Como funciona (sequência real)
// ------------------------------------------------------------
const steps = [
  {
    title: 'Diagnóstico',
    text: 'Começamos pelo Raio-X gratuito ou por um QA Audit. Você descobre onde estão os riscos que mais custam, antes de investir em automação.',
  },
  {
    title: 'Setup da Caixa Preta',
    text: 'Automatizamos os fluxos críticos e entregamos tudo rodando com um comando na sua estrutura: máquina, servidor ou pipeline.',
  },
  {
    title: 'QA contínuo',
    text: 'Todo mês mantemos os testes, cobrimos o que é novo, investigamos cada falha e mandamos um relatório que o PO entende.',
  },
]

// ------------------------------------------------------------
// Serviços
// ------------------------------------------------------------
const services = [
  {
    id: 'audit',
    title: 'QA Audit',
    summary: 'Para quem vai lançar algo importante e quer saber o que pode quebrar.',
    items: [
      'Mapeamento dos fluxos críticos do negócio',
      'Testes exploratórios antes do lançamento',
      'Relatório executivo com riscos em ordem de prioridade',
    ],
    cta: 'Pedir um QA Audit',
    message: 'Olá! Quero saber mais sobre o QA Audit da NexQA.',
  },
  {
    id: 'mensal',
    title: 'QAaaS Mensal',
    summary: 'Seu time de QA sob demanda. Mantemos a automação, testamos o que é novo e reportamos a cada release.',
    items: [
      'Manutenção dos fluxos críticos automatizados',
      'Novos fluxos automatizados todo mês',
      'Testes exploratórios nas funcionalidades novas',
      'Refinamento de critérios de aceite com o seu PO',
      'Investigação de falhas em até 2 dias úteis',
      'Relatório mensal e reunião de acompanhamento quinzenal',
    ],
    note: 'Começa depois do Setup da Caixa Preta.',
    cta: 'Conversar sobre o mensal',
    message: 'Olá! Quero conversar sobre o QAaaS Mensal da NexQA.',
    featured: true,
  },
  {
    id: 'setup',
    title: 'Setup da Caixa Preta',
    summary: 'A automação dos seus fluxos críticos, entregue pronta para rodar na sua estrutura.',
    items: [
      'Fluxos críticos automatizados de ponta a ponta',
      'Relatório visual com screenshot e vídeo de cada falha',
      'Roda com um comando, sem custo extra de CI na nuvem',
    ],
    cta: 'Planejar o Setup',
    message: 'Olá! Quero planejar o Setup da Caixa Preta NexQA.',
  },
]

// ------------------------------------------------------------
// Raio-X: formulário que abre o WhatsApp com a mensagem pronta
// ------------------------------------------------------------
const flowOptions = ['Cadastro', 'Login', 'Checkout ou pagamento', 'Agendamento', 'Outro']

const form = reactive({ name: '', company: '', site: '', flow: '' })
const touched = ref(false)
const sent = ref(false)

const errors = computed(() => ({
  name: !form.name.trim() ? 'Diga como podemos te chamar.' : '',
  company: !form.company.trim() ? 'Informe a empresa.' : '',
  site: !form.site.trim() ? 'Informe o site ou app que vamos testar.' : '',
  flow: !form.flow ? 'Escolha o fluxo que mais preocupa.' : '',
}))
const isValid = computed(() => Object.values(errors.value).every((e) => !e))

const submitRaioX = () => {
  touched.value = true
  if (!isValid.value) {
    const firstInvalid = Object.keys(errors.value).find((k) => errors.value[k])
    document.getElementById(`rx-${firstInvalid}`)?.focus()
    return
  }
  const message =
    `Olá! Quero o Raio-X gratuito da NexQA.\n\n` +
    `Nome: ${form.name.trim()}\n` +
    `Empresa: ${form.company.trim()}\n` +
    `Site ou app: ${form.site.trim()}\n` +
    `Fluxo para testar: ${form.flow}`
  window.open(waLink(message), '_blank', 'noopener')
  sent.value = true
}

// ------------------------------------------------------------
// Dúvidas
// ------------------------------------------------------------
const faqs = [
  {
    q: 'Vocês precisam de acesso ao nosso código?',
    a: 'Não. Testamos o produto como um usuário testaria, pela interface. Precisamos de um ambiente de homologação e de usuários de teste. O Raio-X gratuito usa apenas um fluxo público.',
  },
  {
    q: 'Funciona com a nossa stack?',
    a: 'Se o seu produto roda no navegador, sim. Não importa a linguagem do backend nem o framework do front. Apps mobile nativos ficam fora do escopo atual.',
  },
  {
    q: 'Já temos CI. Por que rodar na nossa estrutura?',
    a: 'A Caixa Preta roda onde você preferir: na máquina de um dev, num servidor próprio ou dentro do seu pipeline atual. Rodar fora da nuvem é uma opção para quem quer evitar custo de minutos de CI ou tem restrição de dados.',
  },
  {
    q: 'Quanto tempo até ver resultado?',
    a: 'O Raio-X sai em até 48 horas. No Setup, combinamos na proposta a ordem dos fluxos, e os primeiros começam a rodar antes do fim da implantação.',
  },
  {
    q: 'Como funciona o contrato do mensal?',
    a: 'É um contrato mensal com entregas e limites definidos na proposta, sem vínculo empregatício. Se o volume do seu time mudar, ajustamos o pacote.',
  },
  {
    q: 'E se um bug crítico aparecer?',
    a: 'Você é avisado no mesmo dia em que detectamos, com evidência e os passos para reproduzir. Atendemos em dias úteis, das 9h às 18h.',
  },
]

const year = new Date().getFullYear()
</script>

<template>
  <div class="min-h-screen bg-slate-900 text-slate-100 font-sans overflow-x-hidden">
    <a
      href="#conteudo"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-cyan-400 focus:text-slate-950 focus:font-semibold"
    >
      Pular para o conteúdo
    </a>

    <!-- Fundo: um único brilho atrás do hero -->
    <div class="pointer-events-none absolute inset-x-0 top-0 h-[760px] overflow-hidden" aria-hidden="true">
      <div class="absolute -top-56 right-[-10%] w-[820px] h-[620px] rounded-full bg-cyan-500/10 blur-3xl"></div>
      <div class="absolute top-40 left-[-20%] w-[620px] h-[420px] rounded-full bg-blue-600/10 blur-3xl"></div>
    </div>

    <!-- ======================= HEADER ======================= -->
    <header
      :class="[
        'fixed top-0 inset-x-0 z-50 transition-colors duration-300',
        isScrolled ? 'bg-slate-900/90 backdrop-blur-xl border-b border-slate-800' : 'bg-transparent',
      ]"
    >
      <div class="max-w-6xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-6">
        <a href="#" class="flex items-center gap-3 rounded-lg focus-ring" aria-label="NexQA, voltar ao início">
          <span class="w-9 h-9 rounded-lg overflow-hidden border border-cyan-400/30 bg-[#222936]">
            <img src="/logo.jpg" alt="" class="w-full h-full object-cover scale-150" />
          </span>
          <span class="font-display text-xl font-bold tracking-tight">NexQA</span>
        </a>

        <nav class="hidden md:flex items-center gap-8" aria-label="Navegação principal">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="text-sm text-slate-300 hover:text-white transition-colors rounded focus-ring"
          >
            {{ link.label }}
          </a>
        </nav>

        <a
          href="#raio-x"
          class="hidden md:inline-flex items-center px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors focus-ring"
        >
          Pedir Raio-X grátis
        </a>

        <button
          type="button"
          class="md:hidden p-2 -mr-2 rounded-lg text-slate-200 focus-ring"
          :aria-expanded="isMobileMenuOpen"
          aria-controls="menu-mobile"
          aria-label="Abrir menu"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path v-if="!isMobileMenuOpen" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
            <path v-else stroke-linecap="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div
        v-if="isMobileMenuOpen"
        id="menu-mobile"
        class="md:hidden border-t border-slate-800 bg-slate-900/95 backdrop-blur-xl px-5 pb-6 pt-3"
      >
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="block py-3 text-base text-slate-200 border-b border-slate-800/70"
          @click="isMobileMenuOpen = false"
        >
          {{ link.label }}
        </a>
        <a
          href="#raio-x"
          class="mt-5 flex justify-center px-5 py-3.5 rounded-lg font-semibold text-slate-950 bg-cyan-400"
          @click="isMobileMenuOpen = false"
        >
          Pedir Raio-X grátis
        </a>
      </div>
    </header>

    <main id="conteudo" class="relative">
      <!-- ======================= HERO ======================= -->
      <section class="pt-28 md:pt-40 pb-20 md:pb-28">
        <div class="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1.2fr_1fr] gap-14 lg:gap-14 items-center">
          <div>
            <p class="text-cyan-300 font-medium mb-5">QA as a Service para software houses, SaaS e e-commerce</p>
            <h1 class="font-display text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[3.75rem] font-bold tracking-[-0.03em] text-white text-balance">
              O bug do checkout aparece aqui, não no seu cliente.
            </h1>
            <p class="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-[34rem]">
              Testamos os fluxos que geram receita no seu produto a cada release e entregamos um relatório claro. Você tem um time de QA sem contratar ninguém.
            </p>

            <div class="mt-9 flex flex-col sm:flex-row gap-3">
              <a
                href="#raio-x"
                class="inline-flex justify-center items-center px-7 py-4 rounded-xl text-base font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-cyan-glow transition-colors focus-ring"
              >
                Pedir Raio-X grátis de 1 fluxo
              </a>
              <a
                :href="whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex justify-center items-center gap-2.5 px-6 py-4 rounded-xl text-base font-semibold text-slate-100 border border-slate-700 hover:border-slate-500 hover:bg-slate-800/60 transition-colors focus-ring"
              >
                <svg class="w-5 h-5 text-emerald-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.8 14.04c-.24.69-1.42 1.32-1.96 1.37-.5.05-1.14.07-1.84-.12-.42-.13-.97-.31-1.67-.61-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.17 1.03-2.46.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.83 2.03.9 2.18.07.15.12.32.02.52-.1.2-.15.32-.3.49l-.44.52c-.15.15-.3.31-.13.6.17.3.76 1.26 1.64 2.04 1.13 1 2.08 1.31 2.38 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.71.81 2 .96.3.15.49.22.57.34.07.12.07.71-.17 1.4z"/></svg>
                Falar no WhatsApp
              </a>
            </div>
            <p class="mt-5 text-sm text-slate-400">
              Resposta em até 1 dia útil. O Raio-X não exige acesso ao seu código.
            </p>
          </div>

          <!-- Relatório de release: o momento memorável da página -->
          <figure class="relative" aria-label="Exemplo de relatório da NexQA bloqueando uma release com bug no checkout">
            <div class="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-cyan-400/15 to-blue-500/5 blur-2xl" aria-hidden="true"></div>
            <div class="relative rounded-2xl border border-slate-700/80 bg-slate-950 shadow-2xl overflow-hidden">
              <div class="flex items-center justify-between px-5 py-4 border-b border-slate-800">
                <div>
                  <p class="text-sm font-semibold text-white">Release 2.4 da loja</p>
                  <p class="text-xs text-slate-400 mt-0.5">Regressão dos fluxos críticos</p>
                </div>
                <span class="report-row text-xs text-slate-400" style="--d: 0s">6 fluxos</span>
              </div>

              <ul class="px-5 py-3 font-mono text-[13px]">
                <li
                  v-for="(check, i) in releaseChecks"
                  :key="check.name"
                  class="report-row flex items-center gap-3 py-2.5 border-b border-slate-800/60 last:border-0"
                  :style="{ '--d': `${0.35 + i * 0.32}s` }"
                >
                  <span
                    :class="[
                      'w-5 h-5 rounded-full grid place-items-center shrink-0',
                      check.ok ? 'bg-emerald-400/15 text-emerald-400' : 'bg-rose-500/20 text-rose-400',
                    ]"
                    aria-hidden="true"
                  >
                    <svg v-if="check.ok" class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
                    <svg v-else class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3.5"><path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" /></svg>
                  </span>
                  <span :class="['flex-1 font-sans text-sm', check.ok ? 'text-slate-300' : 'text-white font-medium']">
                    {{ check.name }}
                    <span class="sr-only">{{ check.ok ? 'passou' : 'falhou' }}</span>
                  </span>
                  <span class="text-slate-500">{{ check.time }}</span>
                </li>
              </ul>

              <div class="report-row mx-5 mb-5 rounded-xl border border-rose-500/30 bg-rose-500/[0.07] p-4" style="--d: 2.4s">
                <p class="text-sm font-semibold text-rose-300">Total cobrado diferente do total exibido</p>
                <p class="text-sm text-slate-300 mt-1 leading-relaxed">
                  Com o cupom aplicado, o carrinho mostra R$ 179,90, mas o pagamento cobra R$ 199,90. Screenshot e vídeo anexados.
                </p>
              </div>

              <div class="report-stamp flex items-center justify-between gap-4 px-5 py-4 bg-slate-900 border-t border-slate-800" style="--d: 2.9s">
                <p class="text-sm text-slate-300">Deploy bloqueado antes de chegar ao cliente</p>
                <span class="px-3 py-1 rounded-md text-xs font-semibold bg-rose-500 text-white">Bloqueado</span>
              </div>
            </div>
            <figcaption class="mt-4 text-xs text-slate-500 text-center">Exemplo ilustrativo do relatório entregue a cada release</figcaption>
          </figure>
        </div>
      </section>

      <!-- ======================= PARA QUEM É ======================= -->
      <section id="para-quem" class="py-20 md:py-28 border-t border-slate-800/80 scroll-mt-16">
        <div class="max-w-6xl mx-auto px-5 sm:px-8">
          <div class="max-w-2xl">
            <h2 class="font-display text-3xl sm:text-[2.6rem] leading-tight font-bold tracking-tight text-white text-balance">
              Para times que entregam rápido e não podem errar no que dá dinheiro
            </h2>
            <p class="mt-4 text-lg text-slate-400">
              Se hoje quem testa é o próprio dev, ou quem encontra o bug é o cliente, a NexQA foi feita para você.
            </p>
          </div>

          <div class="mt-14 grid md:grid-cols-3 md:divide-x divide-slate-800 border-y border-slate-800">
            <article
              v-for="a in audiences"
              :key="a.title"
              class="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 border-slate-800 last:border-b-0"
            >
              <h3 class="font-display text-xl font-semibold text-white">{{ a.title }}</h3>
              <p class="mt-4 text-slate-400 leading-relaxed">{{ a.pain }}</p>
              <p class="mt-4 text-slate-200 leading-relaxed pl-4 border-l-2 border-cyan-400">{{ a.gain }}</p>
            </article>
          </div>
        </div>
      </section>

      <!-- ======================= COMPARATIVO ======================= -->
      <section class="py-20 md:py-28 bg-slate-950/60 border-y border-slate-800/80">
        <div class="max-w-6xl mx-auto px-5 sm:px-8">
          <div class="max-w-2xl">
            <h2 class="font-display text-3xl sm:text-[2.6rem] leading-tight font-bold tracking-tight text-white text-balance">
              Três jeitos de cuidar da qualidade. Só um cabe no orçamento de um time enxuto.
            </h2>
          </div>

          <!-- Tabela (desktop) -->
          <div class="mt-12 hidden md:block overflow-hidden rounded-2xl border border-slate-800">
            <table class="w-full text-left text-[15px]">
              <caption class="sr-only">Comparação entre devs testando, QA CLT e NexQA</caption>
              <thead>
                <tr class="bg-slate-900">
                  <th scope="col" class="w-[18%] p-5"><span class="sr-only">Critério</span></th>
                  <th scope="col" class="p-5 font-semibold text-slate-300">Devs testando o próprio código</th>
                  <th scope="col" class="p-5 font-semibold text-slate-300">Contratar um QA CLT</th>
                  <th scope="col" class="p-5 font-semibold text-white bg-cyan-400/10 border-x border-cyan-400/30">NexQA</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in comparison" :key="row.label" class="border-t border-slate-800">
                  <th scope="row" class="p-5 font-medium text-slate-400 align-top">{{ row.label }}</th>
                  <td class="p-5 text-slate-400 align-top">{{ row.devs }}</td>
                  <td class="p-5 text-slate-400 align-top">{{ row.clt }}</td>
                  <td class="p-5 text-white align-top bg-cyan-400/[0.06] border-x border-cyan-400/30">{{ row.nexqa }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Lista (mobile) -->
          <dl class="mt-10 md:hidden space-y-6">
            <div v-for="row in comparison" :key="row.label" class="rounded-xl border border-slate-800 p-5">
              <dt class="font-semibold text-white">{{ row.label }}</dt>
              <dd class="mt-3 text-sm text-slate-400"><span class="text-slate-500">Devs testando: </span>{{ row.devs }}</dd>
              <dd class="mt-1.5 text-sm text-slate-400"><span class="text-slate-500">QA CLT: </span>{{ row.clt }}</dd>
              <dd class="mt-3 text-sm text-white pl-3 border-l-2 border-cyan-400">{{ row.nexqa }}</dd>
            </div>
          </dl>
        </div>
      </section>

      <!-- ======================= COMO FUNCIONA ======================= -->
      <section id="como-funciona" class="py-20 md:py-28 scroll-mt-16">
        <div class="max-w-6xl mx-auto px-5 sm:px-8">
          <div class="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20">
            <div class="lg:sticky lg:top-28 self-start">
              <h2 class="font-display text-3xl sm:text-[2.6rem] leading-tight font-bold tracking-tight text-white text-balance">
                A Caixa Preta NexQA: qualidade pronta para usar
              </h2>
              <p class="mt-5 text-lg text-slate-400 leading-relaxed">
                Não entregamos scripts soltos. Entregamos os fluxos críticos protegidos, um relatório claro a cada execução e um time que cuida disso com você.
              </p>
              <ul class="mt-8 space-y-3 text-slate-300">
                <li class="flex gap-3"><span class="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0"></span>Testes que agem como um usuário real, do clique ao pagamento</li>
                <li class="flex gap-3"><span class="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0"></span>Relatório com screenshot e vídeo de cada falha, legível sem abrir código</li>
                <li class="flex gap-3"><span class="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0"></span>Roda com um comando na sua estrutura, sem custo extra de CI na nuvem</li>
              </ul>
            </div>

            <ol class="relative border-l border-slate-800 ml-3 space-y-14">
              <li v-for="(step, i) in steps" :key="step.title" class="relative pl-10">
                <span
                  class="absolute -left-[17px] top-0 w-8 h-8 rounded-full grid place-items-center text-sm font-semibold bg-slate-900 border border-cyan-400/60 text-cyan-300"
                  aria-hidden="true"
                >{{ i + 1 }}</span>
                <h3 class="font-display text-2xl font-semibold text-white">{{ step.title }}</h3>
                <p class="mt-3 text-slate-400 leading-relaxed max-w-lg">{{ step.text }}</p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <!-- ======================= SERVIÇOS ======================= -->
      <section id="servicos" class="py-20 md:py-28 bg-slate-950/60 border-y border-slate-800/80 scroll-mt-16">
        <div class="max-w-6xl mx-auto px-5 sm:px-8">
          <div class="max-w-2xl">
            <h2 class="font-display text-3xl sm:text-[2.6rem] leading-tight font-bold tracking-tight text-white">
              Comece pelo diagnóstico, fique pela tranquilidade
            </h2>
            <p class="mt-4 text-lg text-slate-400">
              A proposta sai com escopo, prazos e limites claros. Sem surpresa na fatura.
            </p>
          </div>

          <div class="mt-12 grid lg:grid-cols-[1fr_1.25fr_1fr] gap-6 items-stretch">
            <article
              v-for="s in services"
              :key="s.id"
              :class="[
                'flex flex-col rounded-2xl p-7 sm:p-8',
                s.featured
                  ? 'bg-slate-900 border-2 border-cyan-400 shadow-cyan-glow lg:-my-4 lg:py-11 order-first lg:order-none'
                  : 'border border-slate-800',
              ]"
            >
              <p v-if="s.featured" class="text-sm font-semibold text-cyan-300 mb-3">O plano que mais recomendamos</p>
              <h3 class="font-display text-2xl font-semibold text-white">{{ s.title }}</h3>
              <p class="mt-3 text-slate-400 leading-relaxed">{{ s.summary }}</p>
              <ul class="mt-6 space-y-3 flex-1">
                <li v-for="item in s.items" :key="item" class="flex gap-3 text-[15px] text-slate-300">
                  <svg class="w-5 h-5 mt-0.5 text-cyan-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
                  {{ item }}
                </li>
              </ul>
              <p v-if="s.note" class="mt-6 text-sm text-slate-400">{{ s.note }}</p>
              <a
                :href="waLink(s.message)"
                target="_blank"
                rel="noopener noreferrer"
                :class="[
                  'mt-7 inline-flex justify-center px-5 py-3.5 rounded-xl text-sm font-semibold transition-colors focus-ring',
                  s.featured
                    ? 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'
                    : 'border border-slate-700 text-slate-100 hover:border-slate-500 hover:bg-slate-800/60',
                ]"
              >
                {{ s.cta }}
              </a>
            </article>
          </div>
        </div>
      </section>

      <!-- ======================= RAIO-X (FORMULÁRIO) ======================= -->
      <section id="raio-x" class="py-20 md:py-28 scroll-mt-16">
        <div class="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <h2 class="font-display text-3xl sm:text-[2.6rem] leading-tight font-bold tracking-tight text-white text-balance">
              Veja o que a gente encontra antes de qualquer proposta
            </h2>
            <p class="mt-5 text-lg text-slate-400 leading-relaxed">
              Escolha um fluxo público do seu produto. Em até 48 horas você recebe um resumo do que encontramos, de graça e sem compromisso.
            </p>
            <dl class="mt-10 grid sm:grid-cols-3 lg:grid-cols-1 gap-6">
              <div>
                <dt class="text-white font-semibold">2 horas de teste</dt>
                <dd class="mt-1 text-sm text-slate-400">Exploratório, feito por QA experiente</dd>
              </div>
              <div>
                <dt class="text-white font-semibold">1 página de resultado</dt>
                <dd class="mt-1 text-sm text-slate-400">Bugs, evidências e riscos</dd>
              </div>
              <div>
                <dt class="text-white font-semibold">Zero acesso interno</dt>
                <dd class="mt-1 text-sm text-slate-400">Só o que qualquer usuário vê</dd>
              </div>
            </dl>
            <p class="mt-10 text-sm text-slate-500">Atendemos poucos pedidos por semana para manter a qualidade da análise.</p>
          </div>

          <form
            class="rounded-2xl border border-slate-700 bg-slate-950 p-6 sm:p-8"
            novalidate
            @submit.prevent="submitRaioX"
          >
            <div v-if="sent" class="text-center py-8" role="status">
              <p class="font-display text-2xl font-semibold text-white">Pedido enviado no WhatsApp</p>
              <p class="mt-3 text-slate-400">
                Confirme o envio da mensagem na janela que abriu. Respondemos em até 1 dia útil.
              </p>
              <button type="button" class="mt-6 text-sm text-cyan-300 underline underline-offset-4 rounded focus-ring" @click="sent = false">
                Editar os dados do pedido
              </button>
            </div>

            <div v-else class="space-y-5">
              <div>
                <label for="rx-name" class="block text-sm font-medium text-slate-200">Seu nome</label>
                <input
                  id="rx-name"
                  v-model="form.name"
                  type="text"
                  autocomplete="name"
                  :aria-invalid="touched && !!errors.name"
                  aria-describedby="rx-name-err"
                  class="field mt-2"
                />
                <p v-if="touched && errors.name" id="rx-name-err" class="field-error">{{ errors.name }}</p>
              </div>
              <div>
                <label for="rx-company" class="block text-sm font-medium text-slate-200">Empresa</label>
                <input
                  id="rx-company"
                  v-model="form.company"
                  type="text"
                  autocomplete="organization"
                  :aria-invalid="touched && !!errors.company"
                  aria-describedby="rx-company-err"
                  class="field mt-2"
                />
                <p v-if="touched && errors.company" id="rx-company-err" class="field-error">{{ errors.company }}</p>
              </div>
              <div>
                <label for="rx-site" class="block text-sm font-medium text-slate-200">Site ou app que vamos testar</label>
                <input
                  id="rx-site"
                  v-model="form.site"
                  type="text"
                  inputmode="url"
                  placeholder="www.suaempresa.com.br"
                  :aria-invalid="touched && !!errors.site"
                  aria-describedby="rx-site-err"
                  class="field mt-2"
                />
                <p v-if="touched && errors.site" id="rx-site-err" class="field-error">{{ errors.site }}</p>
              </div>
              <fieldset>
                <legend class="block text-sm font-medium text-slate-200">Qual fluxo mais preocupa?</legend>
                <div class="mt-3 flex flex-wrap gap-2">
                  <label
                    v-for="(opt, i) in flowOptions"
                    :key="opt"
                    :class="[
                      'cursor-pointer px-3.5 py-2 rounded-lg border text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-cyan-300',
                      form.flow === opt
                        ? 'border-cyan-400 bg-cyan-400/10 text-white'
                        : 'border-slate-700 text-slate-300 hover:border-slate-500',
                    ]"
                  >
                    <input
                      :id="i === 0 ? 'rx-flow' : undefined"
                      v-model="form.flow"
                      type="radio"
                      name="flow"
                      :value="opt"
                      class="sr-only"
                    />
                    {{ opt }}
                  </label>
                </div>
                <p v-if="touched && errors.flow" class="field-error">{{ errors.flow }}</p>
              </fieldset>

              <button
                type="submit"
                class="w-full mt-2 px-6 py-4 rounded-xl text-base font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors focus-ring"
              >
                Pedir Raio-X pelo WhatsApp
              </button>
              <p class="text-xs text-slate-500 text-center">
                Abre o WhatsApp com a mensagem pronta. Prefere e-mail?
                <a :href="`mailto:${contactEmail}?subject=Raio-X gratuito`" class="text-slate-300 underline underline-offset-2">{{ contactEmail }}</a>
              </p>
            </div>
          </form>
        </div>
      </section>

      <!-- ======================= DÚVIDAS ======================= -->
      <section id="duvidas" class="py-20 md:py-28 bg-slate-950/60 border-t border-slate-800/80 scroll-mt-16">
        <div class="max-w-3xl mx-auto px-5 sm:px-8">
          <h2 class="font-display text-3xl sm:text-[2.6rem] leading-tight font-bold tracking-tight text-white">
            Perguntas que todo CTO faz
          </h2>
          <div class="mt-10 border-t border-slate-800">
            <details v-for="f in faqs" :key="f.q" class="group border-b border-slate-800">
              <summary class="flex items-center justify-between gap-6 py-5 cursor-pointer list-none text-lg font-medium text-slate-100 rounded focus-ring">
                {{ f.q }}
                <svg class="w-5 h-5 text-slate-400 shrink-0 transition-transform group-open:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" d="M12 5v14M5 12h14" /></svg>
              </summary>
              <p class="pb-6 pr-10 text-slate-400 leading-relaxed">{{ f.a }}</p>
            </details>
          </div>
        </div>
      </section>

      <!-- ======================= CTA FINAL ======================= -->
      <section class="py-20 md:py-28">
        <div class="max-w-6xl mx-auto px-5 sm:px-8">
          <div class="relative overflow-hidden rounded-3xl border border-cyan-400/30 bg-gradient-to-br from-slate-900 to-slate-950 px-7 py-14 sm:p-16">
            <div class="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-cyan-400/15 blur-3xl" aria-hidden="true"></div>
            <div class="relative max-w-2xl">
              <h2 class="font-display text-3xl sm:text-5xl leading-[1.08] font-bold tracking-tight text-white text-balance">
                Qual fluxo do seu produto mais dói quando quebra?
              </h2>
              <p class="mt-5 text-lg text-slate-300">
                Conta para a gente. Testamos esse fluxo de graça e você decide o próximo passo com dados na mão.
              </p>
              <div class="mt-9 flex flex-col sm:flex-row gap-3">
                <a href="#raio-x" class="inline-flex justify-center px-7 py-4 rounded-xl font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors focus-ring">
                  Pedir Raio-X grátis
                </a>
                <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="inline-flex justify-center px-6 py-4 rounded-xl font-semibold text-slate-100 border border-slate-600 hover:border-slate-400 transition-colors focus-ring">
                  Falar no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- ======================= FOOTER ======================= -->
    <footer class="border-t border-slate-800 py-10 pb-28 md:pb-10">
      <div class="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row gap-6 md:items-center justify-between text-sm text-slate-400">
        <div class="flex items-center gap-3">
          <span class="w-8 h-8 rounded-lg overflow-hidden border border-cyan-400/30 bg-[#222936]">
            <img src="/logo.jpg" alt="" class="w-full h-full object-cover scale-150" />
          </span>
          <span class="font-display font-bold text-slate-100">NexQA</span>
          <span>QA as a Service</span>
        </div>
        <div class="flex flex-wrap gap-x-6 gap-y-2">
          <a :href="`mailto:${contactEmail}`" class="hover:text-white rounded focus-ring">{{ contactEmail }}</a>
          <a :href="linkedinUrl" target="_blank" rel="noopener noreferrer" class="hover:text-white rounded focus-ring">LinkedIn</a>
          <span>© {{ year }} NexQA</span>
        </div>
      </div>
    </footer>

    <!-- CTA fixo no mobile -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="translate-y-full"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="translate-y-full"
    >
      <div
        v-if="showStickyCta"
        class="md:hidden fixed bottom-0 inset-x-0 z-40 p-3 bg-slate-900/95 backdrop-blur-xl border-t border-slate-800"
      >
        <a href="#raio-x" class="flex justify-center px-5 py-3.5 rounded-xl font-semibold text-slate-950 bg-cyan-400">
          Pedir Raio-X grátis
        </a>
      </div>
    </transition>
  </div>
</template>
