import { useEffect, useState } from "react";
import API from "../services/api";
import "./ManageRoutes.css";

function ManageRoutes() {

    const emptyRoute = {
        busNumber: "",
        source: "",
        destination: "",
        fare: ""
    };

    const [form, setForm] = useState(emptyRoute);
    const [routes, setRoutes] = useState([]);
    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadRoutes();
    }, []);

    async function loadRoutes() {
        const res = await API.get("/routes");
        setRoutes(res.data);
    }

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    async function saveRoute() {

        if (
            form.busNumber === "" ||
            form.source === "" ||
            form.destination === "" ||
            form.fare === ""
        ) {
            alert("Fill all fields");
            return;
        }

        if (editId) {

            await API.put("/routes/" + editId, form);

        } else {

            await API.post("/routes", form);

        }

        setForm(emptyRoute);
        setEditId(null);
        loadRoutes();
    }

    async function deleteRoute(id) {

        if (!window.confirm("Delete this route?")) return;

        await API.delete("/routes/" + id);

        loadRoutes();

    }

    function editRoute(route) {

        setForm(route);

        setEditId(route._id);

    }

    const filteredRoutes = routes.filter((r) =>
        r.busNumber.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="manage-container">

            <h1>Manage Routes</h1>

            <div className="top-bar">

                <input
                    placeholder="Search Bus Number"
                    value={search}
                    onChange={(e)=>setSearch(e.target.value)}
                />

            </div>

            <div className="form-grid">

                <input
                    name="busNumber"
                    placeholder="Bus Number"
                    value={form.busNumber}
                    onChange={handleChange}
                />

                <input
                    name="source"
                    placeholder="Source"
                    value={form.source}
                    onChange={handleChange}
                />

                <input
                    name="destination"
                    placeholder="Destination"
                    value={form.destination}
                    onChange={handleChange}
                />

                <input
                    name="fare"
                    type="number"
                    placeholder="Fare"
                    value={form.fare}
                    onChange={handleChange}
                />
                <input
name="travelTime"
placeholder="Travel Time"
value={form.travelTime}
onChange={handleChange}
/>

<input
name="distance"
type="number"
placeholder="Distance (KM)"
value={form.distance}
onChange={handleChange}
/>

<input
name="startLat"
type="number"
placeholder="Start Latitude"
value={form.startLat}
onChange={handleChange}
/>

<input
name="startLng"
type="number"
placeholder="Start Longitude"
value={form.startLng}
onChange={handleChange}
/>

<input
name="endLat"
type="number"
placeholder="End Latitude"
value={form.endLat}
onChange={handleChange}
/>

<input
name="endLng"
type="number"
placeholder="End Longitude"
value={form.endLng}
onChange={handleChange}
/>

                <button onClick={saveRoute}>

                    {editId ? "Update Route" : "Add Route"}

                </button>

            </div>

            <table>

                <thead>

                 <tr key={route._id}>

<td>{route.busNumber}</td>

<td>{route.source}</td>

<td>{route.destination}</td>

<td>{route.distance} KM</td>

<td>{route.travelTime}</td>

<td>₹{route.fare}</td>

<td>

<button
className="edit-btn"
onClick={()=>editRoute(route)}
>

Edit

</button>

<button
className="delete-btn"
onClick={()=>deleteRoute(route._id)}
>

Delete

</button>

</td>

</tr>

                </thead>

                <tbody>

                    {

                        filteredRoutes.map(route=>(

                            <tr key={route._id}>

                                <td>{route.busNumber}</td>

                                <td>{route.source}</td>

                                <td>{route.destination}</td>

                                <td>₹{route.fare}</td>

                                <td>

                                    <button
                                    className="edit-btn"
                                    onClick={()=>editRoute(route)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                    className="delete-btn"
                                    onClick={()=>deleteRoute(route._id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default ManageRoutes;