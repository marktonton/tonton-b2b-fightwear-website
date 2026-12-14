'use client';
import {usePathname} from "next/navigation";
import { useEffect, useState } from 'react';
import ContactIcon from './ContactIcon';
import { CONTACT_DETAILS as contact } from '../lib/contact-details';
export default function FloatingContact() {
  const [brief, setBrief] = useState('/project-builder?source=floating-contact');
  const pathname = usePathname();
  useEffect(() => {
      const params = new URLSearchParams({source:'floating-contact'});
      if (/^\/(products|customization|blog)\//.test(location.pathname)) {
        const link = document.querySelector<HTMLAnchorElement>('main a[href*="/project-builder?"][href*="product="]');
        if (link) {
          const query = new URL(link.href).searchParams;
          params.set('product', query.get('product')!);
          params.set('reference', query.get('reference') || location.pathname.split('/').pop()!);
        }
      }
      setBrief('/project-builder?' + params);
  }, [pathname]);
  const toggleContact = () => {
    setOpen(!open);
  };
  const [open, setOpen] = useState(false);
  return <aside className={`contact-dock${open ? ' is-open' : ''}`} aria-label="Quick contact" onKeyDown={event => { if (event.key === 'Escape') setOpen(false); }}>
    <button className="contact-dock-toggle" type="button" aria-expanded={open} aria-controls="tonton-contact-options" onClick={toggleContact}><ContactIcon kind={open ? 'close' : 'contact'}/><span>{open ? 'Close' : 'Contact'}</span></button>
    <div className="contact-dock-options" id="tonton-contact-options"><p className="contact-dock-heading">CONTACT</p>
      <a className="contact-dock-whatsapp" href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chat with TONTON on WhatsApp"><ContactIcon kind="whatsapp"/><span>WhatsApp</span></a>
      <a className="contact-dock-email" href={contact.emailHref} aria-label={`Email TONTON at ${contact.email}`}><ContactIcon kind="email"/><span>Email</span></a>
      <a className="contact-dock-phone" href={contact.phoneHref} aria-label={`Call TONTON at ${contact.phone}`}><ContactIcon kind="phone"/><span>Call</span></a>
      <a className="contact-dock-inquiry" href={brief} aria-label="Send TONTON your project inquiry"><ContactIcon kind="inquiry"/><span>Inquiry</span></a>
    </div>
  </aside>;
}
