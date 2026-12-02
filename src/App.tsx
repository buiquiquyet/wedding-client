import { Navigate, Route, Routes } from "react-router-dom";
import InvitationPage from "./pages/InvitationPage";

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate
            to="/vantuyenthudiuwedding/ban-quyet-va-nguoi-thuong"
            replace
          />
        }
      />
      <Route
        path="/vantuyenthudiuwedding/:guestSlug"
        element={<InvitationPage />}
      />
      <Route
        path="*"
        element={
          <Navigate
            to="/vantuyenthudiuwedding/ban-quyet-va-nguoi-thuong"
            replace
          />
        }
      />
    </Routes>
  );
}
