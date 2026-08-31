import "./SearchBox.css";

function SearchBox() {

    return (

        <div className="search-section">

            <h2>Search Bus</h2>

            <div className="search-box">

                <input
                    type="text"
                    placeholder="Source"
                />

                <input
                    type="text"
                    placeholder="Destination"
                />

                <input
                    type="date"
                />

                <input
                    type="number"
                    placeholder="Passengers"
                />

                <button>

                    Search

                </button>

            </div>

        </div>

    );

}

export default SearchBox;