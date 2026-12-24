
import React, { useState } from "react";

import {
  Search,
  Pencil,
  Trash2,
  ChevronDown,
  Package,
} from "lucide-react";

import {
  EQUIPMENT_STATUSES,
  getStatusLabel,
} from "../constants/equipment";

export default function EquipmentTable({
  equipment,
  onStatusChange,
  onEdit,
  onDelete,
}) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filteredEquipment = equipment.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.type.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "ALL" ||
      item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  function getStatusClass(status) {
    switch (status) {
      case "AVAILABLE":
        return "active";

      case "IN_USE":
        return "inactive";

      case "MAINTENANCE":
        return "maintenance";

      default:
        return "inactive";
    }
  }

  return (
    <section className="panel list-panel">

      {/* Table Header */}
      <div className="list-heading">

        <div className="panel-heading compact">

          <div className="heading-icon">
            <Package size={17} />
          </div>

          <div>
            <h2>Equipment Inventory</h2>

            <p>
              Manage and monitor registered equipment.
            </p>
          </div>

        </div>

        {/* Search and Filter */}
        <div className="list-tools">

          <div className="search-box">
            <Search size={15} />

            <input
              type="text"
              placeholder="Search equipment..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />
          </div>

          <div className="select-wrap filter-select">
            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
            >
              <option value="ALL">All Status</option>

              {EQUIPMENT_STATUSES.map((item) => (
                <option
                  key={item.value}
                  value={item.value}
                >
                  {item.label}
                </option>
              ))}
            </select>

            <ChevronDown size={13} />
          </div>

        </div>

      </div>

      {/* Equipment Table */}
      <div className="table-wrap">

        <table>

          <thead>
            <tr>
              <th className="number-col">NO.</th>
              <th>EQUIPMENT NAME</th>
              <th>TYPE</th>
              <th>STATUS</th>
              <th>LAST UPDATED</th>
              <th className="actions-col">ACTIONS</th>
            </tr>
          </thead>

          <tbody>

            {filteredEquipment.length === 0 ? (

              <tr>
                <td colSpan="6" className="empty-state">
                  <Package size={25} />

                  <strong>No equipment found</strong>

                  <span>
                    Try changing your search or filter.
                  </span>
                </td>
              </tr>

            ) : (

              filteredEquipment.map((item, index) => (
                <tr key={item.id}>

                  <td className="number-cell">
                    {String(index + 1).padStart(2, "0")}
                  </td>

                  <td>
                    <div className="item-name">
                      {item.name}

                      <span>
                        ID: {item.id.slice(0, 8).toUpperCase()}
                      </span>
                    </div>
                  </td>

                  <td className="type-cell">
                    {item.type}
                  </td>

                  <td>
                    <select
                      className={`status-select ${getStatusClass(
                        item.status
                      )}`}
                      value={item.status}
                      onChange={(event) =>
                        onStatusChange(
                          item.id,
                          event.target.value
                        )
                      }
                    >
                      {EQUIPMENT_STATUSES.map((status) => (
                        <option
                          key={status.value}
                          value={status.value}
                        >
                          {getStatusLabel(status.value)}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="updated-cell">
                    {item.updated_at
                      ? new Date(item.updated_at).toLocaleDateString()
                      : "—"}
                  </td>

                  <td>
                    <div className="row-actions">

                      <button
                        className="action-button"
                        onClick={() => onEdit(item)}
                        title="Edit equipment"
                      >
                        <Pencil size={13} />
                        Edit
                      </button>

                      <button
                        className="action-button delete"
                        onClick={() => onDelete(item.id)}
                        title="Delete equipment"
                      >
                        <Trash2 size={13} />
                        Delete
                      </button>

                    </div>
                  </td>

                </tr>
              ))

            )}

          </tbody>

        </table>

      </div>

      {/* Table Footer */}
      <div className="table-footer">

        <span>
          Showing <strong>{filteredEquipment.length}</strong> of{" "}
          <strong>{equipment.length}</strong> items
        </span>

        <div className="footer-note">
          <span className="live-indicator" />
          LIVE INVENTORY DATA
        </div>

      </div>

    </section>
  );
}
