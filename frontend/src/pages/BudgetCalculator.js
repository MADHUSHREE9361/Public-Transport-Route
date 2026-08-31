import { useState } from "react";
import "./BudgetCalculator.css";

function BudgetCalculator() {

    const [distance, setDistance] = useState("");
    const [passengers, setPassengers] = useState("");
    const [food, setFood] = useState("");
    const [hotel, setHotel] = useState("");

    const [result, setResult] = useState(null);

    function calculateBudget() {

        if (
            distance === "" ||
            passengers === "" ||
            food === "" ||
            hotel === ""
        ) {
            alert("Please fill all fields");
            return;
        }

        const farePerKm = 2;

        const travelCost =
            Number(distance) *
            farePerKm *
            Number(passengers);

        const foodCost =
            Number(food) *
            Number(passengers);

        const hotelCost =
            Number(hotel);

        const total =
            travelCost +
            foodCost +
            hotelCost;

        setResult({
            travelCost,
            foodCost,
            hotelCost,
            total
        });

    }

    return (

        <div className="budget-page">

            <h1>💰 Travel Budget Calculator</h1>

            <div className="budget-form">

                <input
                    type="number"
                    placeholder="Distance (KM)"
                    value={distance}
                    onChange={(e)=>setDistance(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Passengers"
                    value={passengers}
                    onChange={(e)=>setPassengers(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Food Cost / Person"
                    value={food}
                    onChange={(e)=>setFood(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Hotel Cost"
                    value={hotel}
                    onChange={(e)=>setHotel(e.target.value)}
                />

                <button onClick={calculateBudget}>

                    Calculate Budget

                </button>

            </div>

            {

                result &&

                <div className="budget-card">

                    <h2>Budget Summary</h2>

                    <p>

                        Travel Cost :
                        ₹{result.travelCost}

                    </p>

                    <p>

                        Food Cost :
                        ₹{result.foodCost}

                    </p>

                    <p>

                        Hotel Cost :
                        ₹{result.hotelCost}

                    </p>

                    <hr/>

                    <h3>

                        Total Budget :
                        ₹{result.total}

                    </h3>

                </div>

            }

        </div>

    );

}

export default BudgetCalculator;