<script>
/**
 * Tab links for the main views, built on router links.
 */
export default {
  name: 'TabBar',
  props: {
    /** @type {{ to: string, label: string, icon: string }[]} */
    tabs: { type: Array, required: true }
  },
  emits: []
}
</script>

<template>
  <nav class="container pt-3 d-flex justify-content-evenly" aria-label="Main">
    <ul class="nav nav-tabs">
      <li v-for="tab in tabs" :key="tab.to" class="nav-item">
        <router-link :to="tab.to" class="nav-link" active-class="active">
          <i :class="'bi bi-' + tab.icon" class="me-1"></i>{{ tab.label }}
        </router-link>
      </li>
    </ul>
  </nav>
</template>