<template>
  <v-row dense>
    <v-col
        v-for="item in items"
        :key="item.id"
        cols="auto"
    >
      <ItemCard
          :item="item"
          :selected="selectedIds?.includes(item.id)"
          @click="$emit('select', item)"
      />
    </v-col>
  </v-row>
</template>

<script setup lang="ts">
import type { Item } from '@/shared/types/item'
import ItemCard from '@/shared/ui/ItemCard.vue'

defineProps<{
  items: Item[]
  selectedIds?: number[]
}>()

defineEmits<{
  (e: 'select', item: Item): void
}>()
</script>