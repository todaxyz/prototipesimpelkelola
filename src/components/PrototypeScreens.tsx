import {
  ArrowLeft,
  ChevronRight,
  Package,
  Pencil,
  Plus,
  Store,
  Users,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

const buttonFocus = "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900";
const primaryButton = `${buttonFocus} rounded-xl bg-brand-primary font-extrabold text-green-950 hover:bg-green-400`;

function SubScreenHeader({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <header className="h-[54px] shrink-0 bg-brand-primary px-2.5 flex items-center justify-between gap-1 @min-[260px]:h-16 @min-[260px]:px-4">
      <button type="button" onClick={onBack} className={`${buttonFocus} flex min-h-11 shrink-0 items-center gap-1.5 rounded-md text-[10px] font-extrabold text-green-950 @min-[260px]:text-sm`}>
        <span className="w-5 h-5 rounded-md bg-brand-accent flex items-center justify-center text-white @min-[260px]:h-7 @min-[260px]:w-7">
          <ArrowLeft aria-hidden="true" className="w-3 h-3 stroke-[2.8] @min-[260px]:h-4 @min-[260px]:w-4" />
        </span>
        Kembali
      </button>
      <h2 className="text-[10px] font-bold text-green-950 bg-white/55 px-2 py-1 rounded-full @min-[260px]:text-sm">
        {title}
      </h2>
    </header>
  );
}

export function Screen1Login({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="w-full h-full min-h-[390px] bg-[#F8FAF9] relative flex flex-col items-center px-3.5 pt-8 @min-[260px]:min-h-0 @min-[260px]:px-6 @min-[260px]:pt-[clamp(2rem,8dvh,5rem)] @min-[260px]:pb-6">
      {/* Dekorasi Bar Wireframe Atas */}
      <div aria-hidden="true" className="w-14 h-1.5 rounded-full bg-brand-neutral/40 mb-5 @min-[260px]:hidden" />

      {/* Emblem Ikon Utama */}
      <div className="w-[68px] h-[68px] shrink-0 rounded-full bg-brand-primary-soft flex items-center justify-center mb-4 @min-[260px]:size-24 @min-[260px]:rounded-[28px]">
        <div className="w-[48px] h-[48px] rounded-full bg-brand-primary flex items-center justify-center text-green-950 @min-[260px]:size-16 @min-[260px]:rounded-2xl">
          <Store aria-hidden="true" className="w-5 h-5 stroke-[2.2] @min-[260px]:size-7" />
        </div>
      </div>

      {/* Kartu Judul Aplikasi */}
      <div className="w-full bg-white rounded-xl border border-neutral-200 p-3 text-center @min-[260px]:border-0 @min-[260px]:bg-transparent @min-[260px]:px-0">
        <p className="text-[9px] font-bold uppercase tracking-wider text-neutral-600 mb-1 @min-[260px]:mb-2 @min-[260px]:text-sm @min-[260px]:text-green-900">
          Halaman Masuk
        </p>
        <h2 className="text-[12.5px] font-extrabold leading-snug text-neutral-900 @min-[260px]:mx-auto @min-[260px]:max-w-[15ch] @min-[260px]:text-3xl @min-[260px]:leading-tight @min-[260px]:tracking-tight">
          Simpel Kelola
        </h2>
        <div aria-hidden="true" className="mt-2.5 flex flex-col items-center gap-1.5 @min-[260px]:hidden">
          <div className="w-4/5 h-1.5 rounded-full bg-brand-neutral/35" />
          <div className="w-3/5 h-1.5 rounded-full bg-brand-neutral/25" />
        </div>
        <p className="mt-2 hidden text-sm text-neutral-700 @min-[260px]:block">Coba alur prototipe tanpa akun.</p>
      </div>

      {/* Placeholder Wireframe Input */}
      <div aria-hidden="true" className="w-full mt-3.5 space-y-2 @min-[260px]:hidden">
        <div className="h-6 rounded-lg bg-white border border-neutral-200 px-2.5 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-brand-neutral/60" />
          <div className="w-20 h-1.5 rounded-full bg-brand-neutral/35" />
        </div>
      </div>

      {/* Tombol Masuk Warna Primary (top 330, height 38 -> tengah y = 102 + 349 = 451) */}
      <button type="button" onClick={onEnter} className={`${primaryButton} absolute left-[14px] right-[14px] top-[327px] h-11 text-xs tracking-wide shadow-xs @min-[260px]:static @min-[260px]:mt-auto @min-[260px]:h-13 @min-[260px]:w-full @min-[260px]:shrink-0 @min-[260px]:text-base`}>
        Masuk
      </button>
    </div>
  );
}

export const managementSections = [
  {
    id: "products", title: "Kelola Produk", noun: "Produk", detail: "Harga", example: "Rp 85.000",
    icon: Package, iconColor: "bg-brand-primary-soft text-green-900",
    items: [
      ["Produk 1 • Kopi Gayo", "Rp 85.000"],
      ["Produk 2 • Susu Oat", "Rp 46.000"],
      ["Produk 3 • Matcha", "Rp 125.000"],
    ],
  },
  {
    id: "stores", title: "Kelola Toko", noun: "Toko", detail: "Lokasi dan status", example: "Pusat • Buka",
    icon: Store, iconColor: "bg-brand-secondary-soft text-amber-900",
    items: [
      ["Toko 1 • Sudirman", "Pusat • Buka"],
      ["Toko 2 • Kemang", "Selatan • Buka"],
      ["Toko 3 • Braga", "Bandung • Tutup"],
    ],
  },
  {
    id: "employees", title: "Kelola Pegawai", noun: "Pegawai", detail: "Jabatan", example: "Kepala Toko",
    icon: Users, iconColor: "bg-neutral-100 text-neutral-700",
    items: [
      ["Pegawai 1 • Nadia", "Kepala Toko"],
      ["Pegawai 2 • Rizky", "Kasir & Stok"],
      ["Pegawai 3 • Dimas", "Staf Produk"],
    ],
  },
] as const;

type ManagementSection = (typeof managementSections)[number];
type Item = { id: number; name: string; detail: string };

export function Screen2Home({ onBack, onNavigate }: { onBack: () => void; onNavigate: (id: ManagementSection["id"]) => void }) {
  return (
    <div className="w-full h-full bg-[#F8FAF9] flex flex-col">
      <SubScreenHeader title="Selamat Datang" onBack={onBack} />
      <nav aria-label="Menu pengelolaan" className="flex flex-col gap-3.5 px-3 pt-4 pb-6 @min-[260px]:p-5">
        <p className="hidden text-sm font-bold text-neutral-700 @min-[260px]:block">Menu pengelolaan</p>
        {managementSections.map(({ id, title, icon: Icon, iconColor }) => (
          <button key={id} type="button" onClick={() => onNavigate(id)} className={`${buttonFocus} group h-[88px] bg-white rounded-xl border border-neutral-200 p-2.5 flex flex-col justify-between shadow-2xs @min-[260px]:h-auto @min-[260px]:min-h-20 @min-[260px]:flex-row @min-[260px]:items-center @min-[260px]:gap-3 @min-[260px]:p-3`}>
            <span aria-hidden="true" className="flex w-full items-center gap-2 @min-[260px]:w-auto">
              <span className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 @min-[260px]:h-10 @min-[260px]:w-10 ${iconColor}`}>
                <Icon className="w-4 h-4 @min-[260px]:h-5 @min-[260px]:w-5" />
              </span>
              <span className="flex flex-col gap-1 @min-[260px]:hidden">
                <span className="w-16 h-1.5 rounded-full bg-brand-neutral/40" />
                <span className="w-22 h-1.5 rounded-full bg-brand-neutral/25" />
              </span>
            </span>
            <span className="w-full h-7 rounded-lg bg-brand-primary text-green-950 text-[10px] font-extrabold flex items-center justify-center group-hover:bg-green-400 @min-[260px]:h-11 @min-[260px]:flex-1 @min-[260px]:justify-start @min-[260px]:bg-transparent @min-[260px]:text-base @min-[260px]:text-neutral-900 @min-[260px]:group-hover:bg-transparent">
              {title}
            </span>
            <ChevronRight aria-hidden="true" className="hidden size-5 shrink-0 text-green-900 @min-[260px]:block" />
          </button>
        ))}
      </nav>
    </div>
  );
}

export function ManagementScreen({ section, onBack }: { section: ManagementSection; onBack: () => void }) {
  const [items, setItems] = useState<Item[]>(() => section.items.map(([name, detail], id) => ({ id, name, detail })));
  const [editor, setEditor] = useState<{ item?: Item } | null>(null);
  const [notice, setNotice] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const addedRef = useRef<number | null>(null);
  const itemId = (id: number) => `${section.id}-item-${id}`;

  useEffect(() => {
    if (editor && !dialogRef.current?.open) dialogRef.current?.showModal();
  }, [editor]);

  useEffect(() => {
    if (addedRef.current === null) return;
    document.getElementById(itemId(addedRef.current))?.scrollIntoView({ block: "nearest" });
    addedRef.current = null;
  }, [items, section.id]);

  function openEditor(trigger: HTMLButtonElement, item?: Item) {
    triggerRef.current = trigger;
    setNotice("");
    setEditor({ item });
  }

  function saveItem(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const nameInput = form.elements.namedItem("name") as HTMLInputElement;
    const detailInput = form.elements.namedItem("detail") as HTMLInputElement;
    for (const input of [nameInput, detailInput]) {
      if (!input.value.trim()) {
        input.setCustomValidity("Isi kolom ini sebelum menyimpan.");
        input.reportValidity();
        return;
      }
    }
    const name = nameInput.value.trim();
    const detail = detailInput.value.trim();
    const previous = editor?.item;
    if (previous) {
      setItems((current) => current.map((item) => item.id === previous.id ? { ...item, name, detail } : item));
    } else {
      const id = items.length;
      addedRef.current = id;
      setItems((current) => [...current, { id, name, detail }]);
    }
    setNotice(previous ? `${section.noun} diperbarui.` : `${section.noun} ditambahkan.`);
    dialogRef.current?.close();
  }

  return (
    <div className="w-full h-full min-h-[390px] bg-[#F8FAF9] flex flex-col @min-[260px]:min-h-0">
      <SubScreenHeader title={section.title} onBack={onBack} />
      <div className="min-h-0 flex-1 p-2.5 flex flex-col gap-2 @min-[260px]:gap-3 @min-[260px]:p-4">
        <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto px-0.5 py-1">
          {items.map((item) => (
            <li id={itemId(item.id)} key={item.id} className="bg-white rounded-xl border border-neutral-200 px-2 py-1.5 flex items-center justify-between gap-1.5 shadow-2xs @min-[260px]:p-3">
              <div className="min-w-0 break-words">
                <p className="text-[10px] font-bold text-neutral-900 @min-[260px]:text-sm">{item.name}</p>
                <p className="text-[10px] font-semibold text-green-900 mt-0.5 @min-[260px]:text-sm">{item.detail}</p>
              </div>
              <button type="button" onClick={(event) => openEditor(event.currentTarget, item)} aria-label={`Edit ${item.name}`} className={`${buttonFocus} shrink-0 min-h-11 min-w-11 inline-flex items-center justify-center gap-1 bg-brand-secondary hover:bg-yellow-300 px-1.5 rounded-md text-[10px] font-bold text-neutral-900 @min-[260px]:px-3 @min-[260px]:text-sm`}>
                <Pencil aria-hidden="true" className="w-2.5 h-2.5 @min-[260px]:h-3.5 @min-[260px]:w-3.5" />
                Edit
              </button>
            </li>
          ))}
        </ul>
        <p role="status" className={notice ? "text-xs font-bold text-green-900 @min-[260px]:text-sm" : "sr-only"}>{notice}</p>
        <button type="button" onClick={(event) => openEditor(event.currentTarget)} className={`${buttonFocus} min-h-11 rounded-xl border border-dashed border-green-700 bg-brand-primary-soft hover:bg-green-100 px-2 flex items-center justify-center gap-1.5 text-[10px] font-bold text-neutral-900 @min-[260px]:text-sm`}>
          <span className="w-5 h-5 rounded-md bg-brand-primary text-green-950 flex items-center justify-center">
            <Plus aria-hidden="true" className="w-3.5 h-3.5 stroke-[2.8]" />
          </span>
          Tambah {section.noun}
        </button>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={`${section.id}-editor-title`}
        aria-describedby={`${section.id}-editor-hint`}
        onClose={() => {
          setEditor(null);
          triggerRef.current?.focus({ preventScroll: true });
        }}
        className="fixed inset-0 m-auto max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-sm overflow-y-auto rounded-2xl border border-neutral-200 bg-white p-5 text-neutral-900 shadow-xl backdrop:bg-neutral-900/45"
      >
        {editor && (
          <form onSubmit={saveItem} className="flex flex-col gap-4">
            <div>
              <h3 id={`${section.id}-editor-title`} className="text-lg font-extrabold">{editor.item ? "Edit" : "Tambah"} {section.noun}</h3>
              <p id={`${section.id}-editor-hint`} className="mt-1 text-sm text-neutral-700">Perubahan hanya berlaku selama pratinjau ini terbuka.</p>
            </div>
            <label className="flex flex-col gap-1.5 text-sm font-bold">
              Nama {section.noun.toLowerCase()}
              <input name="name" autoFocus required maxLength={80} defaultValue={editor.item?.name} onChange={(event) => event.currentTarget.setCustomValidity("")} className="min-h-11 rounded-lg border border-neutral-500 px-3 text-base font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800" />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-bold">
              {section.detail}
              <input name="detail" required maxLength={70} defaultValue={editor.item?.detail} placeholder={section.example} onChange={(event) => event.currentTarget.setCustomValidity("")} className="min-h-11 rounded-lg border border-neutral-500 px-3 text-base font-normal placeholder:text-neutral-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-800" />
            </label>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => dialogRef.current?.close()} className={`${buttonFocus} min-h-11 rounded-xl border border-neutral-300 px-4 text-sm font-bold hover:bg-neutral-100`}>Batal</button>
              <button type="submit" className={`${primaryButton} min-h-11 px-4 text-sm`}>Simpan</button>
            </div>
          </form>
        )}
      </dialog>
    </div>
  );
}
