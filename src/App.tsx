import Index from "./pages/Index";
import Programa from "./pages/Programa";
import NotFound from "./pages/NotFound";

// Três páginas não precisam de biblioteca de rotas: menos código de terceiros, menos brecha.
const App = () => {
  const caminho = window.location.pathname.replace(/\/+$/, "") || "/";
  if (caminho === "/" || caminho === "/index.html") return <Index />;
  if (caminho === "/programa") return <Programa />;
  return <NotFound />;
};

export default App;
