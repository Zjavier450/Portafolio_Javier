import Contact from "../components/contact/Contact"
import Footer from "../components/footer/Footer"
import Header from "../components/header/Header"
import Main from "../components/main/Main"
import Proyect from "../components/proyect/Proyect"
import Skills from "../components/skills/Skills"


const Landing = () => {
    return (
        <>
            <Header/>
            <Main/>
            <Proyect/>
            <Skills/>
            <Contact/>
            <Footer/>
        </>
    )
}

export default Landing
