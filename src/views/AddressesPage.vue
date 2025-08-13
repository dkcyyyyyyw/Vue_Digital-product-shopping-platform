<template>
  <div class="addresses-page">
    <h3>收货地址</h3>
    <button @click="showAddModal = true" class="add-address-button">添加新地址</button>

    <div v-if="addresses && addresses.length > 0" class="address-list">
      <div v-for="(address, index) in addresses" :key="index" class="address-card">
        <p><strong>收件人:</strong> {{ address.recipient }}</p>
        <p><strong>电话:</strong> {{ address.phone }}</p>
        <p><strong>地址:</strong> {{ address.fullAddress }}</p>
        <div class="address-actions">
          <button @click="editAddress(address)">编辑</button>
          <button @click="deleteAddress(index)" class="delete-button">删除</button>
        </div>
      </div>
    </div>
    <p v-else class="no-addresses">您还没有添加收货地址。</p>

    <!-- Add/Edit Address Modal -->
    <div v-if="showAddModal" class="modal-overlay">
      <div class="modal-content">
        <h4>{{ currentAddress.id ? '编辑地址' : '添加新地址' }}</h4>
        <form @submit.prevent="saveAddress">
          <div class="form-group">
            <label for="recipient">收件人:</label>
            <input type="text" id="recipient" v-model="currentAddress.recipient" required>
          </div>
          <div class="form-group">
            <label for="phone">电话:</label>
            <input type="text" id="phone" v-model="currentAddress.phone" required>
          </div>
          <div class="form-group">
            <label for="fullAddress">详细地址:</label>
            <input type="text" id="fullAddress" v-model="currentAddress.fullAddress" required>
          </div>
          <div class="modal-actions">
            <button type="submit">保存</button>
            <button type="button" @click="cancelEdit">取消</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

// 固定三个收货地址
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
const showAddModal = ref(false);
const currentAddress = ref({
  id: null,
  recipient: '',
  phone: '',
  fullAddress: '',
});

const editAddress = (address) => {
  currentAddress.value = { ...address };
  showAddModal.value = true;
};

const saveAddress = () => {
  if (currentAddress.value.id) {
    // 编辑
    const idx = addresses.value.findIndex(a => a.id === currentAddress.value.id);
    if (idx !== -1) addresses.value[idx] = { ...currentAddress.value };
    alert('地址修改成功！');
  } else {
    // 新增
    const newId = Date.now();
    addresses.value.push({ ...currentAddress.value, id: newId });
    alert('新地址添加成功！');
  }
  cancelEdit();
};

const deleteAddress = (index) => {
  if (addresses.value[index] && confirm('确定要删除此地址吗？')) {
    addresses.value.splice(index, 1);
    alert('地址删除成功！');
  }
};

const cancelEdit = () => {
  showAddModal.value = false;
  currentAddress.value = {
    id: null,
    recipient: '',
    phone: '',
    fullAddress: '',
  };
};
</script>

<style scoped>
.addresses-page {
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

.add-address-button {
  background: #409eff;
  color: #fff;
  border: none;
  padding: 10px 15px;
  border-radius: 4px;
  cursor: pointer;
  margin-bottom: 20px;
  display: block;
  width: 150px;
  margin-left: auto;
  margin-right: auto;
  transition: background 0.3s ease;
}

.add-address-button:hover {
  background: #337ecc;
}

.no-addresses {
  text-align: center;
  color: #666;
  margin-top: 30px;
}

.address-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.address-card {
  border: 1px solid #eee;
  padding: 15px;
  border-radius: 8px;
  background: #f9f9f9;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}

.address-card p {
  margin: 5px 0;
  color: #555;
}

.address-actions button {
  background: #607d8b;
  color: #fff;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
  margin-right: 10px;
  transition: background 0.3s ease;
}

.address-actions button:hover {
  background: #455a64;
}

.address-actions .delete-button {
  background: #f44336;
}

.address-actions .delete-button:hover {
  background: #d32f2f;
}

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
  max-width: 450px;
  text-align: center;
}

.modal-content h4 {
  margin-top: 0;
  margin-bottom: 25px;
  color: #333;
}

.modal-content .form-group {
  margin-bottom: 15px;
  text-align: left;
}

.modal-content label {
  display: block;
  margin-bottom: 6px;
  font-weight: bold;
  color: #555;
}

.modal-content input[type="text"] {
  width: calc(100% - 22px);
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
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

.modal-actions button[type="submit"] {
  background: #409eff;
  color: #fff;
}

.modal-actions button[type="submit"]:hover {
  background: #337ecc;
}

.modal-actions button[type="button"] {
  background: #ccc;
  color: #333;
}

.modal-actions button[type="button"]:hover {
  background: #bbb;
}
</style> 