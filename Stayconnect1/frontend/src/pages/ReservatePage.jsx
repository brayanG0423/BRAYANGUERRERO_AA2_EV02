import { useEffect, useState } from "react";
import { getReservas, createReserva, deleteReserva, updateReserva } from "../services/api";
import ReservaCard from "../components/ReservateCard";
import ReservasListCard from "../components/ReservateListCard";
import Header from "../components/Header";

const ReservaPage = () => {
  const [reservas, setReservas] = useState([]);
  const [reservaEdit, setReservaEdit] = useState(null);

  // Cargar reservas al iniciar
  useEffect(() => {
    cargarReservas();
  }, []);

  const cargarReservas = async () => {
    const data = await getReservas();
    // Verifica que el backend devuelva un array
    if (Array.isArray(data)) setReservas(data);
    else setReservas([]);
  };

  // Crear o actualizar reserva
  const handleAddOrEditReserva = async (reserva) => {
    if (reservaEdit) {
      //  Editar reserva
      const actualizada = await updateReserva(reservaEdit.id, reserva);
      window.location.reload();
      if (actualizada) {
        setReservas(reservas.map((r) => (r.id === actualizada.id ? actualizada : r)));
        setReservaEdit(null);
        window.location.reload();
      }
    } else {
      //  Crear nueva reserva
      const nueva = await createReserva(reserva);
      if (nueva) setReservas([...reservas, nueva]);
    }
  };

  // Eliminar reserva
  const handleDeleteReserva = async (id) => {  // recibe id directamente
  if (window.confirm("¿Seguro que deseas eliminar esta reserva?")) {
    const ok = await deleteReserva(id);
    if (ok) setReservas(reservas.filter((r) => r.id !== id));
  }
};

  // Seleccionar reserva para editar
  const handleEditReserva = (reserva) => {
  setReservaEdit(reserva);
};
  return (
    <div>
      <Header />

      <ReservaCard
        onAddReserva={handleAddOrEditReserva}
        reservaEdit={reservaEdit}
      />

      <ReservasListCard
        reservas={reservas}
        onDelete={handleDeleteReserva}
        onEdit={handleEditReserva}
      />
    </div>
  );
};

export default ReservaPage;
