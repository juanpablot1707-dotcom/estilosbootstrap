// Importamos los componentes necesarios desde React-Bootstrap
// Container: organiza el contenido de la página
// Nav: agrupa enlaces de navegación
// Navbar: crea la barra de navegación
import { Container, Nav, Navbar } from "react-bootstrap";


// Creamos el componente MenuVertical
// Este componente mostrará un menú vertical con varias opciones
export default function MenuVertical(){

    return(

        // Container permite organizar el contenido con los estilos de Bootstrap
        // También ayuda a mantener el contenido alineado
        <Container>

            {/* 
            Navbar crea la barra de navegación.
            bg="dark" define el color de fondo oscuro.
            variant="dark" cambia el color del texto para que contraste con el fondo.
            className="flex-column" hace que los elementos se acomoden verticalmente.
            */}

            <Navbar bg="dark" variant="dark" className="flex-column p-3">

                {/* 
                Navbar.Brand representa el título o nombre del menú
                */}
                <Navbar.Brand>
                    Menu
                </Navbar.Brand>

                {/* 
                Nav agrupa los enlaces de navegación
                className="flex-column" organiza los enlaces de forma vertical
                */}
                <Nav className="flex-column">

                    {/* Nav.Link representa cada opción del menú */}
                    <Nav.Link>Inicio</Nav.Link>

                    {/* Enlace hacia el componente InicioRB */}
                    <Nav.Link>InicioRB</Nav.Link>

                    {/* Enlace hacia la página de Card */}
                    <Nav.Link>Card</Nav.Link>

                    {/* Enlace hacia el componente CardRB */}
                    <Nav.Link>CardRB</Nav.Link>

                </Nav>

            </Navbar>

        </Container>

    )
}