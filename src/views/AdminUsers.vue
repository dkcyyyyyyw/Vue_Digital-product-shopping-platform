<template>
  <div>
    <div class="search-bar">
      <input v-model="search" placeholder="搜索用户名/昵称..." />
    </div>
    <table class="user-table">
      <thead>
        <tr>
          <th>用户名</th>
          <th>昵称</th>
          <th>性别</th>
          <th>地址</th>
          <th>出生日期</th>
          <th>区域</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="u in filteredUsers" :key="u.username">
          <td>{{ u.username }}</td>
          <td>{{ u.name }}</td>
          <td>{{ u.gender }}</td>
          <td>{{ u.address }}</td>
          <td>{{ u.birthday }}</td>
          <td>{{ u.region }}</td>
          <td>
            <button @click="editUser(u)" class="action-button edit-button">编辑</button>
            <button @click="deleteUser(u.id)" class="action-button delete-button">删除</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'
const users = ref([])
const search = ref('')
onMounted(async () => {
  const res = await axios.get('/db/users.json')
  // Filter out the admin user from the displayed list
  users.value = res.data.filter(u => u.role !== 'admin')
})
const filteredUsers = computed(() => {
  if (!search.value) return users.value
  return users.value.filter(u =>
    u.username.includes(search.value) || (u.name && u.name.includes(search.value))
  )
})

const editUser = (user) => {
  // In a real application, you would open a modal or navigate to an edit page.
  // For demonstration, we'll use a simple prompt.
  const newName = prompt(`编辑 ${user.username} 的昵称:`, user.name);
  const newGender = prompt(`编辑 ${user.username} 的性别:`, user.gender);
  const newAddress = prompt(`编辑 ${user.username} 的地址:`, user.address);
  const newBirthday = prompt(`编辑 ${user.username} 的出生日期:`, user.birthday);
  const newRegion = prompt(`编辑 ${user.username} 的区域:`, user.region);

  if (newName !== null && newGender !== null && newAddress !== null && newBirthday !== null && newRegion !== null) {
    const userIndex = users.value.findIndex(u => u.id === user.id);
    if (userIndex !== -1) {
      users.value[userIndex] = {
        ...users.value[userIndex],
        name: newName,
        gender: newGender,
        address: newAddress,
        birthday: newBirthday,
        region: newRegion,
      };
      alert(`${user.username} 的信息已更新！`);
      // In a real application, you would send this update to your backend.
      // axios.put(`/api/users/${user.id}`, users.value[userIndex]);
    }
  }
};

const deleteUser = (userId) => {
  if (confirm('确定要删除此用户吗？这将无法恢复！')) {
    users.value = users.value.filter(u => u.id !== userId);
    alert('用户已删除！');
    // In a real application, you would send this delete request to your backend.
    // axios.delete(`/api/users/${userId}`);
  }
};
</script>
<style scoped>
.search-bar { margin-bottom: 18px; }
.search-bar input {
  width: 260px; padding: 8px 12px; border-radius: 6px; border: 1px solid #ccc;
}
.user-table {
  width: 100%; border-collapse: collapse; background: #fff;
}
.user-table th, .user-table td {
  padding: 10px 8px; border-bottom: 1px solid #eee; text-align: center;
}
.user-table th { background: #f7f7f7; color: #333; }

.action-button {
  padding: 5px 10px;
  margin: 0 5px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.edit-button {
  background-color: #409eff;
  color: white;
}

.edit-button:hover {
  background-color: #337ecc;
}

.delete-button {
  background-color: #f56c6c;
  color: white;
}

.delete-button:hover {
  background-color: #dd6161;
}
</style> 