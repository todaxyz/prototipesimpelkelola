import { useEffect, useRef, useState } from "react";
import ArtboardFrame from "./components/ArtboardFrame";
import {
  managementSections,
  ManagementScreen,
  Screen1Login,
  Screen2Home,
} from "./components/PrototypeScreens";

const CANVAS_WIDTH = 1350;
const CANVAS_HEIGHT = 590;

const pages = [
  { id: "login", title: "Masuk Aplikasi" },
  { id: "home", title: "Halaman Utama" },
  ...managementSections,
] as const;
type Page = (typeof pages)[number]["id"];

export default function App() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const focusOnNavigate = useRef(false);
  const [scale, setScale] = useState(1);
  const [compact, setCompact] = useState(() => window.matchMedia("(width < 1024px)").matches);
  const [showBoard, setShowBoard] = useState(false);
  const [route, setRoute] = useState<{ page: Page }>({ page: "login" });
  const isBoard = !compact && showBoard;
  const activeIndex = pages.findIndex(({ id }) => id === route.page);

  function navigate(page: Page) {
    focusOnNavigate.current = true;
    setRoute({ page });
  }

  useEffect(() => {
    const query = window.matchMedia("(width < 1024px)");
    const update = () => setCompact(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isBoard) return;
    const el = wrapperRef.current;
    if (!el) return;

    const updateScale = () => {
      const availableWidth = el.clientWidth;
      const nextScale = Math.min(1, availableWidth / CANVAS_WIDTH);
      setScale(nextScale);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [isBoard]);

  useEffect(() => {
    if (!focusOnNavigate.current) return;
    focusOnNavigate.current = false;
    document.getElementById(`page-${route.page}`)?.focus();
  }, [route]);

  return (
    <main lang="id" className="min-h-dvh w-full prototype-dot-grid flex flex-col items-center justify-center overflow-x-clip px-2 py-3 sm:px-4 sm:py-6">
      <h1 className="sr-only">Prototipe Simpel Kelola</h1>
      {!compact && (
        <div className={`flex w-full items-center justify-between gap-3 ${isBoard ? "max-w-[1350px] rounded-xl border border-neutral-200 bg-white px-4 py-2 shadow-2xs" : "order-last mt-3 max-w-[360px] px-1"}`}>
          <div className="min-w-0">
            <p className="text-sm font-bold text-neutral-900">{isBoard ? "Wireflow prototipe" : "Pratinjau mobile · 9:16"}</p>
            <p className="text-sm text-neutral-700">{activeIndex + 1}/{pages.length} · {pages[activeIndex].title}</p>
          </div>
          <button
            type="button"
            onClick={() => setShowBoard(!isBoard)}
            className="min-h-11 shrink-0 cursor-pointer rounded-lg border border-neutral-300 bg-white px-3 text-sm font-bold text-neutral-900 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
          >
            {isBoard ? "Mode mobile" : "Lihat wireflow"}
          </button>
        </div>
      )}
      <div
        ref={wrapperRef}
        className={isBoard ? "w-full max-w-[1350px] flex justify-center" : "w-full max-w-[360px]"}
        style={isBoard ? { height: Math.round(CANVAS_HEIGHT * scale) } : undefined}
      >
        <div
          style={isBoard ? {
            width: CANVAS_WIDTH,
            height: CANVAS_HEIGHT,
            transform: `scale(${scale})`,
            transformOrigin: "top center",
          } : undefined}
          className="relative shrink-0"
        >
          {/* Garis Konektor Alur Prototipe (SVG Presisi) */}
          {isBoard && <svg
            viewBox="0 0 1350 590"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none z-20"
          >
            {/* ====== ALUR KEMBALI (MERAH PUTUS-PUTUS) ====== */}
            {/* Kembali dari Halaman 2 (kiri atas) ke Halaman 1 */}
            <line
              x1="306"
              y1="129"
              x2="255"
              y2="129"
              stroke="#E43B2D"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <polygon points="246,129 256,124 256,134" fill="#E43B2D" />

            {/* Jalur Balik Atas dari Tombol Kembali Hal 3, 4, 5 menuju Hal 2 */}
            <path
              d="M 1116 100 L 1116 34 L 498 34 L 498 91"
              fill="none"
              stroke="#E43B2D"
              strokeWidth="2"
              strokeDasharray="5 4"
              strokeLinejoin="round"
            />
            <line
              x1="850"
              y1="100"
              x2="850"
              y2="34"
              stroke="#E43B2D"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <line
              x1="584"
              y1="100"
              x2="584"
              y2="34"
              stroke="#E43B2D"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <polygon points="498,100 493,90 503,90" fill="#E43B2D" />

            {/* ====== ALUR UTAMA MAJU (GARIS SIKU PROTOTIPE) ====== */}
            {/* 1) Halaman 1 (Tombol Masuk y=451) -> Halaman 2 */}
            <circle cx="246" cy="451" r="4" fill="#34C759" stroke="#18222F" strokeWidth="1.8" />
            <path
              d="M 250 451 L 276 451 L 276 297 L 297 297"
              fill="none"
              stroke="#18222F"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <polygon points="306,297 296,291.5 296,302.5" fill="#18222F" />

            {/* 2) Halaman 2 (Kelola Produk y=216) -> Halaman 3 */}
            <circle cx="512" cy="216" r="4" fill="#34C759" stroke="#18222F" strokeWidth="1.8" />
            <line
              x1="516"
              y1="216"
              x2="563"
              y2="216"
              stroke="#18222F"
              strokeWidth="2.5"
            />
            <polygon points="572,216 562,210.5 562,221.5" fill="#18222F" />

            {/* 3) Halaman 2 (Kelola Toko y=318) -> Halaman 4 */}
            <circle cx="512" cy="318" r="4" fill="#FFCC00" stroke="#18222F" strokeWidth="1.8" />
            <path
              d="M 516 318 L 544 318 L 544 528 L 808 528 L 808 297 L 829 297"
              fill="none"
              stroke="#18222F"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <polygon points="838,297 828,291.5 828,302.5" fill="#18222F" />

            {/* 4) Halaman 2 (Kelola Pegawai y=420) -> Halaman 5 */}
            <circle cx="512" cy="420" r="4" fill="#34C759" stroke="#18222F" strokeWidth="1.8" />
            <path
              d="M 516 420 L 528 420 L 528 562 L 1074 562 L 1074 297 L 1095 297"
              fill="none"
              stroke="#18222F"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <polygon points="1104,297 1094,291.5 1094,302.5" fill="#18222F" />
          </svg>}

          {/* ====== 5 ARTBOARD HALAMAN PROTOTIPE (TANPA BINGKAI HP) ====== */}
          {pages.map((page, index) => (
            <ArtboardFrame
              key={page.id}
              id={`page-${page.id}`}
              left={40 + index * 266}
              top={100}
              title={`Halaman ${index + 1} — ${page.title}`}
              active={route.page === page.id}
              board={isBoard}
            >
              {page.id === "login" ? (
                <Screen1Login onEnter={() => navigate("home")} />
              ) : page.id === "home" ? (
                <Screen2Home onBack={() => navigate("login")} onNavigate={navigate} />
              ) : (
                <ManagementScreen section={page} onBack={() => navigate("home")} />
              )}
            </ArtboardFrame>
          ))}
        </div>
      </div>
    </main>
  );
}
