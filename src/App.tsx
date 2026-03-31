import { Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from './features/auth/pages/LoginPage';
import { RegisterPage } from './features/auth/pages/RegisterPage';
import { FacebookCallbackPage } from './features/auth/pages/FacebookCallbackPage';
import { ProtectedRoute } from './components/shared/ProtectedRoute';
import { MainLayout } from './components/shared/MainLayout';
import { PublicLayout } from './components/shared/PublicLayout';
import { DashboardPage } from './features/dashboard/pages/DashboardPage';
import { ClientsPage } from './features/clients/pages/ClientsPage';
import { ClientDetailPage } from './features/clients/pages/ClientDetailPage';
import { ChatPage } from './features/clients/pages/ChatPage';
import { RoutinesPage } from './features/routines/pages/RoutinesPage';
import { RoutineDetailPage } from './features/routines/pages/RoutineDetailPage';
import { RoutineEditPage } from './features/routines/pages/RoutineEditPage';
import { RoutineAssignPage } from './features/routines/pages/RoutineAssignPage';
import { NutritionPage } from './features/nutrition/pages/NutritionPage';
import { NutritionDetailPage } from './features/nutrition/pages/NutritionDetailPage';
import { NutritionEditPage } from './features/nutrition/pages/NutritionEditPage';
import { NutritionAssignPage } from './features/nutrition/pages/NutritionAssignPage';
import { AIChatPage } from './features/chat';
import { ConversationChatPage } from './features/conversation';
import { SettingsPage } from './features/settings';
import { LandingPage } from './features/marketing/pages/LandingPage';
import { FeaturesPage } from './features/marketing/pages/FeaturesPage';
import { PricingPage } from './features/marketing/pages/PricingPage';
import { ContactPage } from './features/marketing/pages/ContactPage';
import { ToastProvider } from './contexts/ToastContext';

function App() {
  return (
    <ToastProvider>
      <Routes>
      {/* Public Marketing Pages */}
      <Route
        path="/"
        element={
          <PublicLayout>
            <LandingPage />
          </PublicLayout>
        }
      />
      <Route
        path="/features"
        element={
          <PublicLayout>
            <FeaturesPage />
          </PublicLayout>
        }
      />
      <Route
        path="/pricing"
        element={
          <PublicLayout>
            <PricingPage />
          </PublicLayout>
        }
      />
      <Route
        path="/contact"
        element={
          <PublicLayout>
            <ContactPage />
          </PublicLayout>
        }
      />

      {/* Auth Pages */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/auth/facebook/callback" element={<FacebookCallbackPage />} />

      {/* Protected Admin Pages */}
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Navigate to="/app/dashboard" replace />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/app/dashboard"
        element={
          <ProtectedRoute>
            <MainLayout>
              <DashboardPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/app/clients"
        element={
          <ProtectedRoute>
            <MainLayout>
              <ClientsPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/app/clients/:id"
        element={
          <ProtectedRoute>
            <MainLayout>
              <ClientDetailPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/app/chat"
        element={
          <ProtectedRoute>
            <MainLayout>
              <ChatPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/app/routines"
        element={
          <ProtectedRoute>
            <MainLayout>
              <RoutinesPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/app/routines/:id"
        element={
          <ProtectedRoute>
            <MainLayout>
              <RoutineDetailPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/app/routines/:id/edit"
        element={
          <ProtectedRoute>
            <MainLayout>
              <RoutineEditPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/app/routines/assign"
        element={
          <ProtectedRoute>
            <MainLayout>
              <RoutineAssignPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/app/routines/:id/assign"
        element={
          <ProtectedRoute>
            <MainLayout>
              <RoutineAssignPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/app/nutrition"
        element={
          <ProtectedRoute>
            <MainLayout>
              <NutritionPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/app/nutrition/:id"
        element={
          <ProtectedRoute>
            <MainLayout>
              <NutritionDetailPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/app/nutrition/:id/edit"
        element={
          <ProtectedRoute>
            <MainLayout>
              <NutritionEditPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/app/nutrition/assign"
        element={
          <ProtectedRoute>
            <MainLayout>
              <NutritionAssignPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/app/nutrition/:id/assign"
        element={
          <ProtectedRoute>
            <MainLayout>
              <NutritionAssignPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/app/ai-chat"
        element={
          <ProtectedRoute>
            <MainLayout>
              <AIChatPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/app/conversation"
        element={
          <ProtectedRoute>
            <MainLayout>
              <ConversationChatPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/app/settings"
        element={
          <ProtectedRoute>
            <MainLayout>
              <SettingsPage />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      </Routes>
    </ToastProvider>
  );
}

export default App;
