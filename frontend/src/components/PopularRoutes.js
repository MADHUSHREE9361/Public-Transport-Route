import "./PopularRoutes.css";

function PopularRoutes() {

    const routes = [

        {
            bus: "TNSTC 102",
            source: "Coimbatore",
            destination: "Mettupalayam",
            fare: "₹35"
        },

        {
            bus: "TNSTC 220",
            source: "Coimbatore",
            destination: "Sathyamangalam",
            fare: "₹75"
        },

        {
            bus: "TNSTC 88",
            source: "Mettupalayam",
            destination: "Sirumugai",
            fare: "₹20"
        }

    ];

    return (

        <div className="popular-section">

            <h2>Popular Routes</h2>

            <div className="route-container">

                {

                    routes.map((route, index) => (

                        <div className="route-card" key={index}>

                            <h3>{route.bus}</h3>

                            <p>

                                <strong>From:</strong> {route.source}

                            </p>

                            <p>

                                <strong>To:</strong> {route.destination}

                            </p>

                            <p>

                                <strong>Fare:</strong> {route.fare}

                            </p>

                            <button>

                                View Route

                            </button>

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default PopularRoutes;