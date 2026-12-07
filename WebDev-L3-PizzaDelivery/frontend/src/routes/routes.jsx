import { createBrowserRouter } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import VerifyEmailPage from '../pages/VerifyEmailPage';
import ForgotPasswordPage from '../pages/ForgotPasswordPage';
import ResetPasswordPage from '../pages/ResetPasswordPage';
import ProfilePage from '../pages/ProfilePage';
import MenuPage from '../pages/MenuPage';
import PizzaBuilderPage from '../pages/PizzaBuilderPage';
import CustomPizzaBuilderPage from '../pages/CustomPizzaBuilderPage';
import CartPage from '../pages/CartPage';
import CheckoutPage from '../pages/CheckoutPage';
import OrderDetailsPage from '../pages/OrderDetailsPage';
import MyOrdersPage from '../pages/MyOrdersPage';
import AdminLoginPage from '../pages/AdminLoginPage';
import AdminDashboardPage from '../pages/AdminDashboardPage';
import NotFoundPage from '../pages/NotFoundPage';
import {
  AdminLoginRoute,
  AdminOnlyRoute,
  AppLayout,
  ProtectedRoute,
  PublicOnlyRoute
} from './routeGuards';

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      {
        element: <AdminLoginRoute />,
        children: [{ path: '/admin/login', element: <AdminLoginPage /> }]
      },
      {
        element: <PublicOnlyRoute />,
        children: [
          { path: '/login', element: <LoginPage /> },
          { path: '/register', element: <RegisterPage /> }
        ]
      },
      { path: '/verify-email', element: <VerifyEmailPage /> },
      { path: '/forgot-password', element: <ForgotPasswordPage /> },
      { path: '/reset-password', element: <ResetPasswordPage /> },
      { path: '/builder', element: <CustomPizzaBuilderPage /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: '/profile', element: <ProfilePage /> },
          { path: '/checkout', element: <CheckoutPage /> },
          { path: '/orders/:id', element: <OrderDetailsPage /> },
          { path: '/my-orders', element: <MyOrdersPage /> }
        ]
      },
      { path: '/menu', element: <MenuPage /> },
      { path: '/pizza/:id', element: <PizzaBuilderPage /> },
      { path: '/cart', element: <CartPage /> },
      {
        element: <AdminOnlyRoute />,
        children: [{ path: '/admin', element: <AdminDashboardPage /> }]
      },
      { path: '*', element: <NotFoundPage /> }
    ]
  }
]);
