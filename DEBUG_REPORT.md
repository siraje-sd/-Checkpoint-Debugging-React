# React DevTools Debugging Report

## Summary

This workspace contains a small shopping cart demo implemented to demonstrate debugging with React Developer Tools. I added `ProductList`, `ProductItem`, and `Cart` components and wired them into `App.js` using React state and props.

## Issues (found / intentionally introduced)

1. Prop name mismatch (example): parent passed `onAddToCart` but a child expected `addToCart` — result: click handler missing, no cart updates.
2. State mutation bug (example): code that mutates state directly (e.g., `cart.push(item); setCart(cart)`) causing React to not detect changes reliably and causing stale renders.

Note: The repository now contains the *fixed* implementation; the above issues are documented as examples of what React DevTools would reveal and what I fixed.

## How to reproduce with React DevTools

1. Run the app locally:

```powershell
npm install
npm start
```

2. Open the app in Chrome or Edge and open React Developer Tools (Components tab).

3. Inspect the `App` component:
- Check `props` and `state` (the `cart` array should be visible and empty initially).

4. Inspect `ProductList` and a `ProductItem`:
- Verify the `onAddToCart` prop is present on `ProductItem` and points to a function.
- If the prop is missing or undefined, the Add button will do nothing.

5. Click 'Add to cart' and observe in DevTools that `App`'s `cart` state updates.

6. If clicking Add does not update state, possible causes in DevTools:
- The handler prop is `undefined` (prop name mismatch)
- The handler function mutates state directly (DevTools will show the same array reference before/after)

Use the Props/State editors in DevTools to try toggling values or calling handlers from the console for faster diagnosis.

## Fixes implemented

1. Consistent prop names: `ProductList` passes `onAddToCart` to `ProductItem`; `ProductItem` calls `onAddToCart(product)`.
2. State updates use immutable updates: `setCart(prev => [...prev, product])` — avoids direct mutation and ensures React re-renders.

Files changed/added:
- `src/App.js` — central state + handlers
- `src/components/ProductList.js` — product list
- `src/components/ProductItem.js` — item + add button
- `src/components/Cart.js` — cart display and remove
- `src/App.test.js` — updated test

## Verification

Run the test suite:

```powershell
npm test -- --watchAll=false
```

Manual verification:

- Start the dev server, open the app, open React DevTools, click 'Add to cart', and confirm the `cart` state grows and the `Cart` UI updates.

## Notes and suggestions

- Use the Components -> Profiler -> Highlight updates to see which components re-render when state changes.
- When debugging, use the DevTools console to examine component instances (e.g., `$r` to reference the selected component) and inspect functions/closures.
