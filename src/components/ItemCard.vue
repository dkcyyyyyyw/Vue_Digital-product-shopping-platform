<template>
    <div class="item-card" @mouseover="showInfo = true" @mouseleave="showInfo = false">
      <div class="img-wrap" @click="goDetail">
        <img :src="item.cover" :alt="item.title" loading="lazy" />
      </div>
      <h3 @click="goDetail">{{ item.title }}</h3>
      <div class="item-price">¥{{ item.price }}</div>
      <div v-if="showInfo" class="info">
        <p>商家：<span @click.stop="goShop" class="shop-link">{{ item.shopName }}</span></p>
        <p>上架时间：{{ item.publishDate }}</p>
      </div>
      <div class="actions">
        <button @click="addToCart">加入购物车</button>
        <button @click="toggleFavorite" :class="{ active: isFavorite }">
          {{ isFavorite ? '取消收藏' : '收藏' }}
        </button>
      </div>
    </div>
  </template>
  <script setup>
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { useStore } from 'vuex'
  import { defineProps } from 'vue' // 添加导入
  
  const props = defineProps({
    item: Object,
    isFavorite: Boolean
  })
  
  const showInfo = ref(false)
  const router = useRouter()
  const store = useStore()
  
  function goDetail() {
    router.push(`/item/${props.item.id}`)
  }
  function goShop() {
    router.push(`/shop/${props.item.shopId}`)
  }
  function addToCart() {
    store.commit('addToCart', props.item)
  }
  function toggleFavorite() {
    if (props.isFavorite) store.commit('removeFavorite', props.item.id)
    else store.commit('addFavorite', props.item.id)
  }
  </script>
  <style scoped>
  .item-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 4px 24px 0 rgba(44,62,80,0.08);
    padding: 20px 16px 16px 16px;
    margin: 16px;
    width: 100%;
    max-width: 260px;
    min-width: 180px;
    transition: box-shadow 0.3s, transform 0.3s;
    cursor: pointer;
    position: relative;
  }
  .item-card:hover {
    box-shadow: 0 8px 32px 0 rgba(44,62,80,0.18);
    transform: translateY(-4px) scale(1.03);
  }
  .img-wrap {
    width: 100%;
    aspect-ratio: 3/4;
    overflow: hidden;
    border-radius: 10px;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f7f7f7;
    transition: box-shadow 0.2s;
  }
  .img-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;
  }
  .img-wrap:hover img {
    transform: scale(1.06);
  }
  .item-card h3 {
    font-size: 1.1rem;
    font-weight: 600;
    margin: 0 0 8px 0;
    color: #2c3e50;
    text-align: center;
    cursor: pointer;
    transition: color 0.2s;
  }
  .item-card h3:hover {
    color: #409eff;
  }
  .item-price {
    font-size: 1.15rem;
    color: #e44d26;
    font-weight: bold;
    margin-bottom: 6px;
    text-align: center;
  }
  .info {
    font-size: 0.95rem;
    color: #666;
    margin-bottom: 10px;
    width: 100%;
    text-align: left;
    animation: fadeIn 0.3s;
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
    width: 100%;
    justify-content: center;
    margin-top: 8px;
  }
  button {
    flex: 1 1 0;
    padding: 7px 0;
    border: none;
    border-radius: 6px;
    background: #2c3e50;
    color: #fff;
    font-size: 1rem;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.2s, transform 0.1s;
    box-shadow: 0 2px 8px 0 rgba(44,62,80,0.04);
  }
  button:hover {
    background: #409eff;
    transform: translateY(-2px) scale(1.04);
  }
  button.active,
  button:active {
    background: #e67e22;
    color: #fff;
  }
  @media (max-width: 900px) {
    .item-card {
      max-width: 48vw;
      min-width: 140px;
      padding: 14px 8px 12px 8px;
    }
  }
  @media (max-width: 600px) {
    .item-card {
      max-width: 98vw;
      min-width: 100px;
      margin: 10px auto;
      padding: 10px 4px 8px 4px;
    }
    .actions {
      flex-direction: column;
      gap: 6px;
    }
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px);}
    to { opacity: 1; transform: translateY(0);}
  }
  </style>