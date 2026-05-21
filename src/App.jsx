import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Process from "./pages/Process";
import Viewer from "./pages/Viewer";

function App() {

  return (

    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/process" element={<Process />} />

      <Route path="/viewer" element={<Viewer />} />

    </Routes>
  );
}

export default App;