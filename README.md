# Fitness Platform Admin Frontend

Modern, minimalist, and scalable React admin panel for fitness coaches and trainers built with **Clean Architecture** principles.

## ✨ Features

- **Authentication**: Secure login/registration with JWT + Facebook OAuth
- **Client Management**: Track profiles, progress, measurements, and photos
- **Workout Routines**: Create and assign custom training programs
- **Nutrition Plans**: Design meal plans with macro tracking
- **AI-Powered Planning**: Generate routines and nutrition plans with AI
- **Dashboard**: Comprehensive overview with analytics
- **PDF Export**: Professional workout and nutrition plan exports
- **Responsive Design**: Seamless experience on all devices

---

## 🏗️ Architecture

This project follows a **strict layered architecture** with clear separation of concerns:

```
┌─────────────────────────────────────┐
│  Presentation Layer                 │
│  (Container + Presentational)       │
└─────────────────────────────────────┘
              ▼
┌─────────────────────────────────────┐
│  Application Layer (Hooks)          │
└─────────────────────────────────────┘
              ▼
┌─────────────────────────────────────┐
│  Business Logic Layer (Services)    │
└─────────────────────────────────────┘
              ▼
┌─────────────────────────────────────┐
│  Data Access Layer (API)            │
└─────────────────────────────────────┘
```

**📖 See [ARCHITECTURE.md](./ARCHITECTURE.md) for complete architectural guidelines.**

### Key Architectural Principles

1. **Container/Presentational Pattern**: Smart components handle data, dumb components handle UI
2. **Service Layer**: All business logic, data transformations, and validations
3. **Clean Hooks**: Only React Query configuration, no business logic
4. **Pure API Layer**: Only HTTP requests, no transformations

---

## 🚀 Tech Stack

### Core
- **React** 19.2.0 - UI library
- **TypeScript** 5.9.3 - Type safety
- **Vite** 7.2.4 - Lightning-fast build tool

### Styling
- **Tailwind CSS** 4.1.17 - Utility-first CSS
- **Shadcn/UI** - Accessible component library built on Radix UI

### State & Data
- **Zustand** 5.0.8 - Global state management
- **TanStack React Query** 5.90.11 - Server state & caching
- **Axios** 1.13.2 - HTTP client

### Forms & Validation
- **React Hook Form** 7.66.1 - Form management
- **Zod** 4.1.13 - Schema validation

### Routing & Navigation
- **React Router** 7.9.6 - Client-side routing

### Additional Features
- **Recharts** 3.5.0 - Data visualization
- **Stripe** 5.4.1 - Payment processing
- **Lucide React** 0.555.0 - Icon library
- **date-fns** 4.1.0 - Date utilities

---

## 📋 Prerequisites

- **Node.js** 18+ and npm
- **Backend API** running (default: `http://localhost:3000/api`)

---

## 🎯 Quick Start

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev

# App available at http://localhost:5173
```

---

## 🔧 Environment Setup

Create a `.env` file:

```env
VITE_API_URL=http://localhost:3000/api
```

---

## 📜 Available Scripts

```bash
npm run dev          # Start development server with HMR
npm run build        # Build for production (TypeScript + Vite)
npm run preview      # Preview production build locally
npm run lint         # Run ESLint for code quality
```

---

## 📁 Project Structure

```
src/
├── features/                      # Feature modules
│   └── clients/
│       ├── containers/           # 🟢 Smart Components (data logic)
│       ├── components/           # ⚪ Presentational Components (UI only)
│       ├── hooks/                # React Query hooks
│       └── pages/                # Route pages
│
├── services/                      # 🆕 Business Logic Layer
│   ├── auth/                     # Authentication logic
│   ├── clients/                  # Client business rules
│   ├── routines/                 # Routine logic
│   ├── nutrition/                # Nutrition calculations
│   └── chat/                     # AI integration logic
│
├── api/                          # Data Access Layer (HTTP only)
│   ├── auth/
│   ├── clients/
│   ├── routines/
│   └── nutrition/
│
├── components/                    # Shared components
│   ├── ui/                       # Base UI components (shadcn/ui)
│   └── shared/                   # Shared business components
│
├── hooks/                        # Global custom hooks
├── lib/                          # Utilities & helpers
│   ├── api-client.ts            # Axios instance with interceptors
│   ├── schemas/                 # Zod validation schemas
│   └── utils.ts                 # Helper functions
│
├── store/                        # Global state (Zustand)
│   └── auth.store.ts            # Authentication state
│
├── types/                        # TypeScript definitions
└── App.tsx                       # Root component with routing
```

---

## 🎨 Design System

### Colors
- **Primary**: Green (#10B981) - Actions & highlights
- **Secondary**: Slate (#1E293B) - Backgrounds
- **Accent**: Orange (#F97316) - Special elements

### Components
- Built with **Shadcn/UI** (Radix UI primitives)
- Full **dark mode** support
- Accessible by default (ARIA compliant)

### Typography
- System font stack for optimal performance
- Responsive sizing with Tailwind utilities

---

## 🏛️ Architectural Patterns

### 1. Container/Presentational Pattern

```typescript
// ✅ Container Component (Smart)
export function ClientListContainer() {
  const { data, isLoading } = useClients(); // Data fetching

  if (isLoading) return <LoadingSpinner />;

  return <ClientList clients={data} />; // Passes data down
}

// ✅ Presentational Component (Dumb)
export function ClientList({ clients }: { clients: Client[] }) {
  return <div>{clients.map(c => <ClientCard key={c.id} client={c} />)}</div>;
}
```

### 2. Service Layer Pattern

```typescript
// ✅ Service handles business logic
export class ClientService {
  static async getClients(page: number, limit: number) {
    const response = await clientApi.getClients(page, limit);
    return this.transformClients(response); // Transform snake_case → camelCase
  }

  private static transformClients(clients: any[]): Client[] {
    return clients.map(c => ({
      id: c.id,
      firstName: c.first_name,  // Data transformation
      fullName: this.getFullName(c.first_name, c.last_name), // Business logic
      age: this.calculateAge(c.date_of_birth), // Calculation
    }));
  }
}
```

### 3. Clean Hooks Pattern

```typescript
// ✅ Hook only configures React Query
export const useClients = (page: number, limit: number) => {
  return useQuery({
    queryKey: ['clients', page, limit],
    queryFn: () => ClientService.getClients(page, limit), // Delegates to service
  });
};
```

### 4. Pure API Layer

```typescript
// ✅ API only makes HTTP requests
export const clientApi = {
  getClients: async (page: number, limit: number) => {
    const response = await apiClient.get('/clients', { params: { page, limit } });
    return response.data; // No transformation
  },
};
```

---

## 📚 Key Concepts

### Separation of Concerns

| Layer | Responsibility | Does NOT Handle |
|-------|---------------|-----------------|
| **Container** | Fetch data, handle loading/error | Complex JSX, styles |
| **Presentational** | Render UI | Data fetching, business logic |
| **Hook** | React Query setup | Business logic, transformations |
| **Service** | Business logic, transformations | React hooks, HTTP calls |
| **API** | HTTP requests | Business logic, transformations |

### Data Flow

```
User Action → Container → Hook → Service → API → Backend
                           ↓
                     Cache (React Query)
                           ↓
              Container → Presentational → UI
```

---

## 🧪 Best Practices

### Code Organization
- ✅ Feature-based folder structure
- ✅ Separate containers from presentational components
- ✅ Services handle all business logic
- ✅ Hooks are thin wrappers around React Query

### Type Safety
- ✅ Full TypeScript coverage
- ✅ Zod schemas for runtime validation
- ✅ Strongly typed API responses

### State Management
- ✅ React Query for server state
- ✅ Zustand for global client state
- ✅ Local useState for UI-only state

### Styling
- ✅ Tailwind utility classes
- ✅ No inline styles in production code
- ✅ Responsive-first approach

### Performance
- ✅ React Query caching
- ✅ Code splitting with lazy loading
- ✅ Optimistic updates

---

## 🔐 Authentication Flow

1. User logs in via JWT or Facebook OAuth
2. Token stored in sessionStorage (via AuthService)
3. Token added to all requests via Axios interceptor
4. Automatic redirect on 401 errors
5. Token cleared on logout

---

## 📖 Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Complete architectural guidelines
- **[CLAUDE.md](./CLAUDE.md)** - Coding guidelines and best practices

---

## 🤝 Contributing

1. Follow the architecture patterns defined in [ARCHITECTURE.md](./ARCHITECTURE.md)
2. All business logic goes in **Services**
3. Keep **Hooks** thin (only React Query)
4. Separate **Container** and **Presentational** components
5. Use **Zod** for all form validations
6. Write **TypeScript** for everything

---

## 📦 Build & Deploy

```bash
# Build for production
npm run build

# Output in /dist directory
# Deploy /dist to your hosting provider
```

---

## 🐛 Troubleshooting

### Port 5173 already in use
```bash
# Kill process on port 5173
npx kill-port 5173
npm run dev
```

### TypeScript errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### API connection issues
- Verify `VITE_API_URL` in `.env`
- Check backend is running
- Check CORS configuration on backend

---

## 📄 License

MIT License - See LICENSE file for details

---

## 🙏 Acknowledgments

- **Shadcn/UI** - Beautiful component library
- **Tailwind CSS** - Utility-first CSS framework
- **TanStack Query** - Powerful data synchronization
- **Radix UI** - Accessible primitives

---

## 📞 Support

For issues or questions:
1. Check [ARCHITECTURE.md](./ARCHITECTURE.md) for architectural questions
2. Check [CLAUDE.md](./CLAUDE.md) for coding guidelines
3. Review existing code patterns in the codebase

---

**Built with ❤️ using Clean Architecture principles**
