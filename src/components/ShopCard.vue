<template>
    <div class="shop-card" @click="goDetail">
      <img :src="shop.logo" :alt="shop.name" class="shop-logo" />
      <h4>{{ shop.name }}</h4>
      <p>{{ shop.desc }}</p>
    </div>
  </template>
  <script setup>
  import { defineProps, defineEmits } from 'vue' // 添加导入
  const props = defineProps(['shop'])
  const emit = defineEmits(['click'])
  function goDetail() {
    emit('click', props.shop.id)
  }
  </script>
  <style scoped>
  .shop-card {
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 2px 8px #eee;
    padding: 16px;
    margin: 10px;
    width: 200px;
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    transition: box-shadow 0.2s, transform 0.2s;
  }
  .shop-card:hover {
    box-shadow: 0 6px 24px #bbb;
    transform: translateY(-2px) scale(1.03);
  }
  .shop-logo {
    width: 80px;
    height: 80px;
    object-fit: cover;
    border-radius: 50%;
    margin-bottom: 8px;
    border: 2px solid #eee;
    transition: border-color 0.2s;
  }
  .shop-card:hover .shop-logo {
    border-color: #409eff;
  }
  h4 {
    margin: 8px 0 4px 0;
    font-size: 1.1rem;
  }
  p {
    font-size: 0.95rem;
    color: #666;
    text-align: center;
  }
  </style>