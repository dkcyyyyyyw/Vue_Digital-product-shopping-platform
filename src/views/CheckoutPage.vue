<template>
  <div class="checkout-page">
    <h3>结算</h3>
    <div v-if="cartItems && cartItems.length === 0" class="empty-cart-message">
      <p>购物车为空，请先添加商品。</p>
      <router-link to="/">前往首页</router-link>
    </div>

    <div v-else class="checkout-content">
      <div class="order-summary">
        <h4>订单概览</h4>
        <div v-for="item in cartItems" :key="item.id" class="summary-item">
          <span>{{ item.title }} x {{ item.count }}</span>
          <span>¥{{ (item.price * item.count).toFixed(2) }}</span>
        </div>
        <div class="total-amount">
          <strong>总金额:</strong>
          <span>¥{{ totalPrice.toFixed(2) }}</span>
        </div>
      </div>

      <div class="address-selection">
        <h4>选择收货地址</h4>
        <div v-if="addresses.length">
          <div class="address-radio-group">
            <label v-for="addr in addresses" :key="addr.id" class="address-radio-label">
              <input type="radio" name="address" :value="addr" v-model="selectedAddress" />
              <span>{{ addr.recipient }}，{{ addr.phone }}，{{ addr.fullAddress }}</span>
            </label>
          </div>
        </div>
        <div v-else>暂无收货地址，请先在"我的-收货地址"添加。</div>
      </div>

      <div class="payment-method-selection">
        <h4>选择支付方式</h4>
        <div class="payment-options">
          <label class="payment-option">
            <input type="radio" name="payment" value="wechat" v-model="selectedPaymentMethod">
            微信支付
          </label>
          <label class="payment-option">
            <input type="radio" name="payment" value="alipay" v-model="selectedPaymentMethod">
            支付宝支付
          </label>
          <label class="payment-option">
            <input type="radio" name="payment" value="bankcard" v-model="selectedPaymentMethod">
            银行卡支付
          </label>
        </div>
      </div>

      <div style="display:flex;gap:16px;">
        <button @click="confirmPayment" :disabled="!selectedPaymentMethod || !selectedAddress" class="confirm-payment-button">
          确认付款
        </button>
        <button @click="cancelPayment" class="cancel-payment-button">取消</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';

// 固定三个收货地址，与AddressesPage.vue一致
const addresses = ref([
  {
    id: 1,
    recipient: '张三',
    phone: '13800000001',
    fullAddress: '北京市朝阳区建国路88号SOHO现代城A座1001室'
  },
  {
    id: 2,
    recipient: '李四',
    phone: '13900000002',
    fullAddress: '上海市浦东新区世纪大道200号陆家嘴金融中心B座2002室'
  },
  {
    id: 3,
    recipient: '王五',
    phone: '13700000003',
    fullAddress: '广州市天河区体育西路123号天河城3楼301室'
  }
]);
const selectedAddress = ref(null);

const store = useStore();
const router = useRouter();

const cartItems = computed(() => Array.isArray(store.state.cart) ? store.state.cart : []);
const totalPrice = computed(() =>
  cartItems.value.reduce((sum, item) => sum + item.price * item.count, 0)
);

const selectedPaymentMethod = ref(null);

function cancelPayment() {
  router.push('/cart')
}

const confirmPayment = async () => {
  if (!selectedPaymentMethod.value) {
    alert('请选择一种支付方式。');
    return;
  }
  if (!selectedAddress.value) {
    alert('请选择收货地址。');
    return;
  }

  // 生成新订单
  const newOrder = {
    id: 'ORD' + Date.now(),
    productName: cartItems.value.map(i => i.title || i.name).join('、'),
    totalAmount: totalPrice.value,
    recipientInfo: {
      name: selectedAddress.value.recipient,
      phone: selectedAddress.value.phone,
      address: selectedAddress.value.fullAddress
    },
    status: 'pendingReceipt',
    items: cartItems.value.map(i => ({ ...i })),
    createdAt: new Date().toISOString(),
    paymentMethod: selectedPaymentMethod.value
  }

  // Simulate a successful payment and order creation
  try {
    // In a real application, you would send newOrder to your backend here
    // const response = await axios.post('http://localhost:3001/api/orders', newOrder);

    // For demonstration, we simulate success
    // if (response.data.success) { // Remove this condition for simulation
      store.commit('addOrder', newOrder); // Add the new order to Vuex store for user
      store.dispatch('adminOrders/addPendingShipmentOrder', newOrder); // Add the new order to admin pending shipment list
      store.commit('clearCart'); // Clear cart after simulated successful order creation
      alert('付款成功！订单已生成。');
      router.push('/my/orders/pending'); // Redirect to pending receipt orders
    // } else {
    //   alert('订单生成失败: ' + response.data.message);
    // }
  } catch (error) {
    console.error('Error confirming payment (simulated):', error);
    alert('付款过程中发生错误，请重试。');
  }
};
</script>

<style scoped>
.checkout-page {
  padding: 20px;
  background: #f5f5f5;
  min-height: calc(100vh - 60px - 40px); /* Header + some footer/padding */
}

h3 {
  margin-top: 0;
  margin-bottom: 30px;
  color: #333;
  text-align: center;
}

.empty-cart-message {
  text-align: center;
  padding: 50px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.empty-cart-message p {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 20px;
}

.empty-cart-message a {
  display: inline-block;
  padding: 10px 20px;
  background: #409eff;
  color: #fff;
  text-decoration: none;
  border-radius: 4px;
  transition: background 0.3s ease;
}

.empty-cart-message a:hover {
  background: #337ecc;
}

.checkout-content {
  max-width: 600px;
  margin: 0 auto;
  background: #fff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.order-summary,
.payment-method-selection {
  margin-bottom: 30px;
  border: 1px solid #eee;
  padding: 20px;
  border-radius: 6px;
}

.order-summary h4,
.payment-method-selection h4 {
  margin-top: 0;
  margin-bottom: 20px;
  color: #2c3e50;
  text-align: center;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  padding-bottom: 5px;
  border-bottom: 1px dashed #eee;
}

.summary-item:last-child {
  border-bottom: none;
  margin-bottom: 0;
}

.total-amount {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  font-size: 1.1rem;
  color: #333;
}

.payment-options {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.payment-option {
  display: flex;
  align-items: center;
  font-size: 1rem;
  color: #555;
  cursor: pointer;
}

.payment-option input[type="radio"] {
  margin-right: 10px;
  transform: scale(1.2);
}

.confirm-payment-button {
  width: 100%;
  padding: 15px;
  background: #28a745; /* Green for success/payment */
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 1.2rem;
  cursor: pointer;
  transition: background 0.3s ease;
}

.confirm-payment-button:hover:not(:disabled) {
  background: #218838;
}

.confirm-payment-button:disabled {
  background: #cccccc;
  cursor: not-allowed;
}

.cancel-payment-button {
  width: 100%;
  padding: 15px;
  background: #dc3545; /* Red for cancel */
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 1.2rem;
  cursor: pointer;
  transition: background 0.3s ease;
}

.cancel-payment-button:hover {
  background: #c82333;
}

.address-radio-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 10px;
}
.address-radio-label {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  border: 1px solid #eee;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
  user-select: none;
}
.address-radio-label:hover {
  background: #f0f6ff;
}
.address-radio-label input[type="radio"] {
  margin-right: 10px;
}
</style> 