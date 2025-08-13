<template>
  <div class="login-page">
    <div class="login-container">
      <h2>欢迎登录</h2>
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="account">账号:</label>
          <input type="text" id="account" v-model="account" required>
        </div>
        <div class="form-group">
          <label for="password">密码:</label>
          <input type="password" id="password" v-model="password" required>
        </div>
        <button type="submit">登录</button>
      </form>
      <p class="register-link">没有账号？<router-link to="/register">立即注册</router-link></p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
// import axios from 'axios'; // Uncomment when integrating with backend
import { useStore } from 'vuex'
const store = useStore()
const account = ref('');
const password = ref('');
const router = useRouter();

const handleLogin = async () => {
  if (account.value === 'admin' && password.value === '123456') {
    localStorage.setItem('admin', 'true')
    alert('管理员登录成功！')
    router.push('/admin')
    return
  } else {
    localStorage.removeItem('admin')
  }
  store.dispatch('user/login', { username: account.value })
  router.push('/')
  alert('登录成功！');
  router.push('/');
};
</script>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 60px); /* Adjust based on header height */
  background: #f0f2f5;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.login-page, .register-page {
  background: url('/public/images/bg.jpg') no-repeat center center fixed;
  background-size: cover;
}

.login-container {
  background: #fff;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
  text-align: center;
}

h2 {
  margin-bottom: 30px;
  color: #333;
}

.form-group {
  margin-bottom: 20px;
  text-align: left;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
  color: #555;
}

input[type="text"],
input[type="password"] {
  width: calc(100% - 20px);
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

button {
  width: 100%;
  padding: 12px;
  background: #409eff;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background 0.3s ease;
}

button:hover {
  background: #337ecc;
}

.register-link {
  margin-top: 20px;
  font-size: 0.9rem;
  color: #666;
}

.register-link a {
  color: #409eff;
  text-decoration: none;
}

.register-link a:hover {
  text-decoration: underline;
}
</style> 