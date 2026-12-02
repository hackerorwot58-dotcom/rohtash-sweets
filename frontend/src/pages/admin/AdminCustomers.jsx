import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../../services/api';

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/customers')
      .then(({ data }) => setCustomers(data.customers))
      .catch((error) => toast.error(error.response?.data?.message || 'Unable to load customers'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 style={{ marginTop: 0, color: 'var(--maroon)' }}>Customers</h1>
      {loading ? <div className="loading"><span className="spinner" /></div> : <div className="table-wrap">
        <table><thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Joined</th></tr></thead><tbody>
          {customers.map((customer) => <tr key={customer._id}><td><strong>{customer.name}</strong></td><td>{customer.email}</td><td>{customer.phone}</td><td>{new Date(customer.createdAt).toLocaleDateString()}</td></tr>)}
          {!customers.length && <tr><td colSpan="4">No customer accounts yet.</td></tr>}
        </tbody></table>
      </div>}
    </div>
  );
}
