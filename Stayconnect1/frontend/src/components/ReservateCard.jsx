import { useState, useEffect } from "react";
import InputField from "./InputField";
import Button from "./Button";

const ReservaCard = ({ onAddReserva, reservaEdit }) => {
  const [reserva, setReserva] = useState({
    nombre: "",
    cedula: "",
    telefono: "",
    fecha_inicio: "",
    fecha_salida: "",
    estado: "",
  });

  // Cargar datos si se edita
  useEffect(() => {
  if (reservaEdit) {
    setReserva({
      ...reservaEdit,
      fecha_inicio: reservaEdit.fecha_inicio ? reservaEdit.fecha_inicio.split("T")[0] : "",
      fecha_salida: reservaEdit.fecha_salida ? reservaEdit.fecha_salida.split("T")[0] : "",
    });
  } else {
    setReserva({
      nombre: "",
      cedula: "",
      telefono: "",
      fecha_inicio: "",
      fecha_salida: "",
      estado: "",
    });
  }
}, [reservaEdit]);


  const handleChange = (e) => {
    setReserva({ ...reserva, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { nombre, cedula, telefono, fecha_inicio, fecha_salida, estado } = reserva;

    if (!nombre || !cedula || !telefono || !fecha_inicio || !fecha_salida || !estado) {
      alert("Por favor completa todos los campos");
      return;
    }

    onAddReserva(reserva);
    setReserva({
      nombre: "",
      cedula: "",
      telefono: "",
      fecha_inicio: "",
      fecha_salida: "",
      estado: "",
    });
  };

  return (
    <main>
      <div className="login-container" style={{ backgroundColor: "#007bff" }}>
        <h2 style={{ color: "white" }}>
          {reservaEdit ? "Editar Reserva" : "Registrar Reserva"}
        </h2>

        <form onSubmit={handleSubmit}>
          <InputField type="text" name="nombre" placeholder="Nombre" value={reserva.nombre} onChange={handleChange} />
          <InputField type="text" name="cedula" placeholder="Identificación" value={reserva.cedula} onChange={handleChange} />
          <InputField type="tel" name="telefono" placeholder="Teléfono" value={reserva.telefono} onChange={handleChange} />
          <InputField type="date" name="fecha_inicio" value={reserva.fecha_inicio} onChange={handleChange} />
          <InputField type="date" name="fecha_salida" value={reserva.fecha_salida} onChange={handleChange} />

          <select
            name="estado"
            value={reserva.estado}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "10px",
              margin: "8px 0",
              borderRadius: "10px",
              border: "1px solid #ccc",
              outline: "none",
            }}
          >
            <option value="">Seleccionar estado</option>
            <option value="Activa">Activa</option>
            <option value="Pendiente">Pendiente</option>
            <option value="Cancelada">Cancelada</option>
          </select>

          <Button
            text={reservaEdit ? "Actualizar Reserva" : "Registrar Reserva"}
            type="submit"
          />
        </form>
      </div>
    </main>
  );
};

export default ReservaCard;
