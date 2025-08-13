<template>
  <div class="evaluation-page">
    <h3>评价订单</h3>
    <div v-if="order">
      <p>您正在评价订单号为 <strong>{{ order.id }}</strong> 的商品：<strong>{{ order.productName }}</strong>。</p>
      <div class="rating-section">
        <label for="rating">评分:</label>
        <select id="rating" v-model="rating">
          <option value="5">5 星 - 非常满意</option>
          <option value="4">4 星 - 满意</option>
          <option value="3">3 星 - 一般</option>
          <option value="2">2 星 - 不满意</option>
          <option value="1">1 星 - 非常不满意</option>
        </select>
      </div>
      <div class="comment-section">
        <label for="comment">评论:</label>
        <textarea id="comment" v-model="comment" rows="5" placeholder="请输入您的评论..."></textarea>
      </div>
      <div class="evaluation-actions">
        <button @click="submitEvaluation">提交评价</button>
        <button @click="exitEvaluation" class="exit-button">退出</button>
      </div>
    </div>
    <p v-else>订单信息加载中或未找到该订单。</p>
  </div>
</template>

<script setup>
import { ref, watchEffect } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useStore } from 'vuex';
// import axios from 'axios'; // Uncomment when integrating with backend

const route = useRoute();
const router = useRouter();
const store = useStore();
const order = ref(null);
const rating = ref(5); // Default rating
const comment = ref('');

const fetchOrderDetails = (orderId) => {
  console.log(`Fetching order details for evaluation: ${orderId}`);
  // Instead of simulated data, get from Vuex store
  // Make sure orderId and o.id are compared as strings to avoid type issues
  order.value = store.state.orders.find(o => String(o.id) === String(orderId)) || null;
};

const submitEvaluation = async () => {
  if (!order.value) return;
  console.log(`Submitting evaluation for order ${order.value.id}: Rating ${rating.value}, Comment: ${comment.value}`);
  
  // Simulate successful evaluation and update order status to 'completed'
  store.commit('updateOrderStatus', { id: order.value.id, status: 'completed' });
  // Store the evaluation data in Vuex
  store.commit('updateOrderEvaluation', {
    id: order.value.id,
    evaluation: {
      rating: rating.value,
      comment: comment.value,
    },
  });
  // Mark the order as received in admin view
  // store.dispatch('adminOrders/receiveOrder', order.value.id);

  alert(`订单 ${order.value.id} 评价提交成功！`);
  router.push('/my/orders/all'); // Redirect to all orders after successful evaluation
};

const exitEvaluation = () => {
  // If user exits without submitting, the order should still be in '待评价' (pending review)
  // No status change needed here, as it's not a completion of the evaluation.
  console.log(`Exiting evaluation for order ${order.value.id}.`);
  router.push('/my/orders/review'); // Or /my/orders/all depending on desired flow after exiting
};

watchEffect(() => {
  if (route.params.orderId) {
    fetchOrderDetails(route.params.orderId);
  }
});
</script>

<style scoped>
.evaluation-page {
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

.evaluation-page p {
  margin-bottom: 15px;
  color: #555;
  text-align: center;
}

.rating-section,
.comment-section {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
  color: #555;
}

select,
textarea {
  width: calc(100% - 22px);
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  resize: vertical;
}

.evaluation-actions {
  margin-top: 30px;
  text-align: center;
}

.evaluation-actions button {
  background: #409eff;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  margin: 0 10px;
  transition: background 0.3s ease;
}

.evaluation-actions button:hover {
  background: #337ecc;
}

.evaluation-actions .exit-button {
  background: #ccc;
  color: #333;
}

.evaluation-actions .exit-button:hover {
  background: #bbb;
}
</style>