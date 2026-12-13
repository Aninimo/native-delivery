import { createContext, ReactNode, useState } from "react";

import { FoodProps } from "@/data/foods";

interface CartItem extends FoodProps {
  quantity: number;
}

interface CartContextData {
  cart: CartItem[];
  addToCart: (item: FoodProps, quantity?: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
}

type FavoritesContextData = {
  favorities: number[];
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
}

export const CartContext = createContext<CartContextData>(
  {} as CartContextData
);

export const FavoritesContext = createContext<FavoritesContextData>(
  {} as FavoritesContextData
);

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [cart, setCart] = useState<CartItem[]>([]);

  function addToCart(item: FoodProps, quantity = 1) {
    setCart((currentCart) => {
      const itemAlreadyInCart = currentCart.find(
        (cartItem) => cartItem.key === item.key
      );

      if (itemAlreadyInCart) {
        return currentCart.map((cartItem) =>
          cartItem.key === item.key
            ? {
                ...cartItem,
                quantity: cartItem.quantity + quantity,
              }
            : cartItem
        );
      }

      return [
        ...currentCart,
        {
          ...item,
          quantity,
        },
      ];
    });
  }

  function removeFromCart(key: string) {
    setCart((currentCart) => {
      const item = currentCart.find(
        (cartItem) => cartItem.key === key
      );

      if (!item) {
        return currentCart;
      }

      if (item.quantity > 1) {
        return currentCart.map((cartItem) =>
          cartItem.key === key
            ? {
                ...cartItem,
                quantity: cartItem.quantity - 1,
              }
            : cartItem
        );
      }

      return currentCart.filter(
        (cartItem) => cartItem.key !== key
      );
    });
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}