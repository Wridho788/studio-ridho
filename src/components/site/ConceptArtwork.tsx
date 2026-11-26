import type { WebsiteConcept } from "@/content/website-concepts";

type MockBlock = { label: string; meta: string };

const mockBySlug: Record<
  string,
  { business: string; nav: string[]; heading: string; blocks: MockBlock[] }
> = {
  "restaurant-cafe": {
    business: "Warung Kopi",
    nav: ["Menu", "Suasana", "Lokasi"],
    heading: "Menu hari ini",
    blocks: [
      { label: "Menu & harga", meta: "Makanan, minuman, minimum order" },
      { label: "Galeri suasana", meta: "Foto ruang dan hidangan" },
      { label: "Lokasi & jam buka", meta: "Alamat, peta, jam operasional" },
    ],
  },
  "beauty-personal-care": {
    business: "Klinik Treatment",
    nav: ["Treatment", "Harga", "Booking"],
    heading: "Pilihan treatment",
    blocks: [
      { label: "Daftar treatment", meta: "Durasi, manfaat, kategori" },
      { label: "Harga & durasi", meta: "Rincian biaya per layanan" },
      { label: "Booking via WhatsApp", meta: "Pilih jadwal, konfirmasi manual" },
    ],
  },
  "automotive-services": {
    business: "Bengkel Motor",
    nav: ["Servis", "Teknisi", "Lokasi"],
    heading: "Layanan bengkel",
    blocks: [
      { label: "Daftar servis", meta: "Perawatan, perbaikan, ganti oli" },
      { label: "Penjelasan & harga indikatif", meta: "Estimasi waktu pengerjaan" },
      { label: "Lokasi & jam buka", meta: "Alamat workshop, jam operasional" },
    ],
  },
};

/**
 * Structural diagram of a concept site.
 *
 * It renders the information architecture as a wireframe rather than a photo,
 * because the point of a concept is the structure of the information - not a
 * photograph of a business that does not exist.
 */
export default function ConceptArtwork({ concept }: { concept: WebsiteConcept }) {
  const mock = mockBySlug[concept.slug] ?? mockBySlug["restaurant-cafe"];

  return (
    <div className="overflow-hidden bg-void">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="mono-label text-[10px] text-paper-faint">struktur halaman</span>
        <span className="mono-label rounded-full border border-accent/40 px-2.5 py-1 text-[9px] text-accent">
          {concept.label}
        </span>
      </div>

      <div className="p-4 md:p-5">
        <div className="overflow-hidden rounded-[10px] border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <span className="font-display text-[13px] font-semibold text-paper">
              {mock.business}
            </span>
            <span className="hidden gap-3 sm:flex">
              {mock.nav.map((item) => (
                <span key={item} className="mono-label text-[9px] text-paper-faint">
                  {item}
                </span>
              ))}
            </span>
          </div>

          <div className="px-4 py-5">
            <p className="font-display text-[19px] font-semibold leading-tight tracking-tight text-paper md:text-[22px]">
              {mock.heading}
            </p>
            <span className="mt-4 inline-flex items-center rounded-[6px] bg-accent px-3 py-1.5 text-[11px] font-medium text-void">
              Hubungi bisnis
            </span>
          </div>

          <div className="border-t border-line">
            {mock.blocks.map((block) => (
              <div
                key={block.label}
                className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 last:border-b-0"
              >
                <span className="text-[12.5px] font-medium text-paper">{block.label}</span>
                <span className="truncate text-[11px] text-paper-faint">{block.meta}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
