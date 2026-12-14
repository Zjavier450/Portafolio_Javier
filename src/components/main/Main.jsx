
import "./Main.css"

const Main = () => {
    return (
        <main className="principal">
            <div className="main__container">
                <h1 className="main__title">Bienvenido a mi Portafolio</h1>
                <div className="main__info">
                    <h2>Hola, Soy Javier De La Cruz</h2>
                    <div className="info__2">
                        <p>Estudiante de Desarrollo de Software en la <span className="info__paragraph">EPN</span> 
                        , enfocado en crear interfaces web limpias, funcionales y adaptables con código ordenado
                        y trabajo colaborativo</p>
                        <div className="info__btn">
                            <a href="#" className="btn">Ver Proyectos</a>
                            <a href="#" className="btn">Contacto</a>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Main
