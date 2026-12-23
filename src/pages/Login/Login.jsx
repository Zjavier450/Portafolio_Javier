
import { Link } from "react-router";

const Login = () => {
    return (
        <>
            <section className="login">
                <h1>Página de Login</h1>
                <Link to="/" className="btn regresar">Regresar</Link>
            </section>
        </>
    )
}

export default Login
