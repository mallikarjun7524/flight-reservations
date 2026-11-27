import { useState, useEffect } from 'react';
import { flightService } from '../../services/flightService';
import { airportService } from '../../services/airportService';
import { airplaneService } from '../../services/airplaneService';
import { DataTable } from '../../components/DataTable/DataTable';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';
import { toast } from 'sonner';
import styles from './Airports.module.css'; // Reusing layout CSS

export const Flights = () => {
  const [flights, setFlights] = useState([]);
  const [airports, setAirports] = useState([]);
  const [airplanes, setAirplanes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    flightNumber: '',
    sourceAirportId: '',
    destinationAirportId: '',
    airplaneId: '',
    departureTime: '',
    arrivalTime: '',
    economyFare: '',
    businessFare: '',
    firstClassFare: '',
    status: 'Scheduled'
  });
  const [editingId, setEditingId] = useState(null);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [flightsData, airportsData, airplanesData] = await Promise.all([
        flightService.getAll(),
        airportService.getAll(),
        airplaneService.getAll()
      ]);
      setFlights(flightsData);
      setAirports(airportsData);
      setAirplanes(airplanesData);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData({ 
      ...formData, 
      [name]: type === 'number' ? (value === '' ? '' : parseInt(value)) : value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Backend expects proper types, IDs are integers
      const payload = {
        ...formData,
        sourceAirportId: parseInt(formData.sourceAirportId),
        destinationAirportId: parseInt(formData.destinationAirportId),
        airplaneId: parseInt(formData.airplaneId)
      };

      if (editingId) {
        await flightService.update(editingId, payload);
        toast.success('Flight updated successfully');
      } else {
        await flightService.create(payload);
        toast.success('Flight created successfully');
      }
      setIsFormOpen(false);
      resetForm();
      fetchData();
    } catch (error) {
      console.error(error);
    }
  };

  const resetForm = () => {
    setFormData({
      flightNumber: '',
      sourceAirportId: '',
      destinationAirportId: '',
      airplaneId: '',
      departureTime: '',
      arrivalTime: '',
      economyFare: '',
      businessFare: '',
      firstClassFare: '',
      status: 'Scheduled'
    });
    setEditingId(null);
  };

  const handleEdit = (flight) => {
    setFormData({
      flightNumber: flight.flightNumber,
      sourceAirportId: flight.sourceAirport?.airportId || '',
      destinationAirportId: flight.destinationAirport?.airportId || '',
      airplaneId: flight.airplane?.airplaneId || '',
      departureTime: flight.departureTime,
      arrivalTime: flight.arrivalTime,
      economyFare: flight.economyFare,
      businessFare: flight.businessFare,
      firstClassFare: flight.firstClassFare,
      status: flight.status,
    });
    setEditingId(flight.flightId);
    setIsFormOpen(true);
  };

  const handleDelete = async (flight) => {
    if (window.confirm(`Are you sure you want to delete flight ${flight.flightNumber}?`)) {
      try {
        await flightService.delete(flight.flightId);
        toast.success('Flight deleted successfully');
        fetchData();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const handleStatusChange = async (flight, newStatus) => {
    try {
      await flightService.updateStatus(flight.flightId, newStatus);
      toast.success('Flight status updated');
      fetchData();
    } catch (error) {
      console.error(error);
    }
  };

  const columns = [
    { header: 'Flight No', accessor: 'flightNumber' },
    { 
      header: 'Source', 
      render: (row) => row.sourceAirport?.city || 'N/A'
    },
    { 
      header: 'Destination', 
      render: (row) => row.destinationAirport?.city || 'N/A'
    },
    { 
      header: 'Airplane', 
      render: (row) => row.airplane?.airplaneName || 'N/A'
    },
    { 
      header: 'Departure', 
      render: (row) => new Date(row.departureTime).toLocaleString()
    },
    { header: 'Status', render: (row) => (
      <select 
        value={row.status} 
        onChange={(e) => handleStatusChange(row, e.target.value)}
        style={{ padding: '0.25rem', borderRadius: '4px' }}
      >
        <option value="Scheduled">Scheduled</option>
        <option value="On Time">On Time</option>
        <option value="Delayed">Delayed</option>
        <option value="Cancelled">Cancelled</option>
        <option value="Completed">Completed</option>
      </select>
    ) },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Flights Management</h1>
        <Button onClick={() => {
          setIsFormOpen(!isFormOpen);
          resetForm();
        }}>
          {isFormOpen ? 'Cancel' : 'Add Flight'}
        </Button>
      </div>

      {isFormOpen && (
        <form onSubmit={handleSubmit} className={styles.formCard}>
          <h3>{editingId ? 'Edit Flight' : 'Add New Flight'}</h3>
          
          <div className={styles.formGrid}>
            <div className="input-wrapper">
              <label className="input-label">Flight Number</label>
              <input
                className="input-field"
                name="flightNumber"
                value={formData.flightNumber}
                onChange={handleChange}
                required
              />
            </div>
            
            <Select
              label="Source Airport"
              name="sourceAirportId"
              value={formData.sourceAirportId}
              onChange={handleChange}
              required
            >
              <option value="">Select Source</option>
              {airports.map(a => (
                <option key={a.airportId} value={a.airportId}>
                  {a.city} ({a.airportCode})
                </option>
              ))}
            </Select>

            <Select
              label="Destination Airport"
              name="destinationAirportId"
              value={formData.destinationAirportId}
              onChange={handleChange}
              required
            >
              <option value="">Select Destination</option>
              {airports.map(a => (
                <option key={a.airportId} value={a.airportId}>
                  {a.city} ({a.airportCode})
                </option>
              ))}
            </Select>

            <Select
              label="Airplane"
              name="airplaneId"
              value={formData.airplaneId}
              onChange={handleChange}
              required
            >
              <option value="">Select Airplane</option>
              {airplanes.map(a => (
                <option key={a.airplaneId} value={a.airplaneId}>
                  {a.airplaneName}
                </option>
              ))}
            </Select>

            <div className="input-wrapper">
              <label className="input-label">Departure Time</label>
              <input
                className="input-field"
                name="departureTime"
                type="datetime-local"
                value={formData.departureTime}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-wrapper">
              <label className="input-label">Arrival Time</label>
              <input
                className="input-field"
                name="arrivalTime"
                type="datetime-local"
                value={formData.arrivalTime}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-wrapper">
              <label className="input-label">Economy Fare (Rs)</label>
              <input
                className="input-field"
                name="economyFare"
                type="number"
                min="0"
                value={formData.economyFare}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-wrapper">
              <label className="input-label">Business Fare (Rs)</label>
              <input
                className="input-field"
                name="businessFare"
                type="number"
                min="0"
                value={formData.businessFare}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-wrapper">
              <label className="input-label">First Class Fare (Rs)</label>
              <input
                className="input-field"
                name="firstClassFare"
                type="number"
                min="0"
                value={formData.firstClassFare}
                onChange={handleChange}
                required
              />
            </div>

            <Select
              label="Status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
            >
              <option value="Scheduled">Scheduled</option>
              <option value="On Time">On Time</option>
              <option value="Delayed">Delayed</option>
              <option value="Cancelled">Cancelled</option>
              <option value="Completed">Completed</option>
            </Select>
          </div>
          
          <Button type="submit" className={styles.submitBtn}>
            {editingId ? 'Update Flight' : 'Add Flight'}
          </Button>
        </form>
      )}

      {isLoading ? (
        <p>Loading flights...</p>
      ) : (
        <DataTable
          columns={columns}
          data={flights}
          searchPlaceholder="Search flight number..."
          searchField="flightNumber"
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};
