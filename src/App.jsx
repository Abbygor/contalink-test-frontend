import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [hasNext, setHasNext] = useState(false);
  const [hasPrevious, setHasPrevious] = useState(false);

  const fetchInvoices = async (page = 1) => {
    setLoading(true);
    setError('');

    try {
      const url = `${API_URL}/api/invoices/?start_date=${startDate}&end_date=${endDate}&page=${page}`;
      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Something went wrong');
        setInvoices([]);
        return;
      }

      setInvoices(data.results);
      setTotalCount(data.count);
      setHasNext(data.next !== null);
      setHasPrevious(data.previous !== null);
      setCurrentPage(page);
    } catch (err) {
      setError('Could not connect to the server');
      setInvoices([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    fetchInvoices(1);
  };

  const handlePrevious = () => {
    if (hasPrevious) {
      fetchInvoices(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (hasNext) {
      fetchInvoices(currentPage + 1);
    }
  };

  return (
    <div>
      <h1>Consulta de Facturas</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Fecha inicial:
          <input
            type="date"
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
            required
          />
        </label>

        <label>
          Fecha final:
          <input
            type="date"
            value={endDate}
            onChange={(event) => setEndDate(event.target.value)}
            required
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? 'Cargando...' : 'Consultar'}
        </button>
      </form>

      {error && <p>Error: {error}</p>}

      {invoices.length > 0 && (
        <>
          <table>
            <thead>
              <tr>
                <th>Folio</th>
                <th>Fecha</th>
                <th>Total</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id}>
                  <td>{invoice.invoice_number}</td>
                  <td>{invoice.invoice_date}</td>
                  <td>{invoice.total}</td>
                  <td>{invoice.status}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="pagination">
            <button onClick={handlePrevious} disabled={!hasPrevious || loading}>
              Anterior
            </button>
            <span>
              Página {currentPage} ({totalCount} resultados)
            </span>
            <button onClick={handleNext} disabled={!hasNext || loading}>
              Siguiente
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;