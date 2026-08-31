import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import RoutesPage from "./pages/Routes";
import TripPlanner from "./pages/TripPlanner";
import BudgetCalculator from "./pages/BudgetCalculator";
import About from "./pages/About";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
function App() {

    return (

        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/routes" element={<RoutesPage />} />

                <Route path="/tripplanner" element={<TripPlanner />} />

                <Route path="/budget" element={<BudgetCalculator />} />

                <Route path="/about" element={<About />} />
                <Route path="/login" element={<Login />} />

<Route path="/dashboard" element={<Dashboard />} />
<Route
path="/reports"
element={<Reports/>}
/>

            </Routes>

        </BrowserRouter>

    );

}

export default App;