<script setup>
import { useCounterStore } from '@/store/counter'

const counterStore = useCounterStore()
</script>

<template>
  <div>
    <div>son1 - {{ counterStore.count }}
      - <button @click="counterStore.addCount">+</button>
      - {{ counterStore.double }}
    </div>
  </div>
</template>

<style scoped></style>
