import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import AlbumsPage from "./pages/AlbumsPage";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/albums"
        element={
          <ProtectedRoute>
            <AlbumsPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;

