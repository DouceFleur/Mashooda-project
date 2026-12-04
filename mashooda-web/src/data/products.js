// Catalogue — valeurs reprises des maquettes Figma.
// stock : nombre de pots restants ; null = en stock (pas de rupture proche).
export const products = [
  {
    slug: 'miel-de-mangrove',
    name: 'Miel de mangrove',
    weight: '500 g',
    sku: 'MSH-MG-500',
    price: 7500,
    stock: null,
    teinte: 'ambre',
  },
  {
    slug: 'miel-de-casamance',
    name: 'Miel de Casamance',
    weight: '500 g',
    sku: 'MSH-CZ-500',
    price: 8200,
    stock: 9,
    teinte: 'ambre',
  },
  {
    slug: 'miel-d-acacia',
    name: "Miel d'acacia",
    weight: '250 g',
    sku: 'MSH-AC-250',
    price: 5400,
    stock: null,
    teinte: 'ambre',
  },
  {
    slug: 'miel-de-baobab',
    name: 'Miel de baobab',
    weight: '250 g',
    sku: 'MSH-BA-250',
    price: 6500,
    stock: null,
    teinte: 'ambre',
  },
]

/** 7500 → « 7 500 FCFA » */
export function formatPrice(amount) {
  return `${amount.toLocaleString('fr-FR').replace(/\s/g, ' ')} FCFA`
}
