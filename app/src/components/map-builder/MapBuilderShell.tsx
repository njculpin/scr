'use client'

import { useState, useEffect } from 'react'
import useMapStore from '@/store/mapStore'
import MapSceneClient from './MapSceneClient'
import BlockEditor from './BlockEditor'
import type { LevelBlock, ToolAction } from '@/types/map'

const DEFAULT_LEVEL_ID = 'default-level'

export default function MapBuilderShell() {
  const [toolAction, setToolAction]     = useState<ToolAction>('None')
  const [selectedColor, setSelectedColor] = useState('#404040')
  const [frontLeft,  setFrontLeft]      = useState(1)
  const [frontRight, setFrontRight]     = useState(1)
  const [backLeft,   setBackLeft]       = useState(1)
  const [backRight,  setBackRight]      = useState(1)
  const [selectedBlock, setSelectedBlock] = useState<LevelBlock | null>(null)

  const levels          = useMapStore((s) => s.levels)
  const addLevel        = useMapStore((s) => s.addLevel)
  const setActiveLevelId = useMapStore((s) => s.setActiveLevelId)
  const editLevelItem   = useMapStore((s) => s.editLevelItem)

  useEffect(() => {
    if (!levels.find((l) => l.id === DEFAULT_LEVEL_ID)) {
      addLevel({ id: DEFAULT_LEVEL_ID, name: 'Level 1', items: [] })
    }
    setActiveLevelId(DEFAULT_LEVEL_ID)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleBlockSelected = (block: LevelBlock) => {
    setSelectedBlock(block)
    setFrontLeft(block.frontLeft)
    setFrontRight(block.frontRight)
    setBackLeft(block.backLeft)
    setBackRight(block.backRight)
    setSelectedColor(block.color)
  }

  const handleSave = () => {
    if (!selectedBlock) return
    editLevelItem(DEFAULT_LEVEL_ID, {
      ...selectedBlock,
      frontLeft,
      frontRight,
      backLeft,
      backRight,
      color: selectedColor,
    })
  }

  return (
    <>
      <MapSceneClient
        toolAction={toolAction}
        selectedColor={selectedColor}
        frontLeft={frontLeft}
        frontRight={frontRight}
        backLeft={backLeft}
        backRight={backRight}
        onBlockSelected={handleBlockSelected}
      />
      <BlockEditor
        toolAction={toolAction}
        setToolAction={setToolAction}
        selectedColor={selectedColor}
        setSelectedColor={setSelectedColor}
        frontLeft={frontLeft}   setFrontLeft={setFrontLeft}
        frontRight={frontRight} setFrontRight={setFrontRight}
        backLeft={backLeft}     setBackLeft={setBackLeft}
        backRight={backRight}   setBackRight={setBackRight}
        onSave={handleSave}
      />
    </>
  )
}
