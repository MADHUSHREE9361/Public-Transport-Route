import "./Testimonials.css";

function Testimonials(){

    return(

        <div className="testimonials">

            <h2>Passenger Reviews</h2>

            <div className="review-container">

                <div className="review-card">

                    ⭐⭐⭐⭐⭐

                    <p>

                        Easy to use and very helpful for planning trips.

                    </p>

                    <h4>- Arun</h4>

                </div>

                <div className="review-card">

                    ⭐⭐⭐⭐⭐

                    <p>

                        Budget calculator is really useful.

                    </p>

                    <h4>- Priya</h4>

                </div>

                <div className="review-card">

                    ⭐⭐⭐⭐⭐

                    <p>

                        Clean UI and accurate route information.

                    </p>

                    <h4>- Karthik</h4>

                </div>

            </div>

        </div>

    );

}

export default Testimonials;