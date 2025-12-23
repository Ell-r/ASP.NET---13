import {createBrowserRouter} from "react-router-dom";
import Home from "../pages/home/Home.tsx";
import CreateCountry from "../pages/Country/createCountry/CreateCountry.tsx";
import DeleteCountry from "../pages/Country/deleteCountry/DeleteCountry.tsx";
import UpdateCountry from "../pages/Country/updateCountry/UpdateCountry.tsx";
import CreateCity from "../pages/City/createCity/CreateCity.tsx";
import Cities from "../pages/City/cities/Cities.tsx";
import App from "../App.tsx";
import Login from "../pages/login/Login.tsx";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App/>,
        children: [
            {path: "", element: <Home/>},
            {path: "CreateCountry", element: <CreateCountry/>},
            {path: "DeleteCountry", element: <DeleteCountry/>},
            {path: "UpdateCountry", element: <UpdateCountry/>},
            {path: "CreateCity", element: <CreateCity/>},
            {path: "Cities/:id", element: <Cities/>},
            {path: "Login", element: <Login/>},
        ],
    },
]);