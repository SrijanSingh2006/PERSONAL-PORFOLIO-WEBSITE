import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download, Eye, FileText } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function ResumeSection({ onOpenResume }) {
  return (
    <section id="resume" className="resume-editorial">
      <div className="section-shell resume-layout">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="resume-intro">
          <p className="eyebrow"><span>04</span> RÉSUMÉ</p>
          <h2>{PROFILE.resumeLabel}<br /><em>résumé.</em></h2>
          <p>Education, internships, and selected projects in application development, backend services, and applied AI.</p>
          <div className="resume-actions">
            <a className="resume-download" href={PROFILE.resumePdfUrl} target="_blank" rel="noreferrer"><Download size={16} /> Open résumé PDF <ArrowUpRight size={14} /></a>
            <button className="resume-preview-link" onClick={onOpenResume}><Eye size={16} /> Preview résumé</button>
          </div>
          <span className="resume-file-note"><FileText size={13} /> {PROFILE.resumeFileName}</span>
        </motion.div>

        <motion.button initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} onClick={onOpenResume} className="resume-paper" aria-label="Open résumé preview">
          <div className="paper-header"><span>SS<span className="paper-dot">.</span></span><span>COMPUTER SCIENCE · 2023—27</span></div>
          <div className="paper-title"><h3>{PROFILE.name}</h3><p>{PROFILE.resumeLabel}</p></div>
          <div className="paper-rule" />
          <div className="paper-focus"><span>FOCUS</span><p>Web &amp; mobile <i>·</i> Backend systems <i>·</i> Data &amp; ML</p></div>
          <div className="paper-columns">
            <div><span>EXPERIENCE</span><strong>CodeAlpha</strong><small>Machine Learning Intern</small><strong>Prodigy Infotech</strong><small>Developer Intern</small><strong>Sukh Sagar Industries</strong><small>Web &amp; Data Support Intern</small></div>
            <div><span>SELECTED WORK</span><strong>FORGEAI STUDIO</strong><small>Agent building &amp; evaluation</small><strong>THREADIQ</strong><small>Commerce tooling</small><strong>TRIPMACHA</strong><small>Web &amp; mobile trip planning</small></div>
          </div>
          <div className="paper-footer"><span>PYTHON · TYPESCRIPT · REACT · FASTAPI</span><span>9.14 / 10 <ArrowDownRight size={13} /></span></div>
        </motion.button>
      </div>
    </section>
  );
}
