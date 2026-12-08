<script>
/**
 * Tab links for the main views, built on router links.
 * A full-width strip: the tabs fill its whole height, with thin dividing lines between them.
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
  <nav class="tab-bar" aria-label="Main">
    <ul class="nav container justify-content-center p-0 mb-0">
      <li v-for="tab in tabs" :key="tab.to" class="nav-item">
        <router-link :to="tab.to" class="nav-link" active-class="active">
          <i :class="'bi bi-' + tab.icon" class="me-1"></i>{{ tab.label }}
        </router-link>
      </li>
    </ul>
  </nav>
</template>