/**
 * WhatsApp integration
 */

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

export function getWhatsAppLink(
  message: string = 'Hi, I\'m interested in your services!'
): string {
  if (!whatsappNumber) {
    console.warn('WhatsApp number not configured');
    return '#';
  }

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
}

export function getWhatsAppButtonProps() {
  return {
    href: getWhatsAppLink(),
    target: '_blank',
    rel: 'noopener noreferrer',
  };
}
