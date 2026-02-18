import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Genres from "./pages/Genres";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Watchlist from "./pages/Watchlist";
import ProtectedRoute from "./auth/ProtectedRoute";
import AnimeDetails from "./pages/AnimeDetails";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/genres" element={<Genres />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/anime/:mal_id" element={<AnimeDetails />} /> 

          
          <Route element={<ProtectedRoute />}>
            <Route path="/watchlist" element={<Watchlist />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}
