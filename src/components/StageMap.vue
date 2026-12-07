<script>
import { routeSketch } from '@/helpers/routeSketch'

/**
 * A picture of a stage. Shows `src` when one is given and loads; otherwise
 * draws a route sketch generated from the stage name.
 */
export default {
  name: 'StageMap',
  props: {
    stage: { type: String, required: true },
    /** Optional image address for a real map. */
    src: { type: String, default: '' }
  },
  emits: [],
  data() {
    return { imageFailed: false }
  },
  computed: {
    /** True when a real image should be shown instead of the sketch. */
    showImage() {
      return Boolean(this.src) && !this.imageFailed
    },
    /** SVG route for this stage name. */
    route() {
      return routeSketch(this.stage)
    }
  },
  watch: {
    /** A new image address gets a fresh try. */
    src() {
      this.imageFailed = false
    }
  }
}
</script>

<template>
  <figure class="stage-map mb-0">
    <img v-if="showImage" :src="src" :alt="'Map of ' + stage" class="img-fluid rounded" @error="imageFailed = true">
    <svg v-else viewBox="0 0 200 120" class="w-100 rounded" role="img" :aria-label="'Route sketch for ' + stage">
      <rect class="map-bg" width="200" height="120" />
      <path class="route-edge" :d="route.d" />
      <path class="route-line" :d="route.d" />
      <circle class="route-start" :cx="route.start.x" :cy="route.start.y" r="5" />
      <circle class="route-end" :cx="route.end.x" :cy="route.end.y" r="5" />
    </svg>
    <figcaption class="small text-body-secondary mt-1">{{ stage }}</figcaption>
  </figure>
</template>

<style scoped>
.map-bg { fill: rgba(var(--brand-primary-light-rgb), 0.22); }
.route-edge { fill: none; stroke: rgba(255, 255, 255, 0.85); stroke-width: 7; stroke-linecap: round; }
.route-line { fill: none; stroke: var(--brand-primary-dark); stroke-width: 3; stroke-linecap: round; }
.route-start { fill: var(--brand-dark); }
.route-end { fill: #2e7d32; }
</style>