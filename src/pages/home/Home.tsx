import 'bootstrap/dist/css/bootstrap.min.css'
import { Container, Row, Col, Card, Button, Navbar } from 'react-bootstrap'
import { useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();

    return (
        <div className="bg-light min-vh-100">
            <Navbar bg="primary" sticky="top" expand="lg" variant="dark">
                <Container>
                    <Navbar.Brand href="#home">Home</Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                </Container>
            </Navbar>

            <Container fluid>
                <Row className="vh-100 align-items-center justify-content-center">
                    <Col xs={10} sm={6} md={4}>
                        <Card className="w-100">
                            <Card.Body className="py-4">
                                <Card.Title className="text-center">
                                    Acessar Páginas
                                </Card.Title>
                                <div className="d-grid gap-2 my-4">
                                    <Button onClick={() => navigate("/produto")} variant="primary">Produtos</Button>
                                    <Button onClick={() => navigate("/grupo")} variant="primary">Grupos</Button>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}