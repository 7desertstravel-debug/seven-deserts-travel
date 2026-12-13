import { FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import {
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { CountryCodeSelect } from "@/components/ui/CountryCodeSelect";
import { images } from "@/lib/images";
import { useContentSection } from "@/context/SiteContentContext";
import { FALLBACK_CONTACT } from "@/lib/contactDefaults";
import { sendEnquiry } from "@/lib/sendEnquiry";
import { FormSuccess, HoneypotField, SendErrorNotice } from "@/components/ui/FormExtras";

export function ContactPage() {
  const { t } = useTranslation();
  const contact = useContentSection("contact", "details", FALLBACK_CONTACT);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneCode, setPhoneCode] = useState("+968");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await sendEnquiry(
        {
          kind: "contact",
          name: fullName,
          email,
          subject,
          fields: [["Phone", `${phoneCode} ${phone}`]],
          message,
        },
        e.currentTarget,
      );
      setStatus("sent");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <PageHero
        image={images.hero.contact}
        title={t("contact.title")}
        subtitle={t("contact.subtitle")}
        compact
      />

      <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:items-start lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="-mt-8 lg:-mt-12"
          >
            {status === "sent" ? (
              <FormSuccess
                title={t("contact.success")}
                resetLabel={t("form.sendAnother", "Send another message")}
                onReset={() => setStatus("idle")}
              />
            ) : (
            <form
              onSubmit={onSubmit}
              className="glass w-full space-y-5 rounded-3xl p-6 md:p-10"
            >
              <div className="flex items-center gap-3 border-b border-sand-200/80 pb-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-500 to-gold-600 text-white shadow-lg shadow-gold-500/25">
                  <MessageSquare className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold text-sand-900">
                    {t("contact.formTitle")}
                  </h2>
                  <p className="text-sm text-sand-500">
                    {t("contact.formHint")}
                  </p>
                </div>
              </div>

              <label className="block text-sm font-medium text-sand-700">
                {t("booking.name")}
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="input-field"
                />
              </label>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-sand-700">
                  {t("booking.email")}
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-field"
                  />
                </label>
                <label className="block text-sm font-medium text-sand-700">
                  {t("booking.phone")}
                  <div className="mt-1.5 flex gap-2">
                    <CountryCodeSelect value={phoneCode} onChange={setPhoneCode} />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="input-field !mt-0"
                    />
                  </div>
                </label>
              </div>

              <label className="block text-sm font-medium text-sand-700">
                {t("contact.subject")}
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="input-field"
                  placeholder={t("contact.subjectPlaceholder")}
                />
              </label>

              <label className="block text-sm font-medium text-sand-700">
                {t("contact.message")}
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  className="input-field min-h-[120px] resize-none"
                  placeholder={t("contact.messagePlaceholder")}
                />
              </label>

              <HoneypotField />

              {status === "error" && <SendErrorNotice email={contact.email} />}

              <Button type="submit" className="w-full gap-2" disabled={status === "sending"}>
                <Send className="h-4 w-4" />
                {status === "sending" ? t("form.sending", "Sending…") : t("contact.submit")}
              </Button>
            </form>
            )}
          </motion.div>

          <aside className="w-full lg:sticky lg:top-28 lg:self-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="-mt-8 w-full lg:-mt-12"
            >
              <div className="flex w-full flex-col overflow-hidden rounded-3xl border border-sand-200 bg-white shadow-xl shadow-sand-900/5">
                <div className="rounded-t-3xl bg-gradient-to-br from-ocean-800 via-ocean-700 to-sand-900 px-6 py-8 text-white">
                  <div className="flex items-center gap-4">
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-2 ring-white/25 backdrop-blur-sm">
                      <MessageSquare className="h-7 w-7" />
                    </span>
                    <div>
                      <h2 className="font-display text-xl font-bold">
                        {t("brand")}
                      </h2>
                      <p className="mt-0.5 text-sm text-sand-200/90">
                        {t("tagline")}
                      </p>
                    </div>
                  </div>
                </div>

                <ul className="divide-y divide-sand-100 p-2">
                  <li>
                    <a
                      href={`mailto:${contact.email}`}
                      className="group flex items-start gap-4 rounded-2xl px-4 py-4 transition hover:bg-sand-50"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500/10 text-gold-600 transition group-hover:bg-gold-500/20">
                        <Mail className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-sand-400">
                          {t("contact.emailLabel")}
                        </span>
                        <span className="mt-0.5 block text-sm font-medium text-sand-800 group-hover:text-gold-700">
                          {contact.email}
                        </span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${contact.phone}`}
                      className="group flex items-start gap-4 rounded-2xl px-4 py-4 transition hover:bg-sand-50"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ocean-500/10 text-ocean-700 transition group-hover:bg-ocean-500/20">
                        <Phone className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-sand-400">
                          {t("contact.phoneLabel")}
                        </span>
                        <span className="mt-0.5 block text-sm font-medium text-sand-800 group-hover:text-gold-700">
                          {contact.phone}
                        </span>
                      </span>
                    </a>
                  </li>
                  <li className="flex items-start gap-4 rounded-2xl px-4 py-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand-200/80 text-sand-600">
                      <Clock className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-sand-400">
                        {t("contact.hours")}
                      </span>
                      <span className="mt-0.5 block text-sm text-sand-700">
                        {t("contact.hoursValue")}
                      </span>
                    </span>
                  </li>
                  <li className="flex items-start gap-4 rounded-2xl px-4 py-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand-200/80 text-sand-600">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-sand-400">
                        {t("home.location")}
                      </span>
                      <span className="mt-0.5 block text-sm text-sand-700">
                        {t("contact.locationValue")}
                      </span>
                    </span>
                  </li>
                </ul>

                <div className="border-t border-sand-100 p-4">
                  <a
                    href={`https://wa.me/${contact.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#25D366]/30 transition hover:bg-[#20bd5a]"
                  >
                    <User className="h-4 w-4" />
                    {t("contact.whatsappCta")}
                  </a>
                </div>
              </div>
            </motion.div>
          </aside>
        </div>
      </div>
    </>
  );
}
