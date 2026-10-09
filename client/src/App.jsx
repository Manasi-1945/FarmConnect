import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>

        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Temporary Pages */}
        <Route
          path="/crops"
          element={
            <div className="p-10 text-center">
              <h1 className="text-3xl font-bold">Crops</h1>
              <p className="mt-3">
                Crops marketplace coming soon.
              </p>
            </div>
          }
        />

        <Route
          path="/about"
          element={
            <div className="p-10 text-center">
              <h1 className="text-3xl font-bold">
                About FarmConnect
              </h1>
            </div>
          }
        />

        <Route
          path="/cart"
          element={
            <div className="p-10 text-center">
              <h1 className="text-3xl font-bold">
                Cart
              </h1>
            </div>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;