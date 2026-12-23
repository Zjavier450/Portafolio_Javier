import "./Skills.css"

const Skills = () => {
    return (
        <section className="skills" id="skills">
                <h2 className="skills__title">Habilidades Técnicas</h2>
                <div className="skills__cards">
                    <div className="cards">
                        <h3 className="cards__title">Desarrollo Web Fronted</h3>
                        <p className="cards__paragrahp">HTML5 semántico, CSS3 (Flexbox, Grid,
                            diseño responsivo), JavaScript.
                        </p>
                    </div>
                    <div className="cards">
                        <h3 className="cards__title">Programación y Fundamentos</h3>
                        <p className="cards__paragrahp">Python, lógica de programación, estructuras 
                            de datos y algoritmos.
                        </p>
                    </div>
                    <div className="cards">
                        <h3 className="cards__title">Herramientas y Flujo de Trabajo</h3>
                        <p className="cards__paragrahp">Git, GitHub (Trabajo en equipo), Visual 
                            Studio Code, despliegue continuo en Netlify y entornos Linux.
                        </p>
                    </div>
                </div>
        </section>
    )
}

export default Skills
