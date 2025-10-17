import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./app/modules/auth/components/core/Auth";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./app/routing/AppRoutes";
import Toster from "./app/utlis/toaster";
import { createRoot } from "react-dom/client";
// Apps
import './_metronic/assets/fonticon/fonticon.css'
import './_metronic/assets/keenicons/duotone/style.css'
import './_metronic/assets/keenicons/outline/style.css'
import './_metronic/assets/keenicons/solid/style.css'
import './_metronic/assets/sass/style.scss'
import './_metronic/assets/sass/plugins.scss'
import './_metronic/assets/sass/style.react.scss'

const queryClient = new QueryClient()
const container = document.getElementById('root')

if (container) {
  createRoot(container).render(
        <AuthProvider>
          <QueryClientProvider client={queryClient}>
            <BrowserRouter>
              <AppRoutes />
              <Toster />
            </BrowserRouter>
          </QueryClientProvider>
        </AuthProvider>
  );
}

