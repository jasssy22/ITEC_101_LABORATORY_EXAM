import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import './AddEditCar.css';

const AddEditCar = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    bodyType: '',
    year: '',
    price: '',
    salePrice: '',
    transmission: 'Automatic',
    fuel: 'Gasoline',
    mileage: '',
    seaters: '',
    image: '',
    images: [],
    featured: 0,
    isNew: 0,
    soldStatus: 0,
    features: '',
    upgrades: '',
    conditionDetails: ''
  });

  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState('');

  useEffect(() => {
    if (!localStorage.getItem('admin_auth')) {
      navigate('/sharijah/login');
      return;
    }

    if (isEdit) {
      fetch(`/backend/api/cars.php?id=${id}`)
        .then(res => res.json())
        .then(data => {
          if (data && !data.error) {
            setFormData({
              ...data,
              images: Array.isArray(data.images) ? data.images : (data.image ? [data.image] : []),
              salePrice: data.salePrice || '',
              seaters: data.seaters || '',
              fuel: data.fuel || 'Gasoline',
              features: data.features || '',
              upgrades: data.upgrades || '',
              conditionDetails: data.conditionDetails || '',
            });
          } else {
            navigate('/sharijah/dashboard');
          }
        });
    }
  }, [id, isEdit, navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (checked ? 1 : 0) : value
    }));
  };

  // Auto-append km to mileage when user leaves the field
  const handleMileageBlur = () => {
    setFormData(prev => {
      let val = prev.mileage.trim().replace(/\s*km$/i, '');
      if (val) return { ...prev, mileage: `${val} km` };
      return prev;
    });
  };

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    setUploading(true);
    setUploadProgress(`Uploading 0 of ${files.length}...`);

    const uploadedUrls = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const formDataObj = new FormData();
      formDataObj.append('image', file);

      try {
        const res = await fetch('/backend/api/upload.php', {
          method: 'POST',
          body: formDataObj
        });
        const data = await res.json();
        if (data.status === 'success') {
          uploadedUrls.push(data.url);
          setUploadProgress(`Uploading ${i + 1} of ${files.length}...`);
        } else {
          alert(`Failed to upload ${file.name}: ${data.message}`);
        }
      } catch (err) {
        alert(`Error uploading ${file.name}`);
      }
    }

    setFormData(prev => {
      const newImages = [...prev.images, ...uploadedUrls];
      return {
        ...prev,
        images: newImages,
        image: newImages[0] || prev.image,
      };
    });

    setUploading(false);
    setUploadProgress('');
    // reset file input
    e.target.value = '';
  };

  const handleRemoveImage = (index) => {
    setFormData(prev => {
      const newImages = prev.images.filter((_, i) => i !== index);
      return {
        ...prev,
        images: newImages,
        image: newImages[0] || '',
      };
    });
  };

  const handleSetMain = (index) => {
    setFormData(prev => {
      const newImages = [...prev.images];
      // Move clicked image to front
      const [selected] = newImages.splice(index, 1);
      newImages.unshift(selected);
      return { ...prev, images: newImages, image: selected };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = isEdit ? `/backend/api/cars.php?id=${id}` : '/backend/api/cars.php';
    const method = isEdit ? 'PUT' : 'POST';

    const payload = {
      ...formData,
      image: formData.images[0] || formData.image,
      seaters: formData.seaters !== '' ? Number(formData.seaters) : null,
    };

    try {
      const res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.status === 'success') {
        navigate('/sharijah/dashboard');
      } else {
        alert(data.message || 'Failed to save car');
      }
    } catch (err) {
      alert('Error saving car');
    }
  };

  return (
    <div className="add-edit-car section">
      <div className="container">
        <div className="section-header">
          <h1 className="section-title">
            {isEdit ? 'Edit' : 'Add New'} <span>Car</span>
          </h1>
          <Link to="/sharijah/dashboard" className="btn btn-outline">Back to Dashboard</Link>
        </div>

        <div className="glass-card form-wrapper">
          <form onSubmit={handleSubmit} className="car-form">
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Car Name</label>
                <input required type="text" name="name" className="form-input" value={formData.name} onChange={handleChange} placeholder="e.g. 2023 Toyota Camry 2.5L V GAS AT"/>
              </div>
              <div className="form-group">
                <label className="form-label">Brand</label>
                <input required type="text" name="brand" className="form-input" value={formData.brand} onChange={handleChange} placeholder="e.g. Toyota"/>
              </div>
              <div className="form-group">
                <label className="form-label">Body Type</label>
                <input required type="text" name="bodyType" className="form-input" value={formData.bodyType} onChange={handleChange} placeholder="e.g. Sedan"/>
              </div>
              <div className="form-group">
                <label className="form-label">Year</label>
                <input required type="number" name="year" className="form-input" value={formData.year} onChange={handleChange} placeholder="e.g. 2023"/>
              </div>
              <div className="form-group">
                <label className="form-label">Price (₱)</label>
                <input required type="number" name="price" className="form-input" value={formData.price} onChange={handleChange} placeholder="Original Price"/>
              </div>
              <div className="form-group">
                <label className="form-label">Sale Price (₱) - Optional</label>
                <input type="number" name="salePrice" className="form-input" value={formData.salePrice} onChange={handleChange} placeholder="Discounted Price"/>
              </div>
              <div className="form-group">
                <label className="form-label">Transmission</label>
                <select name="transmission" className="form-select" value={formData.transmission} onChange={handleChange}>
                  <option value="Automatic">Automatic</option>
                  <option value="Manual">Manual</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Fuel Type</label>
                <select name="fuel" className="form-select" value={formData.fuel} onChange={handleChange}>
                  <option value="Gasoline">Gasoline</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Electric">Electric</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="LPG">LPG</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Mileage</label>
                <input
                  required
                  type="text"
                  name="mileage"
                  className="form-input"
                  value={formData.mileage}
                  onChange={handleChange}
                  onBlur={handleMileageBlur}
                  placeholder="e.g. 12,000"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Seaters - Optional</label>
                <input type="number" name="seaters" className="form-input" value={formData.seaters} onChange={handleChange} placeholder="e.g. 5" min="1" max="20"/>
              </div>

              <div className="form-group full-width">
                <label className="form-label">✨ Features (Bullet points recommended)</label>
                <textarea name="features" className="form-input" value={formData.features} onChange={handleChange} placeholder="• Touchscreen infotainment (Bluetooth, USB)&#10;• Reverse camera + parking sensors&#10;• Leather seats" rows="4"></textarea>
              </div>

              <div className="form-group full-width">
                <label className="form-label">🔍 Condition Details (Bullet points recommended)</label>
                <textarea name="conditionDetails" className="form-input" value={formData.conditionDetails} onChange={handleChange} placeholder="• Clean title&#10;• Well maintained&#10;• Runs and drives good" rows="4"></textarea>
              </div>

              <div className="form-group full-width">
                <label className="form-label">🔧 Upgrades / Extras (Bullet points recommended)</label>
                <textarea name="upgrades" className="form-input" value={formData.upgrades} onChange={handleChange} placeholder="• Black mags (aftermarket)&#10;• Yellow fog lights&#10;• Roof rack / cargo basket" rows="4"></textarea>
              </div>

              {/* Multi-Image Upload */}
              <div className="form-group full-width">
                <label className="form-label">Car Photos (Select Multiple)</label>
                <div className="image-upload-wrapper">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="form-input"
                    disabled={uploading}
                    id="car-images-input"
                  />
                  {uploading && <span className="upload-status">⏳ {uploadProgress}</span>}
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 6 }}>
                  You can select multiple photos at once. The first photo is the main thumbnail. Click "Set as Main" to reorder.
                </p>

                {/* Image Preview Gallery */}
                {formData.images.length > 0 && (
                  <div className="multi-image-preview">
                    {formData.images.map((url, i) => (
                      <div key={i} className={`multi-image-item ${i === 0 ? 'multi-image-item--main' : ''}`}>
                        <img src={url} alt={`Photo ${i + 1}`} />
                        {i === 0 && <span className="multi-image-main-badge">Main</span>}
                        <div className="multi-image-actions">
                          {i !== 0 && (
                            <button type="button" className="multi-image-btn" onClick={() => handleSetMain(i)}>
                              ★ Set Main
                            </button>
                          )}
                          <button type="button" className="multi-image-btn multi-image-btn--remove" onClick={() => handleRemoveImage(i)}>
                            ✕ Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="form-checkboxes full-width">
                <label className="checkbox-label">
                  <input type="checkbox" name="featured" checked={formData.featured === 1} onChange={handleChange} />
                  Featured Car
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" name="isNew" checked={formData.isNew === 1} onChange={handleChange} />
                  New Arrival
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" name="soldStatus" checked={formData.soldStatus === 1} onChange={handleChange} />
                  Mark as Sold
                </label>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={uploading}>
                {uploading ? 'Please wait...' : 'Save Car'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddEditCar;
