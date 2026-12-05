<script>
/**
 * Avatar and name with a drop-down for Profile and Log out.
 * The open/closed state is plain Vue (no Bootstrap JS, no DOM manipulation).
 */
export default {
  name: 'UserMenu',
  props: {
    /** @type {import('@/models/UserProfile').UserProfile} */
    user: { type: Object, required: true }
  },
  emits: ['profile', 'logout'],
  data() {
    return { open: false }
  },
  methods: {
    /**
     * Closes the menu and tells the parent which item was chosen.
     * @param {'profile'|'logout'} action
     */
    choose(action) {
      this.open = false
      this.$emit(action)
    },

    /**
     * Closes the menu when focus leaves the whole component (click or tab away).
     * @param {FocusEvent} e
     */
    onFocusOut(e) {
      if (!this.$el.contains(e.relatedTarget)) this.open = false
    }
  }
}
</script>

<template>
  <div class="dropdown" @focusout="onFocusOut" @keydown.esc="open = false">
    <button type="button" class="btn btn-sm btn-light d-flex align-items-center gap-2" aria-haspopup="true"
      :aria-expanded="open" @click="open = !open">
      <span class="avatar" aria-hidden="true">{{ user.initials }}</span>
      <span class="d-none d-sm-inline">{{ user.displayName || user.email }}</span>
    </button>
    <ul class="dropdown-menu dropdown-menu-end" :class="{ show: open }" data-bs-popper="static">
      <li>
        <button type="button" class="dropdown-item" @click="choose('profile')">
          <i class="bi bi-person me-2"></i>Profile
        </button>
      </li>
      <li>
        <button type="button" class="dropdown-item" @click="choose('logout')">
          <i class="bi bi-box-arrow-right me-2"></i>Log out
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 50%;
  background-color: var(--brand-primary);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 600;
}
</style>