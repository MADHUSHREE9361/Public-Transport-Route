import { useEffect, useState } from "react";
import API from "../services/api";
import "./Routes.css";

function Routes() {

    const [routes, setRoutes] = useState([]);

    useEffect(() => {

        fetchRoutes();

    }, []);

    async function fetchRoutes() {

        try {

            const response = await API.get("/routes");

            setRoutes(response.data);

        }

        catch (error) {

            console.log(error);

        }

    }

    return (

        <div className="routes-container">

            <h1>Available Bus Routes</h1>

            <table>

                <thead>

                    <tr>

                        <th>Bus No</th>

                        <th>Source</th>

                        <th>Destination</th>

                        <th>Departure</th>

                        <th>Arrival</th>

                        <th>Fare</th>

                        <th>Duration</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        routes.map((route) => (

                            <tr key={route._id}>

                                <td>{route.busNumber}</td>

                                <td>{route.source}</td>

                                <td>{route.destination}</td>

                                <td>{route.departureTime}</td>

                                <td>{route.arrivalTime}</td>

                                <td>₹{route.fare}</td>

                                <td>{route.duration}</td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default Routes;