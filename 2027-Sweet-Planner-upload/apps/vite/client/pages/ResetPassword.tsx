import { Navigate } from "react-router-dom"

// Password accounts were replaced by Google sign-in; old reset links go to the welcome page.
export default function ResetPassword() {
  return <Navigate to="/auth" replace />
}
