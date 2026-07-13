import 'bootstrap/dist/css/bootstrap.min.css'
import { Container, Nav, Navbar, NavDropdown } from 'react-bootstrap'

interface NavbarComponentProps {
    titulo: string
    text: string
    caminho: string
}

export default function NavbarComponent({ titulo, text, caminho }: NavbarComponentProps) {
  return (
    <Navbar bg="primary" sticky="top" expand="lg" variant="dark">
      <Container>
        <Navbar.Brand>{titulo}</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href={caminho}>{text}</Nav.Link>
            <NavDropdown title="Configuração" id="basic-nav-dropdown">
              <NavDropdown.Item href="/">
                Sair
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}