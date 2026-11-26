<script>
/**
 * Page banner. Single responsibility = show the hero image and a title.
 */
export default {
  props: {
    /** Heading text shown over the banner image. */
    title: { type: String, required: true }
  }
}
</script>

<template>
  <header>
    <div class="hero text-center bg-image">
      <div class="mask h-100" style="background-color: rgba(0, 0, 0, 0.6);">
        <div class="d-flex justify-content-center align-items-center h-100">
          <div class="text-white">
            <h1>{{ title }}</h1>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped lang="scss">
.hero {
  background-image: url('../assets/img/banner.jpg');
  background-size: cover;
  background-position: center;
  height: 200px;
}
</style>