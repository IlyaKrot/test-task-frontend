<template>
  <v-card variant="outlined">
    <v-card-title class="d-flex justify-space-between align-center">
      <span>Selected items</span>
      <v-chip size="small" variant="outlined">
        {{ items.length }} / 6
      </v-chip>
    </v-card-title>

    <v-card-text>
      <v-row dense>
        <v-col
            v-for="item in items"
            :key="item.id"
            cols="auto"
        >
          <v-chip>
            {{ item.name }}
          </v-chip>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import type { Item } from '@/shared/types/item'

defineProps<{
  items: Item[]
  total: number
}>()
</script>