<template>
  <v-card
      height="100"
      class="d-flex align-center justify-center"
      variant="outlined"
  >
    {{ item?.name || '—' }}
  </v-card>
</template>

<script setup lang="ts">
import type { Item } from '@/shared/types/item'

defineProps<{ item: Item | null }>()
</script>