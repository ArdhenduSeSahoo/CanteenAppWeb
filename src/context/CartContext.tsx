// import { createContext, useContext, useState } from "react";
// import type { ReactNode } from "react";
// //import type { MenuItem } from "../data/menuData";

// export interface CartItem extends MenuItem {
//   quantity: number;
// }

// export interface Order {
//   id: string;
//   items: CartItem[];
//   total: number;
//   status: "preparing" | "ready" | "delivered";
//   timestamp: Date;
//   orderDate: Date;
// }

// interface CartContextType {
//   cartItems: CartItem[];
//   orders: Order[];
//   addToCart: (item: MenuItem) => void;
//   removeFromCart: (id: number) => void;
//   incrementItem: (id: number) => void;
//   decrementItem: (id: number) => void;
//   getItemCount: (id: number) => number;
//   cartTotal: number;
//   cartCount: number;
//   placeOrder: (orderDate: Date) => void;
//   clearCart: () => void;
// }

// const CartContext = createContext<CartContextType | undefined>(undefined);

// export function CartProvider({ children }: { children: ReactNode }) {
//   const [cartItems, setCartItems] = useState<CartItem[]>([]);
//   const [orders, setOrders] = useState<Order[]>([]);

//   const addToCart = (item: MenuItem) => {
//     setCartItems((prev) => {
//       const existing = prev.find((c) => c.id === item.id);
//       if (existing) {
//         return prev.map((c) =>
//           c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
//         );
//       }
//       return [...prev, { ...item, quantity: 1 }];
//     });
//   };

//   const removeFromCart = (id: number) => {
//     setCartItems((prev) => prev.filter((c) => c.id !== id));
//   };

//   const incrementItem = (id: number) => {
//     setCartItems((prev) =>
//       prev.map((c) => (c.id === id ? { ...c, quantity: c.quantity + 1 } : c))
//     );
//   };

//   const decrementItem = (id: number) => {
//     setCartItems((prev) => {
//       const item = prev.find((c) => c.id === id);
//       if (!item) return prev;
//       if (item.quantity <= 1) return prev.filter((c) => c.id !== id);
//       return prev.map((c) =>
//         c.id === id ? { ...c, quantity: c.quantity - 1 } : c
//       );
//     });
//   };

//   const getItemCount = (id: number) => {
//     return cartItems.find((c) => c.id === id)?.quantity ?? 0;
//   };

//   const cartTotal = cartItems.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

//   const placeOrder = (orderDate: Date) => {
//     if (cartItems.length === 0) return;
//     const newOrder: Order = {
//       id: `ORD-${Date.now()}`,
//       items: [...cartItems],
//       total: cartTotal,
//       status: "preparing",
//       timestamp: new Date(),
//       orderDate,
//     };
//     setOrders((prev) => [newOrder, ...prev]);
//     setCartItems([]);

//     setTimeout(() => {
//       setOrders((prev) =>
//         prev.map((o) => (o.id === newOrder.id ? { ...o, status: "ready" } : o))
//       );
//     }, 5000);

//     setTimeout(() => {
//       setOrders((prev) =>
//         prev.map((o) =>
//           o.id === newOrder.id ? { ...o, status: "delivered" } : o
//         )
//       );
//     }, 10000);
//   };

//   const clearCart = () => setCartItems([]);

//   return (
//     <CartContext.Provider
//       value={{
//         cartItems,
//         orders,
//         addToCart,
//         removeFromCart,
//         incrementItem,
//         decrementItem,
//         getItemCount,
//         cartTotal,
//         cartCount,
//         placeOrder,
//         clearCart,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// }

// export function useCart() {
//   const ctx = useContext(CartContext);
//   if (!ctx) throw new Error("useCart must be used within CartProvider");
//   return ctx;
// }
