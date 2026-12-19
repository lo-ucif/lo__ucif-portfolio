export const PHONE_NUMBER = "0780280208";
export const WHATSAPP_PHONE_NUMBER = "213780280208";
export const PHONE_CALL_URL = `tel:+${WHATSAPP_PHONE_NUMBER}`;

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hello Ahmed! 👋 I visited your portfolio and I'm interested in connecting with you regarding a potential project, collaboration, or job opportunity.";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_DEFAULT_MESSAGE
)}`;
