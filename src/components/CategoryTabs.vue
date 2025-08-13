<template>
    <div class="category-tabs">
      <button
        v-for="cat in categories"
        :key="cat"
        :class="{active:cat===modelValue}"
        @click="$emit('update:modelValue',cat)"
      >
        {{ cat }}
      </button>
    </div>
  </template>
  <script setup>
  import { defineProps } from 'vue'
  defineProps({
    categories: Array,
    modelValue: String
  })
  </script>
  <style scoped>
  .category-tabs {
    margin-bottom: 20px;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  button {
    padding: 6px 18px;
    border: none;
    border-radius: 4px;
    background: #eee;
    cursor: pointer;
    font-size: 1rem;
    transition: background 0.2s, color 0.2s;
  }
  button.active {
    background: #2c3e50;
    color: #fff;
  }
  button:hover {
    background: #409eff;
    color: #fff;
  }
  </style>