import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Presentation from "@/pages/Presentation";

function App() {
  return (
    <div className="App" data-testid="app-root">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Presentation />} />
          <Route path="*" element={<Presentation />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
