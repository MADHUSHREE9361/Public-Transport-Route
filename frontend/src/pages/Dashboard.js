import { useEffect, useState } from "react";
import API from "../services/api";
import "./Dashboard.css";

function Dashboard() {

    const [routes, setRoutes] = useState([]);

    useEffect(() => {
        loadRoutes();
    }, []);

    async function loadRoutes() {

        try {

            const res = await API.get("/routes");

            setRoutes(res.data);

        }

        catch (err) {

            console.log(err);

        }

    }

    const totalRoutes = routes.length;

    const totalRevenue = routes.reduce(

        (sum, item) => sum + Number(item.fare),

        0

    );

    const longestRoute =

        routes.length

            ? Math.max(...routes.map(r => Number(r.distance)))

            : 0;

    return (

        <div className="dashboard">

            <h1>Dashboard</h1>

            <div className="cards">

                <div className="card blue">

                    <h2>{totalRoutes}</h2>

                    <p>Total Routes</p>

                </div>

                <div className="card green">

                    <h2>₹{totalRevenue}</h2>

                    <p>Total Revenue</p>

                </div>

                <div className="card orange">

                    <h2>{longestRoute} KM</h2>

                    <p>Longest Route</p>

                </div>

                <div className="card purple">

                    <h2>{new Date().toLocaleDateString()}</h2>

                    <p>Today's Date</p>

                </div>

            </div>

            <div className="recent">

                <h2>Recent Routes</h2>

                <table>

                    <thead>

                        <tr>

                            <th>Bus</th>

                            <th>Source</th>

                            <th>Destination</th>

                            <th>Fare</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            routes.slice(0,5).map(route=>(

                                <tr key={route._id}>

                                    <td>{route.busNumber}</td>

                                    <td>{route.source}</td>

                                    <td>{route.destination}</td>

                                    <td>₹{route.fare}</td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default Dashboard;