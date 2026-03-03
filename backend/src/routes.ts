import { Router, Request, Response } from 'express'
import { Matricula } from './types'

const router = Router()

// Lista de cursos fixa
const cursos = [
    'ADS',
    'Engenharia de Software',
    'Ciência da Computação'
]

// GET /cursos
router.get('/cursos', (req: Request, res: Response) => {
    res.status(200).json({ cursos })
})

// POST /matricula
router.post('/matricula', (req: Request, res: Response) => {
    const dados: Matricula = req.body

    if (!dados.nome || !dados.email || !dados.curso) {
        return res.status(400).json({
            erro: 'Todos os campos são obrigatórios'
        })
    }

    if (!cursos.includes(dados.curso)) {
        return res.status(400).json({
            erro: 'Curso inválido'
        })
    }

    return res.status(201).json({
        mensagem: 'Matrícula realizada com sucesso',
        aluno: dados
    })
})

export default router
