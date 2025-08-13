/* eslint-disable */
<template>
  <div class="product-list-page">
    <h2>{{ displayCategory }} - {{ displaySubCategory }}</h2>
    <p>这里将显示{{ displaySubCategory }}系列商品。</p>
    <div v-if="filteredProducts.length > 0" class="product-grid">
      <router-link
        v-for="product in filteredProducts"
        :key="product.id"
        :to="`/item/${product.id}`"
        class="product-card"
      >
        <img :src="product.cover" alt="Product Thumbnail" class="product-thumbnail" />
        <div class="product-info">
          <h3>{{ product.name }}</h3>
          <p class="product-price">¥{{ product.price.toFixed(2) }}</p>
          <p class="product-shop">商家: {{ product.shopName }}</p>
        </div>
        <div class="product-hover-details">
          <p>{{ product.description }}</p>
        </div>
      </router-link>
    </div>
    <p v-else>暂无商品。</p>
  </div>
</template>

<script setup>
import { ref, watch, computed, onMounted } from 'vue';
import { defineProps } from 'vue';
import axios from 'axios';

const props = defineProps({
  category: String,
  subCategory: String
});

const products = ref([]);

const displayCategory = computed(() => {
  const categoryMap = {
    phone: '手机',
    computer: '电脑',
    smartwatch: '智能手表',
    earphone: '耳机',
    camera: '相机'
  };
  return categoryMap[props.category] || props.category;
});

const displaySubCategory = computed(() => {
  const subCategoryMap = {
    iphone: 'iPhone',
    huawei: '华为',
    vivo: 'vivo',
    honor: '荣耀',
    oppo: 'OPPO',
    'thin-light': '轻薄本',
    gaming: '游戏本',
    desktop: '台式机',
    watch: '手表',
    band: '手环',
    'in-ear': '入耳式',
    'head-mounted': '头戴式',
    'ear-hook': '挂耳式',
    'neck-mounted': '颈挂式',
    mirrorless: '微单相机',
    action: '运动相机',
    vlog: 'Vlog相机',
    instant: '拍立得'
  };
  return subCategoryMap[props.subCategory] || props.subCategory;
});

const fetchProducts = async () => {
  try {
    const res = await axios.get('/db/items.json');
    products.value = res.data;
  } catch (error) {
    products.value = [];
  }
};

onMounted(fetchProducts);
watch(() => [props.category, props.subCategory], fetchProducts);

const filteredProducts = computed(() => {
  let result = products.value;
  // 一级分类过滤
  if (displayCategory.value) {
    result = result.filter(p => p.category && p.category.includes(displayCategory.value));
  }
  // 二级分类过滤（如iPhone、华为等，匹配title或model字段）
  if (displaySubCategory.value) {
    result = result.filter(p =>
      (p.title && p.title.toLowerCase().includes(displaySubCategory.value.toLowerCase())) ||
      (p.model && p.model.toLowerCase().includes(displaySubCategory.value.toLowerCase()))
    );
  }
  return result;
});
</script>

<style scoped>
.product-list-page {
  padding: 20px;
}

h2 {
  margin-bottom: 20px;
  color: #333;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}

.product-card {
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative; /* For hover effect */
  overflow: hidden; /* Hide overflowing hover details */
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}

.product-thumbnail {
  width: 150px;
  height: 150px;
  object-fit: cover;
  border-radius: 4px;
  margin-bottom: 15px;
}

.product-info h3 {
  margin-top: 0;
  margin-bottom: 5px;
  color: #2c3e50;
  font-size: 1.1rem;
}

.product-price {
  font-size: 1.2rem;
  color: #e44d26; /* Orange red for price */
  font-weight: bold;
  margin-bottom: 5px;
}

.product-shop {
  font-size: 0.9rem;
  color: #888;
}

.product-hover-details {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 10px;
  background: rgba(0, 0, 0, 0.7);
  color: #fff;
  transform: translateY(100%);
  transition: transform 0.3s ease;
  box-sizing: border-box;
}

.product-card:hover .product-hover-details {
  transform: translateY(0);
}

.product-hover-details p {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.4;
}
</style>