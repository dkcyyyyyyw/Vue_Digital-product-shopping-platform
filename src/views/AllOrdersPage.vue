<template>
  <div class="all-orders-page">
    <h4>全部订单</h4>
    <div v-if="allOrders.length > 0" class="order-list">
      <div v-for="order in allOrders" :key="order.id" class="order-card">
        <p><strong>订单号:</strong> {{ order.id }}</p>
        <p><strong>购买产品:</strong> {{ order.productName }}</p>
        <p><strong>总金额:</strong> ¥{{ order.totalAmount }}</p>
        <p><strong>状态:</strong> {{ order.statusDisplay }}</p>
        <div class="order-actions">
          <button @click="viewOrderDetails(order.id)">查看详情</button>
        </div>
      </div>
    </div>
    <p v-else class="no-orders">暂无订单。</p>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
// import axios from 'axios'; // Uncomment when integrating with backend

const router = useRouter();
const store = useStore();

const statusMap = {
  pendingReceipt: '待收货',
  shipped: '待收货',
  pendingReview: '待评价',
  completed: '已完成',
  canceled: '已取消',
  // Add more statuses as needed
};

const allOrders = computed(() => {
  return store.state.orders.map(order => ({
    ...order,
    statusDisplay: statusMap[order.status] || order.status,
  }));
});

const viewOrderDetails = (orderId) => {
  router.push(`/order-detail/${orderId}`); // Assuming a new route for order details
};
</script>

<style scoped>
.all-orders-page {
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