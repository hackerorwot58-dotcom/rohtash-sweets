import { useCallback, useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../services/api';

const emptyForm = { name: '', description: '', category: '', price: '', stock: '20', image: '/images/kaju-katli.jpg' };

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingVariants, setEditingVariants] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    try {
      const [productResponse, categoryResponse] = await Promise.all([
        api.get('/admin/products'),
        api.get('/categories'),
      ]);
      setProducts(productResponse.data.products);
      setCategories(categoryResponse.data.categories);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to load products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([api.get('/admin/products'), api.get('/categories')])
      .then(([productResponse, categoryResponse]) => {
        if (!active) return;
        setProducts(productResponse.data.products);
        setCategories(categoryResponse.data.categories);
      })
      .catch((error) => {
        if (active) toast.error(error.response?.data?.message || 'Unable to load products');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const openNew = () => {
    setEditingId(null);
    setEditingVariants([]);
    setForm({ ...emptyForm, category: categories[0]?._id || '' });
    setShowForm(true);
  };

  const editProduct = (product) => {
    setEditingId(product._id);
    setEditingVariants(product.weightVariants || []);
    setForm({
      name: product.name,
      description: product.description,
      category: product.category?._id || product.category || '',
      price: product.weightVariants?.[0]?.price || '',
      stock: product.weightVariants?.[0]?.stock || '20',
      image: product.images?.[0] || '/images/kaju-katli.jpg',
    });
    setShowForm(true);
  };

  const saveProduct = async (event) => {
    event.preventDefault();
    const price = Number(form.price);
    const stock = Number(form.stock);
    if (!Number.isFinite(price) || price <= 0 || !Number.isInteger(stock) || stock < 0) {
      toast.error('Enter a valid price and stock quantity');
      return;
    }
    let image = form.image.trim() || '/images/kaju-katli.jpg';
    if (imageFile) {
      const body = new FormData();
      body.append('image', imageFile);
      try {
        const { data } = await api.post('/admin/upload', body, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        image = data.url;
      } catch (error) {
        toast.error(error.response?.data?.message || 'Unable to upload product image');
        return;
      }
    }
    const variants = editingVariants.length
      ? editingVariants.map((variant, index) => index === 0
        ? { ...variant, price, stock, sku: variant.sku || `RS-${Date.now()}` }
        : variant)
      : [{ weight: '250 g', price, stock, sku: `RS-${Date.now()}` }];
    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      category: form.category,
      images: [image],
      weightVariants: variants,
      stock: variants.reduce((total, variant) => total + Number(variant.stock), 0),
      isActive: true,
    };
    try {
      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
        toast.success('Product updated');
      } else {
        await api.post('/products', payload);
        toast.success('Product added');
      }
      setShowForm(false);
      setForm(emptyForm);
      setImageFile(null);
      setLoading(true);
      await loadData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to save product');
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Delete this product? This cannot be undone.')) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts((current) => current.filter((product) => product._id !== id));
      toast.success('Product deleted');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to delete product');
    }
  };
  const toggleProduct = async (product) => {
    try {
      const { data } = await api.put(`/products/${product._id}`, { isActive: !product.isActive });
      setProducts((current) => current.map((item) => item._id === product._id ? data.product : item));
      toast.success(data.product.isActive ? 'Product activated' : 'Product deactivated');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to update product');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <h1 style={{ margin: 0, color: 'var(--maroon)' }}>Products</h1>
        <button className="btn btn-primary" onClick={openNew} disabled={!categories.length}><Plus size={17} /> Add Product</button>
      </div>
      {showForm && (
        <form className="panel form-grid" onSubmit={saveProduct} style={{ marginTop: 18 }}>
          <div className="field"><label>Product name</label><input className="input" required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></div>
          <div className="field"><label>Category</label><select className="input" required value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}><option value="">Select category</option>{categories.map((category) => <option key={category._id} value={category._id}>{category.name}</option>)}</select></div>
          <div className="field field-full"><label>Description</label><textarea className="input" required value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></div>
          <div className="field"><label>250 g price (₹)</label><input className="input" type="number" min="1" step="1" required value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} /></div>
          <div className="field"><label>Stock</label><input className="input" type="number" min="0" step="1" required value={form.stock} onChange={(event) => setForm({ ...form, stock: event.target.value })} /></div>
          <div className="field"><label>Image URL or local path</label><input className="input" value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })} /></div>
          <div className="field"><label>Or upload image (Cloudinary)</label><input className="input" type="file" accept="image/*" onChange={(event) => setImageFile(event.target.files?.[0] || null)} /></div>
          <div style={{ gridColumn: '1 / -1', display: 'flex', gap: 10 }}>
            <button className="btn btn-primary" type="submit">{editingId ? 'Save Changes' : 'Create Product'}</button>
            <button className="btn btn-secondary" type="button" onClick={() => setShowForm(false)}><X size={16} /> Cancel</button>
          </div>
        </form>
      )}
      {loading ? <div className="loading"><span className="spinner" /></div> : (
        <div className="table-wrap"><table><thead><tr><th>Product</th><th>Category</th><th>Starting Price</th><th>Stock</th><th>Actions</th></tr></thead><tbody>
          {products.map((product) => <tr key={product._id}>
            <td><strong>{product.name}</strong></td><td>{product.category?.name || '—'}</td>
            <td>₹{product.weightVariants?.[0]?.price ?? '—'}</td><td>{product.weightVariants?.[0]?.stock ?? product.stock}</td>
            <td><button className="icon-button" style={{ width: 34, height: 34, marginRight: 6 }} aria-label={`Edit ${product.name}`} onClick={() => editProduct(product)}><Pencil size={15} /></button><button className="btn btn-secondary" style={{ minHeight: 34, padding: '6px 10px', marginRight: 6, fontSize: 11 }} onClick={() => toggleProduct(product)}>{product.isActive ? 'Deactivate' : 'Activate'}</button><button className="icon-button" style={{ width: 34, height: 34 }} aria-label={`Delete ${product.name}`} onClick={() => deleteProduct(product._id)}><Trash2 size={15} /></button></td>
          </tr>)}
          {!products.length && <tr><td colSpan="5">No products yet. Add one to get started.</td></tr>}
        </tbody></table></div>
      )}
    </div>
  );
}
