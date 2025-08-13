<template>
  <div>
    <div class="search-bar">
      <input v-model="search" placeholder="搜索商品名称/型号/商家..." />
    </div>
    <table class="product-table">
      <thead>
        <tr><th>商品名</th><th>型号</th><th>商家</th><th>价格</th><th>操作</th></tr>
      </thead>
      <tbody>
        <tr v-for="p in filteredProducts" :key="p.id">
          <td>{{ p.title }}</td>
          <td>{{ p.model }}</td>
          <td>{{ p.shopName }}</td>
          <td>¥{{ p.price }}</td>
          <td>
            <button @click="editProduct(p)">编辑</button>
            <button @click="deleteProduct(p.id)" class="danger">删除</button>
          </td>
        </tr>
      </tbody>
    </table>
    <div v-if="editing" class="edit-modal">
      <div class="modal-content">
        <h4>编辑商品</h4>
        <form @submit.prevent="saveEdit">
          <label>商品名：<input v-model="editData.title" required /></label><br/>
          <label>型号：<input v-model="editData.model" /></label><br/>
          <label>商家：<input v-model="editData.shopName" /></label><br/>
          <label>价格：<input v-model.number="editData.price" type="number" min="0" required /></label><br/>
          <label>描述：<textarea v-model="editData.desc" /></label><br/>
          <div class="modal-actions">
            <button type="submit">保存</button>
            <button type="button" @click="editing=false">取消</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'
const products = ref([])
const search = ref('')
const editing = ref(false)
const editData = ref({})
onMounted(async () => {
  const res = await axios.get('/db/items.json')
  products.value = res.data
})
const filteredProducts = computed(() => {
  if (!search.value) return products.value
  return products.value.filter(p =>
    p.title.includes(search.value) ||
    (p.model && p.model.includes(search.value)) ||
    (p.shopName && p.shopName.includes(search.value))
  )
})
function editProduct(p) {
  editing.value = true
  editData.value = { ...p }
}
function saveEdit() {
  const idx = products.value.findIndex(p => p.id === editData.value.id)
  if (idx !== -1) products.value[idx] = { ...editData.value }
  editing.value = false
  // 实际项目应调用API保存
}
function deleteProduct(id) {
  products.value = products.value.filter(p => p.id !== id)
  // 实际项目应调用API删除
}
</script>
<style scoped>
.search-bar { margin-bottom: 18px; }
.search-bar input {
  width: 260px; padding: 8px 12px; border-radius: 6px; border: 1px solid #ccc;
}
.product-table {
  width: 100%; border-collapse: collapse; background: #fff;
}
.product-table th, .product-table td {
  padding: 10px 8px; border-bottom: 1px solid #eee; text-align: center;
}
.product-table th { background: #f7f7f7; color: #333; }
button { margin: 0 4px; padding: 4px 12px; border-radius: 4px; border: none; background: #409eff; color: #fff; cursor: pointer; }
button.danger { background: #e44d26; }
.edit-modal {
  position: fixed; left: 0; top: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.2); display: flex; align-items: center; justify-content: center;
}
.modal-content {
  background: #fff; border-radius: 8px; padding: 28px 32px; min-width: 320px;
}
.modal-actions { margin-top: 18px; display: flex; gap: 16px; }
</style> 