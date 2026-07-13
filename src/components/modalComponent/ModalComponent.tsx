import { Button, Modal } from "react-bootstrap"

interface ModalComponentProps {
    titulo: string
    children: React.ReactNode
    show: boolean
    onHide: () => void
    onConfirmar: () => void
}

export default function ModalComponents({ titulo, children, show, onHide, onConfirmar }: ModalComponentProps) {
    return (
        <Modal
            show={show}
            onHide={onHide}
            size="lg"
            aria-labelledby="contained-modal-title-vcenter"
            centered
        >
            <Modal.Header closeButton>
                <Modal.Title id="contained-modal-title-vcenter">
                    {titulo}
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {children}
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onHide}>
                    Cancelar
                </Button>
                <Button onClick={onConfirmar}>Confirmar</Button>
            </Modal.Footer>
        </Modal>
    )
}