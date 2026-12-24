const API_URL = import.meta.env.VITE_API_URL || "";

export async function getEquipment() {
  const response = await fetch(`${API_URL}/api/equipment/`);

  if (!response.ok) {
    throw new Error("Failed to fetch equipment");
  }

  return response.json();
}

export async function createEquipment(equipment) {
  const response = await fetch(`${API_URL}/api/equipment/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(equipment),
  });

  if (!response.ok) {
    throw new Error("Failed to create equipment");
  }

  return response.json();
}

export async function updateEquipment(id, updates) {
  const response = await fetch(`${API_URL}/api/equipment/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updates),
  });

  if (!response.ok) {
    throw new Error("Failed to update equipment");
  }

  return response.json();
}

export async function deleteEquipment(id) {
  const response = await fetch(`${API_URL}/api/equipment/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete equipment");
  }
}