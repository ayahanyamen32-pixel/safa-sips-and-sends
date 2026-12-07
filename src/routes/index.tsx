import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Clock3,
  Coffee,
  Cookie,
  Croissant,
  Grid2X2,
  Leaf,
  MapPin,
  MessageCircle,
  Plus,
  QrCode,
  Search,
  ShoppingBag,
  Snowflake,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/safa-hero.asset.json";
import {
  categories,
  menu,
  orderTotal,
  type Category,
  type Lang,
  type MenuItem,
  type OrderLine,
} from "@/features/menu/menu-data";
import { menuImages } from "@/features/menu/menu-images";
import { Cart, Customize, QrCard } from "@/features/menu/order-panels";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Safa Roastery & Café — Coffee, Bakes & Breakfast in Cairo" },
      {
        name: "description",
        content:
          "Explore Safa’s specialty coffee, fresh pastries and breakfast. Customize your order in English or Arabic and send it via WhatsApp.",
      },
      { property: "og:title", content: "Safa Roastery & Café — A little pause, a good cup." },
      {
        property: "og:description",
        content:
          "Your table, your favorites. Explore our bilingual Cairo café menu and order via WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: hero.url },
      { name: "twitter:image", content: hero.url },
    ],
  }),
  component: Index,
});
const categoryIcons = {
  all: Grid2X2,
  hot: Coffee,
  iced: Snowflake,
  desserts: Cookie,
  breakfast: Croissant,
};
function Index() {
  const [lang, setLang] = useState<Lang>("en");
  const [category, setCategory] = useState<Category>("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<MenuItem | null>(null);
  const [lines, setLines] = useState<OrderLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [table, setTable] = useState(1);
  const [url, setUrl] = useState(
    "https://id-preview--71939b14-a90c-44e3-9a31-106786c1ac78.lovable.app/",
  );
  const t = (en: string, ar: string) => (lang === "en" ? en : ar);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  useEffect(() => {
    setUrl(window.location.href);
    const input = Number(new URL(window.location.href).searchParams.get("table"));
    if (Number.isInteger(input) && input >= 1 && input <= 12) setTable(input);
  }, []);
  const filtered = menu.filter(
    (item) =>
      (category === "all" || item.category === category) &&
      `${item.name.en} ${item.name.ar} ${item.description.en} ${item.description.ar}`
        .toLocaleLowerCase()
        .includes(search.toLocaleLowerCase().trim()),
  );
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} className={count > 0 ? "pb-20" : ""}>
      <header className="site-header">
        <div className="page-wrap flex h-full items-center justify-between gap-3">
          <a
            href="/"
            className="flex shrink-0 items-center gap-3"
            aria-label={t("Safa Roastery & Café home", "الصفحة الرئيسية لصفا كافيه")}
          >
            <div className="brand-mark">
              <Coffee className="size-6" strokeWidth={1.3} />
            </div>
            <div>
              <div className="brand-name">{t("Safa", "صفا")}</div>
              <div className="brand-subtitle">{t("Roastery & Café", "محمصة وكافيه")}</div>
            </div>
          </a>
          <div className="hidden items-center gap-1.5 text-[11px] text-muted-foreground md:flex">
            <MapPin className="size-3.5" />
            {t("Cairo, Egypt", "القاهرة، مصر")}
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <Button
              variant="outline"
              className="bg-card text-xs"
              onClick={() => setQrOpen(true)}
              aria-label={t("Table QR Card", "بطاقة QR")}
              title={t("Table QR Card", "بطاقة QR")}
            >
              <QrCode />
              <span className="hidden sm:inline">{t("Table QR Card", "بطاقة QR")}</span>
            </Button>
            <div className="language-switch" aria-label={t("Language", "اللغة")}>
              <Button
                variant={lang === "en" ? "selected" : "ghost"}
                size="sm"
                className="h-7 px-2.5 text-[10px]"
                onClick={() => setLang("en")}
                aria-pressed={lang === "en"}
              >
                EN
              </Button>
              <Button
                variant={lang === "ar" ? "selected" : "ghost"}
                size="sm"
                className="h-7 px-2.5 font-arabic text-[11px]"
                onClick={() => setLang("ar")}
                aria-pressed={lang === "ar"}
              >
                العربية
              </Button>
            </div>
          </div>
        </div>
      </header>
      <section className="hero">
        <img
          className="hero-photo"
          src={hero.url}
          alt={t(
            "Fresh latte art and a golden butter croissant at Safa",
            "لاتيه طازج وكرواسون بالزبدة في صفا",
          )}
          fetchPriority="high"
        />
        <div className="page-wrap hero-content">
          <span className="hero-eyebrow">
            <Leaf className="size-3.5" />
            {t("Brewed with care. Served with heart.", "قهوة بحب. وتفاصيل من القلب.")}
          </span>
          <h1>{t("Safa Roastery & Café", "صفا كافيه")}</h1>
          <p className="hero-subtitle">
            {t(
              "A little pause. A good cup. Your kind of place.",
              "استراحة صغيرة. فنجان حلو. ومكان يشبهك.",
            )}
          </p>
          <div className="hero-hours">
            <Clock3 className="size-3.5" />
            {t("Daily, 8:00 AM – 12:00 AM", "يوميًا، ٨ صباحًا – ١٢ منتصف الليل")}
            <span className="mx-1 opacity-40">|</span>
            <span className="flex items-center gap-1.5">
              <MapPin className="size-3" />
              {t("Cairo", "القاهرة")}
            </span>
          </div>
        </div>
      </section>
      <main>
        <section className="page-wrap menu-intro">
          <div>
            <div className="mb-1 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-primary">
              <span className="h-px w-5 bg-primary" />
              {t("Made for your moment", "على مزاجك")}
            </div>
            <h2 className="font-display text-3xl">
              {t("Find your favorite.", "اختار اللي بتحبه.")}
            </h2>
            <p className="mt-2 text-xs text-muted-foreground">
              {t(
                "Freshly brewed, lovingly baked. Always a good idea.",
                "قهوة طازجة ومخبوزات بحب. دايمًا اختيار حلو.",
              )}
            </p>
          </div>
          <div className="search-box">
            <Search className="size-4 shrink-0" />
            <input
              aria-label={t("Search the menu", "ابحث في المنيو")}
              placeholder={t("What are you craving?", "نفسك في إيه؟")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <Button
                variant="ghost"
                size="icon"
                className="size-6 shrink-0"
                aria-label={t("Clear search", "مسح البحث")}
                onClick={() => setSearch("")}
              >
                <X />
              </Button>
            )}
          </div>
        </section>
        <nav className="category-band" aria-label={t("Menu categories", "أقسام المنيو")}>
          <div className="page-wrap category-tabs">
            {categories.map((cat) => {
              const Icon = categoryIcons[cat.id];
              return (
                <Button
                  key={cat.id}
                  variant={category === cat.id ? "selected" : "category"}
                  className="h-10 px-4 text-xs"
                  aria-pressed={category === cat.id}
                  onClick={() => setCategory(cat.id)}
                >
                  <Icon className="size-3.5" />
                  {cat.label[lang]}
                </Button>
              );
            })}
          </div>
        </nav>
        <section className="page-wrap">
          <div className="flex items-center justify-between py-5">
            <h3 className="text-xs font-semibold">
              {search
                ? t("Search results", "نتائج البحث")
                : category === "all"
                  ? t("Something for every craving", "حاجة حلوة لكل مزاج")
                  : categories.find((cat) => cat.id === category)?.label[lang]}
            </h3>
            <span className="text-[10px] text-muted-foreground">
              {filtered.length} {t("items", "صنف")} <span className="mx-1.5">·</span>
              {t("Prices in EGP", "الأسعار بالجنيه المصري")}
            </span>
          </div>
          {filtered.length > 0 ? (
            <div className="menu-grid">
              {filtered.map((item) => (
                <article key={item.id} className="menu-card">
                  <div className="relative">
                    <img
                      className="item-photo"
                      src={menuImages[item.id]}
                      alt={item.name[lang]}
                      loading="lazy"
                    />
                    {item.badge && (
                      <span className="item-badge">
                        <Sparkles className="size-2.5 text-primary" />
                        {item.badge[lang]}
                      </span>
                    )}
                  </div>
                  <div className="card-content">
                    <h4 className="item-name">{item.name[lang]}</h4>
                    <p className="item-description">{item.description[lang]}</p>
                    <div className="card-bottom flex items-center justify-between gap-2">
                      <div className="shrink-0">
                        <span className="price-number">{item.price}</span>
                        <span className="price-currency">{t("EGP", "ج.م")}</span>
                      </div>
                      <Button
                        variant="add"
                        size="sm"
                        className="h-8 px-2.5 text-[10px]"
                        aria-label={`${t("Customize", "تخصيص")} ${item.name[lang]}`}
                        onClick={() => setSelected(item)}
                      >
                        {t("Customize", "تخصيص")}
                        <Plus className="size-3" />
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <Search className="mx-auto mb-4 size-7 text-muted-foreground" />
              <h3 className="font-display text-xl">
                {t("No favorites found just yet.", "مش لاقيين الصنف ده.")}
              </h3>
              <p className="mt-2 text-xs text-muted-foreground">
                {t("Try another search or category.", "جرب تبحث عن حاجة تانية أو قسم مختلف.")}
              </p>
              <Button
                variant="outline"
                className="mt-5"
                onClick={() => {
                  setSearch("");
                  setCategory("all");
                }}
              >
                {t("View all items", "عرض كل المنيو")}
              </Button>
            </div>
          )}
        </section>
      </main>
      <footer className="site-footer">
        <div className="page-wrap">
          <div className="footer-grid">
            <div>
              <div className="font-display text-3xl">{t("Safa", "صفا")}</div>
              <p className="mt-2 text-xs text-muted-foreground">
                {t("Good coffee. Simple pleasures.", "قهوة حلوة. وتفاصيل بسيطة.")}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[10px] text-muted-foreground">
                <Leaf className="size-3 text-primary" />
                {t("Crafted with care in Cairo", "بحب، من القاهرة")}
              </span>
            </div>
            <div>
              <h3 className="mb-3 text-xs font-semibold">
                {t("Come by, stay a little.", "تعالى، وخد استراحة.")}
              </h3>
              <p className="text-[11px] leading-loose text-muted-foreground">
                {t("Daily · 8:00 AM – 12:00 AM", "يوميًا · ٨ صباحًا – ١٢ منتصف الليل")}
                <br />
                {t(
                  "12 Road 9, Maadi, Cairo (sample address)",
                  "١٢ شارع ٩، المعادي، القاهرة (عنوان تجريبي)",
                )}
              </p>
              <Button variant="link" size="sm" className="mt-1 h-7 p-0 text-[10px]" asChild>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Road+9+Maadi+Cairo"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin />
                  {t("Find us on Maps", "موقعنا على الخريطة")}
                  <ArrowRight />
                </a>
              </Button>
            </div>
            <div>
              <h3 className="mb-3 text-xs font-semibold">
                {t("A hello is always welcome.", "أهلًا بيك في أي وقت.")}
              </h3>
              <p className="mb-3 text-[11px] text-muted-foreground">
                {t("A question, a craving, or just a hello.", "سؤال، طلب، أو حتى سلام.")}
              </p>
              <Button variant="outline" size="sm" className="bg-card text-[10px]" asChild>
                <a href="https://wa.me/201000000000" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="text-whatsapp" />
                  {t("Chat on WhatsApp", "كلمنا على واتساب")}
                </a>
              </Button>
            </div>
          </div>
          <div className="footer-note">
            <p>
              {t(
                "Demo café experience. All menu items, prices, photos, and address are sample data. No online payments.",
                "تجربة كافيه تجريبية. المنيو والأسعار والصور والعنوان بيانات للتجربة فقط. لا يوجد دفع إلكتروني.",
              )}
            </p>
            <span className="shrink-0">© 2026 {t("Safa Roastery & Café", "صفا كافيه")}</span>
          </div>
        </div>
      </footer>
      {count > 0 && (
        <Button
          variant="selected"
          className="cart-bar justify-between px-5"
          onClick={() => setCartOpen(true)}
        >
          <span className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-md bg-on-espresso/10">
              <ShoppingBag />
            </span>
            <span className="text-xs">
              {count} {t(count === 1 ? "item" : "items", "صنف")}
              <span className="mx-3 opacity-40">|</span>
              <span className="font-bold">
                {orderTotal(lines)} {t("EGP", "ج.م")}
              </span>
            </span>
          </span>
          <span className="flex items-center gap-2 text-xs">
            {t("View order", "عرض الطلب")}
            <ArrowRight className="rtl:rotate-180" />
          </span>
        </Button>
      )}
      {selected && (
        <Customize
          key={selected.id}
          item={selected}
          lang={lang}
          onClose={() => setSelected(null)}
          onAdd={(line) =>
            setLines((current) => [...current, { ...line, key: Date.now() + Math.random() }])
          }
        />
      )}
      <Cart
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        lang={lang}
        lines={lines}
        setLines={setLines}
        table={table}
        setTable={setTable}
      />
      <QrCard
        open={qrOpen}
        onClose={() => setQrOpen(false)}
        lang={lang}
        table={table}
        setTable={setTable}
        url={url}
      />
    </div>
  );
}
