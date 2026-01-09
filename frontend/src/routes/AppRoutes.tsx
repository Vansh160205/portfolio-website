import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Landing from "../pages/Landing";
import Contact from "../pages/Contact";
import Enquiries from "../pages/Enquiries";
import ProtectedRoute from "./ProtectedRoutes";
import Login from "../pages/Login";

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: "/", element: <Landing /> },
      { path: "/contact", element: <Contact /> },
      { path: "/login", element: <Login /> },
      { element: <ProtectedRoute/>, children:[{path:"/enquiries", element:<Enquiries/>}]}
    ]
  }
]);

const AppRoutes = () => <RouterProvider router={router} />;

export default AppRoutes;
