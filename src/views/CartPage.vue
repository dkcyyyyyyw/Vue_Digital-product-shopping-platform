<template>
    <div>
      <h2>购物车</h2>
      <table v-if="cart.length" class="cart-table">
        <thead>
          <tr>
            <th>商品</th><th>数量</th><th>单价</th><th>小计</th><th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in cart" :key="item.id">
            <td>
              <img :src="item.cover" class="cart-img" />
              {{ item.title }}
            </td>
            <td>
              <input type="number" v-model.number="item.count" min="1" @change="changeCount(item.id, item.count)">
            </td>
            <td>{{ item.price }}</td>
            <td>{{ (item.price * item.count).toFixed(2) }}</td>
            <td><button @click="remove(item.id)">删除</button></td>
          </tr>
        </tbody>
      </table>
      <div v-else>购物车为空</div>
      <div v-if="cart.length" style="margin-top:20px;">
        <strong>总价：{{ totalPrice.toFixed(2) }}</strong>
        <button @click="checkout">结算</button>
      </div>
    </div>
  </template>
  <script setup>
  import { computed } from 'vue'
  import { useStore } from 'vuex'
  import { useRouter } from 'vue-router'
  const store = useStore()
  const router = useRouter()
  const cart = computed(() => store.state.cart)
  function remove(id) { store.commit('removeFromCart', id) }
  function changeCount(id, count) { store.commit('changeCount', { id, count }) }
  function checkout() {
    if (!store.state.user.isLoggedIn) {
      router.push('/login');
      return;
    }
    router.push('/checkout');
  }
  const totalPrice = computed(() =>
    cart.value.reduce((sum, item) => sum + item.price * item.count, 0)
  )
  </script>
  <style scoped>
  .cart-table {
    width: 100%;
    background: #fff;
    border-radius: 10px;
    box-shadow: 0 2px 8px #eee;
    margin-bottom: 20px;
  }
  .cart-table th, .cart-table td {
    padding: 10px;
    text-align: center;
  }
  .cart-img {
    width: 40px;
    height: 40px;
    object-fit: cover;
    border-radius: 6px;
    margin-right: 8px;
    vertical-align: middle;
  }
  button {
    padding: 6px 14px;
    border: none;
    border-radius: 4px;
    background: #2c3e50;
    color: #fff;
    cursor: pointer;
    transition: background 0.2s;
  }
  button:hover {
    background: #409eff;
  }
  input[type="number"] {
    width: 50px;
    padding: 4px;
    border-radius: 4px;
    border: 1px solid #ccc;
  }
  </style>