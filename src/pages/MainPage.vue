<template>
  <v-container fluid>
    <v-row>
      <!-- SELECTED USER ITEMS -->
      <v-col cols="6">
        <v-card>
          <v-card-text>
            <SelectedUserItemsWidget
                :items="userSelect.selected"
                :total="userItemsMock.length"
            />
          </v-card-text>
        </v-card>
      </v-col>

      <!-- SELECTED SHOP ITEM -->
      <v-col cols="6">
        <v-card>
          <v-card-text>
            <SelectedShopItemWidget :item="shopSelect.selected.value" />
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <!-- USER ITEMS -->
      <v-col cols="6">
        <v-card>
          <v-card-text>
            <UserItemsWidget
                :items="userItemsMock"
                :selected-ids="userSelect.selected.map(i => i.id)"
                @select="userSelect.toggle"
            />
          </v-card-text>
        </v-card>
      </v-col>

      <!-- SHOP ITEMS -->
      <v-col cols="6">
        <v-card>
          <v-card-text>
            <ShopItemsWidget
                :items="shopItemsMock"
                :selected-id="shopSelect.selected.value?.id"
                @select="shopSelect.select"
            />
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
<script setup lang="ts">
import { useSelectUserItems } from '@/features/select-user-items/model/useSelectUserItems'
import { useSelectShopItem } from '@/features/select-shop-item/model/useSelectShopItem'

import { userItemsMock, shopItemsMock } from '@/shared/mocks/items'

import UserItemsWidget from '@/widgets/user-items/UserItemsWidget.vue'
import ShopItemsWidget from '@/widgets/shop-items/ShopItemsWidget.vue'
import SelectedUserItemsWidget from '@/widgets/selected-user-items/SelectedUserItemsWidget.vue'
import SelectedShopItemWidget from '@/widgets/selected-shop-item/SelectedShopItemWidget.vue'

const userSelect = useSelectUserItems()
const shopSelect = useSelectShopItem()
</script>
