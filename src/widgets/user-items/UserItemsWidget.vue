<template>
    <ItemList
        :items="items"
        :selected-ids="selectedIds"
        @select="$emit('select', $event)"
    />
</template>

<script setup lang="ts">
import type { Item } from '@/shared/types/item'
import ItemList from '@/entities/item/ui/ItemList.vue'

defineProps<{
  items: Item[]
  selectedIds: number[]
}>()

defineEmits<{
  (e: 'select', item: Item): void
}>()
</script>