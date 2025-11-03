import React from "react";

const ReservasListCard = ({ reservas = [], onEdit, onDelete }) => {
  if (!Array.isArray(reservas)) reservas = [];

  const formatDate = (dateString) => {
    if (!dateString) return "";
    try {
      const date = new Date(dateString);
      // Formato YYYY-MM-DD (igual al del input type="date")
      return date.toISOString().split("T")[0];
    } catch {
      return dateString; // Por si ya viene en formato de texto
    }
  };

  return (
    <div
      className="login-container"
      style={{
        backgroundColor: "white",
        marginTop: "30px",
        color: "#333",
        width: "90%",
        maxWidth: "850px",
      }}
    >
      <h2 style={{ color: "#0d6efd", marginBottom: "15px" }}>
        Lista de Reservas
      </h2>

      {reservas.length === 0 ? (
        <p style={{ color: "#777" }}>No hay reservas registradas.</p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#0d6efd", color: "white" }}>
                <th style={thStyle}>Nombre</th>
                <th style={thStyle}>Identificación</th>
                <th style={thStyle}>Teléfono</th>
                <th style={thStyle}>Inicio</th>
                <th style={thStyle}>Fin</th>
                <th style={thStyle}>Estado</th>
                <th style={thStyle}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {reservas.map((r, index) => (
                <tr key={index} style={{ borderBottom: "1px solid #ccc" }}>
                  <td style={tdStyle}>{r.nombre}</td>
                  <td style={tdStyle}>{r.cedula}</td>
                  <td style={tdStyle}>{r.telefono}</td>
                  <td style={tdStyle}>
                    {formatDate(r.fecha_inicio || r.fecha_inicio)}
                  </td>
                  <td style={tdStyle}>
                    {formatDate(r.fecha_salida || r.fecha_salida)}
                  </td>
                  <td style={tdStyle}>{r.estado}</td>
                  <td style={tdStyle}>
                    <button
                      onClick={() => onEdit(r)}
                      style={{
                        backgroundColor: "#ffc107",
                        color: "#fff",
                        border: "none",
                        borderRadius: "8px",
                        padding: "5px 10px",
                        marginRight: "5px",
                        cursor: "pointer",
                      }}
                    >
                      ✏️ Editar
                    </button>
                    <button
                      onClick={() => onDelete(r.id)}
                      style={{
                        backgroundColor: "#dc3545",
                        color: "#fff",
                        border: "none",
                        borderRadius: "8px",
                        padding: "5px 10px",
                        cursor: "pointer",
                      }}
                    >
                      🗑️ Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const thStyle = { padding: "10px", textAlign: "left" };
const tdStyle = { padding: "10px" };

const btnEdit = {
  backgroundColor: "#ffc107",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  padding: "5px 10px",
  marginRight: "5px",
  cursor: "pointer",
};

const btnDelete = {
  backgroundColor: "#dc3545",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  padding: "5px 10px",
  cursor: "pointer",
};

export default ReservasListCard;
