import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'
import {
  ArrowLeft,
  BarChart3,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock,
  Database,
  Factory,
  FileStack,
  Gauge,
  Handshake,
  Headphones,
  LayoutDashboard,
  ListChecks,
  Network,
  PhoneCall,
  Scale,
  ShieldCheck,
  Sparkles,
  SlidersHorizontal,
  Target,
  Users,
  Wrench,
} from 'lucide-react'
import { SiteNav } from '@/components/ui/site-nav'
import { Footer } from '@/components/ui/footer-section'
import { CallToAction } from '@/components/ui/cta-3'
import { BiConsultationButton } from '@/components/ui/bi-consultation-button'
import { ARTICLE, FAQS } from './content'

const toc = [
  { id: 'intro', label: 'هوش تجاری؛ فراتر از گزارش و داشبورد' },
  { id: 'benefits', label: 'مزایای همکاری با تیم تخصصی BI' },
  { id: 'roles', label: 'تقسیم مسئولیت‌ها میان تیم داخلی و بیرونی' },
  { id: 'complement', label: 'برون‌سپاری BI؛ جایگزین یا مکمل؟' },
  { id: 'criteria', label: 'معیارهای انتخاب شریک تخصصی' },
  { id: 'summary', label: 'جمع‌بندی' },
  { id: 'faq', label: 'پرسش‌های متداول' },
]

type Benefit = {
  id: string
  icon: LucideIcon
  title: string
  paragraphs: string[]
  vitray?: { title: string; body: string; icon: LucideIcon }
  link?: { href: string; label: string }
}

const benefits: Benefit[] = [
  {
    id: 'expertise',
    icon: Factory,
    title: 'دسترسی به دانش تخصصی و شناخت صنایع',
    paragraphs: [
      'یکی از چالش‌های پروژه‌های BI، تبدیل نیازهای واقعی کسب‌وکار به شاخص‌های قابل اندازه‌گیری است. همکاری با تیمی که علاوه بر دانش فنی، شناختی از صنایع مختلف و فرآیندهای سازمانی دارد، می‌تواند زمان تحلیل نیازمندی‌ها را کاهش داده و دقت طراحی شاخص‌ها را افزایش دهد.',
    ],
    link: { href: '/success-stories', label: 'نمونه پروژه‌های ویترای در صنایع مختلف' },
  },
  {
    id: 'integration',
    icon: Network,
    title: 'توسعه‌پذیری و یکپارچگی منابع داده',
    paragraphs: [
      'زیرساخت اطلاعاتی سازمان‌ها ثابت نمی‌ماند. اضافه‌شدن نرم‌افزارها، تغییر سامانه‌های عملیاتی و ایجاد دیتابیس‌های جدید، نیازمند دانش و تجربه کافی در اتصال و یکپارچه‌سازی منابع داده است.',
      'برخورداری از یک تیم مسلط بر ساختار دیتابیس‌ها، امکان توسعه BI متناسب با تغییرات آینده را فراهم می‌کند و وابستگی توسعه زیرساخت به ظرفیت محدود تیم داخلی را کاهش می‌دهد.',
    ],
    link: { href: '/bi-solution', label: 'منابع داده‌ای که ویترای یکپارچه می‌کند' },
  },
  {
    id: 'flexibility',
    icon: SlidersHorizontal,
    title: 'انعطاف‌پذیری در طراحی و مدل ارائه خدمات',
    paragraphs: [
      'نیازهای تحلیلی سازمان‌ها یکسان نیست. یک راهکار اثربخش باید متناسب با فرآیندها، اولویت‌ها و ساختار هر کسب‌وکار طراحی شود.',
      'همچنین مدل ارائه خدمات نباید الزاماً به تعداد کاربران، صفحات گزارش یا شاخص‌های عملکردی وابسته باشد.',
    ],
    vitray: {
      icon: Scale,
      title: 'قیمت‌گذاری بدون محدودیت کاربر، صفحه یا KPI',
      body: 'در مدل خدمات هوش تجاری ویترای، قیمت‌گذاری مبتنی بر User-Based، Page-Based یا KPI-Based تعریف نشده و دامنه خدمات در چارچوب توافق قراردادی مشخص می‌شود.',
    },
  },
  {
    id: 'support',
    icon: Headphones,
    title: 'پشتیبانی مستمر و استمرار بهره‌برداری',
    paragraphs: [
      'ارزش BI با تحویل داشبورد به پایان نمی‌رسد. تغییر نیازهای مدیریتی، بروز مسائل فنی و توسعه گزارش‌ها، همگی به پشتیبانی مستمر نیاز دارند.',
    ],
    vitray: {
      icon: FileStack,
      title: 'تیکت پشتیبانی بدون سقف',
      body: 'امکان ثبت و پیگیری درخواست‌ها بدون محدودیت تعداد تیکت، یکی از ویژگی‌های مدل پشتیبانی هوش تجاری ویترای است که استمرار ارتباط سازمان با تیم تخصصی را تسهیل می‌کند.',
    },
  },
  {
    id: 'accountability',
    icon: PhoneCall,
    title: 'شفافیت در ارتباطات و مسئولیت‌پذیری',
    paragraphs: [
      'وجود یک مسیر ارتباطی مشخص و اختصاص نقطه تماس واحد (Single Point of Contact)، مدیریت درخواست‌ها، هماهنگی‌های اجرایی و پیگیری مسائل را ساده‌تر می‌کند. این ساختار از پراکندگی ارتباطات جلوگیری کرده و مسئولیت‌پذیری در فرآیند همکاری را افزایش می‌دهد.',
    ],
  },
  {
    id: 'capacity',
    icon: Gauge,
    title: 'کاهش بار عملیاتی و آزادسازی ظرفیت تیم داخلی',
    paragraphs: [
      'حتی سازمان‌هایی که واحد فناوری اطلاعات، تحلیل داده یا تیم BI مستقل دارند، ممکن است در مقاطعی با محدودیت ظرفیت اجرایی، کمبود تخصص‌های مکمل یا تعدد پروژه‌های توسعه‌ای مواجه شوند.',
      'در چنین شرایطی، همکاری با یک تیم تخصصی بیرونی به معنای جایگزینی نیروهای داخلی نیست؛ بلکه تقسیم هوشمندانه مسئولیت‌هاست.',
    ],
  },
]

const internalRoles = [
  { icon: Target, label: 'شناخت نیازهای سازمان' },
  { icon: ListChecks, label: 'اولویت‌بندی پروژه‌ها' },
  { icon: ShieldCheck, label: 'سیاست‌گذاری داده' },
  { icon: Users, label: 'نظارت مدیریتی' },
]

const partnerRoles = [
  { icon: LayoutDashboard, label: 'طراحی' },
  { icon: Wrench, label: 'پیاده‌سازی' },
  { icon: Network, label: 'یکپارچه‌سازی' },
  { icon: Sparkles, label: 'توسعه' },
  { icon: Headphones, label: 'پشتیبانی' },
]

const criteria = [
  { label: 'شناخت صنعت', href: '/success-stories' },
  { label: 'تسلط بر دیتابیس‌ها', href: '/bi-solution' },
  { label: 'تجربه اجرایی قابل استعلام', href: '/success-stories' },
  { label: 'انعطاف‌پذیری خدمات' },
  { label: 'تعهدات شفاف پشتیبانی' },
]

const relatedLinks = [
  { href: '/business-intelligence', title: 'هوش تجاری چیست؟', body: 'تعریف، فرآیند و ۸ نمونه داشبورد مدیریتی', icon: BarChart3 },
  { href: '/bi-solution', title: 'راهکار هوش تجاری ویترای', body: 'از یکپارچه‌سازی داده تا داشبوردهای مدیریتی', icon: Database },
  { href: '/bi-software', title: 'کدام نرم‌افزار BI مناسب شماست؟', body: 'مقایسه ابزارهای هوش تجاری', icon: Scale },
  { href: '/success-stories', title: 'داستان‌های موفقیت', body: 'تجربه اجرایی ویترای در صنایع مختلف', icon: Building2 },
]

const persianDigits = (n: number) => n.toLocaleString('fa-IR')

function SectionHeading({ id, kicker, children }: { id: string; kicker?: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 space-y-3">
      {kicker && (
        <div className="border border-border/60 py-1 px-3 rounded-lg text-xs text-muted-foreground w-fit">{kicker}</div>
      )}
      <h2 id={id} className="scroll-mt-28 text-2xl md:text-3xl font-bold tracking-tighter text-foreground leading-snug">
        {children}
      </h2>
    </div>
  )
}

/** Flowing connector between the diagram nodes (horizontal on md+, vertical below). */
function Connector() {
  return (
    <div aria-hidden="true" className="relative flex items-center justify-center shrink-0 h-10 w-px md:h-px md:w-16 lg:w-24">
      <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-l from-indigo-500/10 via-indigo-400/60 to-indigo-500/10" />
      <span className="absolute left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-indigo-300 shadow-[0_0_10px_rgba(165,180,252,0.9)] animate-daana-packet-y md:hidden" />
      <span className="absolute top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-indigo-300 shadow-[0_0_10px_rgba(165,180,252,0.9)] animate-daana-packet-x hidden md:block" />
    </div>
  )
}

/** Hero illustration: the in-house team and the specialist team around one BI core. */
function PartnershipDiagram() {
  const node =
    'w-full max-w-[260px] md:w-56 rounded-2xl border border-indigo-400/25 bg-[#110f2b]/80 backdrop-blur-sm p-5 text-center shadow-[0_10px_40px_rgba(67,56,202,0.18)]'
  return (
    <figure className="w-full">
      <div
        role="img"
        aria-label="نمودار همکاری: تیم داخلی سازمان و تیم تخصصی ویترای در کنار هم زیرساخت هوش تجاری را می‌سازند و نگهداری می‌کنند"
        className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent px-4 py-8 md:px-8 md:py-10 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(99,102,241,0.14) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />

        {/* Outputs */}
        <div className="relative flex flex-wrap items-center justify-center gap-2 mb-2">
          {['داشبورد مدیریتی', 'پایش KPI', 'گزارش تحلیلی'].map((label) => (
            <span key={label} className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-[11px] md:text-xs text-white/70">
              <BarChart3 size={12} className="text-indigo-300" />
              {label}
            </span>
          ))}
        </div>
        <div aria-hidden="true" className="relative mx-auto h-6 w-px bg-gradient-to-b from-indigo-400/10 to-indigo-400/60" />

        <div className="relative flex flex-col md:flex-row items-center justify-center">
          <div className={node}>
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
              <Users size={18} className="text-indigo-200" />
            </div>
            <div className="text-sm font-bold text-white">تیم داخلی سازمان</div>
            <div className="mt-1.5 text-[11px] leading-5 text-white/50">نیازسنجی · اولویت‌بندی · سیاست‌گذاری داده · نظارت</div>
          </div>

          <Connector />

          <div className="relative flex h-36 w-36 md:h-40 md:w-40 shrink-0 items-center justify-center">
            <div aria-hidden="true" className="absolute inset-0 rounded-full border border-indigo-400/20" />
            <div aria-hidden="true" className="absolute inset-3 rounded-full border border-dashed border-indigo-400/30" />
            <div className="relative flex h-24 w-24 md:h-28 md:w-28 flex-col items-center justify-center rounded-full bg-gradient-to-br from-indigo-700 to-indigo-500 shadow-[0_0_60px_rgba(99,102,241,0.55)]">
              <Database size={18} className="text-white/90 mb-1" />
              <span className="text-xs md:text-sm font-bold text-white">زیرساخت BI</span>
            </div>
          </div>

          <Connector />

          <div className={node}>
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-300/30 bg-indigo-500/15">
              <Handshake size={18} className="text-indigo-200" />
            </div>
            <div className="text-sm font-bold text-white">تیم تخصصی ویترای</div>
            <div className="mt-1.5 text-[11px] leading-5 text-white/50">طراحی · پیاده‌سازی · یکپارچه‌سازی · پشتیبانی</div>
          </div>
        </div>

        <div aria-hidden="true" className="relative mx-auto h-6 w-px bg-gradient-to-b from-indigo-400/60 to-indigo-400/10" />
        {/* Sources */}
        <div className="relative flex flex-wrap items-center justify-center gap-2 mt-2" dir="ltr">
          {['ERP', 'CRM', 'SQL Server', 'Oracle', 'Excel'].map((label) => (
            <span key={label} className="rounded-md border border-white/10 bg-black/40 px-2.5 py-1 font-mono text-[10px] md:text-[11px] text-white/55">
              {label}
            </span>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-white/40">
        تیم داخلی و تیم تخصصی، دو بازوی یک زیرساخت تحلیلی مشترک
      </figcaption>
    </figure>
  )
}

function InlineCta() {
  return (
    <div className="relative my-14 overflow-hidden rounded-2xl border border-indigo-400/25 bg-gradient-to-l from-indigo-950/60 via-[#0b0a1f] to-background p-6 md:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 h-56 w-56 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)' }}
      />
      <div className="relative flex flex-col md:flex-row md:items-center gap-5 md:gap-8">
        <div className="flex-1 space-y-2">
          <div className="text-lg md:text-xl font-bold tracking-tight text-white">
            ظرفیت تیم BI شما پاسخ‌گوی نیازها نیست؟
          </div>
          <p className="text-sm leading-7 text-white/60">
            در یک جلسه مشاوره رایگان، وضعیت فعلی زیرساخت داده و تیم شما را بررسی می‌کنیم و مدل همکاری متناسب با سازمانتان را پیشنهاد می‌دهیم.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <BiConsultationButton label="درخواست مشاوره رایگان" />
          <Link
            href="/success-stories"
            className="inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-white transition-colors"
          >
            مشاهده نمونه پروژه‌ها
            <ArrowLeft size={14} />
          </Link>
        </div>
      </div>
    </div>
  )
}

const prose = 'text-[15px] leading-8 md:text-base md:leading-8 text-muted-foreground'

export default function BiOutsourcingPage() {
  const publishedLabel = new Date(ARTICLE.published).toLocaleDateString('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Tehran',
  })

  return (
    // The article is Persian-only, so keep it RTL even when the UI language is English.
    <div className="min-h-screen bg-background text-foreground" dir="rtl" lang="fa">
      <SiteNav />

      {/* ─── Hero ─────────────────────────────────────────────────── */}
      <header className="relative w-full overflow-hidden">
        <div className="absolute inset-0" style={{ background: '#07071a' }} />
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 90% 55% at 50% 0%, #2d2a6e 0%, transparent 70%)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-40"
          style={{ background: 'linear-gradient(to bottom, transparent, hsl(var(--background)))' }}
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 pt-32 pb-16 md:pt-40">
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <nav aria-label="مسیر صفحه" className="flex items-center justify-center gap-2 text-xs text-white/45">
              <Link href="/" className="hover:text-white/80 transition-colors">خانه</Link>
              <span aria-hidden="true">/</span>
              <Link href="/bi-solution" className="hover:text-white/80 transition-colors">راهکار هوش تجاری</Link>
              <span aria-hidden="true">/</span>
              <span className="text-white/70">برون‌سپاری BI</span>
            </nav>

            <div className="inline-flex items-center gap-2 border border-white/20 bg-white/5 backdrop-blur-sm py-1 px-4 rounded-lg text-sm text-white/70">
              <Handshake size={13} />
              مقاله · همکاری در هوش تجاری
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-white leading-tight">
              برون‌سپاری هوش تجاری
              <span className="mt-2 block text-3xl sm:text-4xl md:text-5xl text-indigo-300">جایگزین تیم داخلی یا مکمل آن؟</span>
            </h1>

            <p className="mx-auto max-w-2xl text-white/60 text-sm leading-8 md:text-base md:leading-8">
              بررسی مزایا، الزامات و نقش همکاری با یک تیم تخصصی در توسعه زیرساخت داده‌محور برای تحول دیجیتال
            </p>

            <div className="flex items-center justify-center gap-5 text-xs text-white/45">
              <span className="flex items-center gap-1.5">
                <CalendarDays size={13} />
                <time dateTime={ARTICLE.published}>{publishedLabel}</time>
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={13} />
                {persianDigits(ARTICLE.readMinutes)} دقیقه مطالعه
              </span>
            </div>

            <style>{`
              @keyframes bio-cta-glow {
                0%, 100% { box-shadow: 0 0 0 0 rgba(99,102,241,0); }
                50%       { box-shadow: 0 0 28px 10px rgba(99,102,241,0.35); }
              }
              .bio-cta-glow { animation: bio-cta-glow 2.8s ease-in-out infinite; border-radius: 0.75rem; }
              @media (prefers-reduced-motion: reduce) { .bio-cta-glow { animation: none; } }
            `}</style>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <div className="bio-cta-glow">
                <BiConsultationButton label="دریافت مشاوره رایگان" />
              </div>
              <a
                href="#benefits"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-white/60 hover:text-white hover:border-white/25 hover:bg-white/10 transition-colors"
              >
                <ChevronDown size={14} />
                مزایای همکاری
              </a>
            </div>
          </div>

          <div className="mt-14">
            <PartnershipDiagram />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 sm:px-6 pb-8">
        {/* ─── Table of contents ──────────────────────────────────── */}
        <nav aria-label="فهرست مطالب" className="rounded-2xl border border-border/60 bg-muted/10 p-5 md:p-6 mb-14">
          <div className="text-sm font-bold text-foreground mb-3">آنچه در این مقاله می‌خوانید</div>
          <ol className="grid gap-2 sm:grid-cols-2 text-sm">
            {toc.map((item, i) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="flex items-baseline gap-2 text-muted-foreground hover:text-indigo-300 transition-colors">
                  <span className="text-xs text-indigo-400/80 tabular-nums">{persianDigits(i + 1)}.</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* ─── Intro ──────────────────────────────────────────────── */}
        <section aria-labelledby="intro">
          <SectionHeading id="intro">هوش تجاری؛ فراتر از گزارش و داشبورد</SectionHeading>
          <div className={`${prose} space-y-5`}>
            <p>
              <strong className="text-foreground">هوش تجاری (Business Intelligence)</strong> فراتر از تولید گزارش و داشبورد، یکی از زیرساخت‌های کلیدی برای تحلیل عملکرد، پایش شاخص‌های سازمانی و تصمیم‌گیری مبتنی بر داده است.
            </p>
            <p>
              ایجاد و نگهداری یک زیرساخت BI اثربخش، به مجموعه‌ای از تخصص‌ها نیاز دارد؛ از شناخت فرآیندهای کسب‌وکار و تعریف{' '}
              <Link href="/blog/what-is-kpi" className="text-indigo-300 hover:underline">شاخص‌های کلیدی عملکرد</Link>{' '}
              گرفته تا تسلط بر دیتابیس‌ها، یکپارچه‌سازی منابع داده و توسعه مستمر راهکارهای تحلیلی.
            </p>
          </div>

          <blockquote className="my-8 border-s-2 border-indigo-400 bg-indigo-950/20 rounded-e-xl py-5 ps-5 pe-4 md:ps-6">
            <p className="text-base leading-8 md:text-lg md:leading-9 font-medium text-foreground">
              در این مسیر، سازمان‌ها الزاماً با انتخابی دوگانه میان توسعه داخلی و برون‌سپاری مواجه نیستند.
            </p>
          </blockquote>

          <p className={prose}>
            استفاده از ظرفیت یک تیم تخصصی بیرونی می‌تواند در کنار تیم داخلی، به‌عنوان یک بازوی اجرایی و تخصصی عمل کند؛ مدلی که ضمن کاهش بار عملیاتی، امکان تمرکز بیشتر منابع داخلی بر اولویت‌های راهبردی سازمان را فراهم می‌کند.
          </p>
        </section>

        {/* ─── Benefits ───────────────────────────────────────────── */}
        <section aria-labelledby="benefits" className="mt-16">
          <SectionHeading id="benefits" kicker="۶ مزیت کلیدی">
            مهم‌ترین مزایای همکاری با یک تیم تخصصی BI
          </SectionHeading>

          {/* Overview grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-12">
            {benefits.map((b, i) => {
              const Icon = b.icon
              return (
                <a
                  key={b.id}
                  href={`#${b.id}`}
                  className="group rounded-xl border border-border/60 bg-gradient-to-br from-indigo-950/25 to-transparent p-3.5 hover:border-indigo-400/40 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Icon size={15} className="text-indigo-300" />
                    <span className="text-[11px] text-muted-foreground tabular-nums">{persianDigits(i + 1).padStart(2, '۰')}</span>
                  </div>
                  <div className="text-xs md:text-[13px] leading-6 text-foreground/85 group-hover:text-foreground">{b.title}</div>
                </a>
              )
            })}
          </div>

          <div className="space-y-14">
            {benefits.map((b, i) => {
              const Icon = b.icon
              return (
                <article key={b.id} aria-labelledby={b.id}>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/10">
                      <Icon size={19} className="text-indigo-300" />
                    </div>
                    <div>
                      <div className="text-xs text-indigo-300/80 mb-1">مزیت {persianDigits(i + 1)}</div>
                      <h3 id={b.id} className="scroll-mt-28 text-lg md:text-xl font-bold tracking-tight text-foreground leading-8">
                        {b.title}
                      </h3>
                    </div>
                  </div>

                  <div className={`${prose} space-y-4`}>
                    {b.paragraphs.map((p) => (
                      <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                  </div>

                  {b.vitray && (
                    <aside className="mt-5 rounded-xl border border-indigo-400/25 bg-indigo-950/25 p-4 md:p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <b.vitray.icon size={15} className="text-indigo-300" />
                        <span className="text-[11px] font-bold text-indigo-300">در ویترای</span>
                      </div>
                      <div className="text-sm font-bold text-foreground mb-1.5">{b.vitray.title}</div>
                      <p className="text-sm leading-7 text-muted-foreground">{b.vitray.body}</p>
                    </aside>
                  )}

                  {b.link && (
                    <Link
                      href={b.link.href}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm text-indigo-300 hover:text-indigo-200 transition-colors"
                    >
                      {b.link.label}
                      <ArrowLeft size={14} />
                    </Link>
                  )}

                  {b.id === 'support' && <InlineCta />}
                </article>
              )
            })}
          </div>
        </section>

        {/* ─── Division of responsibilities ───────────────────────── */}
        <section aria-labelledby="roles" className="mt-16">
          <SectionHeading id="roles" kicker="تقسیم هوشمندانه مسئولیت‌ها">
            تیم داخلی چه کند، تیم تخصصی چه کند؟
          </SectionHeading>
          <p className={`${prose} mb-8`}>
            تیم داخلی می‌تواند بر شناخت نیازهای سازمان، اولویت‌بندی پروژه‌ها، سیاست‌گذاری داده و نظارت مدیریتی متمرکز شود و بخش‌هایی از طراحی، پیاده‌سازی، یکپارچه‌سازی، توسعه و پشتیبانی BI را به تیم تخصصی بیرونی بسپارد.
          </p>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl border border-border/60 bg-muted/10 p-5 md:p-6">
              <div className="flex items-center gap-2.5 mb-1">
                <Users size={17} className="text-foreground/80" />
                <div className="font-bold text-foreground">تیم داخلی سازمان</div>
              </div>
              <div className="text-xs text-muted-foreground mb-4">تمرکز بر راهبرد و حاکمیت داده</div>
              <ul className="space-y-2">
                {internalRoles.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-2.5 rounded-lg border border-border/50 bg-background/60 px-3 py-2 text-sm text-foreground/85">
                    <Icon size={14} className="text-muted-foreground" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-indigo-400/30 bg-gradient-to-br from-indigo-950/40 to-transparent p-5 md:p-6">
              <div className="flex items-center gap-2.5 mb-1">
                <Handshake size={17} className="text-indigo-300" />
                <div className="font-bold text-foreground">تیم تخصصی ویترای</div>
              </div>
              <div className="text-xs text-muted-foreground mb-4">بازوی اجرایی، توسعه و پشتیبانی</div>
              <ul className="space-y-2">
                {partnerRoles.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-2.5 rounded-lg border border-indigo-400/20 bg-indigo-500/[0.06] px-3 py-2 text-sm text-foreground/85">
                    <Icon size={14} className="text-indigo-300" />
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className={`${prose} mt-8`}>
            این همکاری علاوه بر کاهش فشار عملیاتی، از ایجاد ساختارهای موازی و تحمیل هزینه‌های مستمر برای توسعه تمام تخصص‌های مورد نیاز در داخل سازمان جلوگیری می‌کند.
          </p>
        </section>

        {/* ─── Replacement or complement ──────────────────────────── */}
        <section aria-labelledby="complement" className="mt-16">
          <SectionHeading id="complement" kicker="پرسش اصلی">
            برون‌سپاری BI؛ جایگزین تیم داخلی یا مکمل آن؟
          </SectionHeading>
          <p className={`${prose} mb-8`}>پاسخ به این سؤال لزوماً انتخاب یکی از دو مدل نیست.</p>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl border border-border/60 bg-gradient-to-br from-indigo-950/30 via-background to-background p-5 md:p-6">
              <div className="inline-flex items-center gap-1.5 rounded-md border border-border/60 px-2 py-0.5 text-[11px] text-muted-foreground mb-3">
                <CheckCircle2 size={12} className="text-emerald-400" />
                سازمان دارای تیم داخلی BI
              </div>
              <div className="font-bold text-foreground mb-2">بازوی توسعه و پشتیبانی</div>
              <p className="text-sm leading-7 text-muted-foreground">
                همکاری با یک مجموعه تخصصی می‌تواند به‌عنوان بازوی توسعه و پشتیبانی عمل کند؛ به‌ویژه در پروژه‌های پیچیده، اتصال منابع داده جدید، توسعه گزارش‌ها یا زمانی که ظرفیت تیم داخلی پاسخ‌گوی تمام نیازهای سازمان نیست.
              </p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-gradient-to-br from-indigo-950/30 via-background to-background p-5 md:p-6">
              <div className="inline-flex items-center gap-1.5 rounded-md border border-border/60 px-2 py-0.5 text-[11px] text-muted-foreground mb-3">
                <Building2 size={12} className="text-indigo-300" />
                سازمان فاقد تیم تخصصی BI
              </div>
              <div className="font-bold text-foreground mb-2">دانش حرفه‌ای بدون ساختار موازی</div>
              <p className="text-sm leading-7 text-muted-foreground">
                برون‌سپاری امکان بهره‌مندی از دانش و تجربه یک مجموعه حرفه‌ای را بدون نیاز به ایجاد و نگهداری یک ساختار مستقل فراهم می‌کند.
              </p>
            </div>
          </div>
        </section>

        {/* ─── Selection criteria ─────────────────────────────────── */}
        <section aria-labelledby="criteria" className="mt-16">
          <SectionHeading id="criteria" kicker="چک‌لیست">
            معیارهای انتخاب شریک تخصصی هوش تجاری
          </SectionHeading>
          <p className={`${prose} mb-6`}>
            در هر دو مدل، انتخاب شریک تخصصی باید بر اساس معیارهای زیر انجام شود:
          </p>
          <ul className="divide-y divide-border/50 rounded-2xl border border-border/60 overflow-hidden">
            {criteria.map((c, i) => (
              <li key={c.label} className="flex items-center justify-between gap-3 bg-muted/5 px-4 py-3.5 md:px-5">
                <span className="flex items-center gap-3 text-sm md:text-[15px] text-foreground/90">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500/15 text-[11px] text-indigo-300 tabular-nums">
                    {persianDigits(i + 1)}
                  </span>
                  {c.label}
                </span>
                {c.href && (
                  <Link href={c.href} className="shrink-0 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-indigo-300 transition-colors">
                    {c.href === '/success-stories' ? 'نمونه پروژه‌ها' : 'راهکار ویترای'}
                    <ArrowLeft size={12} />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>

        {/* ─── Summary ────────────────────────────────────────────── */}
        <section aria-labelledby="summary" className="mt-16">
          <SectionHeading id="summary">جمع‌بندی</SectionHeading>
          <div className="rounded-2xl border border-border/60 bg-gradient-to-br from-indigo-950/35 via-background to-background p-6 md:p-8 space-y-5">
            <p className="text-base leading-8 md:text-lg md:leading-9 font-medium text-foreground">
              هوش تجاری یک پروژه مقطعی نیست؛ زیرساختی است که باید هم‌زمان با رشد سازمان، تغییر فرآیندها و توسعه منابع اطلاعاتی تکامل پیدا کند.
            </p>
            <p className={prose}>
              بنابراین، ارزش همکاری با یک تیم تخصصی BI صرفاً در کاهش هزینه‌های اولیه یا حذف نیاز به نیروی انسانی داخلی خلاصه نمی‌شود؛ بلکه در دسترسی پایدار به تخصص، افزایش ظرفیت اجرایی، کاهش بار عملیاتی و امکان توسعه مستمر نهفته است.
            </p>
            <div className="grid grid-cols-2 gap-2">
              {['دسترسی پایدار به تخصص', 'افزایش ظرفیت اجرایی', 'کاهش بار عملیاتی', 'توسعه مستمر'].map((v) => (
                <div key={v} className="flex items-center gap-2 rounded-lg border border-border/50 bg-background/60 px-3 py-2 text-xs md:text-[13px] text-foreground/85">
                  <CheckCircle2 size={13} className="shrink-0 text-indigo-300" />
                  {v}
                </div>
              ))}
            </div>
            <p className={prose}>
              این همان رویکردی است که در{' '}
              <Link href="/bi-solution" className="text-indigo-300 hover:underline">خدمات هوش تجاری ویترای</Link>{' '}
              دنبال می‌شود: همراهی با سازمان‌ها، چه دارای تیم داخلی BI باشند و چه نباشند، برای ایجاد، توسعه و نگهداری زیرساختی تحلیلی متناسب با نیازهای امروز و آینده کسب‌وکار.
            </p>
          </div>
        </section>

        {/* ─── FAQ ────────────────────────────────────────────────── */}
        <section aria-labelledby="faq" className="mt-16">
          <SectionHeading id="faq">پرسش‌های متداول</SectionHeading>
          <div className="space-y-2.5">
            {FAQS.map(({ q, a }) => (
              <details key={q} className="group rounded-xl border border-border/60 bg-muted/5 open:border-indigo-400/30 open:bg-indigo-950/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 md:px-5 text-sm md:text-[15px] font-medium text-foreground [&::-webkit-details-marker]:hidden">
                  {q}
                  <ChevronDown size={16} className="shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-4 pb-4 md:px-5 text-sm leading-7 text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ─── Related ────────────────────────────────────────────── */}
        <section aria-labelledby="related" className="mt-16">
          <h2 id="related" className="text-lg font-bold tracking-tight text-foreground mb-4">مطالب مرتبط</h2>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {relatedLinks.map(({ href, title, body, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex items-start gap-3 rounded-xl border border-border/60 p-4 hover:border-indigo-400/40 hover:bg-indigo-950/15 transition-colors"
              >
                <Icon size={17} className="mt-0.5 shrink-0 text-indigo-300" />
                <span>
                  <span className="block text-sm font-bold text-foreground">{title}</span>
                  <span className="block mt-1 text-xs text-muted-foreground">{body}</span>
                </span>
                <ArrowLeft size={14} className="ms-auto mt-1 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" />
              </Link>
            ))}
          </div>
        </section>
      </main>

      <div className="mx-auto max-w-5xl px-6 py-20 overflow-visible">
        <CallToAction />
      </div>

      <Footer />
    </div>
  )
}
