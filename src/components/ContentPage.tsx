import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ExternalLink,
  Globe,
  Heart,
  Car,
  MapPin,
  Users,
  Leaf,
  FileText,
  ArrowRight,
  CheckCircle2,
  Star,
  Shield,
  Clock,
  Phone,
  Compass,
  Mountain,
  Waves,
  ChevronRight,
  Award,
  CreditCard,
  UserCheck,
  CalendarCheck,
} from "lucide-react";
import { PageHero } from "./ui/PageHero";
import { SafeImage } from "./ui/SafeImage";
import type { PageHeroKey } from "@/lib/images";
import { images } from "@/lib/images";
import { useContentList, useContentSection } from "@/context/SiteContentContext";

type StatItem = { value: string; label: string };
type ValueItem = { title: string; desc: string };
type LeadershipFields = { name: string; role: string; email: string };

const FALLBACK_STATS: StatItem[] = [
  { value: "15+", label: "Years of Experience" },
  { value: "20,000+", label: "Happy Travellers" },
  { value: "100+", label: "Tour Destinations" },
  { value: "100%", label: "Professional Local Guide" },
];

const STAT_ICONS = [Award, Users, MapPin, Star];

const FALLBACK_VALUES: ValueItem[] = [
  {
    title: "Expert Omani Guides",
    desc: "Our excursions are led exclusively by professional, English-speaking Omani guides. Born and raised in Oman, they offer unmatched insight into local hospitality, traditional values, and the authentic Omani way of life.",
  },
  {
    title: "Responsible Tourism",
    desc: "We implement responsible tourism practices to deliver mindful, high-quality experiences. From supporting local economies to fostering cultural respect, every journey we craft leaves a positive and lasting impact.",
  },
  {
    title: "Community First",
    desc: "We actively involve residents and local businesses in our tours and operations. By channelling economic benefits directly into host communities, we boost livelihoods and create meaningful connections between visitors and locals.",
  },
];

const VALUE_STYLES = [
  { icon: Users, accent: "from-ocean-700 to-ocean-900", bg: "from-ocean-50 to-white", corner: Compass },
  { icon: Heart, accent: "from-gold-500 to-gold-600", bg: "from-amber-50 to-white", corner: Mountain },
  { icon: Leaf, accent: "from-sand-700 to-sand-900", bg: "from-sand-50 to-white", corner: Waves },
];

const FALLBACK_HIGHLIGHTS: { text: string }[] = [
  { text: "Customised itineraries to your needs" },
  { text: "English-speaking local guides" },
  { text: "Flexible tours for every traveller" },
];

const FALLBACK_LEADERSHIP: LeadershipFields = {
  name: "Hussain Almawali",
  role: "General Manager",
  email: "hussain@7desertstravel.com",
};

type VisaStep = { title: string; desc: string };
type VisaTip = { text: string };

const FALLBACK_VISA_STEPS: VisaStep[] = [
  { title: "Visit E-Visa Portal", desc: "Go to the official Royal Oman Police e-visa website at evisa.rop.gov.om." },
  { title: "Register an Account", desc: "Create a user account with your email address and set a secure password." },
  { title: "Apply for Tourist Visa", desc: 'Select "Unspoiled Visa (Tourist Visa)" and complete your application form.' },
  { title: "Pay Online", desc: "Enter the required amount and pay securely using your credit card." },
];

const VISA_STEP_ICONS = [Globe, UserCheck, FileText, CreditCard];

const FALLBACK_VISA_TIPS: VisaTip[] = [
  { text: "Book your visa well in advance before travelling to Oman." },
  { text: "Only the Royal Oman Police portal is official. Beware of fake sites." },
  { text: "Contact your Embassy for travel advice or visa queries." },
  { text: "Check processing times early — don't leave it to the last minute." },
];

const VISA_TIP_ICONS = [CalendarCheck, Shield, Phone, Clock];

type RentCarService = { title: string; desc: string };
type RentCarPoint = { text: string };

const FALLBACK_RENTCAR_SERVICES: RentCarService[] = [
  { title: "Airport Transfers", desc: "Seamless pick-up and drop-off at all major Oman airports." },
  { title: "Self-Drive Rentals", desc: "Explore Oman at your own pace with our wide vehicle fleet." },
  { title: "Chauffeur Service", desc: "Sit back and relax while our expert drivers take you there." },
  { title: "Long-Term Rentals", desc: "Flexible long-term hire options to suit extended stays." },
];

const RENTCAR_SERVICE_STYLES = [
  { icon: MapPin, accent: "from-ocean-700 to-ocean-900" },
  { icon: Car, accent: "from-gold-500 to-gold-600" },
  { icon: Users, accent: "from-sand-700 to-sand-900" },
  { icon: Clock, accent: "from-ocean-600 to-ocean-800" },
];

const FALLBACK_RENTCAR_WHY_US: RentCarPoint[] = [
  { text: "Competitive & transparent pricing" },
  { text: "Wide selection of modern vehicles" },
  { text: "City centre & airport locations" },
  { text: "Dedicated 24/7 customer support" },
];

function parseParagraphs(text: string) {
  return text
    .split(/\n\n+/)
    .map((p) => p.replace(/\n/g, " ").trim())
    .filter(Boolean);
}

function renderInline(text: string) {
  const parts = text.split(
    /(\[https?:\/\/[^\]]+\]\([^)]+\)|https?:\/\/[^\s]+)/g,
  );
  return parts.map((part, i) => {
    const md = part.match(/\[([^\]]+)\]\(([^)]+)\)/);
    if (md) {
      return (
        <a
          key={i}
          href={md[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1"
        >
          {md[1]}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      );
    }
    if (/^https?:\/\//.test(part)) {
      return (
        <a
          key={i}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all"
        >
          {part}
        </a>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function ContentPage({
  title,
  body,
  heroKey = "about",
}: {
  title: string;
  body: string;
  heroKey?: PageHeroKey;
}) {
  const { t } = useTranslation();
  const paragraphs = parseParagraphs(body);

  if (heroKey === "visa") {
    return <VisaLayout title={title} paragraphs={paragraphs} t={t} />;
  }
  if (heroKey === "about") {
    return <AboutLayout title={title} paragraphs={paragraphs} t={t} />;
  }
  if (heroKey === "rentCar") {
    return <RentCarLayout title={title} paragraphs={paragraphs} t={t} />;
  }

  return (
    <GenericInfoLayout
      title={title}
      paragraphs={paragraphs}
      heroKey={heroKey}
    />
  );
}

function GenericInfoLayout({
  title,
  paragraphs,
  heroKey,
}: {
  title: string;
  paragraphs: string[];
  heroKey: PageHeroKey;
}) {
  return (
    <>
      <PageHero image={images.hero[heroKey]} title={title} compact />
      <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <InfoGrid
          paragraphs={paragraphs}
          sidebarImages={[images.sections.culture, images.sections.fort]}
        />
      </div>
    </>
  );
}

/* ─────────────────────────────────────────────
   ABOUT PAGE — Immersive storytelling layout
───────────────────────────────────────────── */
function AboutLayout({
  title,
  paragraphs,
  t,
}: {
  title: string;
  paragraphs: string[];
  t: ReturnType<typeof useTranslation>["t"];
}) {
  const teamLine = paragraphs.find((p) => p.includes("ITour Oman Team"));
  const main = paragraphs.filter((p) => !p.includes("ITour Oman Team"));

  const statItems = useContentList("about", "stats", FALLBACK_STATS);
  const stats = statItems.map((s, i) => ({ ...s, icon: STAT_ICONS[i % STAT_ICONS.length] }));

  const valueItems = useContentList("about", "values", FALLBACK_VALUES);
  const values = valueItems.map((v, i) => ({ ...v, ...VALUE_STYLES[i % VALUE_STYLES.length] }));

  const highlightItems = useContentList("about", "highlights", FALLBACK_HIGHLIGHTS);

  const leadership = useContentSection("about", "leadership", FALLBACK_LEADERSHIP);

  return (
    <>
      <PageHero
        image={images.hero.about}
        title={title}
        subtitle={t("pages.aboutSubtitle")}
        compact
      />

      <div className="mx-auto max-w-6xl px-4 pb-28 sm:px-6">
        {/* Stats row */}
        <div className="-mt-8 mb-14 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:-mt-12">
          {stats.map(({ value, label, icon: Icon }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-sand-200 bg-white p-5 text-center shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-400 to-gold-600" />
              <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-sand-50 text-ocean-700 group-hover:bg-ocean-700 group-hover:text-white transition-colors">
                <Icon className="h-5 w-5" />
              </div>
              <p className="font-display text-3xl font-bold text-sand-900">
                {value}
              </p>
              <p className="mt-1 text-xs font-medium text-sand-500 uppercase tracking-wide">
                {label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Story: image mosaic + text */}
        <div className="mb-16 grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-3">
              <SafeImage
                src={images.sections.culture}
                alt="Oman culture"
                className="col-span-2 h-56 w-full rounded-2xl object-cover shadow-lg"
              />
              <SafeImage
                src={images.sections.desert}
                alt="Desert"
                className="h-40 w-full rounded-2xl object-cover shadow-md"
              />
              <SafeImage
                src={images.sections.fort}
                alt="Fort"
                className="h-40 w-full rounded-2xl object-cover shadow-md"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 rounded-2xl bg-gradient-to-br from-gold-500 to-gold-600 px-5 py-3 shadow-xl text-white text-center">
              <p className="font-display text-2xl font-bold leading-none">7</p>
              <p className="text-[10px] font-semibold uppercase tracking-widest opacity-90">
                Deserts
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-600">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
              Our Story
            </div>
            <h2 className="font-display text-3xl font-bold leading-snug text-sand-900 md:text-4xl">
              Where Every Journey Becomes a Memory
            </h2>
            {main[0] && (
              <p className="prose-content text-base leading-relaxed">
                {renderInline(main[0])}
              </p>
            )}
            <div className="flex flex-col gap-3">
              {highlightItems.map((item) => (
                <div key={item.text} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-gold-500" />
                  <span className="text-sm font-medium text-sand-700">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Leadership */}
        <div className="mb-14 overflow-hidden rounded-3xl border border-sand-100 bg-white shadow-md">
          <div className="flex flex-col items-center gap-6 p-8 text-center sm:flex-row sm:text-start sm:p-10">
            <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-ocean-700 to-ocean-900 text-white shadow-lg">
              <UserCheck className="h-9 w-9" />
            </span>
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-gold-600">
                Leadership
              </p>
              <h3 className="font-display text-2xl font-bold text-sand-900">
                {leadership.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-sand-500">
                {leadership.role}
              </p>
              <a
                href={`mailto:${leadership.email}`}
                className="mt-3 inline-block text-sm font-medium text-ocean-600 underline decoration-gold-400/50 underline-offset-4 transition hover:text-ocean-700"
              >
                {leadership.email}
              </a>
            </div>
          </div>
        </div>

        {/* Values pillars */}
        <div className="mb-14">
          <div className="mb-8 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-gold-600">
              What Drives Us
            </p>
            <h2 className="font-display text-3xl font-bold text-sand-900">
              Our Core Pillars
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-3 items-stretch">
            {values.map(
              (
                {
                  icon: Icon,
                  title: valTitle,
                  desc,
                  accent,
                  bg,
                  corner: CornerIcon,
                },
                i,
              ) => (
                <motion.div
                  key={valTitle}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-sand-100 bg-white shadow-md hover:shadow-xl transition-all duration-500"
                >
                  <div
                    className={`h-1.5 w-full shrink-0 bg-gradient-to-r ${accent}`}
                  />
                  <div
                    className={`absolute inset-0 top-1.5 bg-gradient-to-b ${bg} opacity-50`}
                  />
                  <div className="relative flex flex-1 flex-col p-7">
                    <div
                      className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-sand-900 mb-3">
                      {valTitle}
                    </h3>
                    <p className="prose-content text-sm leading-relaxed">
                      {renderInline(desc)}
                    </p>
                    <CornerIcon className="absolute bottom-5 right-5 h-6 w-6 text-sand-100 group-hover:text-sand-200 transition-colors" />
                  </div>
                </motion.div>
              ),
            )}
          </div>
        </div>

        {/* Additional paragraphs */}
        {main.slice(3).length > 0 && (
          <div className="mb-14 grid gap-5 lg:grid-cols-2">
            {main.slice(3).map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex gap-4 rounded-2xl border border-sand-200 bg-white p-6 shadow-sm"
              >
                <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-gold-500" />
                <p className="prose-content">{renderInline(p)}</p>
              </motion.div>
            ))}
          </div>
        )}

        {/* Team banner */}
        {teamLine && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sand-900 via-ocean-900 to-sand-900 px-8 py-12 text-center shadow-2xl"
          >
            <div className="absolute inset-0 pattern-dots opacity-10" />
            <div className="absolute -top-16 -left-16 h-48 w-48 rounded-full bg-gold-500/10" />
            <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-ocean-500/10" />
            <div className="relative">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gold-500/20 ring-2 ring-gold-400/40">
                <Star className="h-7 w-7 fill-gold-400 text-gold-400" />
              </div>
              <p className="font-display text-2xl font-semibold text-white md:text-3xl">
                {teamLine.replace(/\*\*/g, "")}
              </p>
              <p className="mt-3 text-sm text-sand-300">
                Crafting unforgettable Oman adventures since day one
              </p>
              <div className="mt-6">
                <Link
                  to="/tours"
                  className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-2.5 text-sm font-semibold text-white shadow hover:bg-gold-600 transition-colors"
                >
                  Explore Tours <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </>
  );
}

/* ─────────────────────────────────────────────
   VISA PAGE — Step-by-step process layout
───────────────────────────────────────────── */
function VisaLayout({
  title,
  paragraphs,
  t,
}: {
  title: string;
  paragraphs: string[];
  t: ReturnType<typeof useTranslation>["t"];
}) {
  const rest = paragraphs.filter(
    (p) => !p.includes("MAKE SURE") && !p.startsWith("**MAKE"),
  );
  const evisaUrl = "https://evisa.rop.gov.om/";

  const stepItems = useContentList("visa", "steps", FALLBACK_VISA_STEPS);
  const steps = stepItems.map((s, i) => ({ ...s, icon: VISA_STEP_ICONS[i % VISA_STEP_ICONS.length] }));

  const tipItems = useContentList("visa", "tips", FALLBACK_VISA_TIPS);
  const tips = tipItems.map((tip, i) => ({ ...tip, icon: VISA_TIP_ICONS[i % VISA_TIP_ICONS.length] }));

  return (
    <>
      <PageHero
        image={images.hero.visa}
        title={title}
        subtitle={t("pages.visaSubtitle")}
        compact
      />

      <div className="mx-auto max-w-6xl px-4 pb-28 pt-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
          {/* Main column */}
          <div className="space-y-12 lg:col-span-2">
            {/* Steps */}
            <div>
              <div className="mb-8">
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-gold-600">
                  Step by Step
                </p>
                <h2 className="font-display text-3xl font-bold text-sand-900">
                  How to Apply for Your Visa
                </h2>
              </div>
              <div className="relative space-y-0">
                {/* Connecting line */}
                <div className="absolute left-[27px] top-8 bottom-8 w-0.5 bg-gradient-to-b from-ocean-700 via-gold-400 to-transparent hidden sm:block" />
                {steps.map(({ icon: Icon, title: stepTitle, desc }, i) => (
                  <motion.div
                    key={stepTitle}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12 }}
                    className="group relative flex gap-5 pb-8 last:pb-0"
                  >
                    <div className="relative shrink-0">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-ocean-700 to-ocean-900 text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold-500 text-[10px] font-bold text-white shadow">
                        {i + 1}
                      </span>
                    </div>
                    <div className="flex-1 rounded-2xl border border-sand-200 bg-white p-5 shadow-sm group-hover:shadow-md transition-shadow">
                      <h3 className="font-display text-lg font-semibold text-sand-900 mb-1">
                        {stepTitle}
                      </h3>
                      <p className="text-sm text-sand-600 leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Tips */}
            <div>
              <div className="mb-6">
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-gold-600">
                  Good to Know
                </p>
                <h2 className="font-display text-2xl font-bold text-sand-900">
                  Visa Tips &amp; Reminders
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {tips.map(({ icon: Icon, text }, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex gap-4 rounded-2xl border border-sand-200 bg-white p-5 shadow-sm"
                  >
                    <div className="shrink-0 rounded-xl bg-ocean-700/10 p-2.5 text-ocean-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-sm text-sand-700 leading-relaxed">
                      {text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Additional paragraphs from content */}
            {rest.length > 0 && (
              <div className="space-y-4">
                {rest.map((p, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="rounded-2xl border border-sand-100 bg-white/80 p-6 shadow-sm"
                  >
                    <p className="prose-content">{renderInline(p)}</p>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside>
            <div className="sticky top-28 space-y-6">
              <div className="overflow-hidden rounded-2xl shadow-xl">
                <SafeImage
                  src={images.hero.visa}
                  alt="Oman"
                  className="h-44 w-full object-cover"
                />
              </div>

              {/* E-Visa CTA */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-ocean-700 to-ocean-900 p-6 text-white shadow-xl"
              >
                <div className="absolute inset-0 pattern-dots opacity-10" />
                <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/5" />
                <div className="relative">
                  <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                    <Globe className="h-7 w-7 text-gold-300" />
                  </div>
                  <h3 className="font-display text-xl font-semibold">
                    Official E-Visa Portal
                  </h3>
                  <p className="mt-2 text-sm text-white/75 leading-relaxed">
                    Apply for your Oman tourist visa online via the Royal Oman
                    Police website.
                  </p>
                  <a
                    href={evisaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-ocean-800 shadow hover:bg-gold-100 transition-colors"
                  >
                    Visit E-Visa Site
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>

              {/* Important note */}
              <div className="rounded-2xl border-2 border-sand-200 bg-sand-50 p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-ocean-700" />
                  <h4 className="font-semibold text-sand-900">Important</h4>
                </div>
                <p className="text-sm text-sand-600 leading-relaxed">
                  Only the Royal Oman Police administers the official visa
                  website. ITour Oman is not liable for visa application
                  decisions.
                </p>
              </div>

              {/* Help card */}
              <div className="rounded-2xl bg-gradient-to-br from-gold-500/10 to-amber-50 border border-gold-400/30 p-5">
                <div className="mb-3 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-gold-600" />
                  <h4 className="font-semibold text-sand-900">Need Help?</h4>
                </div>
                <p className="text-sm text-sand-600 leading-relaxed">
                  Contact your local Embassy or check their website for the
                  latest travel advice to Oman.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

/* ─────────────────────────────────────────────
   RENT A CAR PAGE — Service-focused layout
───────────────────────────────────────────── */
function RentCarLayout({
  title,
  paragraphs,
  t,
}: {
  title: string;
  paragraphs: string[];
  t: ReturnType<typeof useTranslation>["t"];
}) {
  const serviceItems = useContentList("rent-car", "services", FALLBACK_RENTCAR_SERVICES);
  const services = serviceItems.map((s, i) => ({ ...s, ...RENTCAR_SERVICE_STYLES[i % RENTCAR_SERVICE_STYLES.length] }));

  const whyUsItems = useContentList("rent-car", "whyUs", FALLBACK_RENTCAR_WHY_US);
  const whyUs = whyUsItems.map((w) => w.text);

  return (
    <>
      <PageHero
        image={images.hero.rentCar}
        title={title}
        subtitle={t("pages.rentCarSubtitle")}
        compact
      />

      <div className="mx-auto max-w-6xl px-4 pb-28 pt-12 sm:px-6">
        {/* Services grid */}
        <div className="mb-14">
          <div className="mb-8 text-center">
            <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-gold-600">
              What We Offer
            </p>
            <h2 className="font-display text-3xl font-bold text-sand-900">
              Our Rental Services
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(
              ({ icon: Icon, title: svcTitle, desc, accent }, i) => (
                <motion.div
                  key={svcTitle}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative overflow-hidden rounded-3xl border border-sand-100 bg-white shadow-md hover:shadow-xl transition-all duration-500 text-center"
                >
                  <div className={`h-1.5 w-full bg-gradient-to-r ${accent}`} />
                  <div className="px-6 pt-7 pb-8">
                    <div
                      className={`mx-auto mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-sand-900 mb-2">
                      {svcTitle}
                    </h3>
                    <p className="text-sm text-sand-600 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </motion.div>
              ),
            )}
          </div>
        </div>

        {/* Main: text + sidebar */}
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
          {/* Left */}
          <div className="space-y-8 lg:col-span-3">
            <div>
              <div className="mb-6">
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-gold-600">
                  About the Service
                </p>
                <h2 className="font-display text-2xl font-bold text-sand-900">
                  Rent a Car in Oman with Confidence
                </h2>
              </div>
              <div className="space-y-5">
                {paragraphs.map((p, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="rounded-2xl border border-sand-200 bg-white p-6 shadow-sm"
                  >
                    <p className="prose-content">{renderInline(p)}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Why choose us */}
            <div className="rounded-3xl border border-sand-100 bg-gradient-to-br from-sand-50 to-white p-7 shadow-sm">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ocean-700 text-white">
                  <Star className="h-5 w-5 fill-white" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                    Why Choose Us
                  </p>
                  <h3 className="font-display text-xl font-semibold text-sand-900">
                    The ITour Oman Advantage
                  </h3>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {whyUs.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-xl bg-white border border-sand-100 p-3.5 shadow-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                    <span className="text-sm text-sand-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <aside className="lg:col-span-2">
            <div className="sticky top-28 space-y-6">
              <div className="overflow-hidden rounded-2xl shadow-xl">
                <SafeImage
                  src={images.hero.rentCar}
                  alt="Rental car in Oman"
                  className="h-52 w-full object-cover"
                />
              </div>

              {/* Quick info */}
              <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-sm space-y-3">
                <h4 className="font-semibold text-sand-900 text-sm">
                  Quick Info
                </h4>
                {[
                  {
                    icon: Phone,
                    label: "Call or WhatsApp us for instant quotes",
                  },
                  {
                    icon: MapPin,
                    label: "Available at city centres & airports",
                  },
                  {
                    icon: Shield,
                    label: "Fully insured, well-maintained fleet",
                  },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="shrink-0 rounded-lg bg-ocean-700/10 p-1.5 text-ocean-700">
                      <Icon className="h-4 w-4" />
                    </div>
                    <p className="text-sm text-sand-600">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

function InfoGrid({
  paragraphs,
  sidebarImages,
}: {
  paragraphs: string[];
  sidebarImages: string[];
}) {
  return (
    <div className="-mt-8 grid gap-8 lg:grid-cols-3 lg:-mt-12">
      <div className="space-y-5 lg:col-span-2">
        {paragraphs.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-sand-200 bg-white p-6 shadow-sm md:p-8"
          >
            <p className="prose-content">{renderInline(p)}</p>
          </motion.div>
        ))}
      </div>
      <aside className="hidden space-y-4 lg:block">
        {sidebarImages.map((src, i) => (
          <SafeImage
            key={i}
            src={src}
            alt=""
            className="rounded-2xl shadow-lg"
          />
        ))}
      </aside>
    </div>
  );
}
