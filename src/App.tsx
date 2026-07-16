import Layouts from "./Components/Layouts";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Graficos from "./Components/Pages/Graficos";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layouts />}></Route>
          <Route path="/Graficos" element={<Graficos />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
