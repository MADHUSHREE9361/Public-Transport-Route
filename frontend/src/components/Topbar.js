import "./Topbar.css";

function Topbar() {

    return (

        <div className="topbar">

            <div>

                <h2>Dashboard</h2>

                <p>Welcome Back, Admin 👋</p>

            </div>

            <div className="profile">

                <img
                    src="https://i.pravatar.cc/50"
                    alt="Admin"
                />

                <div>

                    <h4>Admin</h4>

                    <p>Administrator</p>

                </div>

            </div>

        </div>

    );

}

export default Topbar;