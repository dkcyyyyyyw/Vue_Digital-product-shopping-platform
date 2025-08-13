<template>
  <div>
    <div class="search-bar">
      <input v-model="search" placeholder="搜索订单号/商品名/收件人..." />
    </div>
    <div class="order-tabs">
      <button :class="{active: tab==='pending'}" @click="tab='pending'">未发货</button>
      <button :class="{active: tab==='shipped'}" @click="tab='shipped'">已发货</button>
    </div>
    <table class="order-table">
      <thead>
        <tr><th>订单号</th><th>商品名</th><th>收件人</th><th>状态</th><th>操作</th></tr>
      </thead>
      <tbody>
        <tr v-for="o in filteredOrders" :key="o.id">
          <td>{{ o.id }}</td>
          <td>{{ o.productName }}</td>
          <td>{{ o.recipientInfo.name }}</td>
          <td>{{ statusText(o.status) }}</td>
          <td>
            <button @click="viewDetail(o)">查看详情</button>
            <button v-if="tab==='pending'" @click="shipOrder(o)">确认发货</button>
          </td>
        </tr>
      </tbody>
    </table>
    <div v-if="showDetail" class="detail-modal">
      <div class="modal-content">
        <h4>订单详情</h4>
        <div v-if="detailOrder">
          <p><b>订单号：</b>{{ detailOrder.id }}</p>
          <p><b>商品：</b>{{ detailOrder.productName }}</p>
          <p><b>收件人：</b>{{ detailOrder.recipientInfo.name }}，{{ detailOrder.recipientInfo.phone }}</p>
          <p><b>地址：</b>{{ detailOrder.recipientInfo.address }}</p>
          <p><b>总金额：</b>¥{{ detailOrder.totalAmount }}</p>
          <p><b>状态：</b>{{ statusText(detailOrder.status) }}</p>
        </div>
        <div class="modal-actions">
          <button @click="showDetail=false">关闭</button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, computed } from 'vue'
import { useStore } from 'vuex'
const search = ref('')
const tab = ref('pending')
const showDetail = ref(false)
const detailOrder = ref(null)
const store = useStore()

const filteredOrders = computed(() => {
  let list = [];
  if (tab.value === 'pending') {
    list = store.getters['adminOrders/pendingShipmentOrders'] || [];
  } else if (tab.value === 'shipped') {
    list = store.getters['adminOrders/shippedOrders'] || [];
  }

  if (!search.value) return list;

  return list.filter(o =>
    o.id.includes(search.value) ||
    (o.productName && o.productName.includes(search.value)) ||
    (o.recipientInfo && o.recipientInfo.name && o.recipientInfo.name.includes(search.value))
  );
});

function statusText(status) {
  if (status === 'pending') return '未发货'
  if (status === 'shipped') return '已发货'
  return status
}
function viewDetail(order) {
  detailOrder.value = order
  showDetail.value = true
}
function shipOrder(order) {
  store.dispatch('adminOrders/shipOrder', order.id); // Dispatch action to move order to shipped
  alert(`订单 ${order.id} 已确认发货！`);
}
</script>
<style scoped>
.search-bar { margin-bottom: 18px; }
.search-bar input {
  width: 260px; padding: 8px 12px; border-radius: 6px; border: 1px solid #ccc;
}
.order-tabs { margin-bottom: 18px; }
.order-tabs button {
  margin-right: 10px; padding: 6px 18px; border-radius: 4px; border: none; background: #eee; color: #333; cursor: pointer;
}
.order-tabs button.active { background: #409eff; color: #fff; }
.order-table {
  width: 100%; border-collapse: collapse; background: #fff;
}
.order-table th, .order-table td {
  padding: 10px 8px; border-bottom: 1px solid #eee; text-align: center;
}
.order-table th { background: #f7f7f7; color: #333; }
.detail-modal {
  position: fixed; left: 0; top: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.2); display: flex; align-items: center; justify-content: center;
}
.modal-content {
  background: #fff; border-radius: 8px; padding: 28px 32px; min-width: 320px;
}
.modal-actions { margin-top: 18px; display: flex; gap: 16px; }
</style> 