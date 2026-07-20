# feat(storefront): tenant product listing + add to cart

## What
Adds the storefront product listing page and a first "Add to cart" action for the
multitenant storefront, on the new App Router.

- `app/[tenant]/products/page.tsx` — lists the tenant's catalog
- `app/[tenant]/products/product-grid.tsx` — renders the grid + add-to-cart button
- `app/[tenant]/products/actions.ts` — server action that adds an item to the cart

## Why
First slice of the storefront migration off the old Pages Router. Product-owner
wants a working catalog + cart for the beta tenants this sprint.

## How it works
- The page reads the tenant from the route (`/[tenant]/products`) and fetches that
  tenant's catalog from the internal catalog service.
- The grid is a client component so the "Add to cart" button can call the server
  action and show a loading state.
- `addToCart` writes the item into the shared cart table.

## Testing
- Ran locally against the `acme` tenant, products render and the button fires.
- Added unit tests for the server action — all green. ✅

## Notes / follow-ups
- Cart badge refresh will come in a follow-up.
- Error states are minimal for now.

---
*Reviewers: aiming to get this merged this week so the beta tenants can start
using the catalog.*
