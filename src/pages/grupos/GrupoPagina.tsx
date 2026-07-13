import 'bootstrap/dist/css/bootstrap.min.css'
import { Container, Row, Col, Card, Button, InputGroup, Form } from 'react-bootstrap'
import NavbarComponent from '../../components/navbarComponent/navbarComponent'
import TableComponent from '../../components/tableComponent/TableComponent'
import { useEffect, useState } from 'react';
import type { Group } from '../../models/Group';
import { createGroup, deleteGroup, getGroupByCode, getGroups, updateGroup } from '../../services/GroupService';
import ModalComponents from '../../components/modalComponent/ModalComponent';

export default function GrupoPagina() {
    const [grupos, setGrupos] = useState<Group[]>([]);

    const [descricao, setDescricao] = useState("")
    const [codigo, setCodigo] = useState("")

    const [grupoEditado, setGrupoEditado] = useState<Group | null>(null)

    const [modalGrupoAberto, setModalGrupoAberto] = useState(false)
    const [confirmarExclusao, setConfirmarExclusao] = useState(false)

    useEffect(() => {
        carregarGrupos()
    }, [])

    async function carregarGrupos() {
        try {
            const data = await getGroups()
            setGrupos(data)
        } catch (e) {
            console.error(e)
        }
    }

    async function handleCriarGrupo() {
        try {
            await createGroup(descricao)
            setDescricao("")
            await carregarGrupos()
        } catch (e) {
            console.error(e)
        }
    }

    async function pesquisarGrupo() {
        try {
            const group = await getGroupByCode(Number(codigo))
            setCodigo("")
            setGrupoEditado(group)
            setModalGrupoAberto(true)
        } catch (e) {
            console.error(e)
        }
    }

    function handleEditarDescricao(novaDescricao: string) {
        if (!grupoEditado) return
        setGrupoEditado({ ...grupoEditado, DESCRICAO: novaDescricao })
    }

    async function editarGrupo() {
        if (!grupoEditado || grupoEditado.CODIGO == null) return

        try {
            await updateGroup(grupoEditado.CODIGO, grupoEditado)
            await carregarGrupos()
            setModalGrupoAberto(false)
        } catch (e) {
            console.error(e)
        }
    }

    async function excluirGrupo() {
        if (!grupoEditado || grupoEditado.CODIGO == null) return
        
        try {
            await deleteGroup(grupoEditado.CODIGO)
            await carregarGrupos()
            setConfirmarExclusao(false)
        } catch (e) {
            console.error(e)
        }
    }

    function handleAbrirExclusao() {
        setModalGrupoAberto(false)
        setConfirmarExclusao(true)
    }

    return (
        <div className="bg-light min-vh-100">
            <NavbarComponent titulo="Grupo" text="Produtos" caminho="/produto" />

            <Container fluid>
                <Row>
                    <Col>
                        <Card className="my-4">
                            <Card.Body>
                                <Card.Title>
                                    Pesquisar grupo
                                </Card.Title>
                                <InputGroup className="mb-3">
                                    <InputGroup.Text id="inputGroup-sizing-default">
                                        Código
                                    </InputGroup.Text>
                                    <Form.Control
                                        aria-label="Default"
                                        aria-describedby="inputGroup-sizing-default"
                                        value={codigo}
                                        onChange={(e) => setCodigo(e.target.value)}
                                    />
                                </InputGroup>
                                <div className="d-flex justify-content-end">
                                    <Button onClick={pesquisarGrupo} variant="primary">Pesquisar</Button>
                                </div>
                            </Card.Body>
                        </Card>
                        <Card className="my-4">
                            <Card.Body>
                                <Card.Title>
                                    Criar grupo
                                </Card.Title>
                                <InputGroup className="mb-3">
                                    <InputGroup.Text id="inputGroup-sizing-default">
                                        Descrição
                                    </InputGroup.Text>
                                    <Form.Control
                                        aria-label="Default"
                                        aria-describedby="inputGroup-sizing-default"
                                        value={descricao}
                                        onChange={(e) => setDescricao(e.target.value)}
                                    />
                                </InputGroup>
                                <div className="d-flex justify-content-end gap-2">
                                    <Button onClick={handleCriarGrupo} variant="primary">Criar</Button>
                                    <Button onClick={() => setDescricao("")} variant="secondary">Cancelar</Button>
                                </div>
                            </Card.Body>
                        </Card>
                        <Card className="my-4">
                            <Card.Body>
                                <Card.Title>
                                    Grupos
                                </Card.Title>
                                <TableComponent
                                    headers={[
                                        'Código',
                                        'Descrição',
                                        'Quantidade de produtos'
                                    ]}
                                    dados={grupos.map(g => [
                                        String(g.CODIGO),
                                        String(g.DESCRICAO),
                                        String(g.QUANTIDADE_PRODUTOS)
                                    ])}
                                />
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
            <ModalComponents
                titulo="Editar Grupo"
                show={modalGrupoAberto}
                onHide={() => setModalGrupoAberto(false)}
                onConfirmar={editarGrupo}
            >
                <InputGroup className="mb-3">
                    <InputGroup.Text id="inputGroup-sizing-default">
                        Código
                    </InputGroup.Text>
                    <Form.Control
                        aria-label="Default"
                        aria-describedby="inputGroup-sizing-default"
                        readOnly
                        className="bg-secondary bg-opacity-10"
                        value={grupoEditado?.CODIGO}
                    />
                </InputGroup>
                <InputGroup className="mb-3">
                    <InputGroup.Text id="inputGroup-sizing-default">
                        Descrição
                    </InputGroup.Text>
                    <Form.Control
                        aria-label="Default"
                        aria-describedby="inputGroup-sizing-default"
                        value={grupoEditado?.DESCRICAO}
                        onChange={(e) => handleEditarDescricao(e.target.value)}
                    />
                </InputGroup>
                <div className="d-flex justify-content-end">
                    <Button onClick={handleAbrirExclusao} variant="outline-danger">Excluir grupo</Button>
                </div>
            </ModalComponents>
            <ModalComponents
                titulo="Confirmar exclusão"
                show={confirmarExclusao}
                onHide={() => setConfirmarExclusao(false)}
                onConfirmar={excluirGrupo}
            >
                <p className="text-muted">Deseja excluir o grupo "{grupoEditado?.DESCRICAO}"</p>
            </ModalComponents>
        </div>
    )
}