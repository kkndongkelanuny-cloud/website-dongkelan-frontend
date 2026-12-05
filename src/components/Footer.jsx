import { MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dongkelan-green text-white rounded-t-[15px] mt-12">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-6 pb-5">
        <h2 className="text-center text-base sm:text-xl font-extrabold mb-5 tracking-tight">
          Hubungi Kami
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 max-w-3xl mx-auto text-xs sm:text-sm text-white/95 font-medium">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Padukuhan Dongkelan, Kalurahan Sidorejo, Kapanewon Godean, Kabupaten Sleman, Daerah
              Istimewa Yogyakarta 55264.
            </p>
          </div>
          <div className="flex items-start sm:justify-end gap-2.5">
            <Phone className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 mt-0.5" />
            <p>+6285-123-456-789</p>
          </div>
        </div>

        <p className="mt-7 text-center text-[11px] sm:text-xs font-bold text-white/95">
          Developed by KKNM UNY 2026
        </p>
      </div>
    </footer>
  );
}
