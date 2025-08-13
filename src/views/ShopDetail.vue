<template>
    <div v-if="shop">
      <div class="shop-header">
        <img :src="shop.logo" class="shop-logo" />
        <div>
          <h2>{{ shop.name }}</h2>
          <p>{{ shop.desc }}</p>
        </div>
      </div>
      <h3>该商家商品</h3>
      <div class="item-list">
        <ItemCard
          v-for="item in items"
          :key="item.id"
          :item="item"
          :isFavorite="favorites.includes(item.id)"
        />
      </div>
    </div>
    <div v-else>加载中...</div>
  </template>
  <script setup>
  import { ref, onMounted, computed } from 'vue'
  import { useRoute } from 'vue-router'
  import { useStore } from 'vuex'
  import { getShops, getItems } from '../api'
  import ItemCard from '../components/ItemCard.vue'
  
  const route = useRoute()
  const store = useStore()
  const shop = ref(null)
  const items = ref([])
  const favorites = computed(() => store.state.favorites)
  
  onMounted(() => {
    getShops().then(res => {
      shop.value = res.data.find(s => s.id == route.params.id)
    })
    getItems().then(res => {
      items.value = res.data.filter(i => i.shopId == route.params.id)
    })
  })
  </script>
  <style scoped>
  .shop-header {
    display: flex;
    align-items: center;
    gap: 24px;
    margin-bottom: 20px;
  }
  .shop-logo {
    width: 100px;
    height: 100px;
    object-fit: cover;
    border-radius: 50%;
    border: 2px solid #eee;
  }
  .item-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 24px;
    justify-items: center;
  }
  @media (max-width: 600px) {
    .item-list {
      grid-template-columns: 1fr;
      gap: 12px;
    }
    .shop-header {
      flex-direction: column;
      align-items: flex-start;
      gap: 10px;
    }
  }
  </style>