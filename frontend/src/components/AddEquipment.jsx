
import React, { useState } from "react";

import { Plus, Package, ChevronDown } from "lucide-react";

import { EQUIPMENT_TYPES } from "../constants/equipment";

export default function AddEquipment({ onAdd }) {
  const [name, setName] = useState("");
  const [type, setType] = useState("ROV");
  const [status, setStatus] = useState("AVAILABLE");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim()) return;

    try {
      setLoading(true);

      await onAdd({
        name: name.trim(),
        type,
        status,
      });

      setName("");
      setType("ROV");
      setStatus("AVAILABLE");

    } catch (error) {
      console.error("Unable to add equipment:", error);

    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="panel add-panel">

      {/* Section Heading */}
      <div className="panel-heading">

        <div className="heading-icon dark">
          <Plus size={17} />
        </div>

        <div>
          <h2>Add New Equipment</h2>
          <p>
            Register a new piece of equipment in your inventory.
          </p>
        </div>

        <span className="panel-index">
          NEW ENTRY / 001
        </span>

      </div>

      {/* Equipment Form */}
      <form
        className="add-form"
        onSubmit={handleSubmit}
      >

        <label className="field">
          <span>Equipment Name</span>

          <input
            type="text"
            placeholder="e.g. ROV Camera"
            value={name}
            onChange={(event) =>
              setName(event.target.value)
            }
            required
          />
        </label>

        <label className="field">
          <span>Equipment Type</span>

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

            <ChevronDown size={14} />
          </div>
        </label>

        <label className="field">
          <span>Initial Status</span>

          <div className="select-wrap">
            <select
              value={status}
              onChange={(event) =>
                setStatus(event.target.value)
              }
            >
              <option value="AVAILABLE">
                Available
              </option>

              <option value="IN_USE">
                In Use
              </option>

              <option value="MAINTENANCE">
                Maintenance
              </option>
            </select>

            <ChevronDown size={14} />
          </div>
        </label>

        <button
          type="submit"
          className="primary-button"
          disabled={loading}
        >
          <Plus size={16} />

          {loading ? "Adding..." : "Add Equipment"}
        </button>

      </form>

    </section>
  );
}
