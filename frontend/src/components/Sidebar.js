import { Link } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {

    return (

        <div className="sidebar">

            <div className="logo">

                🚌 Smart Transport

            </div>

            <ul>

                <li>

                    <Link to="/dashboard">

                        🏠 Dashboard

                    </Link>

                </li>

                <li>

                    <Link to="/routes">

                        🛣 Routes

                    </Link>

                </li>

                <li>

                    <Link to="/tripplanner">

                        🗺 Trip Planner

                    </Link>

                </li>

                <li>

                    <Link to="/budgetcalculator">

                        💰 Budget Calculator

                    </Link>

                </li>

                <li>

                    <Link to="/manageroutes">

                        🚌 Manage Routes

                    </Link>

                </li>

                <li>

                    <Link to="/reports">

                        📊 Reports

                    </Link>

                </li>

                <li>

                    <Link to="/about">

                        ℹ About

                    </Link>

                </li>

                <li>

                    <Link to="/">

                        🚪 Logout

                    </Link>

                </li>

            </ul>

        </div>

    );

}

export default Sidebar;