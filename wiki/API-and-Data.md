# API and Data

Calculation helpers cover cart subtotal, coupon discount, district delivery (Dhaka ৳60, outside ৳120, free from ৳3,000 after discount) and order totals. State persists in a localStorage data layer; admin and storefront share one store.

No HTTP API exists in the demo; do not call invented endpoints. Production design: REST/Supabase tables mirroring seed entities, auth with role claims, RLS per workspace, server validation of money and stock, idempotent writes for payments/orders.
