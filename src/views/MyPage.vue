<template>
  <div class="my-page">
    <h2>我的</h2>
    <nav class="my-nav">
      <router-link to="/my/profile">个人信息</router-link>
      <router-link to="/my/orders">我的订单</router-link>
      <router-link to="/my/addresses">收货地址</router-link>
    </nav>
    <div class="my-content">
      <router-view/>
    </div>
  </div>
</template>

<script setup>
// No specific script logic needed for this main MyPage for now, it's a router-view host
</script>

<style scoped>
.my-page {
  padding: 20px;
}

h2 {
  margin-bottom: 20px;
  color: #000 !important; /* 黑色文本 */
}

.my-nav {
  display: flex;
  margin-bottom: 20px;
  border-bottom: 1px solid #eee;
  padding-bottom: 10px;
}

.my-nav a {
  text-decoration: none;
  color: #000 !important; /* 黑色文本 */
  padding: 8px 15px;
  margin-right: 10px;
  border-radius: 4px;
  transition: background 0.2s, color 0.2s;
}

.my-nav a:hover {
  background: #f0f0f0;
  color: #000 !important; /* 黑色文本 */
}

.my-nav a.router-link-exact-active {
  background: #4285f4; /* 浅蓝色背景（原#2c3e50） */
  color: #fff !important; /* 白色文本 */
}

.my-content {
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}
</style>