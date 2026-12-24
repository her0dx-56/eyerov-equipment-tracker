
import React, { useState, useEffect } from "react";
import {
  X,
  Save,
  Pencil,
} from "lucide-react";

import {
  EQUIPMENT_STATUSES,
  EQUIPMENT_TYPES,
} from "../constants/equipment";

export default function EditEquipmentModal({
  equipment,
  onClose,
  onSave,
}) {
  const [name, setName] = useState(equipment.name || "");
  const [type, setType] = useState(equipment.type || "ROV");
  const [status, setStatus] = useState(
    equipment.status || "AVAILABLE"
  );

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setName(equipment.name || "");
    setType(equipment.type || "ROV");
    setStatus(equipment.status || "AVAILABLE");
  }, [equipment]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim()) return;

    setSaving(true);

    try {
      await onSave(equipment.id, {
        name: name.trim(),
        type,
        status,
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
    >
      <div
        className="modal"
        onClick={(event) => event.stopPropagation()}
      >

        {/* Modal Header */}
        <div className="modal-top">

          <div className="panel-heading compact">
            <div className="heading-icon dark">
              <Pencil size={16} />
            </div>

            <div>
              <h2>Edit Equipment</h2>
              <p>Update equipment information.</p>
            </div>
          </div>

          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>

        </div>

        {/* Edit Form */}
        <form onSubmit={handleSubmit}>

          <div className="field">
            <label>Equipment Name</label>

            <input
              type="text"
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              placeholder="Enter equipment name"
              required
            />
          </div>

          <div className="field">
            <label>Equipment Type</label>

            <div className="select-wrap">
              <select
                value={type}
                onChange={(event) =>
                  setType(event.target.value)
                }
              >
                {EQUIPMENT_TYPES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="field">
            <label>Equipment Status</label>

            <div className="select-wrap">
              <select
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value)
                }
              >
                {EQUIPMENT_STATUSES.map((item) => (
                  <option
                    key={item.value}
                    value={item.value}
                  >
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Modal Actions */}
          <div className="modal-actions">

            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={saving}
            >
              <Save size={15} />
              {saving ? "Saving..." : "Save Changes"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}
