import {
  Package,
  CheckCircle2,
  Activity,
  Wrench,
} from "lucide-react";

import React from "react"

export default function SummaryCards({ equipment }) {
  const total = equipment.length;

  const available = equipment.filter(
    (item) => item.status === "AVAILABLE"
  ).length;

  const inUse = equipment.filter(
    (item) => item.status === "IN_USE"
  ).length;

  const maintenance = equipment.filter(
    (item) => item.status === "MAINTENANCE"
  ).length;

  const cards = [
    {
      label: "Total Equipment",
      value: total,
      icon: Package,
    },
    {
      label: "Available",
      value: available,
      icon: CheckCircle2,
    },
    {
      label: "In Use",
      value: inUse,
      icon: Activity,
    },
    {
      label: "Maintenance",
      value: maintenance,
      icon: Wrench,
    },
  ];

  return (
    <section className="summary-grid">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div className="summary-card" key={card.label}>
            <div className="summary-card-top">
              <span>{card.label}</span>
              <Icon size={20} />
            </div>

            <h2>{card.value}</h2>
          </div>
        );
      })}
    </section>
  );
}