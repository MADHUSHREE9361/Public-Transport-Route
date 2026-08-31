import { useState } from "react";
import "./TripPlanner.css";
import RouteMap from "../components/RouteMap";

const routes = [
    {
        bus: "Bus 101",
        source: "Coimbatore",
        destination: "Mettupalayam",
        time: "1h 15m",
        fare: 120,
    },
    {
        bus: "Bus 202",
        source: "Mettupalayam",
        destination: "Sirumugai",
        time: "1h 30m",
        fare: 140,
    },
    {
        bus: "Bus 303",
        source: "Sirumugai",
        destination: "Sathyamangalam",
        time: "2h",
        fare: 180,
    },
];

function TripPlanner() {
    const [source, setSource] = useState("");
    const [destination, setDestination] = useState("");
    const [result, setResult] = useState(null);

    function searchRoute() {
        if (!source || !destination) {
            setResult(null);
            return;
        }

        const route = routes.find(
            (item) => item.source === source && item.destination === destination
        );

        if (route) {
            setResult(route);
        } else {
            setResult("notfound");
        }
    }

    return(

        <div className="planner">

            <h1>🚌 Smart Trip Planner</h1>

            <div className="planner-box">

                <select
                value={source}
                onChange={(e)=>setSource(e.target.value)}
                >

                    <option value="">Select Source</option>

                    <option>Coimbatore</option>

                    <option>Mettupalayam</option>

                </select>

                <select
                value={destination}
                onChange={(e)=>setDestination(e.target.value)}
                >

                    <option value="">Select Destination</option>

                    <option>Mettupalayam</option>

                    <option>Sirumugai</option>

                    <option>Sathyamangalam</option>

                </select>

                <button onClick={searchRoute}>

                    Search Route

                </button>

            </div>

            {

                result && result!=="notfound" &&

                <div className="result-card">

                    <h2>Route Found ✅</h2>

                    <p><strong>Bus :</strong> {result.bus}</p>

                    <p><strong>From :</strong> {result.source}</p>

                    <p><strong>To :</strong> {result.destination}</p>

                    <p><strong>Travel Time :</strong> {result.time}</p>

                    <p><strong>Fare :</strong> ₹{result.fare}</p>

                </div>

            }

            {

                result==="notfound" &&

                <div className="notfound">

                    <h2>No Route Found ❌</h2>

                </div>

            }
            {

result &&
result!=="notfound" &&

<RouteMap/>

}

        </div>

    );

}

export default TripPlanner;