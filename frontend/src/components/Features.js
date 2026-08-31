import "./Features.css";

function Features() {

    return (

        <div className="features">

            <h2>Why Choose Us?</h2>

            <div className="feature-container">

                <div className="feature-card">
                    <h3>🗺 Smart Trip Planner</h3>
                    <p>Find the best travel route quickly.</p>
                </div>

                <div className="feature-card">
                    <h3>💰 Budget Calculator</h3>
                    <p>Calculate your travel expenses instantly.</p>
                </div>

                <div className="feature-card">
                    <h3>🚌 Live Bus Information</h3>
                    <p>View bus routes and timings.</p>
                </div>

                <div className="feature-card">
                    <h3>📍 Easy Navigation</h3>
                    <p>Simple and user-friendly interface.</p>
                </div>

            </div>

        </div>

    );

}

export default Features;