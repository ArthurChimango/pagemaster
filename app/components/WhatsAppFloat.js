'use client';

import SolarIcon from './SolarIcon';
import { WHATSAPP_URL } from '../lib/siteData';

export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="pm-wa-float"
      aria-label="Falar no WhatsApp com a PageMaster"
    >
      <SolarIcon name="chat-round-dots-linear" size={19} />
      <span>WhatsApp</span>
      <SolarIcon name="arrow-right-up-linear" size={15} />
    </a>
  );
}
