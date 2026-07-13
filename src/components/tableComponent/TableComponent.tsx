import { Table } from 'react-bootstrap'
import "./TableComponent.css"

interface TableComponentProps {
    headers: string[]
    dados: string[][]
}

export default function TableComponent({ headers, dados }: TableComponentProps) {
    return (
        <div id="table-wrapper">
            <Table striped hover responsive className="mb-0">
                <thead>
                    <tr>
                        {headers.map((header) => (
                            <th key={header}>{header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {dados.map((linha, index) => (
                        <tr key={index}>
                            {linha.map((celula, i) => (
                                <td key={i}>{celula}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    )
}