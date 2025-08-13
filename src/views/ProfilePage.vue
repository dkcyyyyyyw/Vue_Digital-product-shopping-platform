<template>
  <div class="profile-page">
    <h3>个人信息</h3>
    <form @submit.prevent="updateProfile">
      <div class="form-group">
        <label for="account">账号:</label>
        <input type="text" id="account" v-model="localUser.account" disabled>
      </div>
      <div class="form-group">
        <label for="name">姓名:</label>
        <input type="text" id="name" v-model="localUser.name" required>
      </div>
      <div class="form-group">
        <label for="gender">性别:</label>
        <select id="gender" v-model="localUser.gender" required>
          <option value="male">男</option>
          <option value="female">女</option>
        </select>
      </div>
      <div class="form-group">
        <label for="address">详细地址:</label>
        <input type="text" id="address" v-model="localUser.address" required>
      </div>
      <div class="form-group">
        <label for="birthday">生日:</label>
        <input type="date" id="birthday" v-model="localUser.birthday" required>
      </div>
      <div class="form-group">
        <label for="location">所在地区:</label>
        <input type="text" id="location" v-model="localUser.location" required>
      </div>
      <button type="submit">保存修改</button>
    </form>
  </div>
</template>

<script setup>
import { ref, watchEffect } from 'vue';
import { useStore } from 'vuex';
// import axios from 'axios'; // Uncomment when integrating with backend

const store = useStore();
const currentUser = store.getters['user/currentUser'];

// Create a local reactive copy of user data for editing
const localUser = ref({
  account: currentUser?.account || '',
  name: currentUser?.name || '',
  gender: currentUser?.gender || '',
  address: currentUser?.address || '',
  birthday: currentUser?.birthday || '',
  location: currentUser?.location || '',
});

// Watch for changes in the Vuex store's currentUser and update localUser
watchEffect(() => {
  const latestUser = store.getters['user/currentUser'];
  if (latestUser) {
    localUser.value.account = latestUser.account || '';
    localUser.value.name = latestUser.name || '';
    localUser.value.gender = latestUser.gender || '';
    localUser.value.address = latestUser.address || '';
    localUser.value.birthday = latestUser.birthday || '';
    localUser.value.location = latestUser.location || '';
  }
});

const updateProfile = async () => {
  console.log('Updating profile with:', localUser.value);
  // Implement actual update logic with axios here
  // try {
  //   const response = await axios.put('/api/user/profile', localUser.value);
  //   if (response.data.success) {
  //     store.commit('user/SET_USER_DATA', response.data.user); // Update Vuex state
  //     alert('个人信息更新成功！');
  //   } else {
  //     alert('更新失败: ' + response.data.message);
  //   }
  // } catch (error) {
  //   console.error('Profile update error:', error);
  //   alert('更新个人信息时发生错误。');
  // }

  // Simulate successful update for now
  store.commit('user/SET_USER_DATA', { ...currentUser, ...localUser.value });
  alert('个人信息更新成功！');
};
</script>

<style scoped>
.profile-page {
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

.form-group {
  margin-bottom: 18px;
  text-align: left;
}

label {
  display: block;
  margin-bottom: 6px;
  font-weight: bold;
  color: #555;
}

input[type="text"],
input[type="date"],
select {
  width: calc(100% - 22px); /* Adjust for padding and border */
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

input[type="text"]:disabled {
  background-color: #e9e9e9;
  cursor: not-allowed;
}

button[type="submit"] {
  width: 100%;
  padding: 12px;
  background: #409eff;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background 0.3s ease;
  margin-top: 20px;
}

button[type="submit"]:hover {
  background: #337ecc;
}
</style> 