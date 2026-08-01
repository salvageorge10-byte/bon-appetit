import {
  Beef,
  Sandwich,
  Pizza,
  Flame,
  IceCreamBowl,
  CupSoda,
  ChefHat,
  type LucideIcon,
} from "lucide-react";

export type MenuItem = {
  name: string;
  price?: number;
  priceFrom?: number;
  priceTo?: number;
  description?: string;
  options?: string[];
  badge?: string;
};

export type MenuSubsection = {
  title?: string;
  note?: string;
  items: MenuItem[];
};

export type MenuGroup = {
  id: string;
  category: string;
  icon: LucideIcon;
  tagline?: string;
  subtitle?: string;
  subsections: MenuSubsection[];
};

export const MENU_ITEMS: MenuGroup[] = [
  {
    id: "hamburguesas",
    category: "Hamburguesas Gourmet",
    icon: Beef,
    subtitle: "Todas incluyen papas fritas.",
    subsections: [
      {
        items: [
          {
            name: "Cheeseburger Simple + Papas",
            price: 13000,
            description: "Medallón de carne 100% vacuna y doble queso cheddar.",
          },
          {
            name: "Cheeseburger Doble + Papas",
            price: 15000,
            description: "Doble medallón de carne y cuádruple queso cheddar.",
          },
          {
            name: "Bacon Cheeseburger + Papas",
            price: 15000,
            description: "Medallón de carne, queso cheddar y panceta crocante.",
            badge: "Más vendido",
          },
          {
            name: "Crispy Chicken Burger + Papas",
            price: 14000,
            description: "Pechuga rebozada crocante, lechuga y mayonesa de verdeo.",
          },
          {
            name: "Cuarto de Libra / Patty Melt + Papas",
            price: 16000,
            description: "Cheddar, cebolla picada o caramelizada, kétchup y mostaza.",
          },
          {
            name: "Clásica Bon Appétit + Papas",
            price: 16000,
            description:
              "Medallón, cheddar, huevo a la chapa, panceta y cebolla caramelizada.",
            badge: "Especialidad de la casa",
          },
          {
            name: "Guacamole & Crispy Burger + Papas",
            price: 18000,
            description: "Medallón, guacamole casero, queso tybo y nachos crocantes.",
          },
          {
            name: "Grand Tasty + Papas",
            price: 18000,
            description: "Medallón, cheddar, lechuga, tomate, pepinillos y salsa tasty.",
          },
        ],
      },
    ],
  },
  {
    id: "sandwiches",
    category: "Sándwiches, Lomitos y Milanesas",
    icon: Sandwich,
    subtitle: "Todas incluyen papas fritas.",
    subsections: [
      {
        items: [
          {
            name: "Milanesa Clásica en Sándwich + Papas",
            price: 15000,
            description: "Carne o pollo, lechuga, tomate y mayonesa.",
          },
          {
            name: "Lomito Clásico + Papas",
            price: 15000,
            description: "Lomo tierno, jamón, queso, lechuga y tomate.",
          },
          {
            name: "Milanesa Completa + Papas",
            price: 16000,
            description: "Carne o pollo, jamón, queso, huevo frito, lechuga y tomate.",
            badge: "Recomendado",
          },
          {
            name: "Milanesa Tucumana + Papas",
            price: 16000,
            description: "Torre de milanesas, queso tybo y chimichurri casero.",
          },
          {
            name: "Lomito Americano + Papas",
            price: 17000,
            description: "Lomo tierno, cheddar, panceta, huevo frito y salsa barbacoa.",
          },
        ],
      },
    ],
  },
  {
    id: "pizzas",
    category: "Pizzas Artesanales",
    icon: Pizza,
    subsections: [
      {
        items: [
          {
            name: "Pizza Muzzarella Clásica",
            price: 32000,
            description: "Salsa de tomate, muzzarella y orégano.",
          },
          {
            name: "Fugazzeta con Queso",
            price: 34000,
            description: "Masa artesanal, abundante cebolla y muzzarella.",
          },
          {
            name: "Pizza Especial / Jamón y Morrones",
            price: 35000,
            description: "Muzzarella, jamón cocido, morrones y aceitunas.",
          },
          {
            name: "Pizza Napolitana",
            price: 37000,
            description: "Muzzarella, rodajas de tomate fresco, ajo y albahaca.",
          },
        ],
      },
    ],
  },
  {
    id: "entradas",
    category: "Entradas & Acompañamientos",
    icon: Flame,
    subsections: [
      {
        items: [
          { name: "Papas Fritas Clásicas", price: 9000 },
          { name: "Nuggets de Pollo", description: "10 unidades.", price: 10000 },
          { name: "Aros de Cebolla", description: "10 unidades.", price: 10000 },
          {
            name: "Bastones de Muzzarella",
            description: "10 unidades.",
            price: 10000,
          },
          {
            name: "Papas con Huevo Revuelto y Verdeo",
            price: 14000,
          },
          {
            name: "Papas Cheddar & Bacon",
            price: 17000,
            badge: "Para compartir",
          },
        ],
      },
    ],
  },
  {
    id: "postres",
    category: "Postres",
    icon: IceCreamBowl,
    subsections: [
      {
        items: [
          {
            name: "Flan Casero",
            description: "Con dulce de leche o crema.",
            price: 4500,
          },
          { name: "Chocotorta Individual", price: 5200 },
          { name: "Tiramisú Tradicional", price: 5500 },
          {
            name: "Tarta de Manzana",
            description: "Con bocha de helado.",
            price: 6000,
          },
        ],
      },
    ],
  },
  {
    id: "bebidas",
    category: "Bebidas",
    icon: CupSoda,
    subsections: [
      {
        items: [
          { name: "Agua Mineral / Con Gas (500 ml)", price: 2500 },
          { name: "Gaseosa Línea Coca-Cola (500 ml)", price: 3000 },
          { name: "Cerveza Tirada / Lata (500 ml)", price: 4500 },
          { name: "Gaseosa Línea Coca-Cola (1.5 L)", price: 5500 },
          { name: "Cerveza Artesanal (Pinta)", price: 5500 },
        ],
      },
    ],
  },
  {
    id: "pastas",
    category: "Fábrica de Pastas & Salsas",
    icon: ChefHat,
    tagline: "Para llevar y cocinar en casa",
    subsections: [
      {
        title: "Pastas Frescas",
        items: [
          {
            name: "Sorrentinos Caseros",
            description: "Caja x 14 a 16 unidades.",
            price: 11500,
            options: [
              "Jamón y Muzzarella",
              "Caprese",
              "Calabaza",
              "Berenjena Asada y Panceta",
              "Higos y Roquefort",
              "Hongos y Espinaca",
            ],
          },
          {
            name: "Ravioles Caseros",
            description: "Caja x 24 unidades.",
            price: 13000,
            options: ["Jamón y Queso", "Verdura y Ricota", "Pollo y Verdura"],
          },
          {
            name: "Canelones / Lasagñas",
            description:
              "Por porción — jamón, queso y ricota, o espinaca y pollo con salsa blanca.",
            price: 9500,
          },
        ],
      },
      {
        title: "Salsas Caseras Embotelladas",
        note: "Pote de 500 ml",
        items: [
          { name: "Salsa Fileto", price: 5200 },
          { name: "Salsa Rosa", price: 6900 },
          { name: "Salsa Cuatro Quesos", price: 7800 },
          { name: "Salsa Bolognesa", price: 8200 },
          { name: "Salsa de Hongos", price: 8300 },
        ],
      },
    ],
  },
];

export const formatPrice = (item: MenuItem) => {
  if (item.priceFrom != null && item.priceTo != null) {
    return `$${item.priceFrom.toLocaleString("es-AR")} – $${item.priceTo.toLocaleString("es-AR")}`;
  }
  if (item.price != null) {
    return `$${item.price.toLocaleString("es-AR")}`;
  }
  return "";
};
