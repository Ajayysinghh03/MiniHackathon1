
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import "./App.css";

function App() {
  return (
    <div className="min-h-screen flex flex-col">

      <Navbar />

      <div className="flex-1">

        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>

      </div>

      <Footer />

    </div>
  );
}

export default App;
