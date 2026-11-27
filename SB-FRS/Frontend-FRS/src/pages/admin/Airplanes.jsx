import { useState, useEffect } from 'react';
import { airplaneService } from '../../services/airplaneService';
import { DataTable } from '../../components/DataTable/DataTable';
import { Button } from '../../components/Button';
import { toast } from 'sonner';
import styles from './Airplanes.module.css'; // We'll reuse the airports styles pattern

export const Airplanes = () => {
  const [airplanes, setAirplanes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    airplaneName: '',
    model: '',
    economySeats: '',
    businessSeats: '',
    firstClassSeats: ''
  });
  const [editingId, setEditingId] = useState(null);

  const fetchAirplanes = async () => {
    setIsLoading(true);
    try {
      const data = await airplaneService.getAll();
      setAirplanes(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAirplanes();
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
      if (editingId) {
        await airplaneService.update(editingId, formData);
        toast.success('Airplane updated successfully');
      } else {
        await airplaneService.create(formData);
        toast.success('Airplane created successfully');
      }
      setIsFormOpen(false);
      setFormData({
        airplaneName: '',
        model: '',
        economySeats: '',
        businessSeats: '',
        firstClassSeats: ''
      });
      setEditingId(null);
      fetchAirplanes();
    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = (airplane) => {
    setFormData({
      airplaneName: airplane.airplaneName,
      model: airplane.model,
      economySeats: airplane.economySeats,
      businessSeats: airplane.businessSeats,
      firstClassSeats: airplane.firstClassSeats,
    });
    setEditingId(airplane.airplaneId);
    setIsFormOpen(true);
  };

  const handleDelete = async (airplane) => {
    if (window.confirm(`Are you sure you want to delete ${airplane.airplaneName}?`)) {
      try {
        await airplaneService.delete(airplane.airplaneId);
        toast.success('Airplane deleted successfully');
        fetchAirplanes();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const columns = [
    { header: 'ID', accessor: 'airplaneId' },
    { header: 'Airplane Name', accessor: 'airplaneName' },
    { header: 'Model', accessor: 'model' },
    { header: 'Economy Seats', accessor: 'economySeats' },
    { header: 'Business Seats', accessor: 'businessSeats' },
    { header: 'First Class Seats', accessor: 'firstClassSeats' },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Airplanes Management</h1>
        <Button onClick={() => {
          setIsFormOpen(!isFormOpen);
          setEditingId(null);
          setFormData({
            airplaneName: '',
            model: '',
            economySeats: '',
            businessSeats: '',
            firstClassSeats: ''
          });
        }}>
          {isFormOpen ? 'Cancel' : 'Add Airplane'}
        </Button>
      </div>

      {isFormOpen && (
        <form onSubmit={handleSubmit} className={styles.formCard}>
          <h3>{editingId ? 'Edit Airplane' : 'Add New Airplane'}</h3>
          <div className={styles.formGrid}>
            <div className="input-wrapper">
              <label className="input-label">Airplane Name</label>
              <input
                className="input-field"
                name="airplaneName"
                value={formData.airplaneName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-wrapper">
              <label className="input-label">Model</label>
              <input
                className="input-field"
                name="model"
                value={formData.model}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-wrapper">
              <label className="input-label">Economy Seats</label>
              <input
                className="input-field"
                name="economySeats"
                type="number"
                min="0"
                value={formData.economySeats}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-wrapper">
              <label className="input-label">Business Seats</label>
              <input
                className="input-field"
                name="businessSeats"
                type="number"
                min="0"
                value={formData.businessSeats}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-wrapper">
              <label className="input-label">First Class Seats</label>
              <input
                className="input-field"
                name="firstClassSeats"
                type="number"
                min="0"
                value={formData.firstClassSeats}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <Button type="submit" className={styles.submitBtn}>
            {editingId ? 'Update' : 'Save'}
          </Button>
        </form>
      )}

      {isLoading ? (
        <p>Loading airplanes...</p>
      ) : (
        <DataTable
          columns={columns}
          data={airplanes}
          searchPlaceholder="Search by name..."
          searchField="airplaneName"
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};
