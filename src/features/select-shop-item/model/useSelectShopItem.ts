import {ref} from 'vue'
import type { Item } from '@/shared/types/item.ts'

export function useSelectShopItem() {
    const selected = ref<Item | null>(null)

    function select(item: Item) {
        selected.value = item
    }

    return {
        selected,
        select,
    }
}