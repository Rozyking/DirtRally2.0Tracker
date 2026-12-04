<script>
/**
 * Sign in or sign up card. Presentational: it only takes props and emits events.
 */
export default {
  name: 'AuthForm',
  props: {
    mode: { type: String, default: 'login' },
    loading: { type: Boolean, default: false },
    error: { type: String, default: '' },
  },
  emits: ['submit', 'google-login', 'update:mode'],
  data() {
    return { email: '', password: '', displayName: '', favoriteCar: '' }
  },
  computed: {
    isSignup() { return this.mode === 'signup' },
  },
  methods: {
    /** Emits the form values and the view hands them to authStore. */
    onSubmit() {
      this.$emit('submit', {
        email: this.email, password: this.password,
        displayName: this.displayName, favoriteCar: this.favoriteCar,
      })
    },
    toggleMode() { this.$emit('update:mode', this.isSignup ? 'login' : 'signup') },
  },
}
</script>

<template>
  <div class="card auth-card mx-auto my-4">
    <div class="card-body">
      <h2 class="h4 text-center">{{ isSignup ? 'Create account' : 'Sign in' }}</h2>
      <div v-if="error" class="alert alert-danger py-2" role="alert">{{ error }}</div>

      <form @submit.prevent="onSubmit">
        <div v-if="isSignup" class="form-floating mb-2">
          <input id="dn" v-model.trim="displayName" class="form-control" placeholder="Name" required>
          <label for="dn">Display name</label>
        </div>
        <div class="form-floating mb-2">
          <input id="em" v-model.trim="email" type="email" class="form-control" placeholder="Email" required>
          <label for="em">Email</label>
        </div>
        <div class="form-floating mb-3">
          <input id="pw" v-model="password" type="password" minlength="6" class="form-control" placeholder="Password" required>
          <label for="pw">Password</label>
        </div>
        <!-- signup only: drop in your existing <CarSelect v-model="favoriteCar" /> here -->
        <button class="btn btn-custom w-100" :disabled="loading">
          <span v-if="loading" class="spinner-border spinner-border-sm me-1"></span>
          {{ isSignup ? 'Sign up' : 'Log in' }}
        </button>
      </form>

      <div class="text-center text-muted my-2">or</div>
      <button class="btn btn-outline-secondary w-100" :disabled="loading" @click="$emit('google-login')">
        <i class="bi bi-google me-1"></i> Continue with Google
      </button>
      <p class="text-center small mt-3 mb-0">
        {{ isSignup ? 'Have an account?' : 'New here?' }}
        <a href="#" @click.prevent="toggleMode">{{ isSignup ? 'Sign in' : 'Create an account' }}</a>
      </p>
    </div>
  </div>
</template>

<style scoped>
.auth-card { max-width: 450px; }
</style>