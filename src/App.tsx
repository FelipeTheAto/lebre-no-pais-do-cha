import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Programa from "./pages/Programa";
import NotFound from "./pages/NotFound";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/programa" element={<Programa />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
