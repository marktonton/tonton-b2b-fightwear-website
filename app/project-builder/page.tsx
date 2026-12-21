import { withPageSocialMetadata } from '../../lib/page-metadata';
import { serializeStructuredData } from '../../lib/structured-data';
import PlanningLinks from '../../components/PlanningLinks';
import type { Metadata } from 'next';
import ProjectBuilderForm from './ProjectBuilderForm';

const SITE_URL = 'https://www.tontongear.com';
export const metadata: Metadata = withPageSocialMetadata({ title: { absolute: 'Custom Fightwear Project Builder | TONTON Sportswear' }, description: 'Build a structured custom fightwear specification with product, quantity, construction, artwork, size and performance requirements.', alternates: { canonical: `${SITE_URL}/project-builder` } });

export default function ProjectBuilderPage() {
  const schema = { '@context': 'https://schema.org', '@type': 'WebPage', name: 'Custom Fightwear Project Builder', url: `${SITE_URL}/project-builder`, dateModified: '2026-12-21', description: 'A guided specification and briefing tool for custom fightwear projects.' };
  return <div className="project-builder-page"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData(schema) }} /><header><p>TONTON FACTORY · OEM / ODM</p><h1>Request a custom fightwear quote</h1><p>Choose a product and quantity, then add your contact details. A sketch or logo is optional. We’ll review your request for sampling and bulk production.</p></header><ProjectBuilderForm /><section className="answer-evidence" aria-labelledby="brief-next-steps"><div className="answer-evidence-answer"><p>BEFORE YOU SEND</p><h2 id="brief-next-steps">What to include</h2><p>Start with the product, estimated quantity, intended use and contact details. Add your size range, delivery country and target date when known. A logo or reference file is optional; finished production artwork is not required to start.</p></div><div className="answer-evidence-review"><p>AFTER YOUR REQUEST</p><h3>How we review your order</h3><p>We review the brief and clarify the material, construction, artwork and sample requirements before confirming a project-specific quotation and schedule. After a successful online submission, keep the reference shown on this page for follow-up.</p><p>Using WhatsApp or email instead? Your written brief is prefilled, but attach any reference file separately in that conversation.</p></div></section><PlanningLinks /></div>;
}
