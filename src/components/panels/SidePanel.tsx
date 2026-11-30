
import type { RoomObject } from '../room/roomObjects'

type SidePanelProps = {
  selectedObject: RoomObject | null
  onClose: () => void
}

function SidePanel({ selectedObject, onClose }: SidePanelProps) {
  return (
    <aside
      className={`side-panel ${selectedObject ? 'is-open' : ''}`}
      aria-label="Room object information"
      aria-hidden={!selectedObject}
      inert={!selectedObject}
    >
      {selectedObject && (
        <>
          <div className="panel-header">
            <span className="panel-category">
              {selectedObject.category}
            </span>

            <button
              className="panel-close"
              type="button"
              onClick={onClose}
              aria-label="Close information panel"
            >
              ×
            </button>
          </div>

          <div className="panel-content">
            <p className="panel-label">{selectedObject.label}</p>

            <h2>{selectedObject.title}</h2>

            <p className="panel-description">
              {selectedObject.description}
            </p>

            <h3>Explore</h3>

            <ul>
              {selectedObject.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </div>
        </>
      )}
    </aside>
  )
}

export default SidePanel
