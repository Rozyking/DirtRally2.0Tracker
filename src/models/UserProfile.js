/** Profile data for a signed-in user. Stored at users/{uid}. */
export class UserProfile {
  constructor({ id = '', email = '', displayName = '', favoriteCar = '', defaultRank = '',
    defaultCountry = '', theme = 'light', createdAt = new Date().toISOString() } = {}) {
    Object.assign(this, { id, email, displayName, favoriteCar, defaultRank, defaultCountry, theme, createdAt })
  }

  /** Factory: Firestore doc -> model. Pass in email: not stored in Firestore */
  static createFromFirestore(id, data, email = '') { return new UserProfile({ ...data, id, email }) }

  /** Factory: Firebase Auth user -> brand new profile. */
  static createFromAuthUser(u, extra = {}) {
    return new UserProfile({ id: u.uid, email: u.email, displayName: u.displayName || '', ...extra })
  }

  /** Model -> plain object for Firestore. */
  toFirestore() {
    const { id, email, ...rest } = this
    return rest
  }

  /**
 * Starting values for the event and result forms. Only fields the person
 * has actually set are included, so empty defaults never overwrite anything.
 * @returns {{car?: string, country?: string, rank?: string}}
 */
  get formDefaults() {
    const defaults = {}
    if (this.favoriteCar) defaults.car = this.favoriteCar
    if (this.defaultCountry) defaults.country = this.defaultCountry
    if (this.defaultRank) defaults.rank = this.defaultRank
    return defaults
  }

  get initials() {
    return (this.displayName || this.email || '?').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase()
  }
}