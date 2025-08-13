const state = {
    isLoggedIn: false,
    userInfo: null,
    addresses: [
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
    ], // 当前用户的收货地址
    history: [] // 当前用户的浏览记录
  }
  const mutations = {
    setLogin(state, userInfo) {
      state.isLoggedIn = true
      state.userInfo = userInfo
      if (Array.isArray(userInfo.addresses)) {
        state.addresses = userInfo.addresses
      } else if (!state.addresses || state.addresses.length === 0) {
        state.addresses = [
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
        ]
      }
      state.history = userInfo.history || []
    },
    logout(state) {
      state.isLoggedIn = false
      state.userInfo = null
      state.addresses = []
      state.history = []
    },
    SET_USER_DATA(state, userInfo) {
      state.userInfo = userInfo
    },
    setAddresses(state, addresses) {
      state.addresses = addresses
    },
    addAddress(state, address) {
      state.addresses.push(address)
    },
    updateAddress(state, address) {
      const idx = state.addresses.findIndex(a => a.id === address.id)
      if (idx !== -1) state.addresses[idx] = address
    },
    deleteAddress(state, id) {
      state.addresses = state.addresses.filter(a => a.id !== id)
    },
    addHistory(state, item) {
      state.history = [item, ...state.history.filter(i => i.id !== item.id)]
    }
  }
  const actions = {
    login({ commit }, userInfo) {
      commit('setLogin', userInfo)
    },
    logout({ commit }) {
      commit('logout')
    }
  }
  const getters = {
    isLoggedIn: state => state.isLoggedIn,
    currentUser: state => state.userInfo,
    addresses: state => state.addresses,
    history: state => state.history
  }
  export default { namespaced: true, state, mutations, actions, getters }