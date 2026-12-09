import React from 'react';
import { useApp } from '../../context/AppContext';
import { ME } from '../../data/portfolioData';
import { SectionLabel } from '../layout/SectionLabel';

export function Contact() {
  const { t } = useApp();
  return (
    <section id="contact" className="contact-section">
      <SectionLabel label={t("section_contact")} />
      <h2>{t("section_contact_heading")}</h2>
      <a className="cv-cta" href={ME.ghUrl}>
        {t("contact_github")}
        <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
