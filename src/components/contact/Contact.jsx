import "./Contact.css"

const Contact = () => {
    return (
        <section className="contact" id="contact">
                <h2 className="contact__title">Contacto</h2>
                <div className="contact__text">
                    <p className="contact__paragrahp__1">
                        ¿Buscas un pasante o desarrollador junior?
                    </p>
                    <p className="contact__paragraph__2">
                        Estoy disponible para pasantías, prácticas preprofesionales o proyectos 
                        web colaborativos. Si te interesa mi perfil o quieres conversar sobre 
                        alguna oportunidad, envíame un mensaje.
                    </p>
                </div>
                <div className="contact__info">
                    <div className="contact__buttons">
                        <div className="btn contact__button">
                            <i class="fa-solid fa-envelope"></i>
                            <div className="contact__button__text">
                                <p>Correo</p>
                                <p>javier.delacruz@epn.edu.ec</p>
                            </div>
                        </div>
                        <div className="btn contact__button">
                            <i class="fa-sharp-duotone fa-solid fa-phone"></i>
                            <div className="contact__button__text">
                                <p>Telefono</p>
                                <p>+593 997 440 968</p>
                            </div>
                        </div>
                        <div className="btn contact__button">
                            <i class="fa-solid fa-location-dot"></i>
                            <div className="contact__button__text">
                                <p>Lugar</p>
                                <p>Quito, Ecuador</p>
                            </div>
                        </div>
                    </div>
                    <div className="contact__form">
                        <form>
                            <input type="text" name="nombre" placeholder="Nombre" required/>
                            <input type="email" name="Correo" placeholder="Correo" required/>
                            <textarea name="mensaje" placeholder="Mensaje" row={4} required></textarea>
                            <button type="submit" class="btn button">
                                <span>Enviar</span>
                                <i class="fa-solid fa-paper-plane"></i>
                            </button>
                        </form>
                    </div>
                </div>
                <div className="contact__icons">
                    <a href="#" class="fa-brands fa-facebook"></a>
                    <a href="#" class="fa-brands fa-whatsapp"></a>
                    <a href="#" class="fa-solid fa-x"></a>
                    <a href="#" class="fa-brands fa-github"></a>
                </div>
        </section>
    )
}

export default Contact
