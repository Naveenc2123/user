

export interface Product {
  id: string | number;
  name: string;       
  title?: string;     
  price: number;
  image: string;
  quantity: number;
}

export interface CartSlice {
  userCarts: Record<string, Product[]>;

  getCartItems: (userId: string) => Product[];

  addToCart: (userId: string, product: Product) => void;

  removeFromCart: (userId: string, productId: string | number) => void;

  updateQuantity: (userId: string, productId: string | number, delta: number) => void;

  clearCart: (userId: string) => void;

  getCartTotal: (userId: string) => number;

  getCartCount: (userId: string) => number;
}

export const createCartSlice = (set: any, get: any): CartSlice => ({
  userCarts: {},

  getCartItems: (userId: string) => {
    return get().userCarts[userId] || [];
  },

  addToCart: (userId: string, product: Product) => {
    set((state: any) => {
      const currentCart: Product[] = state.userCarts[userId] || [];
      const existingItem = currentCart.find((item) => item.id === product.id);

      let updatedCart: Product[];

      if (existingItem) {
        updatedCart = currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {

        const newProduct: Product = {
          ...product,
          name: product.name || product.title || "Unknown Product",
          quantity: 1,
        };
        updatedCart = [...currentCart, newProduct];
      }

      return {
        userCarts: {
          ...state.userCarts,
          [userId]: updatedCart,
        },
      };
    });
  },

  updateQuantity: (userId: string, productId: string | number, delta: number) => {
    set((state: any) => {
      const currentCart: Product[] = state.userCarts[userId] || [];

      const updatedCart = currentCart
        .map((item) => {
          if (item.id === productId) {
            const newQty = item.quantity + delta;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0);

      return {
        userCarts: {
          ...state.userCarts,
          [userId]: updatedCart,
        },
      };
    });
  },

  removeFromCart: (userId: string, productId: string | number) => {
    set((state: any) => ({
      userCarts: {
        ...state.userCarts,
        [userId]: (state.userCarts[userId] || []).filter(
          (item: Product) => item.id !== productId
        ),
      },
    }));
  },

  clearCart: (userId: string) => {
    set((state: any) => ({
      userCarts: {
        ...state.userCarts,
        [userId]: [], 
      },
    }));
  },

  getCartTotal: (userId: string) => {
    const cart: Product[] = get().userCarts[userId] || [];
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  },
  getCartCount: (userId: string) => {
    const cart: Product[] = get().userCarts[userId] || [];
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  },
});