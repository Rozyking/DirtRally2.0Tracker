<script>
import AuthForm from '@/components/AuthForm.vue'
import { useAuthStore } from '@/stores/authStore'

/**
 * Login / sign-up page. Hands form events to authStore. Once the signed-in user is known
 * (Firebase reports it a moment after the sign-in call finishes) it moves on to the Events page.
 */
export default {
  name: 'LoginView',
  components: { AuthForm },
  data() {
    return { mode: 'login' }
  },
  computed: {
    auth() { return useAuthStore() },
  },
  watch: {
    /** Fires for email sign-in, sign-up and Google. A push right after the sign-in call would
     *  be too early: auth.user isn't set yet, so the route guard would bounce back to /login. */
    'auth.user'(user) {
      if (user && this.$route.name === 'login') this.$router.replace({ name: 'events' })
    },
  },
  methods: {
    /** @param {{email:string,password:string,displayName:string,favoriteCar:string}} form */
    onSubmit(form) {
      return this.mode === 'signup' ? this.auth.signUp(form) : this.auth.signIn(form)
    },
    onGoogle() {
      return this.auth.signInWithGoogle()
    },
  },
}
</script>

<template>
  <AuthForm
    v-model:mode="mode"
    :loading="auth.loading"
    :error="auth.error"
    @submit="onSubmit"
    @google-login="onGoogle"
  />
</template>