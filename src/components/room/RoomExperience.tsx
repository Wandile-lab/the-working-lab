
import { useEffect, useRef, useState } from 'react'

import SidePanel from '../panels/SidePanel'
import { roomObjects } from './roomObjects'
import type { RoomObject } from './roomObjects'
import type { MouseEvent } from 'react'

const hotspotPositions: Record<string, { left: string; top: string }> = {
  workstation: { left: '39%', top: '68%' },
  'server-rack': { left: '78%', top: '43%' },
  whiteboard: { left: '55%', top: '20%' },
  notebook: { left: '55%', top: '49%' },
  archive: { left: '17%', top: '58%' },
  monitor: { left: '72%', top: '68%' },
}

function RoomExperience() {
  const [selectedObject, setSelectedObject] =
    useState<RoomObject | null>(null)

  const triggerRef = useRef<HTMLButtonElement | null>(null)

  function selectObject(
    object: RoomObject,
    event: MouseEvent<HTMLButtonElement>,
  ) {
    triggerRef.current = event.currentTarget
    setSelectedObject(object)
  }

  function closePanel() {
    setSelectedObject(null)
    triggerRef.current?.focus()
  }

  useEffect(() => {
    if (!selectedObject) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        closePanel()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedObject])

  return (
    <section className="room-experience" aria-label="Explore the lab">
      <div className="room-viewport">
        <div className="room-heading">
          <span>THE WORKING LAB</span>
          <span>INTERACTIVE ENVIRONMENT / 01</span>
        </div>

        <div className="room-floor">
          <div className="room-scene">
            <img
              className="room-shell"
              src="/assets/room/room-shell.svg"
              alt=""
              aria-hidden="true"
            />

            <img
              className="room-furniture workstation-artwork"
              src="/assets/room/workstation.svg"
              alt=""
              aria-hidden="true"
            />

            <img
              className="room-furniture server-rack-artwork"
              src="/assets/room/server-rack.svg"
              alt=""
              aria-hidden="true"
              style={{ transform: 'translate(25px, -13px)' }}
            />

            <div className="room-hotspots">
              {roomObjects.map((object, index) => (
                <button
                  key={object.id}
                  ref={
                    selectedObject?.id === object.id
                      ? triggerRef
                      : null
                  }
                  type="button"
                  className={`room-object room-hotspot object-${object.id} ${selectedObject?.id === object.id ? 'is-selected' : ''
                    }`}
                  style={hotspotPositions[object.id]}
                  onClick={(event) => selectObject(object, event)}
                  aria-pressed={selectedObject?.id === object.id}
                >
                  <span className="object-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="object-label">
                    {object.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="room-footer">
          <span>SELECT AN OBJECT TO EXPLORE</span>
          <span>BUILD · SECURE · OPERATE</span>
        </div>
      </div>

      <SidePanel
        selectedObject={selectedObject}
        onClose={closePanel}
      />
    </section>
  )
}

export default RoomExperience
