"use client";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronDown,
  Droplets,
  Fan,
  Gauge,
  Mail,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Waves,
  Wind,
  X,
  Zap,
} from "lucide-react";
import { BsInstagram as Instagram } from "react-icons/bs";
import SmoothModal from "@/components/SmoothModal";
import Image from "next/image";
type IconType = React.ElementType;

const nav = [
  ["Главная", "hero"],
  ["Проблема", "problem"],
  ["Решение", "solution"],
  ["Продукты", "products"],
  ["FAQ", "faq"],
] as const;

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: 0 | 1 | 2 | 3;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && node.classList.add("in-view"),
      { threshold: 0.18 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} data-delay={delay} className={cx("reveal", className)}>
      {children}
    </div>
  );
}

function Button({
  children,
  variant = "primary",
  className = "",
  onClick, // <== Добавили сюда
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "dark";
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>; // <== И тип сюда
}) {
  return (
    <a
      href={onClick ? undefined : "#products"} // Если есть onClick, убираем href
      onClick={onClick} // <== Передаем сюда
      className={cx(
        "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold transition-all duration-300 active:scale-95 cursor-pointer",
        variant === "primary" &&
          "shine bg-[#0b5da8] text-white shadow-[0_18px_50px_rgba(11,93,168,.28)] hover:-translate-y-1 hover:bg-[#084b88] dark:shadow-[0_10px_40px_rgba(56,182,255,.2)]",
        variant === "secondary" &&
          "glass text-[#0b5da8] hover:-translate-y-1 hover:bg-white dark:bg-slate-800/80 dark:text-blue-400 dark:hover:bg-slate-700 dark:border-white/10",
        variant === "dark" &&
          "bg-[#071d35] text-white hover:-translate-y-1 hover:bg-black dark:bg-slate-800 dark:hover:bg-slate-700",
        className,
      )}
    >
      {children}
      <ArrowRight
        size={17}
        className="transition-transform group-hover:translate-x-1"
      />
    </a>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-[#eaf6ff] dark:bg-blue-500/10 px-4 py-2 text-xs font-black uppercase tracking-[.18em] text-[#0b5da8] dark:text-blue-400">
      <Droplets size={14} />
      {children}
    </span>
  );
}

function ProductVisual({
  label = "IRON + AIR",
  compact = false,
}: {
  label?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cx(
        "relative mx-auto",
        compact ? "h-52 w-48" : "h-[440px] w-full max-w-[520px]",
      )}
    >
      <div className="absolute inset-8 rounded-full bg-[#38b6ff]/20 blur-3xl dark:bg-[#38b6ff]/10" />
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#38b6ff]/30 dark:border-[#38b6ff]/20 spin-slow" />
      <div className="float absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div
          className={cx(
            "relative rounded-[2rem] bg-gradient-to-b from-[#38b6ff] to-[#0b5da8] shadow-[0_40px_90px_rgba(11,93,168,.28)] dark:shadow-[0_20px_60px_rgba(11,93,168,.4)]",
            compact ? "h-44 w-24" : "h-80 w-36",
          )}
        >
          <div className="absolute -top-7 left-1/2 h-9 w-16 -translate-x-1/2 rounded-t-2xl bg-[#071d35] dark:bg-slate-900" />
          <div className="absolute left-4 top-5 h-28 w-4 rounded-full bg-white/25" />
          <div className="absolute inset-x-4 top-1/3 rounded-2xl bg-white/95 dark:bg-slate-900/95 p-4 text-center shadow-xl">
            <div className="font-display text-2xl font-black text-[#0b5da8] dark:text-blue-400">
              H2O
            </div>
            <div className="text-[10px] font-bold uppercase tracking-[.22em] text-[#6d8198] dark:text-slate-400">
              Barista
            </div>
            <div className="mt-2 rounded-full bg-[#eaf6ff] dark:bg-blue-500/10 px-2 py-1 text-[10px] font-black text-[#0b5da8] dark:text-blue-400">
              {label}
            </div>
          </div>
          <div className="absolute bottom-5 left-4 right-4 h-3 rounded-full bg-white/25" />
        </div>
      </div>
      {[
        "left-[14%] top-[18%]",
        "right-[12%] top-[30%]",
        "left-[20%] bottom-[18%]",
        "right-[20%] bottom-[12%]",
      ].map((p, i) => (
        <div
          key={p}
          className={cx(
            "absolute rounded-2xl glass dark:bg-slate-900/80 dark:border-white/10 px-3 py-2 text-xs font-black text-[#071d35] dark:text-slate-200 shadow-xl",
            p,
          )}
          style={{ animation: `float ${3.6 + i * 0.5}s ease-in-out infinite` }}
        >
          {i === 0
            ? "0 минералов"
            : i === 1
              ? "чистый пар"
              : i === 2
                ? "без налёта"
                : "долговечность"}
        </div>
      ))}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="steam absolute bottom-16 left-1/2 h-24 w-3 rounded-full bg-gradient-to-t from-[#38b6ff]/70 to-transparent blur-sm dark:from-[#38b6ff]/40"
          style={{ marginLeft: (i - 1) * 44, animationDelay: `${i * 0.45}s` }}
        />
      ))}
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 py-4">
      <div className="glass mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full px-4 shadow-[0_12px_50px_rgba(7,29,53,.08)] dark:bg-slate-900/80 dark:border-white/10 dark:shadow-none">
        <a href="#hero" className="flex items-center gap-3">
          <div className="font-display text-lg font-black tracking-tight dark:text-white">
            H2O{" "}
            <span className="text-[#0b5da8] dark:text-blue-400">Barista</span>
          </div>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {nav.map(([item, href]) => (
            <a
              key={item}
              href={`#${href}`}
              className="text-sm font-bold text-[#071d35]/70 dark:text-slate-300 transition hover:text-[#0b5da8] dark:hover:text-blue-400"
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="flex gap-2 items-center">
          <AnimatedThemeToggler />
          <Button className="hidden px-5 py-2.5 md:inline-flex">
            Заказать
          </Button>
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="grid h-10 w-10 place-items-center rounded-full bg-[#eaf6ff] dark:bg-slate-800 text-[#0b5da8] dark:text-blue-400 md:hidden"
        >
          <Menu size={20} />
        </button>
      </div>
      {open && (
        <div className="glass mx-4 mt-3 rounded-3xl p-4 md:hidden dark:bg-slate-900/95 dark:border-white/10">
          {nav.map(([item, href]) => (
            <a
              onClick={() => setOpen(false)}
              key={item}
              href={`#${href}`}
              className="block rounded-2xl px-4 py-3 font-bold dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="hero"
      className="snap-section noise bg-gradient-to-br from-[#eef8ff] via-white to-[#eaf6ff] dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 px-5 pt-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[1.05fr_.95fr]">
        <Reveal>
          <Label>Новая линейка H2O</Label>
          <h1 className="mt-6 font-display text-5xl font-black leading-[.98] tracking-[-.06em] text-[#071d35] dark:text-white md:text-7xl">
            Вода без минералов для утюгов и увлажнителей воздуха
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6d8198] dark:text-slate-400 md:text-xl">
            Чистая деминерализованная вода помогает предотвратить накипь, белый
            налёт и засоры. Техника работает стабильнее, пар чище, а срок службы
            — дольше.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button>Купить H2O</Button>
            <Button variant="secondary">Посмотреть преимущества</Button>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {["0 минералов", "Без накипи", "Iron + Air"].map((t, i) => (
              <div
                key={t}
                className="glass dark:bg-slate-800/50 dark:border-white/10 rounded-3xl p-4 text-center"
              >
                <div className="font-display text-2xl font-black text-[#0b5da8] dark:text-blue-400">
                  {i === 0 ? "0" : i === 1 ? "99%" : "2в1"}
                </div>
                <div className="text-xs font-bold text-[#6d8198] dark:text-slate-400">
                  {t}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
            <img src="/image-removebg-preview.png" className="w-full h-[400px]" alt="" />
        </div>
    </section>
  );
}

function Problem() {
  const items = [
    [
      Zap,
      "Накипь внутри",
      "Кальций и магний оседают на нагревателях, забивают каналы пара и портят работу техники.",
    ],
    [
      Waves,
      "Белый налёт",
      "В увлажнителях обычная вода оставляет пыль на мебели и неприятный минеральный след.",
    ],
    [
      X,
      "Пятна и запах",
      "Пар может плеваться водой, оставлять следы на ткани и отдавать запахом водопровода.",
    ],
  ] as const;
  return (
    <section
      id="problem"
      className="snap-section bg-white dark:bg-slate-950 px-5"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <Label>Почему это важно</Label>
          <h2 className="mt-5 font-display text-4xl font-black tracking-[-.04em] dark:text-white md:text-6xl">
            Обычная вода медленно убивает технику
          </h2>
          <p className="mt-5 text-lg leading-8 text-[#6d8198] dark:text-slate-400">
            Жёсткая вода выглядит безопасной, но при нагреве и испарении
            оставляет минералы внутри утюга, отпаривателя и увлажнителя.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {items.map(([Icon, title, text], i) => (
            <Reveal key={title} delay={i as 0 | 1 | 2}>
              <div className="card group h-full rounded-[2rem] p-7 transition duration-500 hover:-translate-y-3 hover:shadow-[0_35px_90px_rgba(7,29,53,.14)] dark:bg-slate-900/50 dark:border dark:border-white/5 dark:hover:shadow-[0_20px_60px_rgba(0,0,0,.4)]">
                <div className="mb-7 grid h-16 w-16 place-items-center rounded-3xl bg-[#eaf6ff] dark:bg-blue-500/10 text-[#0b5da8] dark:text-blue-400 transition group-hover:rotate-6 group-hover:scale-110">
                  <Icon size={28} />
                </div>
                <h3 className="font-display text-2xl font-black dark:text-white">
                  {title}
                </h3>
                <p className="mt-3 leading-7 text-[#6d8198] dark:text-slate-400">
                  {text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Solution() {
  const benefits = [
    "помогает предотвратить накипь",
    "подходит для утюгов, отпаривателей и увлажнителей",
    "уменьшает белый налёт вокруг увлажнителя",
    "пар и распыление без запаха",
    "меньше обслуживания и чисток",
  ];
  return (
    <section
      id="solution"
      className="snap-section noise bg-[#071d35] dark:bg-slate-950 px-5 text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(56,182,255,.28),transparent_35%),radial-gradient(circle_at_10%_80%,rgba(11,93,168,.45),transparent_34%)] dark:bg-[radial-gradient(circle_at_80%_20%,rgba(56,182,255,.15),transparent_35%),radial-gradient(circle_at_10%_80%,rgba(11,93,168,.25),transparent_34%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
        <Reveal>
          <div className="rounded-[2.5rem] border border-white/10 bg-white/8 p-5 backdrop-blur-xl dark:bg-slate-900/30">
            <ProductVisual label="PURE WATER" compact={false} />
          </div>
        </Reveal>
        <Reveal delay={1}>
          <Label>Решение H2O</Label>
          <h2 className="mt-5 font-display text-4xl font-black tracking-[-.04em] md:text-6xl">
            Минералов нет — накипи нечему образовываться
          </h2>
          <p className="mt-5 text-lg leading-8 text-white/68 dark:text-slate-400">
            H2O Barista — вода глубокой очистки для техники, где важны чистый
            пар, стабильная работа и отсутствие минеральных отложений.
          </p>
          <div className="mt-8 grid gap-3">
            {benefits.map((b) => (
              <div
                key={b}
                className="flex items-center gap-3 rounded-2xl bg-white/8 dark:bg-slate-800/40 p-4"
              >
                <Check className="text-[#38b6ff]" size={20} />
                <span className="font-bold text-white/90 dark:text-slate-200">
                  {b}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function UseCases() {
  const cases: [IconType, string, string][] = [
    [
      Wind,
      "Паровые утюги",
      "Чистые отверстия, ровный пар, меньше риска пятен на одежде.",
    ],
    [
      Gauge,
      "Отпариватели",
      "Стабильная подача пара без засоров и хлопьев накипи.",
    ],
    [
      Fan,
      "Увлажнители воздуха",
      "Меньше белого налёта на мебели и чище распыление.",
    ],
  ];
  return (
    <section className="snap-section bg-gradient-to-br from-[#eaf6ff] to-white dark:from-slate-900 dark:to-slate-950 px-5">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <Label>Где использовать</Label>
          <h2 className="mx-auto mt-5 max-w-4xl font-display text-4xl font-black tracking-[-.04em] dark:text-white md:text-6xl">
            Одна вода — три бытовые проблемы закрыты
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {cases.map(([Icon, title, text], i) => (
            <Reveal key={title} delay={i as 0 | 1 | 2}>
              <div className="group relative min-h-[400px] overflow-hidden rounded-[2.5rem] bg-white dark:bg-slate-900 dark:border dark:border-white/5 p-8 shadow-[0_30px_80px_rgba(7,29,53,.10)] dark:shadow-none">
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#38b6ff]/15 dark:bg-[#38b6ff]/5 transition group-hover:scale-150" />
                <Icon
                  size={56}
                  className="relative text-[#0b5da8] dark:text-blue-400"
                />
                <h3 className="relative mt-10 font-display text-3xl font-black dark:text-white">
                  {title}
                </h3>
                <p className="relative mt-4 text-lg leading-8 text-[#6d8198] dark:text-slate-400">
                  {text}
                </p>
                <div className="absolute bottom-7 left-8 right-8 h-24 rounded-3xl border border-dashed border-[#0b5da8]/25 dark:border-slate-700 bg-[#f7fbff] dark:bg-slate-800/50 p-5 text-sm font-bold text-[#6d8198] dark:text-slate-500">
                  Место под фото/рендер: {title}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Products({ onBuyClick }: { onBuyClick: () => void }) {
  const products = [
    ["19L", "H2O", "Для прачечных, ателье, офисов и частого увлажнения", "2000 ₽"],
  ];
  return (
    <section id="products" className="snap-section bg-white dark:bg-slate-950 px-5">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <Label>Продукты</Label>
          <h2 className="mt-5 font-display text-4xl font-black tracking-[-.04em] dark:text-white md:text-6xl">
            Выбери объём под свою технику
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {products.map(([vol, title, text, price], i) => (
            <Reveal key={title} delay={i as 0 | 1 | 2}>
              <div className="card group rounded-[2.5rem] p-6 transition duration-500 hover:-translate-y-3 dark:bg-slate-900/50 dark:border dark:border-white/5">
                <div className="rounded-[2rem] bg-gradient-to-br from-[#eaf6ff] to-white dark:from-slate-800 dark:to-slate-900 p-5">
                  <img src="/image-removebg-preview.png" className="w-full h-[200px]" alt="" />
                </div>
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-black dark:text-white">
                      {title}
                    </h3>
                    <p className="mt-2 leading-7 text-[#6d8198] dark:text-slate-400">
                      {text}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#071d35] dark:bg-slate-800 px-3 py-2 text-sm font-black text-white">
                    {vol}
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-[#0b5da8]/10 dark:border-white/10 pt-5">
                  <div className="font-display text-3xl font-black text-[#0b5da8] dark:text-blue-400">
                    {price}
                  </div>
                  <Button onClick={onBuyClick} className="px-5 py-2.5 cursor-pointer">Купить</Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Comparison() {
  const rows = [
    ["Минералы", "есть", "нету"],
    ["Риск накипи", "высокий", "минимальный"],
    ["Белый налёт", "часто", "редко"],
    ["Запах", "может быть", "нейтрально"],
    ["Уход за техникой", "частая чистка", "дольше без чистки"],
  ];
  return (
    <section className="snap-section bg-[#f7fbff] dark:bg-slate-900 px-5">
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[.85fr_1.15fr]">
        <Reveal>
          <Label>Сравнение</Label>
          <h2 className="mt-5 font-display text-4xl font-black tracking-[-.04em] dark:text-white md:text-6xl">
            Водопроводная вода против H2O
          </h2>
          <p className="mt-5 text-lg leading-8 text-[#6d8198] dark:text-slate-400">
            Сайт сразу объясняет пользу: не «магия», а простая логика — нет
            минералов, меньше отложений.
          </p>
        </Reveal>
        <Reveal delay={1}>
          <div className="overflow-hidden rounded-[2rem] bg-white dark:bg-slate-950 dark:border dark:border-white/5 shadow-[0_30px_90px_rgba(7,29,53,.10)] dark:shadow-none">
            <div className="grid grid-cols-3 bg-[#071d35] dark:bg-slate-800 p-5 text-sm font-black text-white">
              <span>Параметр</span>
              <span className="text-center text-white/55 dark:text-slate-400">
                Обычная
              </span>
              <span className="text-center text-[#38b6ff] dark:text-blue-400">
                H2O
              </span>
            </div>
            {rows.map(([a, b, c]) => (
              <div
                key={a}
                className="grid grid-cols-3 border-t border-[#0b5da8]/10 dark:border-white/5 p-5 text-sm font-bold dark:text-slate-300"
              >
                <span>{a}</span>
                <span className="flex items-center justify-center gap-2 text-red-500">
                  <X size={16} />
                  {b}
                </span>
                <span className="flex items-center justify-center gap-2 text-emerald-600 dark:text-emerald-400">
                  <Check size={16} />
                  {c}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  const faqs = useMemo(
    () => [
      [
        "Можно ли заливать в любой утюг?",
        "Да, вода подходит для паровых утюгов и отпаривателей. Особенно полезна там, где производитель рекомендует мягкую или очищенную воду.",
      ],
      [
        "Подходит для увлажнителя воздуха?",
        "Да. Деминерализованная вода помогает уменьшить белый минеральный налёт вокруг увлажнителя и внутри бака.",
      ],
      [
        "Это дистиллированная вода?",
        "По задаче — это вода без минералов для техники. На сайте можно указать точный метод очистки после финального ТУ/сертификата.",
      ],
      [
        "Можно смешивать с водой из крана?",
        "Можно, но эффект будет слабее: минералы вернутся в смесь. Для максимальной защиты лучше использовать H2O без разбавления.",
      ],
    ],
    [],
  );
  return (
    <section
      id="faq"
      className="snap-section bg-[#071d35] dark:bg-slate-950 px-5 text-white"
    >
      <div className="mx-auto max-w-4xl w-full">
        <Reveal className="text-center">
          <Label>FAQ</Label>
          <h2 className="mt-5 font-display text-4xl font-black tracking-[-.04em] md:text-6xl">
            Вопросы перед покупкой
          </h2>
        </Reveal>
        <div className="mt-10 overflow-hidden rounded-[2rem] border border-white/10 dark:border-white/5 bg-white/8 dark:bg-slate-900/50 backdrop-blur-xl">
          {faqs.map(([q, a], i) => (
            <div
              key={q}
              className="border-b border-white/10 dark:border-white/5 last:border-0"
            >
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 p-6 text-left font-display text-xl font-black"
              >
                <span>{q}</span>
                <ChevronDown
                  className={cx("transition", open === i && "rotate-180")}
                />
              </button>
              <div
                className={cx(
                  "grid transition-all duration-500",
                  open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 leading-8 text-white/68 dark:text-slate-400">
                    {a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="snap-section bg-gradient-to-br from-[#eaf6ff] via-white to-[#dff3ff] dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 px-5">
      <div className="mx-auto max-w-5xl text-center">
        <Reveal>
          <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-[2rem] bg-[#0b5da8] dark:bg-blue-600 text-white shadow-[0_30px_80px_rgba(11,93,168,.3)] dark:shadow-[0_20px_50px_rgba(37,99,235,.2)] pulse-ring">
            <ShieldCheck size={36} />
          </div>
          <h2 className="font-display text-5xl font-black tracking-[-.06em] dark:text-white md:text-7xl">
            Сделайте технику долговечной
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#6d8198] dark:text-slate-400">
            H2O Barista — простой апгрейд для дома: меньше накипи в утюге,
            меньше белого налёта от увлажнителя, больше уверенности каждый день.
          </p>
          <div className="mt-8 flex justify-center">
            <Button>Запустить продажи</Button>
          </div>
        </Reveal>
        <div className="mt-12 overflow-hidden rounded-full border border-[#0b5da8]/10 dark:border-white/10 bg-white dark:bg-slate-900 py-4">
          <div className="marquee-track flex w-[200%] gap-8 whitespace-nowrap text-sm font-black uppercase tracking-[.2em] text-[#0b5da8]/55 dark:text-blue-400/50">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i}>
                без минералов • без накипи • чистый пар • для увлажнителей •
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#071d35] dark:bg-slate-950 px-5 py-10 text-white border-t border-transparent dark:border-white/5">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Droplets className="text-[#38b6ff] dark:text-blue-400" />
          <b className="font-display text-xl">H2O Barista</b>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-white/55 dark:text-slate-400">
          <span>Для утюгов</span>
          <span>Для увлажнителей</span>
          <span>Доставка</span>
          <span>Контакты</span>
        </div>
        <div className="flex gap-3 text-white/80 dark:text-slate-400">
          <Phone size={18} className="hover:text-white cursor-pointer" />
          <Mail size={18} className="hover:text-white cursor-pointer" />
          <Instagram size={18} className="hover:text-white cursor-pointer" />
        </div>
      </div>
    </footer>
  );
}

export default function Page() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="scrollbar-thin snap-shell bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors duration-300">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <UseCases />
      <Products onBuyClick={() => setIsModalOpen(true)} />
      <Comparison />
      <FAQ />
      <FinalCTA />
      <Footer />

      {/* Сама модалка */}
      <SmoothModal 
        open={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        productName="H2O Barista 19L" 
      />
    </main>
  );
}
