import { Route, Routes } from "react-router";
import RootLayout from "./layout/root.layout";
import PublicLayout from "./layout/public.layout";
import AdminLayout from "./layout/admin.layout";
import AuthLayout from "./layout/auth.layout";
import HomePage from "./pages/public/home.page";
import DashboardPage from "./pages/admin/dasboard.page";
import ProfilePage from "./pages/admin/profile.page";
import ChatPage from "./pages/admin/chat.page";
import LoginPage from "./pages/auth/login.page";
import RegisterPage from "./pages/auth/register.page";
import NotFoundPage from "./pages/public/not-found.page";

const App = () => {
  return (
  <Routes>
    <Route element={<RootLayout />}>
      
      {/* Public */}
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="*" index element={<NotFoundPage />} />
      </Route>
      
      {/* Private */}
      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="chat" index element={<ChatPage />} />
      </Route>


      {/* Auth */}

    </Route>
      <Route path="auth" element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" index element={<RegisterPage />} />
      </Route>
  </Routes>
  )
}

export default App