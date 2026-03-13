import { Container } from "react-bootstrap"
import { Button } from "react-bootstrap"

export default function InicioRB(){
  return(
    <div>
      <Container>
        <h1 className="text-success">ReactBootstrap</h1>
        <Button variant="danger">Aceptar</Button>
      </Container>

      <Container className="cuadro bg-warning p-4 mt-4 rounded">
        <h2 className="boton text-primary">React Bootstrap</h2>
        <Button variant="success">Aceptar</Button>
      </Container>
    </div>
  )
}
