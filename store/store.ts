

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { createCartSlice, CartSlice } from "./cartSlice";
import { createOrdersSlice, OrdersSlice } from "./ordersSlice";
import { createProductsSlice, ProductsSlice } from "./productsSlice";

type StoreState = CartSlice & OrdersSlice & ProductsSlice;

const useStore = create<StoreState>()(
  persist(
    (set, get) => ({

      ...createCartSlice(set, get),
      ...createOrdersSlice(set, get),
      ...createProductsSlice(set),
    }),
    {
      name: "lingopolo-store", 

      partialize: (state) => ({
        userCarts: state.userCarts,
        userOrders: state.userOrders,
      }),
    }
  )
);

export default useStore;
