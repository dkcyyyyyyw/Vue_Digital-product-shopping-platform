// api/index.js
import axios from 'axios'

export function getItems() {
  return axios.get('/db/items.json') // 直接请求静态资源路径
}

export function getShops() {
  return axios.get('/db/shops.json')
}