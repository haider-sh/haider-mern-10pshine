import App from "./App.js";
import Home from "./pages/Dashboard.tsx";
import Login from "./pages/Login.js";
import PasswordReset from "./pages/ResetPassword.tsx";
import Signup from "./pages/Signup.js";
import PrivateRoutes from "./PrivateRoutes.tsx";

const routes = [
    {
        element: <PrivateRoutes />,
        children: [
            {
                path: "/",
                element: <App />,
                children: [
                    {
                        index: true,
                        element: <Home />
                    },                
                ]
            },
        ]
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/resetPassword",
        element: <PasswordReset />
    },
    {
        path: "/signup",
        element: <Signup />
    }
];

export default routes;