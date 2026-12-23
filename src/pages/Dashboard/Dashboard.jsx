
import "./Dashboard.css"
import { Link } from "react-router";

const Dashboard = () => {
    return (
        <>
            <section className="dashboard">
                <h1>Página de Dashboard</h1>
                <Link to="/" className="btn regresar">Regresar</Link>
            </section>
        </>
    )
}

export default Dashboard
