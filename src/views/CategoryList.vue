<template>
    <div>
      <CategoryTabs :categories="categories" v-model="current"/>
      <div class="item-list">
        <ItemCard
          v-for="item in filteredItems"
          :key="item.id"
          :item="item"
          :isFavorite="favorites.includes(item.id)"
        />
      </div>
    </div>
  </template>
  <script setup>
  import { ref, onMounted, computed } from 'vue'
  import { useStore } from 'vuex'
  import { getItems } from '../api'
  import ItemCard from '../components/ItemCard.vue'
  import CategoryTabs from '../components/CategoryTabs.vue'
  
  const items = ref([])
  const categories = ref(['全部', '手机', '电脑', '智能手表', '耳机', '相机'])
  const current = ref('全部')
  const store = useStore()
  const favorites = computed(() => store.state.favorites)
  
  onMounted(() => {
    getItems().then(res => { items.value = res.data })
  })
  
  const filteredItems = computed(() => {
    if (current.value === '全部') return items.value
    return items.value.filter(i => i.category === current.value)
  })
  </script>
  <style scoped>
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
  }
  </style>