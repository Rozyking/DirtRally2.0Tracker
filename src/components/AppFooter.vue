<script>
/**
 * Page footer. Single responsibility = copyright line.
 */
export default {
  props: {
    /** Footer text */
    text: { type: String, default: 'Zane Robe - 2026 - Dirt Rally 2.0 Tracker' }
  }
}
</script>

<template>
  <footer class="text-center mt-auto">
    <p class="p-5 m-0">&copy; {{ text }}</p>
  </footer>
</template>

<style scoped lang="scss">
footer {
  background-color: var(--brand-primary-dark);
  color: #fff;
}
</style>
