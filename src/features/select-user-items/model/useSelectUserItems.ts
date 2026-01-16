import {reactive} from 'vue'
import type { Item } from '@/shared/types/item.ts'

export function useSelectUserItems() {
    const selected = reactive<Item[]>([])

    function toggle(item: Item) {
        const index = selected.findIndex(i => i.id === item.id)

        if (index !== -1) {
            selected.splice(index, 1)
            return
        }

        if (selected.length < 6) {
            selected.push(item)
        }
    }

    return {
        selected,
        toggle,
    }
}