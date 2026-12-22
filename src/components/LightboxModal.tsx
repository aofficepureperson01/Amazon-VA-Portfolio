import React, {useEffect} from 'react';
import {Image as ImageIcon, X} from 'lucide-react';
import type {GallerySlot} from '../data/portfolioContent';

interface LightboxModalProps {
  item: GallerySlot | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({item, onClose}) => {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-[#f9f7f3] text-[#202020] rounded-[20px] max-w-[820px] w-full overflow-hidden shadow-2xl border border-[#202020]/12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-[#202020]/12">
          <div>
            <p className="text-xs font-mono-tech font-semibold uppercase tracking-wider text-[#ea2804]">
              {item.category} · {item.step} · {item.ratio}
            </p>
            <h3 className="font-display font-bold text-xl text-[#202020] mt-0.5">{item.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail view"
            className="w-10 h-10 rounded-full border border-[#202020]/20 hover:bg-[#f4a8a0]/40 text-[#202020] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.title}
              referrerPolicy="no-referrer"
              className="w-full max-h-[62vh] object-contain rounded-[14px] bg-[#ffffff] border border-[#202020]/10 p-2"
            />
          ) : (
            <div className="w-full aspect-[16/10] rounded-[14px] bg-[#f3f0e8] border border-[#202020]/12 flex flex-col items-center justify-center text-center p-6 gap-3">
              <div className="w-12 h-12 rounded-full bg-[#f9f7f3] flex items-center justify-center text-[#202020]">
                <ImageIcon className="w-5 h-5" />
              </div>
              <p className="font-display font-semibold text-lg text-[#202020]">
                Slot Reserved ({item.step})
              </p>
              <p className="text-sm text-[#3a3a3a] max-w-[44ch]">
                Upload the real PURE PERSON asset to display it in this high-resolution viewer.
              </p>
            </div>
          )}

          <p className="text-sm text-[#3a3a3a] leading-relaxed mt-5">{item.caption}</p>
        </div>
      </div>
    </div>
  );
};
