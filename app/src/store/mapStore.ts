import { create } from 'zustand'
import type { Level, LevelBlock } from '@/types/map'

interface MapStore {
  levels: Level[]
  activeLevelId: string
  editLevelMode: boolean

  setActiveLevelId: (id: string) => void
  setEditLevelMode: (on: boolean) => void
  addLevel: (level: Level) => void
  addLevelItem: (levelId: string, item: LevelBlock) => void
  editLevelItem: (levelId: string, item: Partial<LevelBlock> & { name: string }) => void
  removeLevelItem: (levelId: string, name: string) => void
}

const useMapStore = create<MapStore>((set) => ({
  levels: [],
  activeLevelId: '',
  editLevelMode: true,

  setActiveLevelId: (id) => set({ activeLevelId: id }),
  setEditLevelMode: (on) => set({ editLevelMode: on }),

  addLevel: (level) =>
    set((s) => ({ levels: [...s.levels, level] })),

  addLevelItem: (levelId, item) =>
    set((s) => ({
      levels: s.levels.map((l) =>
        l.id !== levelId ? l : { ...l, items: [...l.items, item] }
      ),
    })),

  editLevelItem: (levelId, item) =>
    set((s) => ({
      levels: s.levels.map((l) =>
        l.id !== levelId ? l : {
          ...l,
          items: l.items.map((x) => x.name === item.name ? { ...x, ...item } : x),
        }
      ),
    })),

  removeLevelItem: (levelId, name) =>
    set((s) => ({
      levels: s.levels.map((l) =>
        l.id !== levelId ? l : { ...l, items: l.items.filter((x) => x.name !== name) }
      ),
    })),
}))

export default useMapStore
