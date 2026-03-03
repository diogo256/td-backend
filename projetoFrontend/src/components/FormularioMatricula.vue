<template>
    <v-container class="d-flex justify-center">
        <v-card class="pa-6" max-width="500" width="100%" elevation="8">
            <v-card-title class="text-h5 text-center mb-4">
                Formulário de Matrícula
            </v-card-title>

            <v-form @submit.prevent="enviarFormulario">
                <v-text-field
                    v-model="form.nome"
                    label="Nome Completo"
                    variant="outlined"
                    prepend-inner-icon="mdi-account"
                    class="mb-3"
                    required
                ></v-text-field>

                <v-text-field
                    v-model="form.email"
                    label="E-mail"
                    type="email"
                    variant="outlined"
                    prepend-inner-icon="mdi-email"
                    class="mb-3"
                    required
                ></v-text-field>

                <v-select
                    v-model="form.curso"
                    :items="cursos"
                    label="Curso"
                    variant="outlined"
                    prepend-inner-icon="mdi-school"
                    class="mb-3"
                    required
                ></v-select>

                <v-btn type="submit" color="primary" block class="mt-4" :loading="enviando" :disabled="enviando">
                    Enviar Matrícula
                </v-btn>
            </v-form>

            <v-alert v-if="mensagem" :type="tipoMensagem" class="mt-4" border="start">
                {{ mensagem }}
            </v-alert>
        </v-card>
    </v-container>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { buscarCursos, enviarMatricula as enviarMatriculaApi } from '../services/api'

const form = reactive({
    nome: '',
    email: '',
    curso: ''
})

const cursos = ref([])

const mensagem = ref('')
const tipoMensagem = ref('success')
const enviando = ref(false)

function emailValido(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

async function carregarCursos() {
    try {
        cursos.value = await buscarCursos()
    } catch (error) {
        tipoMensagem.value = 'error'
        mensagem.value = error.message || 'Não foi possível carregar os cursos.'
    }
}

async function enviarFormulario() {
    if (!form.nome || !form.email || !form.curso) {
        tipoMensagem.value = 'error'
        mensagem.value = 'Preencha todos os campos.'
        return
    }

    if (!emailValido(form.email) || !cursos.value.includes(form.curso)) {
        tipoMensagem.value = 'error'
        mensagem.value = 'Dados inválidos. Verifique e-mail e curso.'
        return
    }

    try {
        enviando.value = true
        const resposta = await enviarMatriculaApi({
            nome: form.nome,
            email: form.email,
            curso: form.curso
        })

        tipoMensagem.value = 'success'
        mensagem.value = resposta.mensagem || `Matrícula enviada com sucesso para ${form.nome}!`

        form.nome = ''
        form.email = ''
        form.curso = ''
    } catch (error) {
        tipoMensagem.value = 'error'
        mensagem.value = error.message || 'Erro ao enviar matrícula.'
    } finally {
        enviando.value = false
    }
}

onMounted(() => {
    carregarCursos()
})
</script>
