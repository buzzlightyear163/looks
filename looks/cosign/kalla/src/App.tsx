import { Navigate, Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import { Docs } from "./pages/Docs";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/docs/*" element={<Docs />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
