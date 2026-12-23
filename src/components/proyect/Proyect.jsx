import "./Proyect.css"

import proyect from "../../assets/proyect.jpeg"

const Proyect = () => {
    return (
        <section className="proyect" id="proyects">
                <h2 className="proyect__title">Proyectos Destacados</h2>
                <div className="card">
                    <div className="proyect__text">
                        <h3 className="proyect__subtitle">Vocación Creativa</h3>
                        <p className="proyect__paragrahp">Plataforma web de orientación vocacional
                            diseñada para ayudar a estudiantes a elegir su carrera universitaria. 
                            Incluye un test interactivo, fichas detalladas de cada carrera, información
                            sobre las universidades donde se ofertan y un sistema de recomendación de
                            opciones afines o emergentes.
                        </p>
                        <ul>
                            <li>HTML</li>
                            <li>CSS3</li>
                            <li>JavaScript</li>
                            <li>Git</li>
                            <li>GitHub</li>
                            <li>Netlify</li>
                        </ul>
                    </div>
                    <figure className="proyect__img">
                        <img src={proyect} alt="proyecto" className="proyect__picture"/>
                    </figure>
                </div>
        </section>
    )
}

export default Proyect
