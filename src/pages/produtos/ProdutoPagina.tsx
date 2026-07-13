import { useState } from "react";
import { Button, Card, Col, Container, Form, InputGroup, Row } from "react-bootstrap";
import NavbarComponent from "../../components/navbarComponent/navbarComponent";
import TableComponent from "../../components/tableComponent/TableComponent";
import ModalComponents from "../../components/modalComponent/ModalComponent";

export default function ProdutoPagina() {
    const [modalGrupoAberto, setModalGrupoAberto] = useState(false)

    return (
        <div className="bg-light min-vh-100">
            <NavbarComponent titulo="Produto" text="Grupos" caminho="/grupo" />

            <Container fluid>
                <Row className="g-3">
                    <Col>
                        <Card className='my-4'>
                            <Card.Body>
                                <Card.Title>Pesquisar Produto</Card.Title>
                                <InputGroup className="mb-3">
                                    <InputGroup.Text id="inputGroup-sizing-default">
                                        Código
                                    </InputGroup.Text>
                                    <Form.Control
                                        aria-label="Default"
                                        aria-describedby="inputGroup-sizing-default"
                                    />
                                </InputGroup>
                                <div className="d-flex justify-content-end">
                                    <Button variant="primary">Pesquisar</Button>
                                </div>
                            </Card.Body>
                        </Card>
                        <Card>
                            <Card.Body>
                                <Card.Title>Criar Produto</Card.Title>
                                <Row className="g-2">
                                    <Col xs={12} md={6} lg={6}>
                                        <InputGroup>
                                            <InputGroup.Text>Descrição</InputGroup.Text>
                                            <Form.Control />
                                        </InputGroup>
                                    </Col>
                                    <Col xs={12} md={6} lg={6}>
                                        <InputGroup>
                                            <InputGroup.Text>Grupo</InputGroup.Text>
                                            <Form.Control />
                                            <Button variant="outline-info"
                                                onClick={() => setModalGrupoAberto(true)}>
                                                Pesquisar Grupo
                                            </Button>
                                        </InputGroup>
                                    </Col>
                                    <Col xs={12} md={6} lg={6}>
                                        <InputGroup>
                                            <InputGroup.Text>Valor</InputGroup.Text>
                                            <Form.Control />
                                        </InputGroup>
                                    </Col>
                                </Row>
                                <div className="mt-3 d-flex justify-content-end gap-2">
                                    <Button variant="primary">Criar</Button>
                                    <Button variant="secondary">Cancelar</Button>
                                </div>
                            </Card.Body>
                        </Card>
                        <Card className='my-4'>
                            <Card.Body>
                                <Card.Title>Pesquisar Produto</Card.Title>
                                <TableComponent
                                    headers={['Código', 'Descrição', 'Grupo', 'Valor']}
                                    dados={[
                                        ['001', 'Carne', 'Grupo A', '12.03'],
                                        ['002', 'Vegetal', 'Grupo B', '154.00'],
                                    ]}
                                />
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
            <ModalComponents
                titulo="Selecionar Grupo"
                show={modalGrupoAberto}
                onHide={() => setModalGrupoAberto(false)}
                onConfirmar={() => console.log("deu certo")}
            >
                <TableComponent
                    headers={['Código', 'Descrição']}
                    dados={[
                        ['001', 'Grupo A'],
                        ['002', 'Grupo B'],
                    ]}
                />
            </ModalComponents>
        </div>
    )
}