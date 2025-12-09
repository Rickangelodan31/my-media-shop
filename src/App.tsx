import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Cart from "./pages/Cart";
import MediaView from "./pages/MediaView";
import AskQuestion from "./pages/AskQuestion";

function App() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/media/:id" element={<MediaView />} />
          <Route path="/ask" element={<AskQuestion />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
