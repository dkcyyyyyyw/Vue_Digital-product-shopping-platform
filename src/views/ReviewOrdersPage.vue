<template>
  <div class="review-orders-page">
    <h4>待评价订单</h4>
    <div v-if="reviewOrders.length > 0" class="order-list">
      <div v-for="order in reviewOrders" :key="order.id" class="order-card">
        <p><strong>订单号:</strong> {{ order.id }}</p>
        <p><strong>购买产品:</strong> {{ order.productName }}</p>
        <p><strong>总金额:</strong> ¥{{ order.totalAmount }}</p>
        <p><strong>收件人:</strong> {{ order.recipientInfo.name }}</p>
        <p><strong>收货地址:</strong> {{ order.recipientInfo.address }}</p>
        <div class="order-actions">
          <button @click="evaluateOrder(order.id)">去评价</button>
          <button @click="viewOrderDetails(order.id)">查看详情</button>
        </div>
      </div>
    </div>
    <p v-else class="no-orders">暂无待评价订单。</p>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
// import axios from 'axios'; // Uncomment when integrating with backend

const router = useRouter();
const store = useStore();

const reviewOrders = computed(() => store.state.orders.filter(o => o.status === 'pendingReview'));

const viewOrderDetails = (orderId) => {
  router.push(`/order-detail/${orderId}`);
};

const evaluateOrder = (orderId) => {
  router.push(`/evaluate/${orderId}`);
};
</script>

<style scoped>
.review-orders-page {
  padding: 20px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

h4 {
  margin-top: 0;
  margin-bottom: 25px;
  color: #333;
  text-align: center;
}

.no-orders {
  text-align: center;
  color: #666;
  margin-top: 30px;
}

.order-list {
  display: grid;
  gap: 20px;
}

.order-card {
  border: 1px solid #eee;
  padding: 15px;
  border-radius: 8px;
  background: #f9f9f9;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}

.order-card p {
  margin: 5px 0;
  color: #555;
}

.order-actions {
  margin-top: 15px;
  text-align: right;
}

.order-actions button {
  background: #607d8b;
  color: #fff;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
  margin-left: 10px;
  transition: background 0.3s ease;
}

.order-actions button:hover {
  background: #455a64;
}
</style>