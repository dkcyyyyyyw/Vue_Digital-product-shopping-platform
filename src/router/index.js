import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomePage.vue')
  },
  {
    path: '/category',
    name: 'category',
    component: () => import('../views/CategoryList.vue')
  },
  {
    path: '/item/:id',
    name: 'item-detail',
    component: () => import('../views/ItemDetail.vue'),
    props: true
  },
  {
    path: '/shops',
    name: 'shop-list',
    component: () => import('../views/ShopList.vue')
  },
  {
    path: '/shop/:id',
    name: 'shop-detail',
    component: () => import('../views/ShopDetail.vue'),
    props: true
  },
  {
    path: '/cart',
    name: 'cart',
    component: () => import('../views/CartPage.vue')
  },
  {
    path: '/favorites',
    name: 'favorite-list',
    component: () => import('../views/FavoriteList.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/LoginPage.vue')
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('../views/RegisterPage.vue')
  },
  {
    path: '/my',
    name: 'my',
    component: () => import('../views/MyPage.vue'),
    children: [
      {
        path: 'profile',
        name: 'my-profile',
        component: () => import('../views/ProfilePage.vue')
      },
      {
        path: 'orders',
        name: 'my-orders',
        component: () => import('../views/OrdersPage.vue'),
        children: [
          {
            path: 'pending',
            name: 'pending-orders',
            component: () => import('../views/PendingOrdersPage.vue')
          },
          {
            path: 'review',
            name: 'review-orders',
            component: () => import('../views/ReviewOrdersPage.vue')
          },
          {
            path: 'all',
            name: 'all-orders',
            component: () => import('../views/AllOrdersPage.vue')
          }
        ]
      },
      {
        path: 'addresses',
        name: 'my-addresses',
        component: () => import('../views/AddressesPage.vue')
      }
    ]
  },
  {
    path: '/products/:category/:subCategory',
    name: 'product-list',
    component: () => import('../views/ProductListPage.vue'),
    props: true
  },
  {
    path: '/order-detail/:id',
    name: 'order-detail',
    component: () => import('../views/OrderDetailPage.vue'),
    props: true
  },
  {
    path: '/evaluate/:orderId',
    name: 'evaluate-order',
    component: () => import('../views/EvaluationPage.vue'),
    props: true
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: () => import('@/views/CheckoutPage.vue')
  },
  {
    path: '/admin',
    name: 'admin',
    component: () => import('../views/AdminPage.vue')
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFound.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

import store from '../store'

router.beforeEach((to, from, next) => {
  const isLoggedIn = store.state.user.isLoggedIn
  const isAdmin = localStorage.getItem('admin') === 'true'
  if (to.path.startsWith('/admin')) {
    if (!isAdmin) return next('/login')
    return next()
  }
  if (!isLoggedIn && to.path !== '/login' && to.path !== '/register') {
    next('/login')
  } else {
    next()
  }
})

export default router