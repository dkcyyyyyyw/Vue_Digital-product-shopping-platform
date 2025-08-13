<template>
    <div>
      <h2>商家列表</h2>
      <div class="shop-list">
        <ShopCard
          v-for="shop in shops"
          :key="shop.id"
          :shop="shop"
          @click="goDetail"
        />
      </div>
    </div>
  </template>
  <script setup>
  import { ref, onMounted } from 'vue'
  import { useRouter } from 'vue-router'
  import { getShops } from '../api'
  import ShopCard from '../components/ShopCard.vue'
  
  const shops = ref([])
  const router = useRouter()
  
  onMounted(() => {
    getShops().then(res => { shops.value = res.data })
  })
  
  function goDetail(id) {
    router.push(`/shop/${id}`)
  }
  </script>
  <style scoped>
  .shop-list {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
    justify-content: flex-start;
  }
  </style>