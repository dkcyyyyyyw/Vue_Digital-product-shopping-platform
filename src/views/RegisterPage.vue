<template>
  <div class="register-page">
    <div class="register-container">
      <h2>注册账号</h2>
      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label for="reg-account">账号:</label>
          <input type="text" id="reg-account" v-model="account" required>
        </div>
        <div class="form-group">
          <label for="reg-password">密码:</label>
          <input type="password" id="reg-password" v-model="password" required>
        </div>
        <div class="form-group">
          <label for="name">姓名:</label>
          <input type="text" id="name" v-model="name" placeholder="请输入您的姓名" required>
        </div>
        <div class="form-group">
          <label for="gender">性别:</label>
          <select id="gender" v-model="gender" required>
            <option value="">请选择</option>
            <option value="male">男</option>
            <option value="female">女</option>
            <option value="other">其他</option>
          </select>
        </div>
        <div class="form-group">
          <label for="address">地址:</label>
          <input type="text" id="address" v-model="address" placeholder="请输入您的详细地址" required>
        </div>
        <div class="form-group">
          <label for="birthday">生日:</label>
          <input type="date" id="birthday" v-model="birthday" required>
        </div>
        <div class="form-group">
          <label for="location">地区:</label>
          <input type="text" id="location" v-model="location" placeholder="请输入您的地址" required>
        </div>
        <button type="submit" class="register-button">立即注册</button>
      </form>
      <p class="login-link">已有账号？<router-link to="/login">前往登录</router-link></p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
// import axios from 'axios'; // Uncomment when integrating with backend

const account = ref('');
const password = ref('');
const name = ref('');
const gender = ref('');
const address = ref('');
const birthday = ref('');
const location = ref('');
const router = useRouter();

const handleRegister = async () => {
  console.log('Register attempt with:', { account: account.value, password: password.value, name: name.value, gender: gender.value, address: address.value, birthday: birthday.value, location: location.value });
  // Implement actual registration logic with axios here
  // try {
  //   const response = await axios.post('/api/register', { account: account.value, password: password.value, name: name.value, gender: gender.value, address: address.value, birthday: birthday.value, location: location.value });
  //   if (response.data.success) {
  //     alert('注册成功！请登录。');
  //     router.push('/login');
  //   } else {
  //     alert('注册失败: ' + response.data.message);
  //   }
  // } catch (error) {
  //   console.error('Registration error:', error);
  //   alert('注册时发生错误。');
  // }
  // For demonstration, redirect to login directly for now
  alert('注册成功！ (演示模式)');
  router.push('/login');
};
</script>

<style scoped>
.register-page {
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

.register-container {
  background: #fff;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 450px;
  text-align: center;
}

h2 {
  margin-bottom: 30px;
  color: #333;
}

.form-group {
  margin-bottom: 15px;
  text-align: left;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
  color: #555;
}

input[type="text"],
input[type="password"],
input[type="date"],
select {
  width: calc(100% - 20px);
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

button.register-button {
  width: 100%;
  padding: 12px;
  background: #ff9900; /* Orange color for register button */
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background 0.3s ease;
}

button.register-button:hover {
  background: #cc7a00;
}

.login-link {
  margin-top: 20px;
  font-size: 0.9rem;
  color: #666;
}

.login-link a {
  color: #409eff;
  text-decoration: none;
}

.login-link a:hover {
  text-decoration: underline;
}
</style> 