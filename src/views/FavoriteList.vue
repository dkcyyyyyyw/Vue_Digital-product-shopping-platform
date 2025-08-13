<template>
  <div>
    <h2>收藏列表</h2>
    <div v-if="favoriteItems.length" class="item-list">
      <ItemCard
        v-for="item in favoriteItems"
        :key="item.id"
        :item="item"
        :isFavorite="true"
      />
    </div>
    <div v-else>暂无收藏商品</div>
  </div>
</template>
<script setup>
import { ref, onMounted, computed } from 'vue'
import { useStore } from 'vuex'
import { getItems } from '../api'
import ItemCard from '../components/ItemCard.vue'

const items = ref([])
const store = useStore()
const favorites = computed(() => store.state.favorites)

onMounted(() => {
  getItems().then(res => { items.value = res.data })
})

const favoriteItems = computed(() =>
  items.value.filter(i => favorites.value.includes(i.id))
)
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