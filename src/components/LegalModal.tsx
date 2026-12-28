import { X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ModalShell } from './ModalShell';

export type LegalDocType = 'privacy' | 'orderReturn' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ docType, onClose }: LegalModalProps) {
  const { t } = useLanguage();
  const doc = docType ? t.legal[docType] : null;

  return (
    <ModalShell open={Boolean(doc)} onClose={onClose} maxWidthClass="max-w-2xl">
      {doc && (
        <>
          <div className="flex items-center justify-between gap-4 border-b border-[#E5D3BC] pb-4">
            <h3 className="font-display text-2xl font-bold text-[#261710]">{doc.title}</h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close legal dialog"
              className="rounded-full border border-[#DFC9AE] bg-white p-2 text-[#4A3225] transition hover:bg-[#F3E7D8] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-5 space-y-5">
            {doc.sections.map((sec) => (
              <div key={sec.heading}>
                <h4 className="text-sm font-bold text-[#C2591B]">{sec.heading}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A3225]">{sec.body}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </ModalShell>
  );
}
