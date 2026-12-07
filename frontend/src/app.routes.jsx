import { createBrowserRouter } from "react-router-dom";
import Register from "./features/auth/pages/register";
import Login from "./features/auth/pages/login";
import LandingPage from "./features/auth/pages/landingPage";
import Home from "./features/interview/pages/home";
import Interview from "./features/interview/pages/interview";
import Protected from "./features/auth/components/Protected";

export const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/home",
        element: <Protected><Home /></Protected>
    },
    {
        path: "/",
        element: <LandingPage />
    },
    {
        path: "/interview/:interviewId",
        element: <Protected><Interview /></Protected>
    }


 ])