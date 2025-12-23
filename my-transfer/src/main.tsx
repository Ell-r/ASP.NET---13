import React from "react";
import { createRoot } from 'react-dom/client'
import './index.css'
import "bootstrap/dist/css/bootstrap.css"
import "bootstrap/dist/js/bootstrap.js"
import { RouterProvider } from "react-router-dom";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {router} from "./router";

import {GoogleOAuthProvider} from "@react-oauth/google";
const CLIENT_ID = "481318276094-0j5bdn18h264hdpsuk36qqoqje510lre.apps.googleusercontent.com";


const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <GoogleOAuthProvider clientId={CLIENT_ID}>
            <QueryClientProvider client={queryClient}>
                <RouterProvider router={router} />
            </QueryClientProvider>
        </GoogleOAuthProvider>
    </React.StrictMode>
)
