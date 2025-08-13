<template>
  <div class="pending-orders-page">
    <h4>待收货订单</h4>
    <div v-if="pendingOrders.length > 0" class="order-list">
      <div v-for="order in pendingOrders" :key="order.id" class="order-card">
        <p><strong>订单号:</strong> {{ order.id }}</p>
        <p><strong>购买产品:</strong> {{ order.productName }}</p>
        <p><strong>总金额:</strong> ¥{{ order.totalAmount }}</p>
        <p><strong>收件人:</strong> {{ order.recipientInfo.name }} ({{ order.recipientInfo.phone }})</p>
        <p><strong>收货地址:</strong> {{ order.recipientInfo.address }}</p>
        <div class="order-actions">
          <button @click="viewOrderDetails(order.id)">查看详情</button>
          <button @click="initiateConfirmReceipt(order)">确认收货</button>
        </div>
      </div>
    </div>
    <p v-else class="no-orders">暂无待收货订单。</p>

    <!-- Confirmation Modal -->
    <div v-if="showConfirmModal" class="modal-overlay">
      <div class="modal-content">
        <h4>确认收货</h4>
        <p>您确定要确认收货吗？</p>
        <div class="modal-actions">
          <button @click="confirmReceipt(selectedOrder)">确定</button>
          <button @click="cancelConfirm">取消</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';

const router = useRouter();
const store = useStore();

const pendingOrders = computed(() => store.state.orders.filter(o => o.status === 'pendingReceipt' || o.status === 'shipped'));

const showConfirmModal = ref(false);
const selectedOrder = ref(null);

const viewOrderDetails = (orderId) => {
  router.push(`/order-detail/${orderId}`); // Assuming a new route for order details
};

const initiateConfirmReceipt = (order) => {
  selectedOrder.value = order;
  showConfirmModal.value = true;
};

const confirmReceipt = async (order) => {
  console.log('Confirming receipt for order:', order.id);
  try {
    // Simulate successful status update
    store.commit('updateOrderStatus', { id: order.id, status: 'pendingReview' });

    alert(`订单 ${order.id} 收货成功！`);
    showConfirmModal.value = false;
    router.push(`/evaluate/${order.id}`);
  } catch (error) {
    console.error('Confirm receipt error (simulated):', error);
    alert('确认收货时发生错误。');
  }
};

const cancelConfirm = () => {
  showConfirmModal.value = false;
  selectedOrder.value = null;
};

// Fetch orders when the component is mounted
// onMounted(async () => {
//   await store.dispatch('fetchOrders');
// });
</script>

<style scoped>
.pending-orders-page {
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

/* Modal Styles - Reused from AddressesPage for consistency */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: #fff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  width: 100%;
  max-width: 400px;
  text-align: center;
}

.modal-content h4 {
  margin-top: 0;
  margin-bottom: 25px;
  color: #333;
}

.modal-actions {
  margin-top: 25px;
  display: flex;
  justify-content: center;
  gap: 15px;
}

.modal-actions button {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s ease;
}

.modal-actions button:first-child {
  background: #409eff;
  color: #fff;
}

.modal-actions button:first-child:hover {
  background: #337ecc;
}

.modal-actions button:last-child {
  background: #ccc;
  color: #333;
}

.modal-actions button:last-child:hover {
  background: #bbb;
}
</style> 