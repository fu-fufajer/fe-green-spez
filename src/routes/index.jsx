import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import WelcomePage from "../pages/WelcomePage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import Template from "../Template";
import DashboardPage from "../pages/DashboardPage";
import AddPlantPage from "../pages/AddPlantPage";
import PlantDetailPage from "../pages/PlantDetailPage";
import AddUpdatePage from "../pages/AddUpdatePage";
import { auth } from "../middleware/auth";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Template />,
        children: [
            { path: "/", element: <App /> },
            { path: "/login", element: <LoginPage /> },
            { path: "/register", element: <RegisterPage /> }
        ]
    },
    {
        path: "/",
        element: <Template />,
        loader: auth,
        children: [
            { path: "/dashboard", element: <DashboardPage /> },
            { path: "/plants/add", element: <AddPlantPage /> },
            { path: "/plants/:id", element: <PlantDetailPage /> },
            { path: "/plants/:id/updates/add", element: <AddUpdatePage /> }
        ]
    }
]);
