import { ThemeProvider } from "next-themes"
import { BrowserRouter, Route, Routes } from "./lib/router"
import Index from "./pages/Index"
import NotFound from "./pages/NotFound"
import DayView from "./pages/DayView"
import Auth from "./pages/Auth"
import { AuthProvider } from "./lib/auth"
import { PlannerProvider } from "./lib/planner"
import { RequireAuth } from "./components/RequireAuth"

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <AuthProvider>
      <PlannerProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/" element={<RequireAuth><Index /></RequireAuth>} />
          <Route path="/day/:date" element={<RequireAuth><DayView /></RequireAuth>} />
          <Route path="/auth" element={<Auth />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      </PlannerProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}
