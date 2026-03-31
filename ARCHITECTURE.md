# Frontend Architecture

## Objetivo General

Implementar una **Separación de Responsabilidades estricta** en dos dimensiones clave:

1. **UI/Lógica de Aplicación** (Patrón Contenedor/Presentación): Separar el "qué se ve" del "cómo se obtienen los datos"
2. **Lógica de Datos/Acceso a API** (Patrón de Capas): Separar la lógica de negocio, la gestión de estado y el acceso a la red

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                        │
├─────────────────────────────────────────────────────────────┤
│  Container Components    │   Presentational Components      │
│  (Smart - Logic)         │   (Dumb - UI Only)               │
│  - Call Hooks            │   - Pure UI rendering            │
│  - Handle state flow     │   - Receive props                │
│  - Pass data down        │   - Fire callbacks               │
└─────────────────────────────────────────────────────────────┘
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    APPLICATION LAYER                         │
├─────────────────────────────────────────────────────────────┤
│  Hooks (useXXX)                                             │
│  - Call Services                                             │
│  - Manage React Query state                                  │
│  - Return loading/error/data                                 │
│  ❌ NO business logic                                        │
└─────────────────────────────────────────────────────────────┘
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    BUSINESS LOGIC LAYER                      │
├─────────────────────────────────────────────────────────────┤
│  Services (XXXService)                                       │
│  - Business logic                                            │
│  - Data transformation (snake_case → camelCase)              │
│  - Validation & calculations                                 │
│  - Apply business rules                                      │
│  ❌ NO UI logic                                              │
│  ❌ NO direct HTTP calls                                     │
└─────────────────────────────────────────────────────────────┘
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    DATA ACCESS LAYER                         │
├─────────────────────────────────────────────────────────────┤
│  API Layer (api.js)                                          │
│  - Single point of contact with Backend                      │
│  - HTTP requests (GET, POST, PUT, DELETE)                    │
│  - axios/fetch configuration                                 │
│  - Error handling (401, 500, etc.)                          │
│  ❌ NO business logic                                        │
└─────────────────────────────────────────────────────────────┘
                            ▼
                      [ Backend API ]
```

---

## 1. Capa de Componentes (Presentation Layer)

### 🟢 Componentes Contenedor (Smart/Container)

**Responsabilidades:**

| ✅ DEBE | ❌ NO DEBE |
|---------|-----------|
| Llamar a Hooks para obtener datos | Contener JSX complejo |
| Manejar loading/error states | Tener estilos inline |
| Pasar datos a componentes presentacionales | Manipular datos directamente |
| Manejar eventos y callbacks | Hacer cálculos de negocio |

**Ubicación:** `src/features/[feature]/containers/` o sufijo `Container`

**Ejemplo:**

```typescript
// ✅ CORRECTO: Container Component
// features/clients/containers/ClientListContainer.tsx

import { useClients } from '../hooks/useClients';
import { ClientList } from '../components/ClientList';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { ErrorMessage } from '@/components/ui/error-message';

export function ClientListContainer() {
  // 1. Call hooks to get data
  const { data: clients, isLoading, error } = useClients(1, 10);
  const deleteMutation = useDeleteClient();

  // 2. Handle application flow logic
  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  // 3. Handle callbacks
  const handleDelete = (id: string) => {
    if (confirm('¿Eliminar cliente?')) {
      deleteMutation.mutate(id);
    }
  };

  // 4. Pass data and callbacks to presentational component
  return (
    <ClientList
      clients={clients}
      onDelete={handleDelete}
      isDeleting={deleteMutation.isPending}
    />
  );
}
```

### ⚪ Componentes Presentacionales (Dumb/Presentational)

**Responsabilidades:**

| ✅ DEBE | ❌ NO DEBE |
|---------|-----------|
| Renderizar UI pura | Llamar a Hooks de datos (useClients, useAuth, etc.) |
| Recibir datos por props | Hacer peticiones HTTP |
| Disparar callbacks | Contener lógica de negocio |
| Usar hooks de UI (useState, useCallback) | Manejar estados globales |

**Ubicación:** `src/features/[feature]/components/` o `src/components/`

**Ejemplo:**

```typescript
// ✅ CORRECTO: Presentational Component
// features/clients/components/ClientList.tsx

interface ClientListProps {
  clients: Client[];
  onDelete: (id: string) => void;
  isDeleting: boolean;
}

export function ClientList({ clients, onDelete, isDeleting }: ClientListProps) {
  // ✅ OK: UI-only hooks
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="client-list">
      <h2>Lista de Clientes</h2>
      {clients.map(client => (
        <ClientListItem
          key={client.id}
          client={client}
          isSelected={selectedId === client.id}
          onSelect={setSelectedId}
          onDelete={onDelete}
          isDeleting={isDeleting}
        />
      ))}
    </div>
  );
}
```

```typescript
// ❌ INCORRECTO: Presentational component calling hooks
export function ClientList() {
  // ❌ NO! Hook de datos en componente presentacional
  const { data: clients } = useClients();

  return <div>...</div>;
}
```

---

## 2. Capa de Aplicación (Application Layer)

### Hooks (useXXX)

**Reglas Estrictas:**

| ✅ DEBE | ❌ NO DEBE |
|---------|-----------|
| Llamar a Services | Contener lógica de negocio |
| Configurar React Query | Transformar datos |
| Manejar cache invalidation | Hacer validaciones de negocio |
| Retornar loading/error/data | Manipular DOM |

**Ejemplo:**

```typescript
// ✅ CORRECTO: Hook limpio
// features/clients/hooks/useClients.ts

export const useClients = (page = 1, limit = 10) => {
  return useQuery({
    queryKey: ['clients', page, limit],
    queryFn: () => ClientService.getClients(page, limit), // ✅ Llama al Service
  });
};

export const useCreateClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateClientDto) => ClientService.createClient(data), // ✅ Llama al Service
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] }); // ✅ Cache management
    },
  });
};
```

```typescript
// ❌ INCORRECTO: Hook con lógica de negocio
export const useClients = () => {
  return useQuery({
    queryKey: ['clients'],
    queryFn: async () => {
      const response = await clientApi.getClients(); // ❌ Llamada directa a API

      // ❌ Transformación de datos en el hook
      return response.map(client => ({
        ...client,
        fullName: `${client.firstName} ${client.lastName}`,
        age: calculateAge(client.birthDate),
      }));
    },
  });
};
```

---

## 3. Capa de Lógica de Negocio (Business Logic Layer)

### Services (XXXService)

**Reglas Estrictas:**

| ✅ DEBE | ❌ NO DEBE |
|---------|-----------|
| Contener lógica de negocio | Tener lógica de UI |
| Transformar datos (snake_case → camelCase) | Hacer peticiones HTTP directamente |
| Validar datos | Usar React hooks |
| Calcular valores | Manejar estado de React |
| Aplicar filtros de negocio | Manipular el DOM |
| Orquestar múltiples llamadas | Navegar entre páginas |

**Ejemplo:**

```typescript
// ✅ CORRECTO: Service con lógica de negocio
// services/clients/client.service.ts

export class ClientService {
  // ==================== Business Logic ====================

  static async getClients(page: number, limit: number) {
    // 1. Llamada a API
    const response = await clientApi.getClients(page, limit);

    // 2. Transformación de datos (snake_case → camelCase)
    return this.transformClientList(response);
  }

  static async createClient(data: CreateClientDto) {
    // 1. Validación de negocio
    const validation = this.validateClientData(data);
    if (!validation.valid) {
      throw new Error(validation.error);
    }

    // 2. Transformación antes de enviar
    const apiData = this.toSnakeCase(data);

    // 3. Llamada a API
    const response = await clientApi.createClient(apiData);

    // 4. Transformación de respuesta
    return this.transformClient(response);
  }

  // ==================== Transformation Methods ====================

  private static transformClientList(clients: any[]): Client[] {
    return clients.map(client => this.transformClient(client));
  }

  private static transformClient(apiClient: any): Client {
    return {
      id: apiClient.id,
      firstName: apiClient.first_name,        // snake_case → camelCase
      lastName: apiClient.last_name,
      email: apiClient.email,
      phone: apiClient.phone_number,
      dateOfBirth: apiClient.date_of_birth,
      fullName: this.getFullName(            // Cálculo de negocio
        apiClient.first_name,
        apiClient.last_name
      ),
      age: this.calculateAge(apiClient.date_of_birth), // Cálculo de negocio
      isActive: apiClient.status === 'active',
      createdAt: new Date(apiClient.created_at),
      updatedAt: new Date(apiClient.updated_at),
    };
  }

  private static toSnakeCase(data: CreateClientDto): any {
    return {
      first_name: data.firstName,
      last_name: data.lastName,
      email: data.email,
      phone_number: data.phone,
      date_of_birth: data.dateOfBirth,
    };
  }

  // ==================== Business Rules ====================

  private static validateClientData(data: CreateClientDto): ValidationResult {
    // Validación de edad mínima
    const age = this.calculateAge(data.dateOfBirth);
    if (age < 18) {
      return { valid: false, error: 'El cliente debe ser mayor de 18 años' };
    }

    // Validación de email corporativo (ejemplo de regla de negocio)
    if (data.email.endsWith('@competitor.com')) {
      return { valid: false, error: 'No se permiten emails de competidores' };
    }

    return { valid: true };
  }

  // ==================== Calculations ====================

  private static getFullName(firstName: string, lastName: string): string {
    return `${firstName} ${lastName}`.trim();
  }

  private static calculateAge(dateOfBirth: string): number {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  }

  // ==================== Filters ====================

  static filterActiveClients(clients: Client[]): Client[] {
    return clients.filter(client => client.isActive);
  }

  static sortClientsByName(clients: Client[]): Client[] {
    return [...clients].sort((a, b) =>
      a.fullName.localeCompare(b.fullName)
    );
  }
}
```

```typescript
// ❌ INCORRECTO: Service con llamadas HTTP directas
export class ClientService {
  static async getClients() {
    // ❌ NO! Llamada HTTP directa
    const response = await axios.get('http://api.example.com/clients');
    return response.data;
  }
}

// ❌ INCORRECTO: Service con lógica de UI
export class ClientService {
  static async createClient(data: CreateClientDto) {
    const client = await clientApi.createClient(data);

    // ❌ NO! Navegación en el service
    window.location.href = '/clients';

    return client;
  }
}
```

---

## 4. Capa de Acceso a Datos (Data Access Layer)

### API Layer

**Reglas Estrictas:**

| ✅ DEBE | ❌ NO DEBE |
|---------|-----------|
| Ser el único punto de contacto con Backend | Transformar datos |
| Ejecutar peticiones HTTP | Contener lógica de negocio |
| Configurar axios/fetch | Validar reglas de negocio |
| Manejar errores HTTP comunes (401, 500) | Hacer cálculos |
| Definir endpoints | Manipular el DOM |

**Ejemplo:**

```typescript
// ✅ CORRECTO: API Layer puro
// api/clients/client.api.ts

import apiClient from '@/lib/api-client';

export const clientApi = {
  // ✅ Solo peticiones HTTP
  getClients: async (page: number, limit: number): Promise<any[]> => {
    const response = await apiClient.get(`/clients`, {
      params: { page, limit },
    });
    return response.data;
  },

  getClient: async (id: string): Promise<any> => {
    const response = await apiClient.get(`/clients/${id}`);
    return response.data;
  },

  createClient: async (data: any): Promise<any> => {
    const response = await apiClient.post('/clients', data);
    return response.data;
  },

  updateClient: async (id: string, data: any): Promise<any> => {
    const response = await apiClient.put(`/clients/${id}`, data);
    return response.data;
  },

  deleteClient: async (id: string): Promise<void> => {
    await apiClient.delete(`/clients/${id}`);
  },
};
```

```typescript
// ❌ INCORRECTO: API Layer con lógica de negocio
export const clientApi = {
  getClients: async () => {
    const response = await apiClient.get('/clients');

    // ❌ NO! Transformación de datos
    return response.data.map(client => ({
      ...client,
      fullName: `${client.first_name} ${client.last_name}`,
    }));
  },
};
```

### Cliente HTTP Centralizado

```typescript
// ✅ lib/api-client.ts - Configuración centralizada

import axios from 'axios';
import { AuthService } from '@/services/auth/auth.service';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: Add auth token
apiClient.interceptors.request.use(
  (config) => {
    const authData = AuthService.loadAuthFromStorage();
    if (authData?.token) {
      config.headers.Authorization = `Bearer ${authData.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: Handle common errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401: Unauthorized
    if (error.response?.status === 401) {
      AuthService.clearAuthFromStorage();
      window.location.href = '/login';
    }

    // Handle 500: Server Error
    if (error.response?.status === 500) {
      console.error('Server error:', error);
    }

    return Promise.reject(error);
  }
);

export default apiClient;
```

---

## 5. Directory Structure

```
src/
├── features/                      # Feature-based organization
│   └── clients/
│       ├── containers/           # 🟢 Smart Components
│       │   ├── ClientListContainer.tsx
│       │   ├── ClientDetailContainer.tsx
│       │   └── ClientFormContainer.tsx
│       │
│       ├── components/           # ⚪ Dumb Components
│       │   ├── ClientList.tsx
│       │   ├── ClientListItem.tsx
│       │   ├── ClientCard.tsx
│       │   └── ClientForm.tsx
│       │
│       ├── hooks/                # Application Layer
│       │   └── useClients.ts     # React Query hooks
│       │
│       └── pages/                # Route pages (delegate to containers)
│           ├── ClientListPage.tsx
│           └── ClientDetailPage.tsx
│
├── services/                      # Business Logic Layer
│   └── clients/
│       └── client.service.ts     # Business logic & transformations
│
├── api/                          # Data Access Layer
│   └── clients/
│       └── client.api.ts         # HTTP requests only
│
├── components/                    # Shared presentational components
│   ├── ui/                       # Base UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── input.tsx
│   └── shared/                   # Shared business components
│       ├── LoadingSpinner.tsx
│       └── ErrorMessage.tsx
│
├── lib/                          # Utilities
│   ├── api-client.ts            # Axios instance
│   └── utils.ts                 # Generic helpers
│
└── store/                        # Global state (Zustand)
    └── auth.store.ts            # Delegates to AuthService
```

---

## 6. Flujo de Datos Completo

### Ejemplo: Obtener y Mostrar Lista de Clientes

```
┌─────────────────────────────────────────────────────────┐
│ 1. USER INTERACTION                                      │
│    User visits /clients                                  │
└─────────────────────────────────────────────────────────┘
                        ▼
┌─────────────────────────────────────────────────────────┐
│ 2. PAGE COMPONENT (Route)                               │
│    ClientListPage.tsx                                    │
│    └─> Renders ClientListContainer                      │
└─────────────────────────────────────────────────────────┘
                        ▼
┌─────────────────────────────────────────────────────────┐
│ 3. CONTAINER COMPONENT (Smart)                          │
│    ClientListContainer.tsx                               │
│    const { data, isLoading } = useClients(1, 10);      │
│    └─> Calls Hook                                        │
└─────────────────────────────────────────────────────────┘
                        ▼
┌─────────────────────────────────────────────────────────┐
│ 4. HOOK (Application Layer)                             │
│    useClients.ts                                         │
│    queryFn: () => ClientService.getClients(1, 10)      │
│    └─> Calls Service                                     │
└─────────────────────────────────────────────────────────┘
                        ▼
┌─────────────────────────────────────────────────────────┐
│ 5. SERVICE (Business Logic Layer)                       │
│    ClientService.getClients()                            │
│    1. const response = await clientApi.getClients()     │
│    2. return this.transformClientList(response)         │
│    └─> Calls API & transforms data                      │
└─────────────────────────────────────────────────────────┘
                        ▼
┌─────────────────────────────────────────────────────────┐
│ 6. API LAYER (Data Access Layer)                        │
│    clientApi.getClients()                                │
│    await apiClient.get('/clients')                       │
│    └─> Makes HTTP request                               │
└─────────────────────────────────────────────────────────┘
                        ▼
                  [ Backend API ]
                        ▼
                  (Response returns)
                        ▼
┌─────────────────────────────────────────────────────────┐
│ 7. DATA FLOWS BACK                                      │
│    API → Service (transform) → Hook (cache) →           │
│    Container (state) → Presentational (render)          │
└─────────────────────────────────────────────────────────┘
```

---

## 7. Checklist de Implementación

### ✅ Phase 1: API Layer

- [ ] Crear cliente HTTP centralizado (`lib/api-client.ts`)
- [ ] Configurar interceptors (auth, error handling)
- [ ] Crear módulos API por feature (solo HTTP calls)
- [ ] Verificar que NO contengan lógica de negocio

### ✅ Phase 2: Services Layer

- [ ] Crear Services por feature
- [ ] Mover toda la transformación de datos desde hooks/components
- [ ] Implementar métodos de transformación (snake_case → camelCase)
- [ ] Implementar validaciones de negocio
- [ ] Implementar cálculos y filtros

### ✅ Phase 3: Hooks Layer

- [ ] Limpiar hooks: solo React Query + llamadas a Services
- [ ] Eliminar lógica de negocio de hooks
- [ ] Configurar estrategias de cache
- [ ] Implementar invalidaciones correctas

### ✅ Phase 4: Components Layer

- [ ] Identificar componentes Smart vs Dumb
- [ ] Crear carpetas `containers/` y `components/`
- [ ] Mover lógica de datos a Containers
- [ ] Convertir componentes a Presentational (props-based)
- [ ] Eliminar hooks de datos de componentes Dumb

### ✅ Phase 5: Testing & Documentation

- [ ] Tests unitarios para Services (sin React)
- [ ] Tests de integración para Hooks
- [ ] Tests de componentes Presentational (Storybook)
- [ ] Actualizar documentación

---

## 8. Reglas de Oro

### ❌ Prohibiciones Absolutas

1. **Hook:** ❌ NO transformar datos, NO lógica de negocio
2. **Service:** ❌ NO usar React hooks, NO manipular DOM, NO llamadas HTTP directas
3. **API Layer:** ❌ NO transformar datos, NO lógica de negocio
4. **Presentational Component:** ❌ NO llamar hooks de datos, NO fetch
5. **Container Component:** ❌ NO JSX complejo, NO estilos inline

### ✅ Principios Clave

1. **Single Responsibility:** Cada capa tiene UNA responsabilidad
2. **Dependency Rule:** Las capas superiores dependen de las inferiores, nunca al revés
3. **Testability:** Cada capa debe ser testeable independientemente
4. **Reusability:** Los Services son reutilizables fuera de React

---

## 9. Ejemplos de Refactorización

### Antes ❌ - Todo mezclado

```typescript
// ❌ Component haciendo TODO
export function ClientListPage() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // ❌ Fetch directo
    axios.get('http://api.com/clients')
      .then(res => {
        // ❌ Transformación en el componente
        const transformed = res.data.map(c => ({
          ...c,
          fullName: `${c.first_name} ${c.last_name}`,
          age: new Date().getFullYear() - new Date(c.dob).getFullYear(),
        }));
        setClients(transformed);
      });
  }, []);

  // ❌ JSX complejo con lógica
  return (
    <div>
      {loading ? <Spinner /> : (
        <table>
          {clients.map(client => (
            <tr>
              <td>{client.fullName}</td>
              <td>{client.age} años</td>
            </tr>
          ))}
        </table>
      )}
    </div>
  );
}
```

### Después ✅ - Separado correctamente

```typescript
// 1️⃣ API Layer
export const clientApi = {
  getClients: async () => {
    const response = await apiClient.get('/clients');
    return response.data;
  },
};

// 2️⃣ Service Layer
export class ClientService {
  static async getClients() {
    const response = await clientApi.getClients();
    return this.transformClients(response);
  }

  private static transformClients(clients: any[]): Client[] {
    return clients.map(c => ({
      id: c.id,
      firstName: c.first_name,
      lastName: c.last_name,
      fullName: `${c.first_name} ${c.last_name}`,
      age: this.calculateAge(c.date_of_birth),
    }));
  }

  private static calculateAge(dob: string): number {
    return new Date().getFullYear() - new Date(dob).getFullYear();
  }
}

// 3️⃣ Hook Layer
export const useClients = () => {
  return useQuery({
    queryKey: ['clients'],
    queryFn: () => ClientService.getClients(),
  });
};

// 4️⃣ Container Component
export function ClientListContainer() {
  const { data: clients, isLoading } = useClients();

  if (isLoading) return <LoadingSpinner />;

  return <ClientList clients={clients} />;
}

// 5️⃣ Presentational Component
interface ClientListProps {
  clients: Client[];
}

export function ClientList({ clients }: ClientListProps) {
  return (
    <table>
      {clients.map(client => (
        <ClientListItem key={client.id} client={client} />
      ))}
    </table>
  );
}

// 6️⃣ Page (Route)
export function ClientListPage() {
  return <ClientListContainer />;
}
```

---

## 10. Preguntas Frecuentes

### ¿Dónde va el código de...?

| Código | Capa | Razón |
|--------|------|-------|
| `axios.get()` | API Layer | Petición HTTP |
| `snake_case → camelCase` | Service | Transformación de datos |
| `useQuery()` | Hook | React Query setup |
| `if (loading) return <Spinner />` | Container | Flujo de aplicación |
| `<button onClick={...}>` | Presentational | UI pura |
| Calcular edad | Service | Lógica de negocio |
| Validar email | Service | Regla de negocio |
| `navigate()` | Hook | Navegación |
| `useState()` para toggle | Presentational | Estado UI local |

### ¿Cuándo crear un Container vs usar directamente un Presentational?

- **Crear Container** cuando necesitas datos del backend o estado complejo
- **Usar directo Presentational** para componentes que solo reciben props estáticas

---

## Conclusión

Esta arquitectura garantiza:

✅ **Separación clara de responsabilidades**
✅ **Código testeable en cada capa**
✅ **Reutilización de lógica de negocio**
✅ **Mantenibilidad a largo plazo**
✅ **Escalabilidad del equipo**

**Regla final:** Si tienes dudas sobre dónde va tu código, pregúntate:
1. ¿Es UI? → Presentational Component
2. ¿Es flujo de la app? → Container Component
3. ¿Es React Query? → Hook
4. ¿Es lógica de negocio? → Service
5. ¿Es HTTP? → API Layer
