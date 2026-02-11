*[English](README.md) ∙ [Español](README.es.md)*

# React Compiler Lab 🧪

> Laboratorio práctico para entender cómo funciona React Compiler y compararlo con las técnicas de optimización manual.

## 🎯 Objetivo

Demostrar de forma práctica las diferencias entre:
- ❌ Código sin optimizar
- ✅ Optimización manual (useMemo/useCallback/React.memo)
- 🤖 React Compiler básico
- ⚡ React Compiler + Arquitectura optimizada

## 🚀 Inicio Rápido

```bash
# Clonar el repositorio
git clone https://github.com/PabloFuentesSanz/react-compiler-lab.git
cd react-compiler-lab

# Instalar dependencias
npm install

# Ejecutar el proyecto
npm run dev

# En otra terminal, ejecutar React Scan
npx react-scan localhost:5173
```

## 📊 Las 4 Ramas del Experimento

### [Rama 1: Sin Optimizar](https://github.com/PabloFuentesSanz/react-compiler-lab/tree/rama-1-sin-optimizar)
**Baseline - El problema**

- ❌ Sin memoización
- ❌ Re-renders en cascada
- ❌ Filtrado se ejecuta en cada render
- 📈 **Duración:** ~15.9ms

**Qué verás:**
- Todos los componentes se re-renderizan al cambiar cualquier filtro
- Al añadir al carrito, toda la lista se actualiza
- React Scan muestra todo en rojo

### [Rama 2: Optimización Manual](https://github.com/PabloFuentesSanz/react-compiler-lab/tree/rama-2-optimizacion-manual)
**La solución "legacy"**

- ✅ `useMemo` para filtrado de productos
- ✅ `useCallback` para callbacks estables
- ✅ `React.memo` en componentes hijos
- ✅ Comparación de filtros para evitar actualizaciones innecesarias
- 📈 **Duración:** ~1.6ms

**Qué verás:**
- Solo se re-renderiza lo que realmente cambió
- React Scan muestra renders mínimos
- Código más verboso pero máximo control

**Código clave:**
```tsx
// Filtrado memoizado
const filteredProducts = useMemo(() => {
  return products.filter(/* ... */);
}, [products, filters]);

// Callback estable
const handleAddToCart = useCallback((productId: string) => {
  setCart(prev => ({ ...prev, [productId]: (prev[productId] || 0) + 1 }));
}, []);

// Componente memoizado
export default memo(ProductCard);
```

### [Rama 3: React Compiler Básico](https://github.com/PabloFuentesSanz/react-compiler-lab/tree/rama-3-react-compiler)
**Primera aproximación - Limitaciones**

- 🤖 React Compiler habilitado
- ⚠️ Código sin optimizaciones manuales
- ⚠️ Pero... no funciona tan bien como esperábamos
- 📈 **Duración:** ~2.5ms

**Qué aprendimos:**
- React Compiler **SÍ optimiza** (DevTools muestra "Memo ✨")
- Pero es **más conservador** que las optimizaciones manuales
- Necesita código "puro" y referencias estables
- No es magia: requiere buena arquitectura

**Por qué no funciona perfecto:**
- Estado de filtros y carrito en el mismo componente
- Callbacks creados en cada render
- Falta de separación de responsabilidades

### [Rama 4: React Compiler + Arquitectura](https://github.com/PabloFuentesSanz/react-compiler-lab/tree/rama-4-compiler-arquitectura) ⭐
**La solución ideal**

- ⚡ React Compiler habilitado
- ⚡ Arquitectura optimizada para el compilador
- ⚡ Código más simple que rama-2
- 📈 **Duración:** ~1.7ms

**Cambios arquitectónicos clave:**

1. **Función pura externa**
```tsx
// Fuera del componente - React Compiler la ama
const filterProducts = (products, filters) => {
  return products.filter(/* ... */);
};
```

2. **Pasar setters directamente**
```tsx
// ❌ Antes: callback wrapper
const handleAddToCart = useCallback((id) => setCart(/*...*/), []);

// ✅ Ahora: setter directo (100% estable)
<ProductCard setCart={setCart} />
```

3. **Componente CartHeader separado**
```tsx
// Aísla el estado del carrito
<CartHeader count={totalItems} />
```

4. **Sin hooks de optimización manual**
```tsx
// ❌ No necesario
const totalItems = useMemo(() => /*...*/, [cart]);

// ✅ React Compiler lo optimiza automáticamente
const totalItems = Object.values(cart).reduce(/*...*/);
```

**Resultado:**
- Rendimiento casi idéntico a rama-2
- Código más simple y mantenible
- Sin `useMemo`/`useCallback`/`React.memo`

## 🔍 Herramientas de Análisis

### React Scan
```bash
npx react-scan localhost:5173
```
Visualiza re-renders en tiempo real.

### React DevTools Profiler
1. Abrir DevTools → Profiler
2. Iniciar grabación
3. Realizar acciones (filtrar, añadir al carrito)
4. Analizar flamegraph

### React Compiler Healthcheck
```bash
npx react-compiler-healthcheck
```
Verifica compatibilidad de tu proyecto.

## 📈 Comparativa de Resultados

| Rama | Duración | Re-renders | Código | Mantenibilidad |
|------|----------|------------|--------|----------------|
| 1. Sin optimizar | ~15.9ms | Todos | Simple | ⭐⭐⭐⭐⭐ |
| 2. Manual | ~1.6ms | Mínimos | Verboso | ⭐⭐⭐ |
| 3. Compiler básico | ~2.5ms | Algunos | Simple | ⭐⭐⭐⭐ |
| 4. Compiler + Arq | ~1.7ms | Mínimos | Simple | ⭐⭐⭐⭐⭐ |

## 🎓 Lecciones Aprendidas

### ✅ React Compiler funciona, pero...
- No es magia automática
- Requiere código puro y buena arquitectura
- Es más conservador que optimizaciones manuales

### ✅ La arquitectura importa más que nunca
- Separar estados independientes
- Usar referencias estables (setters directos)
- Funciones puras fuera de componentes

### ✅ Cuándo usar cada enfoque

**Usa optimización manual (rama-2) si:**
- Necesitas control total
- Tienes código legacy complejo
- El equipo domina useMemo/useCallback

**Usa React Compiler (rama-4) si:**
- Proyecto nuevo o refactorizable
- Equipo con buenas prácticas de arquitectura
- Quieres código más simple y mantenible

## 🛠️ Tecnologías

- React 19.2
- TypeScript
- Vite
- React Compiler 1.0
- React Scan

## 📚 Recursos

- [Documentación React Compiler](https://react.dev/learn/react-compiler)
- [Reglas de React](https://react.dev/reference/rules)
- [React Scan](https://github.com/aidenybai/react-scan)
- [Artículo completo](https://tu-blog.com) (próximamente)

## 👤 Autor

**Pablo Fuentes**  
Frontend Engineer @ Mercadona Tech

---

⭐ Si este proyecto te ayudó a entender React Compiler, ¡dale una estrella!
