import { useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { QRCodeSVG } from "qrcode.react";
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  Printer,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  extras,
  isDrink,
  lineOptions,
  milks,
  orderMessage,
  orderTotal,
  sizes,
  unitPrice,
  type Lang,
  type MenuItem,
  type OrderLine,
} from "./menu-data";
import { menuImages } from "./menu-images";
export function Modal({
  open,
  onClose,
  lang,
  title,
  description,
  children,
  drawer = false,
}: {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  title: string;
  description: string;
  children: ReactNode;
  drawer?: boolean;
}) {
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(value) => {
        if (!value) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="modal-overlay" />
        <Dialog.Content
          dir={lang === "ar" ? "rtl" : "ltr"}
          className={`menu-modal ${drawer ? "cart-drawer" : ""}`}
        >
          <Dialog.Title className="modal-title">{title}</Dialog.Title>
          <Dialog.Description className="mt-2 mb-6 text-xs leading-relaxed text-muted-foreground">
            {description}
          </Dialog.Description>
          <Dialog.Close asChild>
            <Button
              variant="ghost"
              size="icon"
              className="modal-close"
              aria-label={lang === "ar" ? "إغلاق" : "Close"}
            >
              <X />
            </Button>
          </Dialog.Close>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
export function Customize({
  item,
  lang,
  onClose,
  onAdd,
}: {
  item: MenuItem;
  lang: Lang;
  onClose: () => void;
  onAdd: (line: Omit<OrderLine, "key">) => void;
}) {
  const [size, setSize] = useState(0);
  const [milk, setMilk] = useState(0);
  const [selectedExtras, setSelectedExtras] = useState<number[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  const t = (en: string, ar: string) => (lang === "en" ? en : ar);
  const line = { item, size, milk, extras: selectedExtras, quantity, notes };
  return (
    <Modal
      open
      onClose={onClose}
      lang={lang}
      title={item.name[lang]}
      description={item.description[lang]}
    >
      <img
        src={menuImages[item.id]}
        alt={item.name[lang]}
        className="mb-6 h-40 w-full rounded-md object-cover"
      />
      {isDrink(item) && (
        <>
          <fieldset className="mb-5">
            <legend className="field-label">{t("Size", "الحجم")}</legend>
            <div className="flex gap-2">
              {sizes.map((option, i) => (
                <label key={i} className="choice-label">
                  <input
                    type="radio"
                    name="size"
                    checked={size === i}
                    onChange={() => setSize(i)}
                  />
                  <span>{option.label[lang]}</span>
                  <span className="text-muted-foreground">
                    +{option.price} {t("EGP", "ج.م")}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="mb-5">
            <legend className="field-label">{t("Milk", "الحليب")}</legend>
            <div className="flex gap-2">
              {milks.map((option, i) => (
                <label key={i} className="choice-label">
                  <input
                    type="radio"
                    name="milk"
                    checked={milk === i}
                    onChange={() => setMilk(i)}
                  />
                  <span>{option.label[lang]}</span>
                  <span className="text-muted-foreground">
                    +{option.price} {t("EGP", "ج.م")}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="mb-5">
            <legend className="field-label">{t("A little extra", "إضافات على مزاجك")}</legend>
            {extras.map((option, i) => (
              <label
                key={i}
                className="mb-3 flex cursor-pointer items-center justify-between gap-3 text-xs"
              >
                <span className="flex items-center gap-2">
                  <input
                    className="accent-primary"
                    type="checkbox"
                    checked={selectedExtras.includes(i)}
                    onChange={(e) =>
                      setSelectedExtras((current) =>
                        e.target.checked ? [...current, i] : current.filter((v) => v !== i),
                      )
                    }
                  />
                  {option.label[lang]}
                </span>
                <span className="text-muted-foreground">
                  +{option.price} {t("EGP", "ج.م")}
                </span>
              </label>
            ))}
          </fieldset>
        </>
      )}
      <label className="field-label" htmlFor="item-notes">
        {t("Special notes", "ملاحظات خاصة")}{" "}
        <span className="font-normal text-muted-foreground">{t("(optional)", "(اختياري)")}</span>
      </label>
      <textarea
        id="item-notes"
        className="field-input mb-5 resize-none"
        rows={2}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder={t(
          isDrink(item) ? "Less sweet, please…" : "Warm it up, please…",
          isDrink(item) ? "سكر أقل، من فضلك…" : "تسخين، من فضلك…",
        )}
      />
      <div className="mb-5 flex items-center justify-between">
        <span className="field-label m-0">{t("Quantity", "الكمية")}</span>
        <Quantity quantity={quantity} lang={lang} onChange={setQuantity} />
      </div>
      <Button
        className="h-12 w-full"
        onClick={() => {
          onAdd(line);
          onClose();
        }}
      >
        <Plus />
        {t("Add to Order", "إضافة للطلب")} — {unitPrice(line) * quantity} {t("EGP", "ج.م")}
      </Button>
    </Modal>
  );
}
function Quantity({
  quantity,
  onChange,
  lang,
}: {
  quantity: number;
  onChange: (n: number) => void;
  lang: Lang;
}) {
  return (
    <div className="flex items-center gap-3 rounded-md border border-border bg-card">
      <Button
        size="icon"
        variant="ghost"
        disabled={quantity <= 1}
        aria-label={lang === "en" ? "Decrease quantity" : "تقليل الكمية"}
        onClick={() => onChange(Math.max(1, quantity - 1))}
      >
        <Minus />
      </Button>
      <span className="min-w-4 text-center text-xs font-semibold">{quantity}</span>
      <Button
        size="icon"
        variant="ghost"
        aria-label={lang === "en" ? "Increase quantity" : "زيادة الكمية"}
        onClick={() => onChange(quantity + 1)}
      >
        <Plus />
      </Button>
    </div>
  );
}
export function Cart({
  open,
  onClose,
  lang,
  lines,
  setLines,
  table,
  setTable,
}: {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  lines: OrderLine[];
  setLines: (lines: OrderLine[]) => void;
  table: number;
  setTable: (table: number) => void;
}) {
  const t = (en: string, ar: string) => (lang === "en" ? en : ar);
  const [mode, setMode] = useState<"dine" | "takeaway">("dine");
  const [name, setName] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const message = orderMessage(lines, lang, mode, table, name);
  const valid = lines.length > 0 && (mode === "dine" || name.trim().length > 0);
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setCopyError(false);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyError(true);
    }
  }
  return (
    <Modal
      open={open}
      onClose={onClose}
      lang={lang}
      drawer
      title={t("Your order", "طلبك")}
      description={t("A little something to make your day.", "حاجة حلوة تظبط يومك.")}
    >
      {!lines.length ? (
        <div className="py-20 text-center text-muted-foreground">
          <ShoppingBag className="mx-auto mb-4 size-10" />
          <p>{t("Your order is empty.", "طلبك لسه فاضي.")}</p>
          <Button className="mt-6" onClick={onClose}>
            {t("Explore the menu", "تصفح المنيو")}
          </Button>
        </div>
      ) : (
        <>
          <div className="mb-5 grid grid-cols-2 gap-2">
            {(["dine", "takeaway"] as const).map((value) => (
              <Button
                key={value}
                variant={mode === value ? "selected" : "category"}
                aria-pressed={mode === value}
                onClick={() => setMode(value)}
              >
                {value === "dine" ? t("Dine-in", "داخل الكافيه") : t("Takeaway", "تيك أواي")}
              </Button>
            ))}
          </div>
          {mode === "dine" ? (
            <label className="field-label">
              {t("Table number", "رقم الطاولة")}
              <select
                className="field-input mt-2"
                value={table}
                onChange={(e) => setTable(Number(e.target.value))}
              >
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i} value={i + 1}>
                    {t("Table", "طاولة")} {i + 1}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <label className="field-label">
              {t("Your name", "اسمك")}
              <input
                className="field-input mt-2"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("Customer name", "اسم صاحب الطلب")}
                required
              />
            </label>
          )}
          <div className="my-6 border-t border-border">
            {lines.map((line) => (
              <div key={line.key} className="border-b border-border py-4">
                <div className="flex gap-3">
                  <img
                    className="size-16 rounded-md object-cover"
                    src={menuImages[line.item.id]}
                    alt={line.item.name[lang]}
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold">{line.item.name[lang]}</h3>
                    <p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">
                      {lineOptions(line, lang)}
                    </p>
                    <p className="mt-2 text-xs font-semibold">
                      {unitPrice(line) * line.quantity} {t("EGP", "ج.م")}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={t("Remove", "حذف")}
                    onClick={() => setLines(lines.filter((v) => v.key !== line.key))}
                  >
                    <Trash2 className="text-muted-foreground" />
                  </Button>
                </div>
                <div className="mt-3 flex justify-end">
                  <Quantity
                    lang={lang}
                    quantity={line.quantity}
                    onChange={(quantity) =>
                      setLines(lines.map((v) => (v.key === line.key ? { ...v, quantity } : v)))
                    }
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mb-5 flex justify-between text-lg font-bold">
            <span>{t("Total", "الإجمالي")}</span>
            <span>
              {orderTotal(lines)} {t("EGP", "ج.م")}
            </span>
          </div>
          <Button
            variant="whatsapp"
            className="h-12 w-full text-xs"
            disabled={!valid}
            onClick={() =>
              window.open(
                `https://wa.me/201000000000?text=${encodeURIComponent(message)}`,
                "_blank",
                "noopener,noreferrer",
              )
            }
          >
            <MessageCircle />
            {t("Send Order via WhatsApp", "إرسال الطلب عبر واتساب")}
          </Button>
          {!valid && (
            <p className="mt-2 text-xs text-destructive">
              {t("Please enter your name to continue.", "اكتب اسمك لإرسال الطلب.")}
            </p>
          )}
          <Button variant="outline" className="mt-3 w-full" onClick={copy}>
            {copied ? <Check /> : <Copy />}
            {copied ? t("Copied!", "تم النسخ!") : t("Copy Order Text", "نسخ نص الطلب")}
          </Button>
          {copyError && (
            <p className="mt-2 text-xs text-destructive">
              {t(
                "Copy is unavailable. Select the preview text below to copy it.",
                "النسخ غير متاح. حدد نص المعاينة بالأسفل لنسخه.",
              )}
            </p>
          )}
          <h3 className="mt-6 mb-3 text-xs font-semibold">
            {t("WhatsApp message preview", "معاينة رسالة واتساب")}
          </h3>
          <pre className="order-preview" aria-live="polite">
            {message}
          </pre>
          <p className="mt-5 text-[10px] leading-relaxed text-muted-foreground">
            {t(
              "Demo Prototype: Placing an order generates a pre-filled WhatsApp message only—no online payment or backend processing is included.",
              "نموذج تجريبي: إرسال الطلب ينشئ رسالة واتساب جاهزة فقط — لا يوجد دفع إلكتروني أو معالجة للطلبات على خادم.",
            )}
          </p>
        </>
      )}
    </Modal>
  );
}
export function QrCard({
  open,
  onClose,
  lang,
  table,
  setTable,
  url,
}: {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  table: number;
  setTable: (table: number) => void;
  url: string;
}) {
  const t = (en: string, ar: string) => (lang === "en" ? en : ar);
  const qrUrl = new URL(url);
  qrUrl.searchParams.set("table", String(table));
  return (
    <Modal
      open={open}
      onClose={onClose}
      lang={lang}
      title={t("A seat at Safa", "مكانك في صفا")}
      description={t("Your printable table QR card.", "بطاقة QR قابلة للطباعة لطاولتك.")}
    >
      <div className="qr-tent">
        <div className="font-display text-5xl">{t("Safa", "صفا")}</div>
        <p className="mt-3 text-[10px] uppercase tracking-widest">
          {t("Roastery & Café", "محمصة وكافيه")}
        </p>
        <div className="qr-code">
          <QRCodeSVG
            value={qrUrl.toString()}
            level="M"
            title={t("Scan Safa menu", "امسح منيو صفا")}
          />
        </div>
        <p className="font-display text-lg">Scan to view menu & order</p>
        <p className="mt-2 font-arabic text-sm" dir="rtl">
          امسح الكود لتصفح المنيو والطلب
        </p>
        <div className="mt-6 border-t border-on-espresso/20 pt-5 text-xs">
          {t("Table", "طاولة")} {table}
        </div>
      </div>
      <label className="field-label mt-6">
        {t("Table number", "رقم الطاولة")}
        <select
          value={table}
          className="field-input mt-2"
          onChange={(e) => setTable(Number(e.target.value))}
        >
          {Array.from({ length: 12 }, (_, i) => (
            <option key={i} value={i + 1}>
              {t("Table", "طاولة")} {i + 1}
            </option>
          ))}
        </select>
      </label>
      <Button className="mt-3 h-11 w-full" onClick={() => window.print()}>
        <Printer />
        {t("Print QR Card", "طباعة بطاقة QR")}
      </Button>
    </Modal>
  );
}
