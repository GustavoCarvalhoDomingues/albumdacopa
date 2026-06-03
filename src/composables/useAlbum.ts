import { ref, computed } from 'vue';
import { stickersData, Sticker } from '../data/stickers';

const stickers = ref<Sticker[]>(stickersData);

export function useAlbum() {
  const toggleSticker = (id: number) => {
    const s = stickers.value.find(st => st.id === id);
    if (s) s.collected = !s.collected;
  };
  const totalStickers = computed(() => stickers.value.length);
  const collectedCount = computed(() => stickers.value.filter(s => s.collected).length);
  const filterStickers = (query: string, type: string) => {
    return stickers.value.filter(s => {
      const match = s.name.toLowerCase().includes(query.toLowerCase());
      if (type === 'coletadas') return match && s.collected;
      if (type === 'pendentes') return match && !s.collected;
      return match;
    });
  };
  return { stickers, toggleSticker, totalStickers, collectedCount, filterStickers };
}
