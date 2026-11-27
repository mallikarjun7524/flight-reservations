import { useState, useEffect } from 'react';
import { airportService } from '../../services/airportService';
import { DataTable } from '../../components/DataTable/DataTable';
import { Button } from '../../components/Button';
import { toast } from 'sonner';
import styles from './Airports.module.css';

export const Airports = () => {
  const [airports, setAirports] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({ airportName: '', city: '', airportCode: '' });
  const [editingId, setEditingId] = useState(null);

  const fetchAirports = async () => {
    setIsLoading(true);
    try {
      const data = await airportService.getAll();
      setAirports(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAirports();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await airportService.update(editingId, formData);
        toast.success('Airport updated successfully');
      } else {
        await airportService.create(formData);
        toast.success('Airport created successfully');
      }
      setIsFormOpen(false);
      setFormData({ airportName: '', city: '', airportCode: '' });
      setEditingId(null);
      fetchAirports();
    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = (airport) => {
    setFormData({
      airportName: airport.airportName,
      city: airport.city,
      airportCode: airport.airportCode,
    });
    setEditingId(airport.airportId);
    setIsFormOpen(true);
  };

  const handleDelete = async (airport) => {
    if (window.confirm(`Are you sure you want to delete ${airport.airportName}?`)) {
      try {
        await airportService.delete(airport.airportId);
        toast.success('Airport deleted successfully');
        fetchAirports();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const columns = [
    { header: 'ID', accessor: 'airportId' },
    { header: 'Airport Name', accessor: 'airportName' },
    { header: 'City', accessor: 'city' },
    { header: 'Code', accessor: 'airportCode' },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Airports Management</h1>
        <Button onClick={() => {
          setIsFormOpen(!isFormOpen);
          setEditingId(null);
          setFormData({ airportName: '', city: '', airportCode: '' });
        }}>
          {isFormOpen ? 'Cancel' : 'Add Airport'}
        </Button>
      </div>

      {isFormOpen && (
        <form onSubmit={handleSubmit} className={styles.formCard}>
          <h3>{editingId ? 'Edit Airport' : 'Add New Airport'}</h3>
          <div className={styles.formGrid}>
            <div className="input-wrapper">
              <label className="input-label">Airport Name</label>
              <input
                className="input-field"
                name="airportName"
                value={formData.airportName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-wrapper">
              <label className="input-label">City</label>
              <input
                className="input-field"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-wrapper">
              <label className="input-label">Airport Code</label>
              <input
                className="input-field"
                name="airportCode"
                value={formData.airportCode}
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
        <p>Loading airports...</p>
      ) : (
        <DataTable
          columns={columns}
          data={airports}
          searchPlaceholder="Search by city..."
          searchField="city"
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};
