'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRight, Home, Gauge, Zap, FileText, Calculator, Package } from 'lucide-react';
import Link from 'next/link';
import { usePreferences } from '@/components/AppPreferencesProvider';
import { getLegalDisclaimer } from '@/lib/i18n';
import { formatPrice, PRODUCTS } from '@/lib/monetization/products';
import { HeroEnergyScale } from '@/components/HeroEnergyScale';
import { ScrollArrows } from '@/components/ScrollArrows';
import { SocialRail, SocialRailMobile } from '@/components/SocialRail';

export default function LandingPage() {
  const { dictionary: t, language, selectedLanguage, currency, measurementSystem } = usePreferences();
  const premiumPrice = formatPrice(PRODUCTS.premium_pdf.launchPrice, language);
  const budgetReviewPrice = formatPrice(PRODUCTS.budget_review.launchPrice, language);
  const timeline = {
    es: [
      { year: 'Hoy', title: 'R.D. 390/2021', desc: 'CEE obligatorio para venta/alquiler.', status: 'Vigente', color: 'bg-[#00DC82]' },
      { year: '2030', title: 'Reducción 16%', desc: 'Meta de ahorro en energía primaria.', status: 'Objetivo UE', color: 'bg-[#FFB020]' },
      { year: '2030–2035', title: 'Metas europeas de consumo medio', desc: 'La Directiva (UE) 2024/1275 fija objetivos nacionales de reducción del consumo medio del parque residencial. No establece una obligación para una vivienda concreta.', status: 'Regulación', color: 'bg-[#FFB020]' },
    ],
    en: [
      { year: 'Today', title: 'R.D. 390/2021', desc: 'EPC required for sale or rental where applicable.', status: 'Current', color: 'bg-[#00DC82]' },
      { year: '2030', title: '16% reduction', desc: 'Primary energy savings target.', status: 'EU target', color: 'bg-[#FFB020]' },
      { year: '2030–2035', title: 'EU average-consumption targets', desc: 'Directive (EU) 2024/1275 sets national targets for reducing the average energy consumption of the residential building stock. It does not establish an obligation for any specific dwelling.', status: 'Regulation', color: 'bg-[#FFB020]' },
    ],
    de: [
      { year: 'Heute', title: 'R.D. 390/2021', desc: 'Energieausweis für Verkauf oder Vermietung, sofern anwendbar.', status: 'Gültig', color: 'bg-[#00DC82]' },
      { year: '2030', title: '16% Reduktion', desc: 'Ziel zur Senkung der Primärenergie.', status: 'EU-Ziel', color: 'bg-[#FFB020]' },
      { year: '2030–2035', title: 'EU-Ziele für den durchschnittlichen Verbrauch', desc: 'Die Richtlinie (EU) 2024/1275 legt nationale Ziele zur Senkung des durchschnittlichen Energieverbrauchs des Wohngebäudebestands fest. Sie begründet keine Verpflichtung für eine einzelne Wohnung.', status: 'Regulierung', color: 'bg-[#FFB020]' },
    ],
    ca: [
      { year: 'Avui', title: 'R.D. 390/2021', desc: 'CEE exigible per a venda o lloguer, si escau.', status: 'Vigent', color: 'bg-[#00DC82]' },
      { year: '2030', title: 'Reducció 16%', desc: "Meta d'estalvi en energia primària.", status: 'Objectiu UE', color: 'bg-[#FFB020]' },
      { year: '2030–2035', title: 'Metes europees de consum mitjà', desc: "La Directiva (UE) 2024/1275 fixa objectius nacionals de reducció del consum mitjà del parc residencial. No estableix una obligació per a un habitatge concret.", status: 'Regulació', color: 'bg-[#FFB020]' },
    ],
    fr: [
      { year: "Aujourd'hui", title: 'R.D. 390/2021', desc: 'Certificat de performance énergétique requis pour la vente ou la location, le cas échéant.', status: 'En vigueur', color: 'bg-[#00DC82]' },
      { year: '2030', title: 'Réduction de 16 %', desc: "Objectif d'économie d'énergie primaire.", status: 'Objectif UE', color: 'bg-[#FFB020]' },
      { year: '2030–2035', title: 'Objectifs européens de consommation moyenne', desc: "La directive (UE) 2024/1275 fixe des objectifs nationaux de réduction de la consommation moyenne du parc résidentiel. Elle n'établit pas d'obligation pour un logement précis.", status: 'Réglementation', color: 'bg-[#FFB020]' },
    ],
    it: [
      { year: 'Oggi', title: 'R.D. 390/2021', desc: 'Certificato di prestazione energetica richiesto per vendita o locazione, ove applicabile.', status: 'In vigore', color: 'bg-[#00DC82]' },
      { year: '2030', title: 'Riduzione del 16%', desc: 'Obiettivo di risparmio di energia primaria.', status: 'Obiettivo UE', color: 'bg-[#FFB020]' },
      { year: '2030–2035', title: 'Obiettivi europei di consumo medio', desc: "La Direttiva (UE) 2024/1275 fissa obiettivi nazionali di riduzione del consumo medio del parco residenziale. Non stabilisce un obbligo per un'abitazione specifica.", status: 'Normativa', color: 'bg-[#FFB020]' },
    ],
    pt: [
      { year: 'Hoje', title: 'R.D. 390/2021', desc: 'Certificado de desempenho energético exigido para venda ou arrendamento, quando aplicável.', status: 'Em vigor', color: 'bg-[#00DC82]' },
      { year: '2030', title: 'Redução de 16%', desc: 'Meta de poupança de energia primária.', status: 'Meta UE', color: 'bg-[#FFB020]' },
      { year: '2030–2035', title: 'Metas europeias de consumo médio', desc: 'A Diretiva (UE) 2024/1275 fixa metas nacionais de redução do consumo médio do parque residencial. Não estabelece uma obrigação para uma habitação concreta.', status: 'Regulamentação', color: 'bg-[#FFB020]' },
    ],
  }[selectedLanguage];

  return (
    <div className="min-h-screen app-shell overflow-x-hidden">
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section className="relative min-h-[calc(100vh-64px)] flex items-center pt-16 lg:pt-20">
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 w-full">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#00DC82]/30 bg-[#00DC82]/5 mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#00DC82] animate-pulse"></span>
                  <span className="text-xs text-[#00DC82] font-heading font-medium">{t.heroBadge}</span>
                </div>
                <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[3rem] leading-[1.1] text-premium mb-4">
                  {t.heroTitleA}<br />
                  <span className="text-[#00DC82]">{t.heroTitleB}</span> {t.heroTitleC}
                </h1>
                <p className="text-muted text-base sm:text-lg leading-relaxed mb-6 max-w-xl">
                  {t.heroCopy}
                </p>
                {/* Primary CTAs */}
                <div className="flex flex-wrap gap-3 mb-6">
                  <Link href="/wizard" className="px-6 py-3 rounded-full bg-[#00DC82] text-[#0A0A0A] font-heading font-bold text-sm hover:brightness-110 transition pulse-glow">
                    {t.startFree}
                  </Link>
                  <Link href="#como-funciona" className="px-6 py-3 rounded-full border border-white/15 text-muted font-heading font-semibold text-sm hover:text-premium hover:border-white/25 transition">
                    {t.howItWorks}
                  </Link>
                </div>

                {/* Premium products block */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 mb-6">
                  <p className="text-[10px] font-heading font-semibold text-muted uppercase tracking-wider mb-3">
                    {t.premiumReportsLabel}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {/* PDF Premium */}
                    <Link href="/wizard" className="group flex items-start gap-3 rounded-xl border border-[#00DC82]/20 bg-[#00DC82]/5 p-3 hover:bg-[#00DC82]/10 hover:border-[#00DC82]/40 transition">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#00DC82]/15">
                        <FileText className="h-4 w-4 text-[#00DC82]" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-heading font-bold text-premium leading-tight">
                          {t.heroPdfReportLabel}
                        </p>
                        <p className="text-[11px] text-[#00DC82] font-semibold">{premiumPrice}</p>
                      </div>
                      <ArrowRight className="ml-auto h-3.5 w-3.5 text-[#00DC82]/50 group-hover:text-[#00DC82] transition shrink-0 mt-1" />
                    </Link>

                    {/* Budget Review */}
                    <Link href="/budget-review" className="group flex items-start gap-3 rounded-xl border border-[#FFB020]/20 bg-[#FFB020]/5 p-3 hover:bg-[#FFB020]/10 hover:border-[#FFB020]/40 transition">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFB020]/15">
                        <Calculator className="h-4 w-4 text-[#FFB020]" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-heading font-bold text-premium leading-tight">Budget Review</p>
                        <p className="text-[11px] text-[#FFB020] font-semibold">{budgetReviewPrice}</p>
                      </div>
                      <ArrowRight className="ml-auto h-3.5 w-3.5 text-[#FFB020]/50 group-hover:text-[#FFB020] transition shrink-0 mt-1" />
                    </Link>

                    {/* Pack completo — próximamente */}
                    <div className="flex items-start gap-3 rounded-xl border border-white/10 border-dashed bg-white/[0.02] p-3 opacity-70">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5">
                        <Package className="h-4 w-4 text-muted" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-heading font-bold text-muted leading-tight">
                          {t.heroFullPackLabel}
                        </p>
                        <p className="text-[11px] text-muted font-semibold">
                          {t.heroComingSoon}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-[10px] text-muted leading-relaxed max-w-md">
                  {getLegalDisclaimer(language)}
                </p>
              </div>

              {/* ENERGY SCALE INTERACTIVE */}
              <HeroEnergyScale />
            </div>

            {/* STATS */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-12 lg:mt-16">
              {[
                { label: t.statsDeficient, val: '75%', color: 'text-premium' },
                { label: t.statsDate, val: '2030', color: 'text-[#FFB020]' },
                { label: t.statsTarget, val: '2030–2035', color: 'text-[#FFB020]' },
                { label: t.statsSteps, val: '7', color: 'text-[#00DC82]' },
              ].map((s, i) => (
                <div key={i} className="p-3 rounded-xl surface-2 border text-center">
                  <p className={`font-heading font-bold text-xl sm:text-2xl ${s.color}`}>{s.val}</p>
                  <p className="text-[10px] text-muted mt-1 uppercase tracking-wider font-semibold">{s.label}</p>
                </div>
              ))}
            </div>

            {/* HERO SCROLL INDICATOR */}
            <div className="flex flex-col items-center gap-1 mt-10 pb-2">
              <button
                type="button"
                onClick={() => document.getElementById('como-funciona')?.scrollIntoView({ behavior: 'smooth' })}
                className="group flex flex-col items-center gap-2 animate-bounce focus:outline-none"
                aria-label={t.heroScrollAriaLabel}
              >
                <span className="text-[10px] font-heading font-semibold text-muted uppercase tracking-widest group-hover:text-[#00DC82] transition">
                  {t.heroScrollDiscover}
                </span>
                <div className="w-6 h-10 rounded-full border-2 border-[#00DC82]/40 flex items-start justify-center p-1.5 group-hover:border-[#00DC82]/70 transition">
                  <div className="w-1.5 h-3 rounded-full bg-[#00DC82]/60 animate-pulse group-hover:bg-[#00DC82] transition" />
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* CÓMO FUNCIONA */}
        <section id="como-funciona" className="py-24 sm:py-32 relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#262626] to-transparent"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <p className="text-xs text-[#00DC82] font-heading font-semibold tracking-wider uppercase mb-3">{t.process}</p>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-premium mb-4">{t.processTitle}</h2>
              <p className="text-muted max-w-2xl mx-auto">{t.processCopy}</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: t.stepDescribeTitle, desc: t.stepDescribeDesc, icon: Home, step: '01', color: 'text-[#00DC82]' },
                { title: t.stepRatingTitle, desc: t.stepRatingDesc, icon: Gauge, step: '02', color: 'text-[#FFB020]' },
                { title: t.stepImproveTitle, desc: t.stepImproveDesc, icon: Zap, step: '03', color: 'text-[#00DC82]' },
                { title: t.stepPdfTitle, desc: t.stepPdfDesc, icon: FileText, step: '04', color: 'text-[#FFB020]' },
              ].map((s, i) => (
                <div key={i} className="group p-6 rounded-2xl surface-2 border hover:border-[#00DC82]/30 transition">
                  <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-5 group-hover:scale-110 transition`}>
                    <s.icon className={`w-6 h-6 ${s.color}`} />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`font-heading font-bold text-xs ${s.color}`}>{s.step}</span>
                    <div className="h-px flex-1 bg-[#262626]"></div>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-premium mb-2">{s.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* NORMATIVA PREVIEW */}
        <section id="normativa" className="py-24 sm:py-32 relative surface">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#262626] to-transparent"></div>
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <p className="text-xs text-[#EF4444] font-heading font-semibold tracking-wider uppercase mb-3">{t.regulatoryContext}</p>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-premium mb-4">{t.regulatoryTitle}</h2>
              <p className="text-muted max-w-2xl mx-auto">{t.regulatoryCopy}</p>
            </div>
            
            <div className="relative">
              <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#00DC82] via-[#FFB020] to-[#EF4444]" />
              <div className="space-y-12">
                {timeline.map((n, i) => (
                  <div key={i} className={`relative flex flex-col sm:flex-row items-start gap-6 sm:gap-0 ${i % 2 === 0 ? '' : 'sm:flex-row-reverse'}`}>
                    <div className={`sm:w-1/2 ${i % 2 === 0 ? 'sm:pr-12 sm:text-right' : 'sm:pl-12'} pl-16`}>
                      <h3 className="font-heading font-bold text-xl text-premium mb-1">{n.year}</h3>
                      <p className="font-semibold text-sm text-premium mb-2">{n.title}</p>
                      <p className="text-sm text-muted">{n.desc}</p>
                    </div>
                    <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 top-1">
                      <div className={`w-3 h-3 rounded-full ${n.color} ring-4 ring-white/5`} />
                    </div>
                    <div className={`sm:w-1/2 ${i % 2 === 0 ? 'sm:pl-12' : 'sm:pr-12 sm:text-right'} pl-16`}>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A7A7A]">{n.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* USE CASES RESIDENCIALES */}
        <section id="casos-de-uso" className="py-24 sm:py-32 relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#262626] to-transparent"></div>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-xs text-[#00DC82] font-heading font-semibold tracking-wider uppercase mb-3">{t.useCasesResidentialBadge}</p>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-premium mb-4">{t.useCasesTitle}</h2>
              <p className="text-muted max-w-2xl mx-auto text-sm">
                {t.useCasesCopy}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {/* CASO 1: Analizar vivienda */}
              <div className="surface-2 border border-[#00DC82]/20 rounded-2xl p-6 sm:p-8 flex flex-col">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#00DC82]/10 text-[#00DC82] self-start">
                  <Home className="h-6 w-6" />
                </div>
                <h3 className="font-heading font-bold text-xl text-premium mb-2">{t.productAnalyseHomeTitle}</h3>
                <p className="text-sm text-muted leading-relaxed mb-6 flex-1">{t.productAnalyseHomeCopy}</p>
                <div className="flex flex-col gap-3">
                  <Link href="/wizard" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00DC82] px-6 py-3 text-sm font-heading font-bold text-[#0A0A0A] transition hover:brightness-110">
                    {t.startFree} <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={`/api/assessment/demo/pdf?lang=${selectedLanguage}&currency=${currency}&units=${measurementSystem}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#00DC82]/30 px-6 py-3 text-sm font-heading font-semibold text-[#00DC82] hover:bg-[#00DC82]/10 transition"
                  >
                    {t.paywallDemoLink}
                  </a>
                </div>
              </div>

              {/* CASO 2: Revisar presupuesto */}
              <div className="surface-2 border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFB020]/10 text-[#FFB020] self-start">
                  <FileText className="h-6 w-6" />
                </div>
                <h3 className="font-heading font-bold text-xl text-premium mb-2">{t.productReviewQuoteTitle}</h3>
                <p className="text-sm text-muted leading-relaxed mb-6 flex-1">{t.productReviewQuoteCopy}</p>
                <div className="flex flex-col gap-3">
                  <Link href="/budget-review" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FFB020]/40 px-6 py-3 text-sm font-heading font-bold text-[#FFB020] hover:bg-[#FFB020]/10 transition">
                    {t.productReviewMyQuote} <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/budget-review?demo=1"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-heading font-semibold text-muted hover:text-premium hover:border-white/20 transition"
                  >
                    {t.productViewBudgetDemo}
                  </Link>
                </div>
              </div>

              {/* CASO 3: Calculadora de ahorro */}
              <div className="surface-2 border border-[#60A5FA]/20 rounded-2xl p-6 sm:p-8 flex flex-col">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#60A5FA]/10 text-[#60A5FA] self-start">
                  <Calculator className="h-6 w-6" />
                </div>
                <h3 className="font-heading font-bold text-xl text-premium mb-2">{t.productSavingsCalcTitle}</h3>
                <p className="text-sm text-muted leading-relaxed mb-6 flex-1">{t.productSavingsCalcCopy}</p>
                <div className="flex flex-col gap-3">
                  <Link href="/calculadora-ahorro" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#60A5FA]/40 px-6 py-3 text-sm font-heading font-bold text-[#60A5FA] hover:bg-[#60A5FA]/10 transition">
                    {t.productOpenCalc} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* NOTA DIFERENCIAL */}
            <div className="rounded-2xl border border-[#FFB020]/20 bg-[#FFB020]/5 p-4 text-center">
              <p className="text-xs text-[#FFB020] leading-relaxed max-w-3xl mx-auto">
                <span className="font-semibold">{t.useCasesNote}</span>{' '}
                {t.useCasesNoteCopy}
              </p>
            </div>
          </div>
        </section>

        {/* PARTNERS */}
        <section id="mejoras" className="py-24 sm:py-32 relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#262626] to-transparent"></div>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <p className="text-xs text-[#00DC82] font-heading font-semibold tracking-wider uppercase mb-3">{t.partnersBadge}</p>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-premium mb-4">{t.partnersTitle}</h2>
              <p className="text-muted max-w-3xl leading-relaxed">
                {t.partnersCopy}
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: t.providerCee, desc: t.providerCeeDesc, icon: FileText },
                { title: t.providerEnvelope, desc: t.providerEnvelopeDesc, icon: Home },
                { title: t.providerHvac, desc: t.providerHvacDesc, icon: Gauge },
                { title: t.providerSolar, desc: t.providerSolarDesc, icon: Zap },
              ].map((item) => (
                <div key={item.title} className="surface-2 border rounded-2xl p-5">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#00DC82]/10 text-[#00DC82]">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading font-bold text-premium">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRECIOS */}
        <section id="precios" className="py-24 sm:py-32 relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#262626] to-transparent"></div>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="text-xs text-[#00DC82] font-heading font-semibold tracking-wider uppercase mb-3">{t.navPricing}</p>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-premium mb-4">{t.pricingTitle}</h2>
              <p className="text-muted max-w-2xl mx-auto">{t.pricingCopy}</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div className="surface-2 border rounded-2xl p-5 flex flex-col">
                <p className="text-xs text-muted font-heading font-semibold uppercase tracking-wider mb-3">
                  {t.pricingFreeLabel}
                </p>
                <p className="font-heading font-bold text-3xl text-premium mb-1">0 €</p>
                <p className="text-xs text-muted mb-4 flex-1">
                  {t.pricingFreeDiagnostic}
                </p>
                <Link href="/wizard" className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-heading font-bold text-muted hover:text-premium hover:border-white/25 transition">
                  {t.startFree} <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
              <div className="surface-2 border border-[#00DC82]/20 rounded-2xl p-5 flex flex-col">
                <p className="text-xs text-[#00DC82] font-heading font-semibold uppercase tracking-wider mb-3">
                  {t.pricingPdfReportLabel}
                </p>
                <p className="font-heading font-bold text-3xl text-[#00DC82] mb-1">{premiumPrice}</p>
                <p className="text-xs text-muted mb-4 flex-1">
                  {t.pricingPdfReportCopy}
                </p>
                <Link href="/wizard" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#00DC82] px-4 py-2.5 text-xs font-heading font-bold text-[#0A0A0A] hover:brightness-110 transition">
                  {t.pricingGetReport} <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
              <div className="surface-2 border border-[#FFB020]/20 rounded-2xl p-5 flex flex-col">
                <p className="text-xs text-[#FFB020] font-heading font-semibold uppercase tracking-wider mb-3">Budget Review</p>
                <p className="font-heading font-bold text-3xl text-[#FFB020] mb-1">{budgetReviewPrice}</p>
                <p className="text-xs text-muted mb-4 flex-1">
                  {t.pricingBudgetReviewCopy}
                </p>
                <Link href="/budget-review" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFB020] px-4 py-2.5 text-xs font-heading font-bold text-[#0A0A0A] hover:brightness-110 transition">
                  {t.pricingReviewQuote} <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
              <div className="surface-2 border border-white/10 border-dashed rounded-2xl p-5 flex flex-col opacity-75">
                <p className="text-xs text-muted font-heading font-semibold uppercase tracking-wider mb-3">
                  {t.pricingSmartReformPack}
                </p>
                <p className="font-heading font-bold text-xl text-muted mb-1">
                  {t.pricingSoon}
                </p>
                <p className="text-xs text-muted mb-4 flex-1">
                  {t.pricingBundleCopy}
                </p>
                <div className="inline-flex w-full items-center justify-center rounded-full border border-white/10 px-4 py-2.5 text-xs font-heading font-semibold text-muted cursor-default">
                  {t.pricingSoon}
                </div>
              </div>
            </div>
            <div className="text-center">
              <Link href="/pricing" className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-[#00DC82] hover:brightness-125 transition">
                {t.pricingSeeFullDetails} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="py-24 sm:py-32 relative overflow-hidden text-center">
          <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-premium mb-6">
              {t.finalCtaTitle}<br /><span className="text-[#00DC82]">{t.finalCtaAccent}</span>
            </h2>
            <p className="text-muted text-lg mb-8 max-w-xl mx-auto">
              {t.finalCtaCopy}
            </p>
            <Link href="/wizard" className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-[#00DC82] text-[#0A0A0A] font-heading font-bold text-base hover:brightness-110 transition pulse-glow">
              {t.startFree} <ArrowRight className="w-5 h-5" />
            </Link>
            <p className="text-[11px] text-muted mt-6">
              {getLegalDisclaimer(language)}
            </p>
          </div>
        </section>
      </main>

      {/* Mobile social rail above footer */}
      <SocialRailMobile />
      <Footer />

      {/* Fixed overlays */}
      <SocialRail />
      <ScrollArrows />
    </div>
  );
}
