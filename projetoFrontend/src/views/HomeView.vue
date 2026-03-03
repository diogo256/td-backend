<template>
    <div class="home">
        <h1>Sistema de Matrícula</h1>

        <!-- Chamando o componente principal -->
        <FormularioMatricula />
    </div>
</template>

<script setup>
import FormularioMatricula from '../components/FormularioMatricula.vue'
</script>

<style scoped>
.home {
    padding: 40px;
    text-align: center;
}

h1 {
    margin-bottom: 20px;
}
</style>