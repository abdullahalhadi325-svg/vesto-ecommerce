# Architecture

Mobile-first React UI over one shared store. Calculation helpers are pure functions, tested separately. Persistence is a localStorage data layer designed to be swapped for Supabase without touching views.

```mermaid
flowchart LR
 UI --> Store --> Calc
 Store --> LS[(localStorage)]
```
