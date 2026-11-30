import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Lightbulb,
  MapPin,
  MessageCircle,
  Mic,
  PhoneCall,
  Ticket,
  Users,
  CheckCircle2,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

import { SEO } from "@/components/SEO";
import data from "@/data/seance-solutions.json";

/* ============================================================
   Charte Séance Solutions (document de présentation 2027)
   Indigo profond + or, grands numéros en filigrane,
   en-têtes de tableau jaune pâle soulignés d'or.
============================================================ */
const C = {
  indigo: "#1B1A6E",
  indigoDeep: "#13124F",
  gold: "#D9B237",
  goldPale: "#F6E5A8",
  lavender: "#F3F3FA",
  ghost: "#E4E4F0",
  line: "#DCDCEB",
  text: "#3B3B4F",
  muted: "#6B6B80",
};
const FONT = "var(--font-body)";

type CountryCode = "ci" | "bj";

interface Edition {
  pays: string;
  ville: string;
  jour: string;
  lieu: string;
  places: number;
  format_places: string;
  prix: number;
  duree: string;
  sur_place: string;
  tables: string;
  whatsapp: string;
  lien_paiement_direct: string;
  moyens_paiement: string;
}

interface Seance {
  numero: number;
  mois: string;
  theme: string;
  invite: string;
  ci: { date: string; label: string };
  bj: { dates: string[]; label: string };
}

const editions = data.editions as Record<CountryCode, Edition>;
const seances = data.seances as Seance[];

const formatPrice = (n: number) => `${new Intl.NumberFormat("fr-FR").format(n)} FCFA`;

// Date du jour au format AAAA-MM-JJ (heure locale), comparable aux dates ISO du JSON.
const todayISO = () => new Date().toLocaleDateString("sv-SE");

const lastDate = (s: Seance, country: CountryCode) =>
  country === "ci" ? s.ci.date : s.bj.dates[s.bj.dates.length - 1];

const upcomingFor = (country: CountryCode) =>
  seances.filter((s) => lastDate(s, country) >= todayISO());

const dateLabel = (s: Seance, country: CountryCode) =>
  country === "ci" ? s.ci.label : s.bj.label;

// Le numéro ivoirien n'étant pas encore attribué, on retombe sur la ligne béninoise.
const whatsappFor = (country: CountryCode) =>
  editions[country].whatsapp || editions.bj.whatsapp;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- Logotype ---------- */

function Wordmark({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex flex-col font-bold uppercase leading-[0.95] text-white ${className}`}
      style={{ fontFamily: FONT, letterSpacing: "-0.01em" }}
      aria-label="Séance Solutions"
    >
      <span className="flex items-center gap-1">
        Séance
        <span
          className="inline-flex h-[0.85em] w-[0.85em] items-center justify-center"
          style={{ backgroundColor: C.gold, color: C.indigo }}
        >
          <ArrowUpRight className="h-[0.75em] w-[0.75em]" strokeWidth={3} />
        </span>
      </span>
      <span>
        Soluti<span style={{ color: C.gold }}>on</span>
      </span>
    </div>
  );
}

/* ---------- Titre de section avec numéro en filigrane ---------- */

function SectionHeading({
  num,
  title,
  subtitle,
  intro,
  light = false,
}: {
  num: string;
  title: string;
  subtitle?: string;
  intro?: string;
  light?: boolean;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="max-w-3xl"
    >
      <div className="relative pt-10 md:pt-14">
        <span
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 select-none text-[6rem] font-bold leading-none md:text-[8.5rem]"
          style={{
            fontFamily: FONT,
            color: light ? "rgba(255,255,255,0.07)" : C.ghost,
          }}
        >
          {num}
        </span>
        <h2
          className="relative text-4xl font-bold uppercase leading-[1.02] tracking-tight md:text-6xl"
          style={{ fontFamily: FONT, color: light ? "#FFFFFF" : C.indigo }}
        >
          {title}
        </h2>
      </div>

      {subtitle && (
        <p
          className="mt-5 flex items-center gap-3 text-lg font-bold"
          style={{ color: C.gold }}
        >
          <span className="h-3 w-3 shrink-0" style={{ backgroundColor: C.gold }} />
          {subtitle}
        </p>
      )}

      {intro && (
        <p
          className="mt-6 text-base leading-8 md:text-lg"
          style={{ color: light ? "rgba(255,255,255,0.75)" : C.text }}
        >
          {intro}
        </p>
      )}
    </motion.div>
  );
}

function GoldButton({
  children,
  onClick,
  type = "button",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="group inline-flex items-center justify-center gap-3 whitespace-nowrap px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] transition-all duration-300 hover:-translate-y-0.5"
      style={{ backgroundColor: C.gold, color: C.indigo }}
    >
      {children}
      <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}

/* ============================================================
   Contenu
============================================================ */

const reperes = [
  {
    label: "Le public",
    value:
      "Toute personne qui a un problème à résoudre ou une compétence à acquérir. L'offre n'est pas réservée aux entrepreneurs.",
  },
  { label: "Le format", value: "Trois heures en petit comité, avec un invité différent à chaque séance." },
  {
    label: "Le rythme",
    value: "Huit séances par pays, de février à septembre 2027, toujours à la même période du mois.",
  },
  {
    label: "Les prix",
    value: `${formatPrice(editions.ci.prix)} en Côte d'Ivoire, ${formatPrice(editions.bj.prix)} au Bénin.`,
  },
  {
    label: "L'inscription",
    value: "Un formulaire court, un échange sur WhatsApp ou par appel, la validation de ton profil, puis le paiement.",
  },
];

const benefits = [
  {
    title: "Une solution à ton problème",
    text: "Tu viens avec un problème précis et tu repars avec des solutions applicables dès le lendemain, pas avec une théorie à relire plus tard.",
  },
  {
    title: "Une compétence en démonstration",
    text: "Pendant une heure, l'invité montre comment il fait, étape par étape, avec des exemples réels. Tu vois la méthode, tu ne l'imagines pas.",
  },
  {
    title: "L'accès direct à quelqu'un que tu admires",
    text: "Un entrepreneur qui a réussi, un humoriste, un créateur, un expert : une personne que tu suis de loin et que tu as enfin devant toi pendant trois heures.",
  },
  {
    title: "De vraies réponses à tes questions",
    text: "Une heure de questions-réponses. Tu poses ta question à voix haute, ou de façon anonyme dans la boîte à questions.",
  },
  {
    title: "La mise en pratique sur place",
    text: "En petit groupe, tu travailles sur ton propre cas. Tu repars avec un plan, pas seulement des idées.",
  },
  {
    title: "Un réseau choisi",
    text: "Les profils sont validés avant l'inscription. Tu es entouré de personnes sérieuses et motivées, avec lesquelles tu peux échanger et collaborer.",
  },
  {
    title: "Un petit comité",
    text: `${editions.bj.places} places au Bénin, ${editions.ci.places} en Côte d'Ivoire. Tu es entendu, tu n'es pas un visage dans la foule.`,
  },
  {
    title: "Un investissement rentable",
    text: "Le prix d'une sortie pour une compétence qui reste. On apprend une fois, on s'en sert mille fois.",
  },
  {
    title: "Une place réservée à ton nom",
    text: "Une fois ton profil validé, ta place est gardée pendant 48 heures. Elle ne se perd pas dans une foule d'inscrits.",
  },
];

const promises = [
  "Tu viens avec un problème, tu repars avec une solution.",
  "Tu vois la méthode faite devant toi, pas racontée.",
  "Tu rencontres ceux qui avancent comme toi.",
];

const deroule = [
  { time: "0h00 – 0h20", step: "L'accueil", text: "Mot d'ouverture, présentation de l'invité et règles de la séance." },
  {
    time: "0h20 – 1h20",
    step: "La compétence",
    text: "L'invité transmet sa méthode en démonstration, étape par étape, avec des exemples réels.",
  },
  {
    time: "1h20 – 2h20",
    step: "Les questions",
    text: "Une boîte à questions anonyme pour les plus timides, puis le micro ouvert à la salle.",
  },
  {
    time: "2h20 – 2h50",
    step: "La pratique",
    text: "En petits groupes, chacun expose son problème et le groupe cherche des solutions.",
  },
  {
    time: "2h50 – 3h00",
    step: "La clôture",
    text: "Mot final et annonce de l'invité du mois suivant.",
  },
];

const parcours = [
  { icon: Ticket, title: "Le formulaire court", text: "Nom, prénom, WhatsApp, ville, activité, problème à résoudre et attente. Trois minutes au maximum." },
  { icon: MessageCircle, title: "La redirection WhatsApp", text: "À la fin du formulaire, tu arrives directement sur WhatsApp avec ton message déjà rédigé." },
  { icon: PhoneCall, title: "L'appel", text: "Un membre de l'équipe t'appelle pour comprendre ton profil et ton problème. Deux ou trois questions, pas plus." },
  { icon: CheckCircle2, title: "Le paiement", text: "Ton profil est validé : tu reçois un lien de paiement par Mobile Money. Ta place est gardée 48 heures." },
  { icon: CalendarDays, title: "La confirmation", text: "Message de confirmation, rappels à J-3 et J-1, localisation et consignes." },
];

/* ============================================================
   Page
============================================================ */

export default function SeanceSolutions() {
  const nextCi = upcomingFor("ci")[0];
  const nextBj = upcomingFor("bj")[0];
  const nextSeance = nextBj ?? nextCi;
  const isOver = !nextCi && !nextBj;

  return (
    <>
      <SEO
        title="Séance Solutions | Promise Services – MP GROUP"
        description="Trois heures en petit comité avec un invité différent chaque mois. Tu viens avec un problème, tu repars avec une compétence et des solutions. Bénin et Côte d'Ivoire, février à septembre 2027."
        keywords="Séance Solutions, Promise Services, atelier, Bénin, Côte d'Ivoire, Abidjan, Cotonou, compétences, entrepreneuriat"
      />

      <div
        className="overflow-hidden [&_h1]:font-body [&_h2]:font-body [&_h3]:font-body"
        style={{ fontFamily: FONT, color: C.text }}
      >
        {/* =========================
            HERO
        ========================= */}
        <section
          className="relative flex min-h-[100vh] items-center overflow-hidden"
          style={{ backgroundColor: C.indigo }}
        >
          {/* Ampoule en filigrane */}
          <Lightbulb
            aria-hidden
            className="pointer-events-none absolute -right-24 top-1/2 h-[560px] w-[560px] -translate-y-1/2 opacity-[0.06]"
            style={{ color: C.gold }}
            strokeWidth={1.2}
          />

          <div className="container relative z-10 mx-auto px-6 pb-24 pt-36 md:px-10 lg:px-16 lg:pt-40">
            <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr]">
              <motion.div initial="hidden" animate="visible" variants={stagger}>
                <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
                  <Wordmark className="text-xl" />
                  <span className="h-8 w-px bg-white/20" />
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                    Une initiative de Promise Services
                  </span>
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  className="mt-10 text-5xl font-bold uppercase leading-[0.95] tracking-tight text-white md:text-7xl lg:text-[5.5rem]"
                >
                  Séance Solutions
                  <span className="mt-2 block" style={{ color: C.gold }}>
                    Spéciale
                  </span>
                </motion.h1>

                <motion.p variants={fadeUp} className="mt-8 max-w-2xl text-lg leading-8 text-white/80 md:text-xl">
                  Un rendez-vous mensuel de trois heures, en petit comité, avec un invité différent à chaque séance.{" "}
                  <strong className="text-white">
                    Tu viens avec un problème, tu repars avec une compétence et des solutions.
                  </strong>
                </motion.p>

                <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
                  {[
                    { icon: Clock3, text: "3 heures" },
                    { icon: Users, text: "Petit comité" },
                    { icon: Mic, text: "Un invité chaque mois" },
                    { icon: MapPin, text: "Bénin · Côte d'Ivoire" },
                  ].map(({ icon: Icon, text }) => (
                    <span
                      key={text}
                      className="flex items-center gap-2 border px-4 py-2.5 text-sm text-white"
                      style={{ borderColor: "rgba(255,255,255,0.18)" }}
                    >
                      <Icon size={16} style={{ color: C.gold }} />
                      {text}
                    </span>
                  ))}
                </motion.div>

                <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
                  <GoldButton onClick={() => scrollToId("inscription")}>Je m'inscris</GoldButton>
                  <button
                    type="button"
                    onClick={() => scrollToId("calendrier")}
                    className="px-2 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white underline-offset-8 hover:underline"
                  >
                    Voir le calendrier 2027
                  </button>
                </motion.div>
              </motion.div>

              {/* Carte prochaine séance */}
              {nextSeance && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.3 }}
                  className="bg-white"
                >
                  <div className="px-7 py-5" style={{ backgroundColor: C.goldPale, borderBottom: `3px solid ${C.gold}` }}>
                    <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: C.indigo }}>
                      Prochaine séance · n°{nextSeance.numero}
                    </span>
                  </div>
                  <div className="p-7">
                    <p className="text-2xl font-bold leading-tight" style={{ color: C.indigo }}>
                      {nextSeance.theme}
                    </p>
                    <p className="mt-2 text-sm" style={{ color: C.muted }}>
                      {nextSeance.invite ? `Avec ${nextSeance.invite}` : "Invité annoncé très bientôt"}
                    </p>

                    <div className="mt-6 divide-y" style={{ borderColor: C.line }}>
                      {(["ci", "bj"] as CountryCode[]).map((c) => {
                        const s = c === "ci" ? nextCi : nextBj;
                        if (!s) return null;
                        return (
                          <div key={c} className="flex items-end justify-between gap-4 py-4" style={{ borderColor: C.line }}>
                            <div>
                              <span className="block text-xs font-bold uppercase tracking-[0.16em]" style={{ color: C.gold }}>
                                {editions[c].pays}
                              </span>
                              <span className="mt-1 block font-semibold" style={{ color: C.indigo }}>
                                {dateLabel(s, c)}
                              </span>
                            </div>
                            <span className="whitespace-nowrap text-lg font-bold" style={{ color: C.indigo }}>
                              {formatPrice(editions[c].prix)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </section>

        {/* =========================
            01 — LE CONCEPT
        ========================= */}
        <section className="py-24 md:py-32">
          <div className="container mx-auto px-6 md:px-10 lg:px-16">
            <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <SectionHeading
                  num="01"
                  title="Le concept"
                  subtitle="Un problème en entrée, une compétence en sortie"
                  intro="Un invité booké à l'avance transmet une compétence en démonstration, répond aux questions des participants, puis chacun s'exerce sur son propre problème avec son groupe."
                />
                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="mt-6 leading-8"
                >
                  Séance Solutions prolonge les{" "}
                  <Link to="/seance-entrepreneuriale" search={{ session: undefined }} className="font-semibold underline underline-offset-4" style={{ color: C.indigo }}>
                    séances entrepreneuriales
                  </Link>{" "}
                  organisées au Bénin et s'ouvre désormais à tous les publics. Chaque édition se décline selon son
                  invité : spéciale communication, spéciale prise de parole, spéciale entrepreneuriat, et ainsi de suite.
                </motion.p>
              </div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="self-end border"
                style={{ borderColor: C.line }}
              >
                <div
                  className="grid grid-cols-[150px_1fr] text-xs font-bold uppercase tracking-[0.14em] md:grid-cols-[180px_1fr]"
                  style={{ backgroundColor: C.goldPale, borderBottom: `2px solid ${C.gold}`, color: C.indigo }}
                >
                  <span className="px-5 py-4">Repère</span>
                  <span className="px-5 py-4">Ce qu'il faut retenir</span>
                </div>
                {reperes.map((r, i) => (
                  <div
                    key={r.label}
                    className="grid grid-cols-[150px_1fr] border-t text-sm md:grid-cols-[180px_1fr]"
                    style={{ borderColor: C.line, backgroundColor: i % 2 ? C.lavender : "#FFFFFF" }}
                  >
                    <span className="px-5 py-4 font-bold" style={{ color: C.indigo }}>
                      {r.label}
                    </span>
                    <span className="px-5 py-4 leading-6">{r.value}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* =========================
            02 — POURQUOI VENIR
        ========================= */}
        <section className="py-24 md:py-32" style={{ backgroundColor: C.lavender }}>
          <div className="container mx-auto px-6 md:px-10 lg:px-16">
            <SectionHeading num="02" title="Pourquoi venir" subtitle="Ce que tu gagnes concrètement" />

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="mt-14 grid gap-px md:grid-cols-2 lg:grid-cols-3"
              style={{ backgroundColor: C.line }}
            >
              {benefits.map((b) => (
                <motion.div key={b.title} variants={fadeUp} className="group bg-white p-8">
                  <span className="block h-2.5 w-2.5" style={{ backgroundColor: C.gold }} />
                  <h3 className="mt-5 text-lg font-bold leading-snug" style={{ color: C.indigo }}>
                    {b.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-7">{b.text}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Les trois promesses */}
            <div className="mt-16">
              <div
                className="mb-4 border-l-4 px-5 py-3 text-sm font-bold uppercase tracking-[0.14em]"
                style={{ borderColor: C.gold, backgroundColor: C.ghost, color: C.indigo }}
              >
                Les trois promesses à retenir
              </div>
              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid gap-4 md:grid-cols-3"
              >
                {promises.map((p, i) => (
                  <motion.div key={p} variants={fadeUp} className="p-8" style={{ backgroundColor: C.indigo }}>
                    <span className="block text-6xl font-bold leading-none" style={{ color: C.gold }}>
                      {i + 1}
                    </span>
                    <p className="mt-6 text-lg font-bold leading-snug text-white">{p}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* =========================
            03 — LES DEUX ÉDITIONS
        ========================= */}
        <section className="py-24 md:py-32">
          <div className="container mx-auto px-6 md:px-10 lg:px-16">
            <SectionHeading
              num="03"
              title="Les deux éditions"
              subtitle="Côte d'Ivoire et Bénin, la même semaine"
              intro="Chaque édition est portée par sa propre équipe. Choisis la tienne : le format est le même, l'organisation s'adapte à chaque ville."
            />

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-14 grid gap-8 lg:grid-cols-2"
            >
              {(["ci", "bj"] as CountryCode[]).map((c) => {
                const e = editions[c];
                const rows = [
                  { icon: CalendarDays, label: "Jour", value: e.jour },
                  { icon: MapPin, label: "Lieu", value: e.lieu },
                  { icon: Users, label: "Places", value: e.format_places },
                  { icon: Clock3, label: "Durée", value: e.duree },
                  { icon: Lightbulb, label: "Sur place", value: e.sur_place },
                ];
                return (
                  <motion.div key={c} variants={fadeUp} className="border" style={{ borderColor: C.line }}>
                    <div className="flex items-end justify-between gap-4 p-8" style={{ backgroundColor: C.indigo }}>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: C.gold }}>
                          Édition
                        </span>
                        <h3 className="mt-2 text-3xl font-bold uppercase text-white">{e.pays}</h3>
                      </div>
                      <div className="text-right">
                        <span className="block text-xs uppercase tracking-[0.16em] text-white/60">La place</span>
                        <span className="block text-2xl font-bold md:text-3xl" style={{ color: C.gold }}>
                          {formatPrice(e.prix)}
                        </span>
                      </div>
                    </div>
                    {rows.map(({ icon: Icon, label, value }, i) => (
                      <div
                        key={label}
                        className="flex items-start gap-4 border-t px-8 py-4"
                        style={{ borderColor: C.line, backgroundColor: i % 2 ? C.lavender : "#FFFFFF" }}
                      >
                        <Icon size={18} className="mt-0.5 shrink-0" style={{ color: C.gold }} />
                        <span className="w-24 shrink-0 text-sm font-bold" style={{ color: C.indigo }}>
                          {label}
                        </span>
                        <span className="text-sm leading-6">{value}</span>
                      </div>
                    ))}
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* =========================
            04 — LE CALENDRIER
        ========================= */}
        <section id="calendrier" className="scroll-mt-20 py-24 md:py-32" style={{ backgroundColor: C.lavender }}>
          <div className="container mx-auto px-6 md:px-10 lg:px-16">
            <SectionHeading
              num="04"
              title="Le calendrier"
              subtitle="De février à septembre 2027"
              intro="Les dates sont fixes. Les thèmes peuvent encore évoluer selon les invités confirmés."
            />

            {/* Tableau (desktop) */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-14 hidden border bg-white md:block"
              style={{ borderColor: C.line }}
            >
              <div
                className="grid grid-cols-[150px_1.4fr_1fr_1.2fr] text-xs font-bold uppercase tracking-[0.14em]"
                style={{ backgroundColor: C.goldPale, borderBottom: `2px solid ${C.gold}`, color: C.indigo }}
              >
                <span className="px-6 py-4">Séance</span>
                <span className="px-6 py-4">Thème</span>
                <span className="px-6 py-4">Côte d'Ivoire</span>
                <span className="px-6 py-4">Bénin</span>
              </div>
              {seances.map((s, i) => {
                const isNext = s.numero === nextSeance?.numero;
                const isPast = lastDate(s, "ci") < todayISO() && lastDate(s, "bj") < todayISO();
                return (
                  <div
                    key={s.numero}
                    className="grid grid-cols-[150px_1.4fr_1fr_1.2fr] border-t text-sm"
                    style={{
                      borderColor: C.line,
                      backgroundColor: isNext ? "#FFFBEA" : i % 2 ? C.lavender : "#FFFFFF",
                      boxShadow: isNext ? `inset 4px 0 0 ${C.gold}` : undefined,
                      opacity: isPast ? 0.45 : 1,
                    }}
                  >
                    <span className="px-6 py-4 font-bold" style={{ color: C.indigo }}>
                      {s.numero}, {s.mois.toLowerCase()}
                    </span>
                    <span className="flex flex-wrap items-center gap-2 px-6 py-4">
                      {s.theme}
                      {isNext && (
                        <span
                          className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                          style={{ backgroundColor: C.gold, color: C.indigo }}
                        >
                          Prochaine
                        </span>
                      )}
                    </span>
                    <span className="px-6 py-4">{s.ci.label}</span>
                    <span className="px-6 py-4">{s.bj.label}</span>
                  </div>
                );
              })}
            </motion.div>

            {/* Cartes (mobile) */}
            <div className="mt-12 space-y-3 md:hidden">
              {seances.map((s) => {
                const isNext = s.numero === nextSeance?.numero;
                return (
                  <div
                    key={s.numero}
                    className="border bg-white p-5"
                    style={{ borderColor: isNext ? C.gold : C.line, borderLeftWidth: isNext ? 4 : 1 }}
                  >
                    <span className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: C.gold }}>
                      Séance {s.numero} · {s.mois}
                      {isNext && " · Prochaine"}
                    </span>
                    <p className="mt-1 font-bold" style={{ color: C.indigo }}>
                      {s.theme}
                    </p>
                    <p className="mt-3 text-sm">
                      <strong style={{ color: C.indigo }}>CI :</strong> {s.ci.label}
                    </p>
                    <p className="text-sm">
                      <strong style={{ color: C.indigo }}>Bénin :</strong> {s.bj.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================
            05 — LE DÉROULÉ
        ========================= */}
        <section className="py-24 md:py-32">
          <div className="container mx-auto px-6 md:px-10 lg:px-16">
            <SectionHeading num="05" title="Le déroulé" subtitle="D'une séance de trois heures" />

            <motion.ol
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="relative mt-14 border-l-2 pl-8 md:pl-12"
              style={{ borderColor: C.line }}
            >
              {deroule.map((d) => (
                <motion.li key={d.step} variants={fadeUp} className="relative pb-10 last:pb-0">
                  <span
                    className="absolute -left-[41px] top-1 h-4 w-4 md:-left-[57px]"
                    style={{ backgroundColor: C.gold }}
                  />
                  <div className="grid gap-2 md:grid-cols-[160px_200px_1fr] md:gap-8">
                    <span className="text-sm font-bold" style={{ color: C.indigo }}>
                      {d.time}
                    </span>
                    <span className="text-lg font-bold" style={{ color: C.indigo }}>
                      {d.step}
                    </span>
                    <span className="leading-7">{d.text}</span>
                  </div>
                </motion.li>
              ))}
            </motion.ol>

            <div
              className="mt-14 border-l-4 px-6 py-5 font-semibold leading-7"
              style={{ borderColor: C.gold, backgroundColor: C.lavender, color: C.indigo }}
            >
              La pratique se fait en tables pour que chacun puisse s'exprimer : {editions.ci.tables.toLowerCase()} à
              Abidjan, {editions.bj.tables.toLowerCase().replace("tables ", "")} au Bénin.
            </div>
          </div>
        </section>

        {/* =========================
            06 — S'INSCRIRE
        ========================= */}
        <section className="py-24 md:py-32" style={{ backgroundColor: C.lavender }}>
          <div className="container mx-auto px-6 md:px-10 lg:px-16">
            <SectionHeading
              num="06"
              title="Le parcours d'inscription"
              subtitle="Ta place se mérite"
              intro="Les thèmes et les prix sont affichés, mais le paiement n'intervient qu'après la validation de ton profil. Chaque inscription commence par une vraie conversation, pour que la salle soit composée de personnes sérieuses et motivées."
            />

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-14 grid gap-px sm:grid-cols-2 lg:grid-cols-5"
              style={{ backgroundColor: C.line }}
            >
              {parcours.map(({ icon: Icon, title, text }, i) => (
                <motion.div key={title} variants={fadeUp} className="bg-white p-7">
                  <div className="flex items-center justify-between">
                    <span
                      className="flex h-11 w-11 items-center justify-center"
                      style={{ backgroundColor: C.indigo, color: C.gold }}
                    >
                      <Icon size={20} />
                    </span>
                    <span className="text-4xl font-bold" style={{ color: C.ghost }}>
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 font-bold" style={{ color: C.indigo }}>
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6">{text}</p>
                </motion.div>
              ))}
            </motion.div>

            <p className="mt-8 text-sm leading-7" style={{ color: C.muted }}>
              <strong style={{ color: C.indigo }}>Déjà convaincu ?</strong> Si tu connais l'invité, si tu es déjà venu à
              une séance ou si quelqu'un t'a recommandé, précise-le dans le formulaire : on passe directement au
              paiement.
            </p>
          </div>
        </section>

        {/* =========================
            FORMULAIRE
        ========================= */}
        <section id="inscription" className="scroll-mt-20 py-24 md:py-32" style={{ backgroundColor: C.indigo }}>
          <div className="container mx-auto px-6 md:px-10 lg:px-16">
            <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <SectionHeading
                  num="→"
                  title="Je réserve ma place"
                  subtitle="Trois minutes au maximum"
                  intro="Remplis le formulaire : tu arrives ensuite sur WhatsApp avec ton message prêt à envoyer. L'équipe te recontacte rapidement pour valider ton profil."
                  light
                />
                <div className="mt-10 space-y-3 text-sm text-white/75">
                  {(["ci", "bj"] as CountryCode[]).map((c) => (
                    <p key={c} className="flex items-center gap-3">
                      <span className="h-2.5 w-2.5 shrink-0" style={{ backgroundColor: C.gold }} />
                      <span>
                        <strong className="text-white">{editions[c].pays}</strong> · {formatPrice(editions[c].prix)} ·{" "}
                        {editions[c].places} places
                      </span>
                    </p>
                  ))}
                </div>
              </div>

              {isOver ? (
                <div className="bg-white p-10 text-center">
                  <p className="text-xl font-bold" style={{ color: C.indigo }}>
                    L'édition 2027 est terminée.
                  </p>
                  <p className="mt-3">Merci à tous les participants. La prochaine saison sera annoncée ici.</p>
                </div>
              ) : (
                <InscriptionForm />
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

/* ============================================================
   Formulaire → WhatsApp
============================================================ */

const emptyForm = {
  nom: "",
  prenom: "",
  whatsapp: "",
  ville: "",
  activite: "",
  probleme: "",
  attente: "",
};

function InscriptionForm() {
  const [country, setCountry] = useState<CountryCode>("bj");
  const options = useMemo(() => upcomingFor(country), [country]);
  const [seanceNum, setSeanceNum] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  // Si la séance choisie n'existe pas dans le pays sélectionné, on prend la prochaine.
  const selected = options.find((s) => s.numero === seanceNum) ?? options[0];

  const update = (field: keyof typeof emptyForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;

    const edition = editions[country];
    const message = [
      `Bonjour Promise Services ! Je souhaite m'inscrire à la Séance Solutions ${selected.theme.toLowerCase()} du ${dateLabel(selected, country)} (${edition.pays}).`,
      "",
      `Nom : ${form.nom}`,
      `Prénom : ${form.prenom}`,
      `WhatsApp : ${form.whatsapp}`,
      `Ville : ${form.ville}`,
      `Activité : ${form.activite}`,
      `Problème à résoudre : ${form.probleme}`,
      `Ce que j'attends de la séance : ${form.attente}`,
    ].join("\n");

    const url = `https://wa.me/${whatsappFor(country)}?text=${encodeURIComponent(message)}`;
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url;
    setSentUrl(url);
  };

  const inputClass = "w-full border px-4 py-3 text-sm outline-none transition-colors focus:border-[#1B1A6E]";
  const inputStyle = { borderColor: C.line, color: C.indigo, backgroundColor: "#FFFFFF" };
  const labelClass = "mb-1.5 block text-xs font-bold uppercase tracking-[0.12em]";

  if (sentUrl) {
    return (
      <div className="bg-white p-10">
        <CheckCircle2 size={40} style={{ color: C.gold }} />
        <h3 className="mt-5 text-2xl font-bold" style={{ color: C.indigo }}>
          Ta demande est prête sur WhatsApp
        </h3>
        <p className="mt-3 leading-7">
          Envoie le message qui s'est ouvert : l'équipe te recontacte pour un court appel, puis t'envoie le lien de
          paiement. Ta place sera gardée 48 heures après la validation de ton profil.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={sentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold uppercase tracking-[0.1em]"
            style={{ backgroundColor: C.gold, color: C.indigo }}
          >
            <MessageCircle size={16} /> Rouvrir WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSentUrl(null);
              setForm(emptyForm);
            }}
            className="px-2 py-3 text-sm font-semibold underline underline-offset-4"
            style={{ color: C.indigo }}
          >
            Inscrire une autre personne
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="min-w-0 bg-white p-6 md:p-10">
      {/* Pays */}
      <fieldset>
        <legend className={labelClass} style={{ color: C.indigo }}>
          Ton édition
        </legend>
        <div className="grid grid-cols-2 gap-3">
          {(["bj", "ci"] as CountryCode[]).map((c) => {
            const active = c === country;
            const disabled = upcomingFor(c).length === 0;
            return (
              <button
                key={c}
                type="button"
                disabled={disabled}
                onClick={() => setCountry(c)}
                aria-pressed={active}
                className="border px-4 py-3 text-left transition-colors disabled:opacity-40"
                style={{
                  borderColor: active ? C.indigo : C.line,
                  backgroundColor: active ? C.indigo : "#FFFFFF",
                  color: active ? "#FFFFFF" : C.indigo,
                }}
              >
                <span className="block text-sm font-bold">{editions[c].pays}</span>
                <span className="block text-xs" style={{ color: active ? C.gold : C.muted }}>
                  {formatPrice(editions[c].prix)}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Séance */}
      <div className="mt-5">
        <label htmlFor="ss-seance" className={labelClass} style={{ color: C.indigo }}>
          La séance
        </label>
        <select
          id="ss-seance"
          value={selected?.numero ?? ""}
          onChange={(e) => setSeanceNum(Number(e.target.value))}
          className={inputClass}
          style={inputStyle}
        >
          {options.map((s) => (
            <option key={s.numero} value={s.numero}>
              {dateLabel(s, country)} · {s.theme}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ss-nom" className={labelClass} style={{ color: C.indigo }}>
            Nom
          </label>
          <input id="ss-nom" required value={form.nom} onChange={update("nom")} className={inputClass} style={inputStyle} />
        </div>
        <div>
          <label htmlFor="ss-prenom" className={labelClass} style={{ color: C.indigo }}>
            Prénom
          </label>
          <input
            id="ss-prenom"
            required
            value={form.prenom}
            onChange={update("prenom")}
            className={inputClass}
            style={inputStyle}
          />
        </div>
        <div>
          <label htmlFor="ss-whatsapp" className={labelClass} style={{ color: C.indigo }}>
            Numéro WhatsApp
          </label>
          <input
            id="ss-whatsapp"
            type="tel"
            required
            placeholder={country === "ci" ? "+225 07 00 00 00 00" : "+229 01 00 00 00 00"}
            value={form.whatsapp}
            onChange={update("whatsapp")}
            className={inputClass}
            style={inputStyle}
          />
        </div>
        <div>
          <label htmlFor="ss-ville" className={labelClass} style={{ color: C.indigo }}>
            Ville
          </label>
          <input
            id="ss-ville"
            required
            placeholder={editions[country].ville}
            value={form.ville}
            onChange={update("ville")}
            className={inputClass}
            style={inputStyle}
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="ss-activite" className={labelClass} style={{ color: C.indigo }}>
          Ton activité
        </label>
        <input
          id="ss-activite"
          required
          placeholder="Étudiant, salarié, entrepreneur, créateur…"
          value={form.activite}
          onChange={update("activite")}
          className={inputClass}
          style={inputStyle}
        />
      </div>

      <div className="mt-5">
        <label htmlFor="ss-probleme" className={labelClass} style={{ color: C.indigo }}>
          Le problème que tu veux résoudre
        </label>
        <textarea
          id="ss-probleme"
          required
          rows={3}
          value={form.probleme}
          onChange={update("probleme")}
          className={inputClass}
          style={inputStyle}
        />
      </div>

      <div className="mt-5">
        <label htmlFor="ss-attente" className={labelClass} style={{ color: C.indigo }}>
          Ce que tu attends de la séance
        </label>
        <textarea
          id="ss-attente"
          required
          rows={2}
          placeholder="Ce qui te ferait dire qu'elle t'a été utile"
          value={form.attente}
          onChange={update("attente")}
          className={inputClass}
          style={inputStyle}
        />
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <GoldButton type="submit">Continuer sur WhatsApp</GoldButton>
        <span className="flex items-center gap-2 text-xs" style={{ color: C.muted }}>
          <MessageCircle size={14} style={{ color: C.gold }} />
          Aucun paiement avant la validation de ton profil
        </span>
      </div>
    </form>
  );
}
