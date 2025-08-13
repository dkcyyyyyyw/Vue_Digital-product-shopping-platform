<template>
    <div v-if="item" class="detail">
      <img :src="item.cover" class="detail-img" />
      <h2>{{ item.title }}</h2>
      <p>商家：<span @click="goShop" class="shop-link">{{ item.shopName }}</span></p>
      <p v-if="item.model">型号：{{ item.model }}</p>
      <p>上架时间：{{ item.publishDate }}</p>
      <p>简介：{{ item.desc }}</p>
      <div class="actions">
        <button @click="addToCart">加入购物车</button>
        <button @click="toggleFavorite">{{ isFavorite ? '取消收藏' : '收藏' }}</button>
      </div>
      <div class="comments">
        <h4>评论区</h4>
        <ul>
          <li v-for="(c,i) in comments" :key="i">{{ c }}</li>
        </ul>
        <input v-model="newComment" placeholder="写下你的评论"/>
        <button @click="addComment">评论</button>
      </div>
    </div>
    <div v-else>加载中...</div>
  </template>
  <script setup>
  import { ref, computed, onMounted } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import { useStore } from 'vuex'
  import { getItems } from '../api'
  
  const route = useRoute()
  const router = useRouter()
  const store = useStore()
  const item = ref(null)
  const comments = ref([])
  const newComment = ref('')
  
  const isFavorite = computed(() => store.state.favorites.includes(item.value?.id))
  
  onMounted(() => {
    getItems().then(res => {
      item.value = res.data.find(i => i.id == route.params.id)
      if (item.value) {
        store.commit('user/addHistory', item.value)
      }
    })
  })
  
  function addToCart() {
    if (!store.state.user.isLoggedIn) {
      router.push('/login');
      return;
    }
    store.commit('addToCart', item.value)
  }
  function toggleFavorite() {
    if (!store.state.user.isLoggedIn) {
      router.push('/login');
      return;
    }
    if (isFavorite.value) store.commit('removeFavorite', item.value.id)
    else store.commit('addFavorite', item.value.id)
  }
  function goShop() {
    router.push(`/shop/${item.value.shopId}`)
  }
  function addComment() {
    if (newComment.value) {
      comments.value.push(newComment.value)
      newComment.value = ''
    }
  }
  </script>
  <style scoped>
  .detail {
    max-width: 600px;
    margin: 0 auto;
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 2px 12px #eee;
    padding: 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .detail-img {
    width: 100%;
    max-width: 320px;
    border-radius: 12px;
    box-shadow: 0 2px 12px #ccc;
    margin-bottom: 20px;
  }
  .shop-link {
    color: #409eff;
    cursor: pointer;
    text-decoration: underline;
    transition: color 0.2s;
  }
  .shop-link:hover {
    color: #1a73e8;
  }
  .actions {
    display: flex;
    gap: 10px;
    margin: 16px 0;
  }
  button {
    padding: 7px 18px;
    border: none;
    border-radius: 6px;
    background: #2c3e50;
    color: #fff;
    font-size: 1rem;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.2s, transform 0.1s;
  }
  button:hover {
    background: #409eff;
    transform: translateY(-2px) scale(1.04);
  }
  .comments {
    width: 100%;
    margin-top: 20px;
  }
  .comments input {
    width: 70%;
    padding: 6px;
    margin-right: 8px;
    border-radius: 4px;
    border: 1px solid #ccc;
  }
  .comments button {
    padding: 6px 14px;
  }
  </style>