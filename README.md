This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.




// ============================================================
// USAGE EXAMPLES (copy these into your components)
// ============================================================

// In a component file:
// import useStore from "@/store/store";
//
// Cart actions:
// const cartItems = useStore((state) => state.getCartItems(userId));
// const addToCart = useStore((state) => state.addToCart);
// const removeFromCart = useStore((state) => state.removeFromCart);
// const updateQuantity = useStore((state) => state.updateQuantity);
// const clearCart = useStore((state) => state.clearCart);
// const cartTotal = useStore((state) => state.getCartTotal(userId));
// const cartCount = useStore((state) => state.getCartCount(userId));
//
// Order actions:
// const orders = useStore((state) => state.getOrders(userId));
// const placeOrder = useStore((state) => state.placeOrder);
//
// Filter actions:
// const filters = useStore((state) => state.filters);
// const setSearchQuery = useStore((state) => state.setSearchQuery);
// const setCategory = useStore((state) => state.setCategory);
// const setPriceRange = useStore((state) => state.setPriceRange);
// const resetFilters = useStore((state) => state.resetFilters);