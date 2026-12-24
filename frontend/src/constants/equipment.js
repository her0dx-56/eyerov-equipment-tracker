export const EQUIPMENT_STATUSES = [
  {
    value: "AVAILABLE",
    label: "Available",
  },
  {
    value: "IN_USE",
    label: "In Use",
  },
  {
    value: "MAINTENANCE",
    label: "Maintenance",
  },
];

export const EQUIPMENT_TYPES = [
  "ROV",
  "Camera",
  "Sensor",
  "Battery",
  "Controller",
  "Other",
];

export const getStatusLabel = (status) => {
  return (
    EQUIPMENT_STATUSES.find((item) => item.value === status)?.label ||
    status
  );
};