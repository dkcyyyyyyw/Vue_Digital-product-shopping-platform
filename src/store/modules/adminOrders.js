const saveAdminOrdersToLocalStorage = (orders) => {
  localStorage.setItem('adminPendingShipmentOrders', JSON.stringify(orders.pendingShipmentOrders || []));
  localStorage.setItem('adminShippedOrders', JSON.stringify(orders.shippedOrders || []));
};

const getAdminOrdersFromLocalStorage = () => {
  const pendingShipmentOrders = localStorage.getItem('adminPendingShipmentOrders');
  const shippedOrders = localStorage.getItem('adminShippedOrders');
  return {
    pendingShipmentOrders: pendingShipmentOrders ? JSON.parse(pendingShipmentOrders) : [],
    shippedOrders: shippedOrders ? JSON.parse(shippedOrders) : []
  };
};

export default {
  namespaced: true,
  state: getAdminOrdersFromLocalStorage(),
  mutations: {
    ADD_PENDING_SHIPMENT_ORDER(state, order) {
      state.pendingShipmentOrders.push(order);
      saveAdminOrdersToLocalStorage(state);
    },
    MOVE_TO_SHIPPED(state, orderId) {
      const index = state.pendingShipmentOrders.findIndex(order => order.id === orderId);
      if (index !== -1) {
        const order = state.pendingShipmentOrders.splice(index, 1)[0];
        order.status = 'shipped';
        state.shippedOrders.push(order);
        saveAdminOrdersToLocalStorage(state);
      }
    },
    SET_ADMIN_ORDERS(state, { pendingShipmentOrders, shippedOrders }) {
      state.pendingShipmentOrders = pendingShipmentOrders;
      state.shippedOrders = shippedOrders;
      saveAdminOrdersToLocalStorage(state);
    }
  },
  actions: {
    addPendingShipmentOrder({ commit, state }, order) {
      // Ensure the order is not duplicated if navigating back and forth
      const exists = state.pendingShipmentOrders.some(o => o.id === order.id);
      if (!exists) {
        commit('ADD_PENDING_SHIPMENT_ORDER', order);
      }
    },
    shipOrder({ commit }, orderId) {
      commit('MOVE_TO_SHIPPED', orderId);
    },
    initializeAdminOrders({ commit }) {
      const orders = getAdminOrdersFromLocalStorage();
      commit('SET_ADMIN_ORDERS', orders);
    }
  },
  getters: {
    pendingShipmentOrders: state => state.pendingShipmentOrders,
    shippedOrders: state => state.shippedOrders,
  }
};