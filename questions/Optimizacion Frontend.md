# Sección 2: Resolución de Casos y Arquitectura

## 2.2 – Caso: Optimización Frontend

**Tienes una página con muchos componentes que hacen fetch() al cargar. El rendimiento es bajo.**

### Optimización de rendimiento en aplicaciones frontend con múltiples peticiones

### ¿Cómo lo solucionarías?

Para optimizar una página con muchos componentes que realizan peticiones fetch(), implementaría una solución centrada en React Query como biblioteca principal para la gestión de datos del lado del cliente:

#### 1. Implementación de React Query para gestión centralizada de peticiones

React Query ofrece un sistema completo para manejar el estado del servidor en aplicaciones React, proporcionando caché automática, deduplicación de peticiones, reintento inteligente, y sincronización en segundo plano:

```typescript
// src/services/query-client.ts
import { QueryClient } from "react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60000, // Datos considerados "frescos" por 1 minuto
      cacheTime: 900000, // Datos en caché por 15 minutos
      refetchOnWindowFocus: true, // Revalidar al enfocar la ventana
      retry: 1, // Reintentar una vez en caso de error
      refetchOnMount: "always", // Revalidar siempre al montar
    },
  },
});
```

#### 2. Creación de hooks personalizados para recursos específicos

En lugar de hacer llamadas fetch() dispersas, crearía hooks personalizados para cada tipo de recurso:

```typescript
// src/hooks/queries.ts
import { useQuery, useMutation, UseQueryOptions } from "react-query";
import axios from "axios";

// API client centralizado
const api = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Hook para datos de usuario
export function useUserData(userId: string, options?: UseQueryOptions) {
  return useQuery(
    ["user", userId], // Query key para caché automática
    async () => {
      const { data } = await api.get(`/users/${userId}`);
      return data;
    },
    {
      staleTime: 300000, // 5 minutos
      ...options,
    }
  );
}

// Hook para lista de productos
export function useProducts(category?: string, options?: UseQueryOptions) {
  return useQuery(
    ["products", category], // Clave incluye dependencia
    async () => {
      const { data } = await api.get("/products", {
        params: { category },
      });
      return data;
    },
    options
  );
}

// Hook para datos de dashboard
export function useDashboardData(options?: UseQueryOptions) {
  return useQuery(
    "dashboard",
    async () => {
      const { data } = await api.get("/dashboard");
      return data;
    },
    {
      // Prioridad alta para datos críticos
      priority: "high",
      ...options,
    }
  );
}
```

### ¿Qué técnicas o tecnologías usarías?

Para optimizar el rendimiento de múltiples peticiones fetch(), utilizaría las siguientes técnicas y tecnologías:

#### 1. React Query como solución principal

React Query ofrece numerosas ventajas para este caso específico:

```tsx
// src/App.tsx
import { QueryClientProvider } from "react-query";
import { ReactQueryDevtools } from "react-query/devtools";
import { queryClient } from "./services/query-client";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MainRouter />

      {/* Herramienta de desarrollo (solo en desarrollo) */}
      {process.env.NODE_ENV === "development" && <ReactQueryDevtools />}
    </QueryClientProvider>
  );
}
```

**Ventajas de React Query:**

- **Caché automática**: Evita peticiones redundantes a los mismos endpoints.
- **Deduplicación**: Si múltiples componentes solicitan los mismos datos simultáneamente, solo se realiza una petición.
- **Revalidación inteligente**: Actualiza datos automáticamente cuando la ventana recupera el foco o después de un tiempo configurable.
- **Gestión de estados de carga y error**: Proporciona estados isLoading, isError, etc. de forma consistente.
- **Invalidación y revalidación selectiva**: Permite actualizar datos relacionados cuando ocurren cambios.

#### 2. Técnicas de optimización complementarias

### ¿Qué herramientas usarías para detectar los cuellos de botella?

Para identificar los problemas de rendimiento en una aplicación con múltiples peticiones fetch(), utilizaría estas herramientas:

#### 1. React Query DevTools

La herramienta de desarrollo integrada de React Query permite visualizar todas las consultas, su estado, tiempo de última actualización y datos en caché:

```tsx
import { ReactQueryDevtools } from "react-query/devtools";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router></Router>

      <ReactQueryDevtools initialIsOpen={false} position="bottom-right" />
    </QueryClientProvider>
  );
}
```

Esta herramienta permite:

- Ver qué consultas están activas, en caché o inactivas
- Inspeccionar los datos retornados por cada consulta
- Verificar tiempos de revalidación y estado de frescura de los datos
- Invalidar manualmente consultas para probar escenarios

#### 2. Chrome DevTools - Panel de Red y Rendimiento

El panel de red de Chrome DevTools es crucial para analizar:

- Número total de peticiones realizadas
- Tiempo de cada petición
- Dependencias y cascadas entre peticiones
- Compresión y tamaño de respuestas

```typescript
// Función de ayuda para medir y registrar tiempos de peticiones
function logFetchPerformance() {
  // Observar recursos cargados
  const observer = new PerformanceObserver((list) => {
    list.getEntries().forEach((entry) => {
      if (
        entry.initiatorType === "fetch" ||
        entry.initiatorType === "xmlhttprequest"
      ) {
        console.log(
          `[Performance] ${entry.name}: ${entry.duration.toFixed(2)}ms`
        );
      }
    });
  });

  observer.observe({ entryTypes: ["resource"] });
}

// Llamar durante el desarrollo para analizar rendimiento
if (process.env.NODE_ENV === "development") {
  logFetchPerformance();
}
```

#### 3. Lighthouse y Web Vitals

Para métricas de rendimiento más amplias, utilizaría:

- **Lighthouse**: Para auditorías completas de rendimiento
- **Web Vitals**: Para monitorear métricas críticas como LCP, FID y CLS
