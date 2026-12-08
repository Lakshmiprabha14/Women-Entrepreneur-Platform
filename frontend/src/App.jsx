
import { useEffect, useState } from 'react';
import API from './services/api';
import './App.css';

function App() {
    const [entrepreneurs, setEntrepreneurs] = useState([]);
    const [form, setForm] = useState({
        owner_name: '',
        business_name: '',
        email: '',
        category: '',
        description: '',
        contact: ''
    });

    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState('');

    const fetchEntrepreneurs = async () => {
        try {
            const response = await API.get('/', {
                params: { search }
            });
            setEntrepreneurs(response.data);
        } catch (error) {
            alert('Unable to load entrepreneur details');
            console.error(error);
        }
    };

    useEffect(() => {
        fetchEntrepreneurs();
    }, [search]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editId) {
                await API.put(`/${editId}`, form);
                alert('Details updated successfully!');
            } else {
                await API.post('/', form);
                alert('Entrepreneur added successfully!');
            }

            resetForm();
            fetchEntrepreneurs();
        } catch (error) {
            alert(error.response?.data?.error || 'Operation failed');
        }
    };

    const resetForm = () => {
        setForm({
            owner_name: '',
            business_name: '',
            email: '',
            category: '',
            description: '',
            contact: ''
        });
        setEditId(null);
    };

    const handleEdit = (item) => {
        setForm({
            owner_name: item.owner_name || '',
            business_name: item.business_name || '',
            email: item.email || '',
            category: item.category || '',
            description: item.description || '',
            contact: item.contact || ''
        });
        setEditId(item.id);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete?')) {
            try {
                await API.delete(`/${id}`);
                alert('Deleted successfully!');
                fetchEntrepreneurs();
            } catch (error) {
                alert(error.response?.data?.error || 'Delete failed');
            }
        }
    };

    return (
        <div className="container">
            <header>
                <h1>Women Entrepreneur Platform</h1>
                <p>Empowering Women Entrepreneurs</p>
            </header>

            <section className="form-section">
                <h2>{editId ? 'Update Entrepreneur' : 'Add Entrepreneur'}</h2>

                <form onSubmit={handleSubmit}>
                    <input name="owner_name" placeholder="Owner Name"
                        value={form.owner_name} onChange={handleChange} required />

                    <input name="business_name" placeholder="Business Name"
                        value={form.business_name} onChange={handleChange} required />

                    <input name="email" type="email" placeholder="Email"
                        value={form.email} onChange={handleChange} required />

                    <select name="category" value={form.category}
                        onChange={handleChange} required>
                        <option value="">Select Category</option>
                        <option value="HandCrafts">HandCrafts</option>
                        <option value="Food">Food</option>
                        <option value="Fashion">Fashion</option>
                        <option value="Technology">Technology</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Other">Other</option>
                    </select>

                    <input name="contact" placeholder="Contact Number"
                        value={form.contact} onChange={handleChange} />

                    <textarea name="description" placeholder="Business Description"
                        value={form.description} onChange={handleChange} />

                    <button type="submit">
                        {editId ? 'Update Details' : 'Add Entrepreneur'}
                    </button>

                    {editId && (
                        <button type="button" className="cancel"
                            onClick={resetForm}>Cancel</button>
                    )}
                </form>
            </section>

            <section className="list-section">
                <h2>Entrepreneur Details</h2>

                <input className="search" placeholder="Search by name, business or category..."
                    value={search} onChange={(e) => setSearch(e.target.value)} />

                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Owner</th>
                                <th>Business</th>
                                <th>Email</th>
                                <th>Category</th>
                                <th>Contact</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {entrepreneurs.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.owner_name}</td>
                                    <td>{item.business_name}</td>
                                    <td>{item.email}</td>
                                    <td>{item.category}</td>
                                    <td>{item.contact}</td>
                                    <td>
                                        <button className="edit"
                                            onClick={() => handleEdit(item)}>Edit</button>
                                        <button className="delete"
                                            onClick={() => handleDelete(item.id)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                            {entrepreneurs.length === 0 && (
                                <tr>
                                    <td colSpan="6">No entrepreneurs found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}

export default App;
