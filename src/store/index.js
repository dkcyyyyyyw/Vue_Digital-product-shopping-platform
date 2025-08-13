import { createStore } from 'vuex'
import user from './modules/user'
import adminOrders from './modules/adminOrders'

const saveOrdersToLocalStorage = (orders) => {
  localStorage.setItem('orders', JSON.stringify(orders));
};

const getOrdersFromLocalStorage = () => {
  const orders = localStorage.getItem('orders');
  return orders ? JSON.parse(orders) : [];
};

export default createStore({
  state: {
    cart: [],
    favorites: [],
    orders: getOrdersFromLocalStorage()
  },
  getters: {
    orders: state => state.orders
  },
  mutations: {
    addToCart(state, item) {
      const found = state.cart.find(i => i.id === item.id)
      if (found) found.count++
      else state.cart.push({ ...item, count: 1 })
    },
    removeFromCart(state, id) {
      state.cart = state.cart.filter(i => i.id !== id)
    },
    changeCount(state, { id, count }) {
      const item = state.cart.find(i => i.id === id)
      if (item && count > 0) item.count = count
    },
    addFavorite(state, id) {
      if (!state.favorites.includes(id)) state.favorites.push(id)
    },
    removeFavorite(state, id) {
      state.favorites = state.favorites.filter(fid => fid !== id)
    },
    addOrder(state, order) {
      state.orders.push(order)
      saveOrdersToLocalStorage(state.orders)
    },
    updateOrderStatus(state, { id, status }) {
      const order = state.orders.find(o => o.id === id)
      if (order) {
        order.status = status
        saveOrdersToLocalStorage(state.orders)
      }
    },
    updateOrderEvaluation(state, { id, evaluation }) {
      const order = state.orders.find(o => o.id === id)
      if (order) {
        order.evaluation = evaluation
        saveOrdersToLocalStorage(state.orders)
      }
    },
    setOrders(state, orders) {
      state.orders = orders
      saveOrdersToLocalStorage(state.orders)
    },
    clearCart(state) {
      state.cart = []
    }
  },
  actions: {
    async fetchOrders({ commit }) {
      commit('setOrders', getOrdersFromLocalStorage())
    },
    async login({ commit }, credentials) {
      // In a real application, you'd make an API call here
      // For now, simulate success
      const simulatedResponse = {
        success: true,
        token: 'fake-jwt-token',
        user: { id: 1, account: credentials.account, name: 'Test User' }
      };

      if (simulatedResponse.success) {
        commit('SET_LOGIN_STATUS', true);
        commit('SET_USER_DATA', simulatedResponse.user);
        commit('SET_TOKEN', simulatedResponse.token);
        // Optionally, store token in localStorage
        localStorage.setItem('userToken', simulatedResponse.token);
        localStorage.setItem('userData', JSON.stringify(simulatedResponse.user));
        return true; // Indicate successful login
      } else {
        return false; // Indicate failed login
      }
    },
    logout({ commit }) {
      commit('CLEAR_AUTH_DATA');
      localStorage.removeItem('userToken');
      localStorage.removeItem('userData');
    },
    initializeAuth({ commit }) {
      const token = localStorage.getItem('userToken');
      const userData = localStorage.getItem('userData');
      if (token && userData) {
        commit('SET_LOGIN_STATUS', true);
        commit('SET_USER_DATA', JSON.parse(userData));
        commit('SET_TOKEN', token);
      }
    }
  },
  modules: {
    user,
    adminOrders
  }
})