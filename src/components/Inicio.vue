<script setup lang="ts">
import HeroInicio from '../components/inicio/HeroInicio.vue'
import ComicsDestacados from '../components/inicio/ComicsDestacados.vue'
import EditorialesInicio from '../components/inicio/EditorialesInicio.vue'
import ProximosEstrenos from '../components/inicio/ProximosEstrenos.vue'
import CaracteristicasInicio from '../components/inicio/CaracteristicasInicio.vue'
import BannerFinal from '../components/inicio/BannerFinal.vue'
</script>

<template>
  <div class="inicio">
    <HeroInicio />
    <ComicsDestacados />
    <EditorialesInicio />
    <ProximosEstrenos />
    <CaracteristicasInicio />
    <BannerFinal />
  </div>
</template>

<style scoped>
.inicio {
  background: #101010;
  color: white;
  overflow: hidden;
}
</style>