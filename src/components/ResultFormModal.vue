<script>
import BaseModal from '@/components/BaseModal.vue'
import ResultForm from '@/components/ResultForm.vue'
import stageData from '@/data/stages.json'
import cars from '@/data/cars.json'
import { groupCars } from '@/helpers/groupCars'

/**
 * Enter Result pop-up: BaseModal around ResultForm.
 */
export default {
  name: 'ResultFormModal',
  components: { BaseModal, ResultForm },
  props: {
    show: { type: Boolean, default: false },
    initialValues: { type: Object, default: () => ({}) },
    lockContext: { type: Boolean, default: false }
  },
  emits: ['save', 'close'],
  data() {
    return { stageData, carGroups: groupCars(cars) };
  },
  computed: {
    countries() {
      return Object.keys(this.stageData);
    }
  }
}
</script>

<template>
  <base-modal :show="show" title="Enter Result" @close="$emit('close')">
    <result-form :initial-values="initialValues" :countries="countries" :stage-data="stageData"
      :car-groups="carGroups" :lock-context="lockContext" @save="$emit('save', $event)"
      @cancel="$emit('close')">
    </result-form>
  </base-modal>
</template>