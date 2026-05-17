[Read the full article here
](http://localhost:5173/articles/why-i-deleted-my-usememos)

*[English](README.md) ∙ [Español](README.es.md)*

# React Compiler Lab 🧪

> Practical laboratory to understand how React Compiler works and compare it with manual optimization techniques.

## 🎯 Objective

Demonstrate in a practical way the differences between:
- ❌ Unoptimized code
- ✅ Manual optimization (useMemo/useCallback/React.memo)
- 🤖 Basic React Compiler
- ⚡ React Compiler + Optimized Architecture

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/PabloFuentesSanz/react-compiler-lab.git
cd react-compiler-lab

# Install dependencies
npm install

# Run the project
npm run dev

# In another terminal, run React Scan
npx react-scan localhost:5173
```

## 📊 The 4 Experiment Branches

### [Branch 1: Unoptimized](https://github.com/PabloFuentesSanz/react-compiler-lab/tree/rama-1-sin-optimizar)
**Baseline - The Problem**

- ❌ No memoization
- ❌ Cascading re-renders
- ❌ Filtering executes on every render
- 📈 **Duration:** ~15.9ms

**What you'll see:**
- All components re-render when any filter changes
- When adding to cart, the entire list updates
- React Scan shows everything in red

### [Branch 2: Manual Optimization](https://github.com/PabloFuentesSanz/react-compiler-lab/tree/rama-2-optimizacion-manual)
**The "Legacy" Solution**

- ✅ `useMemo` for product filtering
- ✅ `useCallback` for stable callbacks
- ✅ `React.memo` on child components
- ✅ Filter comparison to avoid unnecessary updates
- 📈 **Duration:** ~1.6ms

**What you'll see:**
- Only what actually changed re-renders
- React Scan shows minimal renders
- More verbose code but maximum control

**Key code:**
```tsx
// Memoized filtering
const filteredProducts = useMemo(() => {
  return products.filter(/* ... */);
}, [products, filters]);

// Stable callback
const handleAddToCart = useCallback((productId: string) => {
  setCart(prev => ({ ...prev, [productId]: (prev[productId] || 0) + 1 }));
}, []);

// Memoized component
export default memo(ProductCard);
```

### [Branch 3: Basic React Compiler](https://github.com/PabloFuentesSanz/react-compiler-lab/tree/rama-3-react-compiler)
**First Approach - Limitations**

- 🤖 React Compiler enabled
- ⚠️ Code without manual optimizations
- ⚠️ But... doesn't work as well as expected
- 📈 **Duration:** ~2.5ms

**What we learned:**
- React Compiler **DOES optimize** (DevTools shows "Memo ✨")
- But it's **more conservative** than manual optimizations
- Needs "pure" code and stable references
- Not magic: requires good architecture

**Why it doesn't work perfectly:**
- Filter and cart state in the same component
- Callbacks created on every render
- Lack of separation of concerns

### [Branch 4: React Compiler + Architecture](https://github.com/PabloFuentesSanz/react-compiler-lab/tree/rama-4-compiler-arquitectura) ⭐
**The Ideal Solution**

- ⚡ React Compiler enabled
- ⚡ Architecture optimized for the compiler
- ⚡ Simpler code than branch-2
- 📈 **Duration:** ~1.7ms

**Key architectural changes:**

1. **External pure function**
```tsx
// Outside the component - React Compiler loves it
const filterProducts = (products, filters) => {
  return products.filter(/* ... */);
};
```

2. **Pass setters directly**
```tsx
// ❌ Before: callback wrapper
const handleAddToCart = useCallback((id) => setCart(/*...*/), []);

// ✅ Now: direct setter (100% stable)
<ProductCard setCart={setCart} />
```

3. **Separate CartHeader component**
```tsx
// Isolates cart state
<CartHeader count={totalItems} />
```

4. **No manual optimization hooks**
```tsx
// ❌ Not needed
const totalItems = useMemo(() => /*...*/, [cart]);

// ✅ React Compiler optimizes it automatically
const totalItems = Object.values(cart).reduce(/*...*/);
```

**Result:**
- Performance almost identical to branch-2
- Simpler and more maintainable code
- No `useMemo`/`useCallback`/`React.memo`

## 🔍 Analysis Tools

### React Scan
```bash
npx react-scan localhost:5173
```
Visualize re-renders in real-time.

### React DevTools Profiler
1. Open DevTools → Profiler
2. Start recording
3. Perform actions (filter, add to cart)
4. Analyze flamegraph

### React Compiler Healthcheck
```bash
npx react-compiler-healthcheck
```
Verify your project's compatibility.

## 📈 Results Comparison

| Branch | Duration | Re-renders | Code | Maintainability |
|--------|----------|------------|------|-----------------|
| 1. Unoptimized | ~15.9ms | All | Simple | ⭐⭐⭐⭐⭐ |
| 2. Manual | ~1.6ms | Minimal | Verbose | ⭐⭐⭐ |
| 3. Basic Compiler | ~2.5ms | Some | Simple | ⭐⭐⭐⭐ |
| 4. Compiler + Arch | ~1.7ms | Minimal | Simple | ⭐⭐⭐⭐⭐ |

## 🎓 Lessons Learned

### ✅ React Compiler works, but...
- It's not automatic magic
- Requires pure code and good architecture
- More conservative than manual optimizations

### ✅ Architecture matters more than ever
- Separate independent states
- Use stable references (direct setters)
- Pure functions outside components

### ✅ When to use each approach

**Use manual optimization (branch-2) if:**
- You need total control
- You have complex legacy code
- Team masters useMemo/useCallback

**Use React Compiler (branch-4) if:**
- New or refactorable project
- Team with good architectural practices
- You want simpler and more maintainable code

## 🛠️ Technologies

- React 19.2
- TypeScript
- Vite
- React Compiler 1.0
- React Scan

## 📚 Resources

- [React Compiler Documentation](https://react.dev/learn/react-compiler)
- [React Rules](https://react.dev/reference/rules)
- [React Scan](https://github.com/aidenybai/react-scan)
- [Full Article](https://your-blog.com) (coming soon)

## 👤 Author

**Pablo Fuentes**  
Frontend Engineer @ Mercadona Tech

---

⭐ If this project helped you understand React Compiler, give it a star!
