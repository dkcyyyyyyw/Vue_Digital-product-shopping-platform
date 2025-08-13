<template>
  <div class="orders-page">
    <h3>我的订单</h3>
    <nav class="order-tabs">
      <router-link to="/my/orders/pending">待收货</router-link>
      <router-link to="/my/orders/review">待评价</router-link>
      <router-link to="/my/orders/all">全部订单</router-link>
    </nav>
    <div class="order-list-content">
      <router-view/>
    </div>
  </div>
</template>

<script setup>
// Script for OrdersPage
</script>

<style scoped>
.orders-page {
  /* Styles for orders page */
}

.order-tabs {
  display: flex;
  margin-bottom: 20px;
  border-bottom: 1px solid #eee;
  padding-bottom: 10px;
}

.order-tabs a {
  text-decoration: none;
  color: #000 !important; /* 黑色文本 */
  padding: 8px 15px;
  margin-right: 10px;
  border-radius: 4px;
  transition: background 0.2s, color 0.2s;
}

.order-tabs a:hover {
  background: #f0f0f0;
  color: #000 !important; /* 黑色文本 */
}

.order-tabs a.router-link-exact-active {
  background: #ffc107; /* 高对比度黄色背景 */
  color: #fff !important; /* 黑色文本（与黄色背景形成高对比度） */
}
</style>