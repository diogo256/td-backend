const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export async function buscarCursos() {
    const response = await fetch(`${API_BASE_URL}/cursos`)
    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.erro || 'Erro ao buscar cursos')
    }

    return data.cursos || []
}

export async function enviarMatricula(payload) {
    const response = await fetch(`${API_BASE_URL}/matricula`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.erro || 'Erro ao enviar matrícula')
    }

    return data
}
