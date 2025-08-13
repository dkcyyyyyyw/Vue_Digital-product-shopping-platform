<template>
    <div>
      <div class="carousel-container">
        <div class="carousel-track" :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
          <img v-for="(image, index) in carouselImages" :key="index" :src="image" class="carousel-image" />
        </div>
        <div class="carousel-nav">
          <span
            v-for="(image, index) in carouselImages"
            :key="index"
            :class="{ active: index === currentIndex }"
            @click="goToSlide(index)"
          ></span>
        </div>
      </div>
      <h2>全部商品</h2>
      <div class="search-box">
        <input type="text" v-model="searchQuery" placeholder="搜索商品名称、店铺名或型号..." />
      </div>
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
  import { ref, onMounted, computed, onUnmounted } from 'vue'
  import { useStore } from 'vuex'
  import { getItems } from '../api'
  import ItemCard from '../components/ItemCard.vue'
  
  const items = ref([])
  const searchQuery = ref('')
  const store = useStore()
  const favorites = computed(() => store.state.favorites)
  
  // Carousel logic
  const carouselImages = ref([
    '/images/picture1.jpg',
    '/images/picture2.jpg',
    '/images/picture3.jpg',
    '/images/picture4.jpg',
    '/images/picture5.jpg'
  ])
  const currentIndex = ref(0)
  let carouselInterval

  const startCarousel = () => {
    carouselInterval = setInterval(() => {
      currentIndex.value = (currentIndex.value + 1) % carouselImages.value.length
    }, 3000) // Change image every 3 seconds
  }

  const stopCarousel = () => {
    clearInterval(carouselInterval)
  }

  const goToSlide = (index) => {
    currentIndex.value = index
    stopCarousel()
    startCarousel()
  }
  
  onMounted(() => {
    getItems().then(res => { items.value = res.data })
    startCarousel()
  })

  onUnmounted(() => {
    stopCarousel()
  })
  
  const filteredItems = computed(() => {
    if (!searchQuery.value) return items.value
    const query = searchQuery.value.toLowerCase()
    return items.value.filter(
      item =>
        item.title.toLowerCase().includes(query) ||
        item.shopName.toLowerCase().includes(query) ||
        (item.model && item.model.toLowerCase().includes(query))
    )
  })
  </script>
  <style scoped>
  .carousel-container {
    width: 100%;
    max-width: 900px; /* Adjust as needed */
    height: 300px; /* Adjust as needed */
    margin: 20px auto;
    overflow: hidden;
    position: relative;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  }

  .carousel-track {
    display: flex;
    width: 100%;
    height: 100%;
    transition: transform 0.5s ease-in-out;
  }

  .carousel-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    flex-shrink: 0;
  }

  .carousel-nav {
    position: absolute;
    bottom: 15px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 8px;
  }

  .carousel-nav span {
    display: block;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.7);
    cursor: pointer;
    transition: background 0.3s;
  }

  .carousel-nav span.active {
    background: #409eff;
  }

  .search-box {
    margin-bottom: 20px;
    text-align: center;
  }
  .search-box input {
    width: 60%;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 8px;
    font-size: 1rem;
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
  }
  </style>