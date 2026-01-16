<template>
    <ItemList
        :items="items"
        :selected-ids="selectedId ? [selectedId] : []"
        @select="$emit('select', $event)"
    />
</template>

<script setup lang="ts">
import type { Item } from '@/shared/types/item'
import ItemList from '@/entities/item/ui/ItemList.vue'

defineProps<{ items: Item[]; selectedId?: number }>()

defineEmits<{
  (e: 'select', item: Item): void
}>()
</script>