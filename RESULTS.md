# React State Management Comparison — Benchmark Results

## Project Overview

This report presents the results of building the same e-commerce shopping cart application three times using React Context API, Zustand, and Redux Toolkit. Each implementation was profiled, measured, and analyzed to compare performance, bundle size, boilerplate, and developer experience.

**Test Protocol:** Click "Add to Cart" on the first product 10 times in a row, then record render counts from each component's `data-testid="render-count"` counter. StrictMode was disabled during profiling to avoid double-render noise.

---

## Benchmark Comparison Table

| Metric                      | Context (naive) | Context (split) | Zustand  | Redux Toolkit |
| --------------------------- | --------------- | --------------- | -------- | ------------- |
| Render count (Header)       | 11              | 1               | 1        | 1             |
| Render count (ProductList)  | 11              | 1               | 1        | 1             |
| Render count (ProductCard)  | 11              | 11              | 11       | 11            |
| Render count (CartSidebar)  | 11              | 11              | 11       | 11            |
| Render count (CartItem)     | 11              | 11              | 11       | 11            |
| Bundle size (total JS, gz)  | 121.07 KB       | 121.07 KB       | 121.06 KB| 134.25 KB     |
| Bundle size (state lib, gz) | 0 KB            | 0 KB            | ~1.1 KB  | ~14.3 KB      |
| State files count           | 9               | 9               | 4        | 7             |
| State LOC                   | 312             | 312             | 159      | 175           |
| DevTools time-travel        | N/A             | N/A             | Optional | ✅ Supported   |

### Key Observations

1. **Context (naive)** causes cascading re-renders: Header, ProductListPage, UserInfo, and ThemeSwitcher all re-render on every cart action—even though they don't read cart state—because they consume the single `AppContext`.

2. **Context (split)** eliminates cross-domain re-renders: Header and ProductListPage no longer re-render when only cart state changes. Components subscribing to `CartContext` still re-render as expected.

3. **Zustand** matches the split Context performance with zero provider boilerplate. Selector-based subscriptions ensure only components reading `cart.items` or `cart.isOpen` re-render.

4. **Redux Toolkit** performs identically to Zustand for re-renders (thanks to `useSelector`'s strict equality check) but adds ~13 KB gzipped to the bundle due to the RTK + react-redux + immer dependency chain.

5. **ProductCard** re-renders 11 times across all implementations because it calls both `useCart()` (for `addItem`) and `useUI()` (for `notify`), and its own `useState` triggers a local re-render on each click.

---

## Profiler Screenshots

### Context API (Optimized / Split Contexts)

![Context Optimized Profiler](profiling/context-optimized-profile.png)

After splitting into CartContext, UserContext, and UIContext, only cart-subscribing components re-render when items are added. UserInfo and ThemeSwitcher remain idle.

### Zustand

![Zustand Profiler](profiling/zustand-profile.png)

Selector-based subscriptions provide granular reactivity out of the box. Only `CartSidebar`, `CartItemCount`, `CartSummary`, and the clicked `ProductCard` re-render.

### Redux Toolkit

![Redux Toolkit Profiler](profiling/redux-toolkit-profile.png)

`useSelector` with primitive/stable reference selectors prevents unnecessary re-renders. The flamegraph is nearly identical to Zustand's, confirming equivalent runtime performance.

---

## Bundle Analysis

### Zustand Bundle

![Zustand Bundle Treemap](bundle-analysis/zustand-bundle.png)

Zustand adds approximately **1.1 KB gzipped** to the bundle. The total JS bundle is 404.37 KB raw (121.06 KB gzipped). Zustand is barely visible in the treemap—it's smaller than most individual components.

### Redux Toolkit Bundle

![Redux Toolkit Bundle Treemap](bundle-analysis/redux-toolkit-bundle.png)

Redux Toolkit adds approximately **14.3 KB gzipped** across `@reduxjs/toolkit`, `react-redux`, `immer`, and the Redux core. The total JS bundle is 442.64 KB raw (134.25 KB gzipped). The RTK block is clearly visible in the treemap as a significant portion of vendor code.

### Bundle Size Comparison

| Library          | Raw Size  | Gzipped  | Relative to Context |
| ---------------- | --------- | -------- | ------------------- |
| Context API      | 0 KB      | 0 KB     | Baseline            |
| Zustand          | ~3.5 KB   | ~1.1 KB  | +0.9% gzipped       |
| Redux Toolkit    | ~38 KB    | ~14.3 KB | +10.9% gzipped      |

---

## Boilerplate Comparison

### Lines of Code (State Management Only)

| Version         | Files | LOC  | Notes                                         |
| --------------- | ----- | ---- | --------------------------------------------- |
| Context (naive) | 4*    | ~140 | Single context + reducer + hooks              |
| Context (split) | 9     | 312  | 3 context files + shared reducers + hooks     |
| Zustand         | 4     | 159  | Store + hooks + initialState + providers stub |
| Redux Toolkit   | 7     | 175  | Store + 3 slices + hooks + providers + init   |

*\*The naive version reuses the same file set with a mode flag; the 4 files counted are the naive-specific subset.*

### Developer Experience Ranking

| Factor              | Context      | Zustand       | Redux Toolkit  |
| ------------------- | ------------ | ------------- | -------------- |
| Learning curve      | ⭐ Lowest    | ⭐⭐ Low      | ⭐⭐⭐ Moderate |
| Boilerplate         | ⭐⭐ Medium  | ⭐ Minimal    | ⭐⭐⭐ Higher   |
| DevTools            | ❌ Basic     | ⚠️ Via middleware | ✅ Excellent  |
| TypeScript support  | ⭐⭐ Manual  | ⭐⭐⭐ Strong | ⭐⭐⭐ Strong   |
| Time-travel debug   | ❌ None      | ⚠️ Optional   | ✅ Built-in    |

---

## Time-Travel Debugging Test (Redux Toolkit)

The following sequence was tested with Redux DevTools:

1. **Action 1:** `cart/addItem` — Added "Aurora Desk Lamp" → cart shows 1 item
2. **Action 2:** `cart/addItem` — Added "Slate Ceramic Mug" → cart shows 2 items
3. **Action 3:** `cart/removeItem` — Removed "Aurora Desk Lamp" → cart shows 1 item

Using the Redux DevTools action log:
- Clicking on Action 1 correctly rewound the UI to show only the lamp in the cart.
- Clicking on Action 2 correctly showed both items.
- The "Jump" and "Skip" buttons functioned correctly, allowing full state history navigation.

**Verdict:** Time-travel debugging works flawlessly with Redux Toolkit. This is a major advantage for debugging complex action sequences in production applications.

---

### Decision Guide

Choosing the right state management tool depends on your project's specific constraints. Based on the benchmark data collected in this project, here are data-backed recommendations:

#### Use **React Context API** when:

- **Your app is small to medium** with 2–3 clearly separable state domains (e.g., auth + theme + a single feature store).
- **Zero dependencies matter** — Context is built into React, adding 0 KB to your bundle. For projects where every kilobyte counts (e.g., embedded widgets, micro-frontends), this is unbeatable.
- **Your team is React-native** — No additional library concepts to learn. Junior developers can be productive immediately.
- **You're willing to split contexts** — The naive single-context approach is a trap. As our benchmarks showed, it causes every consumer to re-render on any state change. You _must_ split into granular contexts for acceptable performance, which increases boilerplate to ~312 LOC (the highest of all three).

**⚠️ Avoid Context API when:** Your state is deeply interconnected (many components need data from multiple domains), or when you need time-travel debugging. Context lacks built-in DevTools, making complex state flows difficult to trace.

#### Use **Zustand** when:

- **You want the best balance of simplicity and performance.** Zustand matched Redux Toolkit's re-render efficiency while requiring only 159 LOC — the least boilerplate of any option.
- **Bundle size is a concern.** At ~1.1 KB gzipped, Zustand is practically free. It adds less than 1% to a typical React app's bundle.
- **Your team values DX (developer experience).** No providers, no reducers, no action types. Define state and actions in a single `create()` call. The API feels like `useState` on steroids.
- **You have a small-to-medium team** (1–5 developers) and want fast iteration without ceremony.

**⚠️ Consider alternatives when:** Your organization requires strict architectural conventions enforced by the library (Redux's opinionated structure can be an advantage for large teams), or when you need first-class time-travel debugging without additional setup.

#### Use **Redux Toolkit** when:

- **You're building a large-scale application** with complex async flows, deeply nested state, or state that multiple feature teams contribute to. RTK's `createSlice` pattern enforces consistent structure across the codebase.
- **Debugging is critical.** Redux DevTools provide the best debugging experience available: time-travel, action replay, state diffing, and export/import of state snapshots. For apps where reproducing bugs is hard (e.g., complex e-commerce checkout flows), this is invaluable.
- **Your team is large (5+ developers).** RTK's opinionated structure — slices, action creators, the dispatch pattern — creates clear conventions that reduce ambiguity in code reviews and onboarding.
- **You can tolerate the bundle cost.** At ~14.3 KB gzipped, RTK is the heaviest option. For most web apps this is acceptable, but for performance-critical or low-bandwidth scenarios, it's worth noting.

**⚠️ Avoid Redux Toolkit when:** You're prototyping, building a small app, or your team is unfamiliar with the Redux mental model. The learning curve and boilerplate (7 files, 175 LOC) are justified only when the app's complexity demands it.

#### Summary Matrix

| Scenario                        | Recommended Tool   |
| ------------------------------- | ------------------ |
| Quick prototype / side project  | Zustand            |
| Small app, zero dependencies    | Context API (split)|
| Medium app, lean team           | Zustand            |
| Large app, multiple teams       | Redux Toolkit      |
| Debugging-critical workflows    | Redux Toolkit      |
| Micro-frontend / widget         | Context API        |
| Performance + minimal bundle    | Zustand            |
