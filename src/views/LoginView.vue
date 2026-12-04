<script>
import AuthForm from '@/components/AuthForm.vue'
import { useAuthStore } from '@/stores/authStore'

/** Login / sign-up page. Hands form events to authStore; the router guard handles the redirect. */
export default {
  name: 'LoginView',
  components: { AuthForm },
  data() {
    return { mode: 'login' }
  },
  computed: {
    auth() { return useAuthStore() },
  },
  methods: {
    /** @param {{email:string,password:string,displayName:string,favoriteCar:string}} form */
    async onSubmit(form) {
      const ok = this.mode === 'signup'
        ? await this.auth.signUp(form)
        : await this.auth.signIn(form)
      if (ok) this.$router.push({ name: 'events' })
    },
    async onGoogle() {
      if (await this.auth.signInWithGoogle()) this.$router.push({ name: 'events' })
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