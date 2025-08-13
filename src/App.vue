<template>
  <div id="app">
    <header>
      <h1>数码产品购物平台</h1>
      <nav>
        <router-link to="/">首页</router-link>
        <div class="dropdown">
          <router-link to="/category" class="dropbtn">分类</router-link>
          <div class="dropdown-content">
            <div class="sub-dropdown">
              <a href="#">手机</a>
              <div class="sub-dropdown-content">
                <router-link to="/products/phone/iphone">iPhone</router-link>
                <router-link to="/products/phone/huawei">华为</router-link>
                <router-link to="/products/phone/vivo">vivo</router-link>
                <router-link to="/products/phone/honor">荣耀</router-link>
                <router-link to="/products/phone/oppo">OPPO</router-link>
              </div>
            </div>
            <div class="sub-dropdown">
              <a href="#">电脑</a>
              <div class="sub-dropdown-content">
                <router-link to="/products/computer/thin-light">轻薄本</router-link>
                <router-link to="/products/computer/gaming">游戏本</router-link>
                <router-link to="/products/computer/desktop">台式机</router-link>
              </div>
            </div>
            <div class="sub-dropdown">
              <a href="#">智能手表</a>
              <div class="sub-dropdown-content">
                <router-link to="/products/smartwatch/watch">手表</router-link>
                <router-link to="/products/smartwatch/band">手环</router-link>
              </div>
            </div>
            <div class="sub-dropdown">
              <a href="#">耳机</a>
              <div class="sub-dropdown-content">
                <router-link to="/products/earphone/in-ear">入耳式</router-link>
                <router-link to="/products/earphone/head-mounted">头戴式</router-link>
                <router-link to="/products/earphone/ear-hook">挂耳式</router-link>
                <router-link to="/products/earphone/neck-mounted">颈挂式</router-link>
              </div>
            </div>
            <div class="sub-dropdown">
              <a href="#">相机</a>
              <div class="sub-dropdown-content">
                <router-link to="/products/camera/mirrorless">微单相机</router-link>
                <router-link to="/products/camera/action">运动相机</router-link>
                <router-link to="/products/camera/vlog">Vlog相机</router-link>
                <router-link to="/products/camera/instant">拍立得</router-link>
              </div>
            </div>
          </div>
        </div>
        <router-link to="/shops">商家</router-link>
        <router-link to="/cart">购物车</router-link>
        <router-link to="/favorites">收藏</router-link>
        <router-link v-if="isLoggedIn" to="/my">我的</router-link>
        <a v-if="isLoggedIn" @click="handleLogout" class="logout-link" href="#">退出登录</a>
      </nav>
    </header>
    <main>
      <router-view/>
    </main>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

const store = useStore();
const router = useRouter();

const isLoggedIn = computed(() => store.getters['user/isLoggedIn']);

const handleLogout = () => {
  store.dispatch('user/logout');
  router.push('/'); // Redirect to home page after logout
};

// Fetch orders on app mount to ensure data persistence
onMounted(() => {
  store.dispatch('fetchOrders');
});
</script>

<style>
body { margin:0; font-family:Arial; }
#app header { display:flex; align-items:center; background:#2c3e50; color:#fff; padding:10px 20px; }
#app nav { margin-left:auto; }
#app nav a { color:#fff; margin:0 10px; text-decoration:none; }
#app nav a.router-link-exact-active { font-weight:bold; border-bottom:2px solid #fff; }
/* Dropdown styles */
.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-content {
  display: none;
  position: absolute;
  background-color: #f9f9f9;
  min-width: 160px;
  box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2);
  z-index: 1;
  left: 0;
  top: 100%; /* Position below the main category link */
}

.dropdown-content a {
  color: #000 !important;
  padding: 12px 16px;
  text-decoration: none;
  display: block;
  text-align: left;
}

.dropdown-content a:hover {background-color: #f1f1f1;}

.dropdown:hover .dropdown-content {display: block;}

.sub-dropdown {
  position: relative;
}

.sub-dropdown-content {
  display: none;
  position: absolute;
  background-color: #f9f9f9;
  min-width: 160px;
  box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2);
  z-index: 2; /* Higher z-index for sub-dropdowns */
  left: 100%; /* Position to the right of the parent */
  top: 0;
}

.sub-dropdown-content a {
  color: black;
  padding: 12px 16px;
  text-decoration: none;
  display: block;
  text-align: left;
}

.sub-dropdown-content a:hover {background-color: #f1f1f1;}

.sub-dropdown:hover .sub-dropdown-content {display: block;}

/* Adjust navigation link spacing for dropdowns */
#app nav .dropdown .dropbtn {
  margin: 0 10px;
}

.logout-link {
  cursor: pointer;
}

main { padding:20px; background:#f5f5f5; min-height:calc(100vh - 60px);}
</style>