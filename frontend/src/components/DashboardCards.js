import "./DashboardCards.css";

function DashboardCards() {

    const cards = [

        {
            title: "Total Routes",
            value: "150",
            color: "#2563EB",
            icon: "🛣️"
        },

        {
            title: "Total Buses",
            value: "500",
            color: "#10B981",
            icon: "🚌"
        },

        {
            title: "Passengers",
            value: "1200",
            color: "#F59E0B",
            icon: "👥"
        },

        {
            title: "Revenue",
            value: "₹50000",
            color: "#EF4444",
            icon: "💰"
        }

    ];

    return (

        <div className="dashboard-cards">

            {

                cards.map((card, index) => (

                    <div
                        key={index}
                        className="card-box"
                        style={{ borderTop: `5px solid ${card.color}` }}
                    >

                        <div className="card-icon">

                            {card.icon}

                        </div>

                        <h2>{card.value}</h2>

                        <p>{card.title}</p>

                    </div>

                ))

            }

        </div>

    );

}

export default DashboardCards;