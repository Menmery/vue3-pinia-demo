<script setup>
import Son1Com from './components/Son1Com.vue'
import Son2Com from './components/Son2Com.vue'
import { useCounterStore } from './store/counter'
import { useChannelStore } from './store/channels'

// 解决数据丢失相应方法
import { storeToRefs } from 'pinia'

const counterStore = useCounterStore()
const channelStore = useChannelStore()

// 直接结构不处理，数据会丢失响应式
// const { count, msg } = counterStore

// 解决方法
const { count, msg } = storeToRefs(counterStore)
</script>

<template>
  <div>
    <h3>App.vue -
      {{ count }}
      {{ msg }}
    </h3>
    <Son1Com></Son1Com>
    <Son2Com></Son2Com>
    <hr>
    <button @click="channelStore.getList">获取频道数据</button>
    <ul>
      <li v-for="item in channelStore.channelList" :key="item.id">{{ item.name }}</li>
    </ul>
  </div>
</template>

<style scoped></style>
