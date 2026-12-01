import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

type CountryOption = {
  code: string;
  dial: string;
  flag: string;
  name: string;
};

const FALLBACK_COUNTRIES: CountryOption[] = [
  { code: "OM", dial: "+968", flag: "https://flagcdn.com/24x18/om.png", name: "Oman" },
  { code: "AE", dial: "+971", flag: "https://flagcdn.com/24x18/ae.png", name: "United Arab Emirates" },
  { code: "SA", dial: "+966", flag: "https://flagcdn.com/24x18/sa.png", name: "Saudi Arabia" },
  { code: "QA", dial: "+974", flag: "https://flagcdn.com/24x18/qa.png", name: "Qatar" },
  { code: "KW", dial: "+965", flag: "https://flagcdn.com/24x18/kw.png", name: "Kuwait" },
  { code: "BH", dial: "+973", flag: "https://flagcdn.com/24x18/bh.png", name: "Bahrain" },
  { code: "GB", dial: "+44", flag: "https://flagcdn.com/24x18/gb.png", name: "United Kingdom" },
  { code: "US", dial: "+1", flag: "https://flagcdn.com/24x18/us.png", name: "United States" },
  { code: "IN", dial: "+91", flag: "https://flagcdn.com/24x18/in.png", name: "India" },
  { code: "PK", dial: "+92", flag: "https://flagcdn.com/24x18/pk.png", name: "Pakistan" },
  { code: "DE", dial: "+49", flag: "https://flagcdn.com/24x18/de.png", name: "Germany" },
  { code: "FR", dial: "+33", flag: "https://flagcdn.com/24x18/fr.png", name: "France" },
];

let cachedCountries: CountryOption[] | null = null;

async function loadCountries(): Promise<CountryOption[]> {
  if (cachedCountries) return cachedCountries;
  try {
    const res = await fetch("https://restcountries.com/v3.1/all?fields=name,cca2,idd,flags");
    if (!res.ok) throw new Error("request failed");
    const data = await res.json();
    const parsed: CountryOption[] = data
      .filter((c: any) => c?.idd?.root)
      .map((c: any) => ({
        code: c.cca2,
        dial: `${c.idd.root}${c.idd.suffixes?.length === 1 ? c.idd.suffixes[0] : ""}`,
        flag: c.flags?.png ?? "",
        name: c.name?.common ?? c.cca2,
      }))
      .sort((a: CountryOption, b: CountryOption) => a.name.localeCompare(b.name));
    cachedCountries = parsed.length > 0 ? parsed : FALLBACK_COUNTRIES;
  } catch {
    cachedCountries = FALLBACK_COUNTRIES;
  }
  return cachedCountries;
}

export function CountryCodeSelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (dial: string) => void;
}) {
  const [countries, setCountries] = useState<CountryOption[]>(FALLBACK_COUNTRIES);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadCountries().then(setCountries);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  const current = countries.find((c) => c.dial === value) ?? countries[0];
  const filtered = countries.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.dial.includes(query),
  );

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="input-field !mt-0 flex w-[6.5rem] items-center gap-1.5 !pe-2"
      >
        {current?.flag && (
          <img src={current.flag} alt="" className="h-3.5 w-5 shrink-0 rounded-sm object-cover" />
        )}
        <span className="truncate text-sm">{current?.dial ?? ""}</span>
        <ChevronDown className={`ms-auto h-3.5 w-3.5 shrink-0 text-sand-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute start-0 top-full z-[70] mt-2 w-64 overflow-hidden rounded-xl border border-sand-200 bg-white shadow-xl shadow-sand-900/10"
        >
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search country or code"
            className="w-full border-b border-sand-100 px-3 py-2 text-sm outline-none"
          />
          <ul className="max-h-56 overflow-y-auto py-1">
            {filtered.map((c) => (
              <li key={c.code}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(c.dial);
                    setOpen(false);
                    setQuery("");
                  }}
                  className="flex w-full items-center gap-2 px-3 py-2 text-start text-sm text-sand-700 transition hover:bg-sand-50"
                >
                  {c.flag && <img src={c.flag} alt="" className="h-3.5 w-5 shrink-0 rounded-sm object-cover" />}
                  <span className="flex-1 truncate">{c.name}</span>
                  <span className="text-sand-400">{c.dial}</span>
                </button>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="px-3 py-2 text-sm text-sand-400">No matches</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
