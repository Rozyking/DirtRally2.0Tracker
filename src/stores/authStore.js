import { defineStore } from 'pinia'
import { AuthApi } from '@/api/AuthApi'
import { UsersApi } from '@/api/UsersApi'
import { UserProfile } from '@/models/UserProfile'

let initPromise = null // module-level so it is not reactive state

/** Who is signed in. Only pages/views use this store, not atoms or molecules. */
export const useAuthStore = defineStore('auth', {
  state: () => ({ user: null, ready: false, loading: false, error: '' }),

  actions: {
    /** Resolves once Firebase has told us whether someone is signed in. The router guard waits for this. */
    init() {
      if (!initPromise) {
        initPromise = new Promise(resolve => {
          AuthApi.onChange(async fbUser => {
            this.user = fbUser ? await this.loadOrCreateProfile(fbUser) : null
            this.ready = true
            resolve()
          })
        })
      }
      return initPromise
    },

    async loadOrCreateProfile(fbUser, extra = {}) {
      let profile = await UsersApi.get(fbUser.uid, fbUser.email)
      if (!profile) {
        profile = UserProfile.createFromAuthUser(fbUser, extra)
        await UsersApi.save(profile)
      }
      return profile
    },

    /** Wraps an action with loading and friendly error handling. Returns true on success. */
    async run(fn) {
      this.loading = true
      this.error = ''
      try { await fn(); return true }
      catch (e) { this.error = AuthApi.friendlyError(e); return false }
      finally { this.loading = false }
    },

    signIn({ email, password }) { return this.run(() => AuthApi.signIn(email, password)) },
    signInWithGoogle() { return this.run(() => AuthApi.google()) },

    signUp({ email, password, displayName, favoriteCar }) {
      return this.run(async () => {
        const fbUser = await AuthApi.signUp(email, password, displayName)
        this.user = await this.loadOrCreateProfile(fbUser, { displayName, favoriteCar })
      })
    },

    signOut() { return AuthApi.signOut() },

    saveProfile(fields) {
      return this.run(async () => {
        Object.assign(this.user, fields)
        await UsersApi.save(this.user)
      })
    },
  },
})