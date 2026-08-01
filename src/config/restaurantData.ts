export const RESTAURANT_DATA = {
  name: "Bon Appétit",
  tagline: "Sabores auténticos en un ambiente único",
  phone: "+54 221 437-3421",
  whatsappNumber: "542214373421",
  address: "Calle 133 N° 4220, Gonnet, Provincia de Buenos Aires",
  hours: {
    weekdays: "Lunes a Sábado: 09:00 - 13:00 hs | 17:00 - 21:00 hs",
    sunday: "Domingos: 08:00 - 13:00 hs",
  },
  social: {
    instagram: "https://instagram.com/bonappetit",
  },
} as const;

export const WHATSAPP_MESSAGE =
  "Hola! Quisiera hacer una reserva en Bon Appétit.";

export const whatsappLink = (message: string = WHATSAPP_MESSAGE) =>
  `https://wa.me/${RESTAURANT_DATA.whatsappNumber}?text=${encodeURIComponent(message)}`;
