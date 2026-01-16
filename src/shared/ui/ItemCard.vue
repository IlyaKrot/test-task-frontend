<template>
  <v-card
      width="80"
      height="80"
      class="d-flex align-center justify-center"
      :color="selected ? 'grey-lighten-2' : undefined"
      variant="outlined"
      hover
  >
    {{ item.name }}
  </v-card>
</template>

<script setup lang="ts">
import type { Item } from '@/shared/types/item'

defineProps<{
  item: Item
  selected?: boolean
}>()
</script>