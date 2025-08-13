<template>
  <div class="admin-page">
    <nav class="admin-nav">
      <button :class="{active: tab==='users'}" @click="tab='users'">用户管理</button>
      <button :class="{active: tab==='products'}" @click="tab='products'">商品管理</button>
      <button :class="{active: tab==='orders'}" @click="tab='orders'">订单管理</button>
      <button @click="logout" class="logout-btn">退出登录</button>
    </nav>
    <div class="admin-content">
      <component :is="currentComponent" />
    </div>
  </div>
</template>
<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import AdminUsers from './AdminUsers.vue'
import AdminProducts from './AdminProducts.vue'
import AdminOrders from './AdminOrders.vue'

const tab = ref('users')
const router = useRouter()
const currentComponent = computed(() => {
  if (tab.value === 'users') return AdminUsers
  if (tab.value === 'products') return AdminProducts
  if (tab.value === 'orders') return AdminOrders
  return AdminUsers
})
function logout() {
  localStorage.removeItem('admin')
  router.replace('/login')
}
</script>
<style scoped>
.admin-page {
  min-height: 100vh;
  background: #f5f6fa;
}
.admin-nav {
  display: flex;
  gap: 20px;
  background: #222;
  padding: 18px 40px;
  align-items: center;
}
.admin-nav button {
  background: none;
  border: none;
  color: #fff;
  font-size: 1.1rem;
  padding: 8px 22px;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.admin-nav button.active {
  background: #ffc107;
  color: #222;
}
.logout-btn {
  margin-left: auto;
  background: #e44d26;
  color: #fff;
  font-weight: bold;
}
.admin-content {
  max-width: 1100px;
  margin: 40px auto 0 auto;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.07);
  padding: 32px 28px 40px 28px;
  min-height: 600px;
}
</style> 