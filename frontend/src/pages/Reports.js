import { useEffect, useState } from "react";
import API from "../services/api";
import "./Reports.css";

function Reports() {

    const [routes, setRoutes] = useState([]);

    useEffect(() => {

        loadRoutes();

    }, []);

    async function loadRoutes() {

        try {

            const res = await API.get("/routes");

            setRoutes(res.data);

        }

        catch (error) {

            console.log(error);

        }

    }

    const totalRoutes = routes.length;

    const totalRevenue = routes.reduce(

        (total, item) => total + Number(item.fare),

        0

    );

    const averageFare =

        totalRoutes > 0

            ? Math.round(totalRevenue / totalRoutes)

            : 0;

    const longestRoute =

        routes.length > 0

            ? Math.max(

                ...routes.map(

                    item => Number(item.distance)

                )

            )

            : 0;

    return (

        <div className="reports-page">

            <h1>Reports Dashboard</h1>

            <div className="report-cards">

                <div className="card">

                    <h2>{totalRoutes}</h2>

                    <p>Total Routes</p>

                </div>

                <div className="card">

                    <h2>₹{totalRevenue}</h2>

                    <p>Total Fare</p>

                </div>

                <div className="card">

                    <h2>₹{averageFare}</h2>

                    <p>Average Fare</p>

                </div>

                <div className="card">

                    <h2>{longestRoute} KM</h2>

                    <p>Longest Route</p>

                </div>

            </div>

            <table>

                <thead>

                    <tr>

                        <th>Bus</th>

                        <th>Source</th>

                        <th>Destination</th>

                        <th>Distance</th>

                        <th>Fare</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        routes.map(route => (

                            <tr key={route._id}>

                                <td>{route.busNumber}</td>

                                <td>{route.source}</td>

                                <td>{route.destination}</td>

                                <td>{route.distance} KM</td>

                                <td>₹{route.fare}</td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default Reports;