import { Navigate, Route, Routes } from "react-router";
import { Uklad } from "./components/Uklad";
import { RecepcjaStrona } from "./pages/RecepcjaStrona";

export default function App() {
    return (
      <Routes>
          <Route element={<Uklad />}>
              <Route path="/" element={<Navigate to="/recepcja" replace />} />
              <Route path="/recepcja" element={<RecepcjaStrona />} />
          </Route>
      </Routes>
    );
}