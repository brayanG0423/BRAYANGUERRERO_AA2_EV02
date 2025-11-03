const API_URL = "http://localhost:4000/api/reservas";

export const getReservas = async () => {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Error al obtener reservas");
    return await res.json();
  } catch (error) {
    console.error("❌ getReservas:", error);
    return [];
  }
};

export const createReserva = async (data) => {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Error al crear reserva");
    return await res.json();
  } catch (error) {
    console.error("❌ createReserva:", error);
    return null;
  }
};

export const updateReserva = async (id, data) => {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Error al actualizar reserva");
    return await res.json();
  } catch (error) {
    console.error("❌ updateReserva:", error);
    return null;
  }
};

export const deleteReserva = async (id) => {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Error al eliminar reserva");
    return true;
  } catch (error) {
    console.error("❌ deleteReserva:", error);
    return false;
  }
};
