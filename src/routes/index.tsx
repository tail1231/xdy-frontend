import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";
import Layout from "@/components/Layout";
import ProtectedLayout from "@/components/ProtectedLayout";
import Login from "@/pages/login";
import Register from "@/pages/register";
import ChangePassword from "@/pages/change-password";
import Dashboard from "@/pages/dashboard";
import OrderList from "@/pages/order-management/order-list";
import CustomerList from "@/pages/customer-management/customer-list";
import EditOrder from "@/pages/order-management/edit-order";
import CreateOrder from "@/pages/order-management/create-order";
import OrderDetail from "@/pages/order-management/order-detail";
import InventoryList from "@/pages/inventory-management/index";
import EditInventory from "@/pages/inventory-management/edit-inventory";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/change-password",
    element: <ChangePassword />,
  },
  {
    path: "/",
    element: <ProtectedLayout />,
    children: [
      {
        path: "/",
        element: <Layout />,
        children: [
          {
            path: "",
            element: <Navigate to="/dashboard" replace />,
          },
          {
            path: "/dashboard",
            element: <Dashboard />,
          },
          {
            path: "/order-management",
            element: <Outlet />,
            children: [
              {
                path: "",
                element: <Navigate to="order-list" replace={true} />,
              },
              {
                path: "order-list",
                element: <OrderList />,
              },
              {
                path: "create-order",
                element: <CreateOrder />,
              },
              {
                path: "edit-order",
                element: <EditOrder />,
              },
              {
                path: "order-detail",
                element: <OrderDetail />,
              },
            ],
          },
          {
            path: "/customer-management",
            element: <Outlet />,
            children: [
              {
                path: "",
                element: <Navigate to="customer-list" replace={true} />,
              },
              {
                path: "customer-list",
                element: <CustomerList />,
              },
            ],
          },
          {
            path: "/inventory-management",
            element: <Outlet />,
            children: [
              {
                path: "",
                element: <Navigate to="inventory-list" replace={true} />,
              },
              {
                path: "inventory-list",
                element: <InventoryList />,
              },
              {
                path: "edit-inventory",
                element: <EditInventory />,
              },
            ],
          },
        ],
      },
    ],
  },
  // 404页面路由
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

export default router;
