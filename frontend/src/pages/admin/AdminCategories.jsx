import { useCallback, useEffect, useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../services/api';

const blank = { name: '', description: '', image: '/images/kaju-katli.jpg' };

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const { data } = await api.get('/admin/categories');
      setCategories(data.categories);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to load categories');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    api.get('/admin/categories')
      .then(({ data }) => { if (active) setCategories(data.categories); })
      .catch((error) => { if (active) toast.error(error.response?.data?.message || 'Unable to load categories'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const openNew = () => { setEditingId(null); setForm(blank); setShowForm(true); };
  const edit = (category) => {
    setEditingId(category._id);
    setForm({ name: category.name, description: category.description || '', image: category.image || '/images/kaju-katli.jpg' });
    setShowForm(true);
  };
  const save = async (event) => {
    event.preventDefault();
    const payload = { name: form.name.trim(), description: form.description.trim(), image: form.image.trim() };
    try {
      if (editingId) {
        await api.put(`/categories/${editingId}`, payload);
        toast.success('Category updated');
      } else {
        await api.post('/categories', payload);
        toast.success('Category added');
      }
      setShowForm(false);
      setLoading(true);
      await load();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to save category');
    }
  };
  const remove = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    try {
      await api.delete(`/categories/${id}`);
      setCategories((current) => current.filter((category) => category._id !== id));
      toast.success('Category deleted');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to delete category');
    }
  };
  const toggle = async (category) => {
    try {
      const { data } = await api.put(`/categories/${category._id}`, { isActive: !category.isActive });
      setCategories((current) => current.map((item) => item._id === category._id ? data.category : item));
      toast.success(data.category.isActive ? 'Category activated' : 'Category deactivated');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to update category');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, color: 'var(--maroon)' }}>Categories</h1>
        <button className="btn btn-primary" onClick={openNew}><Plus size={17} /> Add Category</button>
      </div>
      {showForm && <form className="panel form-grid" onSubmit={save} style={{ marginTop: 18 }}>
        <div className="field"><label>Name</label><input className="input" required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></div>
        <div className="field"><label>Image URL or local path</label><input className="input" value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })} /></div>
        <div className="field field-full"><label>Description</label><textarea className="input" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></div>
        <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 10 }}><button className="btn btn-primary" type="submit">{editingId ? 'Save Changes' : 'Create Category'}</button><button className="btn btn-secondary" type="button" onClick={() => setShowForm(false)}><X size={16} /> Cancel</button></div>
      </form>}
      {loading ? <div className="loading"><span className="spinner" /></div> : <div className="table-wrap"><table><thead><tr><th>Category</th><th>Description</th><th>Status</th><th>Actions</th></tr></thead><tbody>
        {categories.map((category) => <tr key={category._id}><td><strong>{category.name}</strong></td><td>{category.description || '—'}</td><td><span className="status" style={{ background: category.isActive ? undefined : '#f5e8e4', color: category.isActive ? undefined : '#9d4038' }}>{category.isActive ? 'Active' : 'Inactive'}</span></td><td><button className="icon-button" style={{ width: 34, height: 34, marginRight: 6 }} aria-label={`Edit ${category.name}`} onClick={() => edit(category)}><Pencil size={15} /></button><button className="btn btn-secondary" style={{ minHeight: 34, padding: '6px 10px', marginRight: 6, fontSize: 11 }} onClick={() => toggle(category)}>{category.isActive ? 'Deactivate' : 'Activate'}</button><button className="icon-button" style={{ width: 34, height: 34 }} aria-label={`Delete ${category.name}`} onClick={() => remove(category._id)}><Trash2 size={15} /></button></td></tr>)}
        {!categories.length && <tr><td colSpan="4">No categories found.</td></tr>}
      </tbody></table></div>}
    </div>
  );
}
