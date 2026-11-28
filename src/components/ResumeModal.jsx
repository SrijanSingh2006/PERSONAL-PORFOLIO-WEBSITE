import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, X } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event) => { if (event.key === "Escape") onClose(); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => { document.body.style.overflow = "auto"; window.removeEventListener("keydown", closeOnEscape); };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="resume-viewer-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={`${PROFILE.resumeLabel} résumé preview`}>
          <motion.div initial={{ opacity: 0, y: 16, scale: .99 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: .22 }} onClick={(event) => event.stopPropagation()} className="resume-viewer">
            <div className="resume-viewer-bar">
              <div><span className="resume-viewer-mark">SS</span><span><strong>{PROFILE.name}</strong><small>Résumé · {PROFILE.resumeLabel}</small></span></div>
              <div className="resume-viewer-actions">
                <a href={PROFILE.resumePdfUrl} target="_blank" rel="noreferrer"><ExternalLink size={15} /><span>Open separately</span></a>
                <a href={PROFILE.resumePdfUrl} download={PROFILE.resumeFileName}><Download size={15} /><span>Download PDF</span></a>
                <button onClick={onClose} aria-label="Close résumé preview"><X size={19} /></button>
              </div>
            </div>
            <div className="resume-page-stack">
              {PROFILE.resumePreviewUrls.map((url, index) => (
                <img key={url} src={url} alt={`${PROFILE.resumeLabel} résumé, page ${index + 1} of ${PROFILE.resumePreviewUrls.length}`} />
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
