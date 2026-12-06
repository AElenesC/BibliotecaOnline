import { useState } from 'react';

export default function ExtendRentalForm({ rental, book, onExtend }) {
  // Calculamos la fecha mínima permitida (un día después de la fecha de fin actual)
  const currentEndDate = new Date(rental.endDate);
  const minDate = new Date(currentEndDate);
  minDate.setDate(minDate.getDate() + 1);
  
  // Formateamos la fecha a YYYY-MM-DD para el input type="date"
  const minDateString = minDate.toISOString().split('T')[0];

  const [newDate, setNewDate] = useState(minDateString);

  const handleSubmit = (e) => {
    e.preventDefault();
    onExtend(rental.id, newDate);
  };

  return (
    <div className="extend-form">
      <h1 className="extend-form__title">Extender plazo de alquiler</h1>
      
      <div className="extend-form__book-info">
        <img className="extend-form__cover" src={book.cover} alt={book.title} />
        <div>
          <h3>{book.title}</h3>
          <p>Fecha de vencimiento actual: {currentEndDate.toLocaleDateString()}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="extend-form__form">
        <label htmlFor="newDate" className="extend-form__label">
          Selecciona la nueva fecha de vencimiento:
        </label>
        <input
          type="date"
          id="newDate"
          className="extend-form__input"
          value={newDate}
          min={minDateString}
          onChange={(e) => setNewDate(e.target.value)}
          required
        />
        
        <div className="extend-form__actions">
          <button type="submit" className="button button--primary">
            Confirmar extensión
          </button>
        </div>
      </form>
    </div>
  );
}