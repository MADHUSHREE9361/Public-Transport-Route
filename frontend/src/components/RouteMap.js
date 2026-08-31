import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./RouteMap.css";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({

iconRetinaUrl:"https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",

iconUrl:"https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

shadowUrl:"https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png"

});

function RouteMap(){

const start=[11.0168,76.9558];

const end=[11.3000,76.9500];

return(

<div className="map-container">

<MapContainer

center={start}

zoom={11}

scrollWheelZoom={true}

style={{height:"450px",width:"100%"}}

>

<TileLayer

url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

/>

<Marker position={start}>

<Popup>

Coimbatore

</Popup>

</Marker>

<Marker position={end}>

<Popup>

Mettupalayam

</Popup>

</Marker>

<Polyline

positions={[start,end]}

/>

</MapContainer>

</div>

);

}

export default RouteMap;