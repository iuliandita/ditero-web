import type { Locale } from './shared';

export const captures: Record<Locale, { title: string; text: string; shopping: string; habit: string }> = {
  en: { title: 'Shop together', text: 'Keep the household shopping list in one place.', shopping: 'A shopping list with items and a cart.', habit: 'A habit with a seven-day streak.' },
  de: { title: 'Gemeinsam einkaufen', text: 'Die Einkaufsliste für den Haushalt an einem Ort.', shopping: 'Eine Einkaufsliste mit Artikeln und Einkaufswagen.', habit: 'Eine Gewohnheit mit einer Serie von sieben Tagen.' },
  es: { title: 'Comprar en equipo', text: 'La lista de la compra del hogar en un solo lugar.', shopping: 'Una lista de la compra con artículos y carrito.', habit: 'Un hábito con una racha de siete días.' },
  fr: { title: 'Faire les courses ensemble', text: 'La liste de courses du foyer au même endroit.', shopping: 'Une liste de courses avec des articles et un panier.', habit: 'Une habitude avec une série de sept jours.' },
  ro: { title: 'Cumpărături împreună', text: 'Lista de cumpărături a casei într-un singur loc.', shopping: 'O listă de cumpărături cu produse și coș.', habit: 'Un obicei cu o serie de șapte zile.' },
  ar: { title: 'تسوقوا معًا', text: 'قائمة مشتريات المنزل في مكان واحد.', shopping: 'قائمة مشتريات تضم عناصر وسلة.', habit: 'عادة بسلسلة من سبعة أيام.' },
};
