import { Order } from "@/lib/types";

export const orders: Order[] = [
  {
    id: "NC-100234",
    date: "2026-07-12",
    status: "Delivered",
    total: 228,
    items: [
      {
        name: "Aro Wireless Headphones",
        quantity: 1,
        price: 179,
        image:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
      },
      {
        name: "Slim Card Wallet",
        quantity: 1,
        price: 49,
        image:
          "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80",
      },
    ],
  },
  {
    id: "NC-100198",
    date: "2026-06-29",
    status: "Shipped",
    total: 139,
    items: [
      {
        name: "Trail Daypack 22L",
        quantity: 1,
        price: 139,
        image:
          "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400&q=80",
      },
    ],
  },
  {
    id: "NC-100150",
    date: "2026-06-03",
    status: "Processing",
    total: 89,
    items: [
      {
        name: "Field Tote Bag",
        quantity: 1,
        price: 89,
        image:
          "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80",
      },
    ],
  },
];
