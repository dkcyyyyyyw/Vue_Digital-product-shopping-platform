<template>
  <div class="order-detail-page">
    <h3>订单详情</h3>
    <div v-if="order">
      <p><strong>订单号:</strong> {{ order.id }}</p>
      <p><strong>购买产品:</strong> {{ order.productName }}</p>
      <p><strong>总金额:</strong> ¥{{ order.totalAmount }}</p>
      <p><strong>收件人:</strong> {{ order.recipientInfo.name }} ({{ order.recipientInfo.phone }})</p>
      <p><strong>收货地址:</strong> {{ order.recipientInfo.address }}</p>
      <p><strong>状态:</strong> {{ orderStatusDisplay }}</p>

      <div v-if="order.status === 'completed' && order.evaluation">
        <h4>评价信息:</h4>
        <p><strong>评分:</strong> {{ order.evaluation.rating }} 星</p>
        <p><strong>评论:</strong> {{ order.evaluation.comment }}</p>
      </div>
      <!-- Add more order details here as needed -->
      <button @click="router.back()" class="back-button">返回订单列表</button>
    </div>
    <p v-else>订单信息加载中或未找到该订单。</p>
  </div>
</template>

<script setup>
import { ref, watchEffect, computed } from 'vue'; // eslint-disable-line no-unused-vars
import { useRoute, useRouter } from 'vue-router';
import { useStore } from 'vuex';
// import axios from 'axios'; // Uncomment when integrating with backend

const route = useRoute();
const router = useRouter();
const store = useStore();
const order = ref(null);

const statusMap = {
  pendingReceipt: '待收货',
  shipped: '待收货',
  pendingReview: '待评价',
  completed: '已完成',
  canceled: '已取消',
};

const orderStatusDisplay = computed(() => {
  return order.value ? statusMap[order.value.status] || order.value.status : '';
});

const fetchOrderDetails = async (orderId) => {
  console.log(`Fetching details for order: ${orderId}`);
  // Simulate API call to fetch order details
  // try {
  //   const response = await axios.get(`/api/orders/${orderId}`);
  //   if (response.data.success) {
  //     order.value = { ...response.data.order, statusDisplay: statusMap[response.data.order.status] };
  //   } else {
  //     order.value = null;
  //     alert('获取订单详情失败: ' + response.data.message);
  //   }
  // } catch (error) {
  //   console.error('Fetch order details error:', error);
  //   order.value = null;
  //   alert('获取订单详情时发生错误。');
  // }

  // Simulated data for demonstration
  const foundOrder = store.state.orders.find(o => o.id === orderId);
  if (foundOrder) {
    order.value = { ...foundOrder, statusDisplay: statusMap[foundOrder.status] };
    // Removed simulated evaluation data. In a real application, evaluation data would be fetched
    // as part of the order details from the backend, or through a separate API call.
    // Example: order.value.evaluation = response.data.evaluation;
  } else {
    order.value = null;
  }
};

watchEffect(() => {
  if (route.params.id) {
    fetchOrderDetails(route.params.id);
  }
});
</script>

<style scoped>
.order-detail-page {
  padding: 20px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

h3 {
  margin-top: 0;
  margin-bottom: 25px;
  color: #333;
  text-align: center;
}

.order-detail-page p {
  margin-bottom: 10px;
  color: #555;
}

.order-detail-page strong {
  color: #2c3e50;
}

.back-button {
  background: #607d8b;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 20px;
  transition: background 0.3s ease;
  display: block; /* Make it a block element to center with margin auto */
  margin-left: auto;
  margin-right: auto;
}

.back-button:hover {
  background: #455a64;
}
</style> 