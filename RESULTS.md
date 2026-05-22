# React State Management Comparison Results

| Metric                      | Context (naive) | Context (split) | Zustand  | Redux Toolkit |
| --------------------------- | --------------- | --------------- | -------- | ------------- |
| Render count (Header)       | TBD             | TBD             | TBD      | TBD           |
| Render count (ProductList)  | TBD             | TBD             | TBD      | TBD           |
| Render count (ProductCard)  | TBD             | TBD             | TBD      | TBD           |
| Render count (CartSidebar)  | TBD             | TBD             | TBD      | TBD           |
| Render count (CartItem)     | TBD             | TBD             | TBD      | TBD           |
| Bundle size (state lib, gz) | 0 KB            | 0 KB            | TBD      | TBD           |
| State files count           | TBD             | TBD             | TBD      | TBD           |
| State LOC                   | TBD             | TBD             | TBD      | TBD           |
| DevTools time-travel        | N/A             | N/A             | Optional | Supported     |

### Decision Guide

- Context API (naive) is useful for understanding baseline re-render behavior, but it scales poorly without splitting contexts.
- Context API (split) fits small-to-medium apps that want zero extra dependencies and can keep state domains isolated.
- Zustand is ideal for lean teams who want fast setup, minimal boilerplate, and selector-based renders.
- Redux Toolkit is best for larger teams, complex workflows, and when time-travel debugging is a must.
