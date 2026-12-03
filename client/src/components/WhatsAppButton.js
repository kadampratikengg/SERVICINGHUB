import React from 'react';
import { getContactDetails } from '../utils/contactStore';

const WhatsAppButton = () => {
  const { whatsappNumber } = getContactDetails();
  const rawNumber = whatsappNumber || process.env.REACT_APP_WHATSAPP_NUMBER || '+919404360234';
  const digits = rawNumber.replace(/\D/g, '');
  const formatted = digits.length === 10 ? `91${digits}` : digits;
  const whatsappUrl = `https://wa.me/${formatted}`;

  return (
    <a
      href={whatsappUrl}
      target='_blank'
      rel='noopener noreferrer'
      className='whatsapp-float-btn'
      aria-label='Chat with us on WhatsApp'
    >
      <i className='bi bi-whatsapp'></i>
      <span className='whatsapp-tooltip'>Chat on WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;
