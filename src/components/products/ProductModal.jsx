import { useState, useEffect, useRef } from 'react';
import { X, Plus, Trash2, Upload } from 'lucide-react';

export default function ProductModal({ isOpen, onClose, onSave, product }) {
    const fileInputRef = useRef(null);
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        price: '',
        stock: '',
        status: 'Active',
        image: '',
        description: '',
        benefits: [],
        dosage: [],
        composition: []
    });

    useEffect(() => {
        if (product) {
            setFormData({
                ...product,
                benefits: product.benefits || [],
                dosage: product.dosage || [],
                composition: product.composition || [],
                image: product.image || ''
            });
        } else {
            setFormData({
                name: '',
                category: '',
                price: '',
                stock: '',
                status: 'Active',
                image: '',
                description: '',
                benefits: [],
                dosage: [],
                composition: []
            });
        }
    }, [product, isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, image: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const triggerFileInput = () => {
        fileInputRef.current.click();
    };

    // Dynamic List Handlers (Benefits, Dosage)
    const handleListChange = (field, index, value) => {
        const newList = [...formData[field]];
        newList[index] = value;
        setFormData(prev => ({ ...prev, [field]: newList }));
    };

    const addListItem = (field) => {
        setFormData(prev => ({ ...prev, [field]: [...prev[field], ''] }));
    };

    const removeListItem = (field, index) => {
        const newList = formData[field].filter((_, i) => i !== index);
        setFormData(prev => ({ ...prev, [field]: newList }));
    };

    // Composition Handlers
    const handleCompositionChange = (index, key, value) => {
        const newComposition = [...formData.composition];
        newComposition[index] = { ...newComposition[index], [key]: value };
        setFormData(prev => ({ ...prev, composition: newComposition }));
    };

    const addCompositionItem = () => {
        setFormData(prev => ({ ...prev, composition: [...prev.composition, { component: '', percentage: '' }] }));
    };

    const removeCompositionItem = (index) => {
        const newComposition = formData.composition.filter((_, i) => i !== index);
        setFormData(prev => ({ ...prev, composition: newComposition }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ ...formData, id: product?.id || Date.now() });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto py-10">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl mx-4 my-auto">
                <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white rounded-t-lg z-10">
                    <h2 className="text-xl font-bold text-gray-800">
                        {product ? 'Edit Product' : 'Add New Product'}
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-8">
                    {/* Basic Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-gray-700 border-b pb-2">Basic Info</h3>

                            {/* Image Preview & Input */}
                            <div className="flex gap-4 items-start">
                                <div className="w-24 h-24 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center overflow-hidden flex-shrink-0 relative group">
                                    {formData.image ? (
                                        <>
                                            <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                                            <button
                                                type="button"
                                                onClick={() => setFormData(prev => ({ ...prev, image: '' }))}
                                                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                                title="Remove Image"
                                            >
                                                <X size={12} />
                                            </button>
                                        </>
                                    ) : (
                                        <span className="text-gray-400 text-xs text-center px-2">No Image</span>
                                    )}
                                </div>
                                <div className="flex-1 space-y-3">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Image Source</label>
                                        <div className="flex gap-2">
                                            <input
                                                type="file"
                                                ref={fileInputRef}
                                                onChange={handleImageUpload}
                                                accept="image/*"
                                                className="hidden"
                                            />
                                            <button
                                                type="button"
                                                onClick={triggerFileInput}
                                                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition border border-gray-300 text-sm font-medium"
                                            >
                                                <Upload size={16} />
                                                Upload Image
                                            </button>
                                        </div>
                                    </div>

                                    <div className="relative">
                                        <div className="absolute inset-0 flex items-center">
                                            <div className="w-full border-t border-gray-300"></div>
                                        </div>
                                        <div className="relative flex justify-center text-xs">
                                            <span className="px-2 bg-white text-gray-500">Or via URL</span>
                                        </div>
                                    </div>

                                    <input
                                        type="text"
                                        name="image"
                                        value={formData.image}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                        placeholder="https://example.com/image.jpg"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="e.g. Mei-K"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="">Select Category</option>
                                    <option value="Disinfectants">Disinfectants</option>
                                    <option value="Bottles">Bottles</option>
                                    <option value="Accessories">Accessories</option>
                                    <option value="Filters">Filters</option>
                                    <option value="Dispensers">Dispensers</option>
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        required
                                        min="0"
                                        step="0.01"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="0.00"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                                    <input
                                        type="number"
                                        name="stock"
                                        value={formData.stock}
                                        onChange={handleChange}
                                        required
                                        min="0"
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="0"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                <div className="flex gap-4">
                                    <label className="flex items-center">
                                        <input
                                            type="radio"
                                            name="status"
                                            value="Active"
                                            checked={formData.status === 'Active'}
                                            onChange={handleChange}
                                            className="mr-2 text-blue-600 focus:ring-blue-500"
                                        />
                                        Active
                                    </label>
                                    <label className="flex items-center">
                                        <input
                                            type="radio"
                                            name="status"
                                            value="Inactive"
                                            checked={formData.status === 'Inactive'}
                                            onChange={handleChange}
                                            className="mr-2 text-blue-600 focus:ring-blue-500"
                                        />
                                        Inactive
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-gray-700 border-b pb-2">Description</h3>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Product Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows={12}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Enter detailed product description..."
                                />
                            </div>
                        </div>
                    </div>

                    {/* Benefits */}
                    <div>
                        <div className="flex justify-between items-center border-b pb-2 mb-4">
                            <h3 className="text-lg font-semibold text-gray-700">Benefits</h3>
                            <button type="button" onClick={() => addListItem('benefits')} className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-sm font-medium">
                                <Plus size={16} /> Add Benefit
                            </button>
                        </div>
                        <div className="space-y-3">
                            {formData.benefits.map((benefit, index) => (
                                <div key={index} className="flex gap-2">
                                    <input
                                        type="text"
                                        value={benefit}
                                        onChange={(e) => handleListChange('benefits', index, e.target.value)}
                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Enter benefit..."
                                    />
                                    <button type="button" onClick={() => removeListItem('benefits', index)} className="text-red-500 hover:text-red-700 p-2">
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            ))}
                            {formData.benefits.length === 0 && <p className="text-gray-500 text-sm italic">No benefits added yet.</p>}
                        </div>
                    </div>

                    {/* Dosage */}
                    <div>
                        <div className="flex justify-between items-center border-b pb-2 mb-4">
                            <h3 className="text-lg font-semibold text-gray-700">Dosage</h3>
                            <button type="button" onClick={() => addListItem('dosage')} className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-sm font-medium">
                                <Plus size={16} /> Add Dosage
                            </button>
                        </div>
                        <div className="space-y-3">
                            {formData.dosage.map((item, index) => (
                                <div key={index} className="flex gap-2">
                                    <input
                                        type="text"
                                        value={item}
                                        onChange={(e) => handleListChange('dosage', index, e.target.value)}
                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Enter dosage instruction..."
                                    />
                                    <button type="button" onClick={() => removeListItem('dosage', index)} className="text-red-500 hover:text-red-700 p-2">
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            ))}
                            {formData.dosage.length === 0 && <p className="text-gray-500 text-sm italic">No dosage instructions added yet.</p>}
                        </div>
                    </div>

                    {/* Composition */}
                    <div>
                        <div className="flex justify-between items-center border-b pb-2 mb-4">
                            <h3 className="text-lg font-semibold text-gray-700">Composition</h3>
                            <button type="button" onClick={addCompositionItem} className="text-blue-600 hover:text-blue-800 flex items-center gap-1 text-sm font-medium">
                                <Plus size={16} /> Add Component
                            </button>
                        </div>
                        <div className="space-y-3">
                            {formData.composition.map((item, index) => (
                                <div key={index} className="flex gap-2">
                                    <input
                                        type="text"
                                        value={item.component}
                                        onChange={(e) => handleCompositionChange(index, 'component', e.target.value)}
                                        className="flex-[2] px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Component Name"
                                    />
                                    <input
                                        type="text"
                                        value={item.percentage}
                                        onChange={(e) => handleCompositionChange(index, 'percentage', e.target.value)}
                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Percentage (e.g. 15%)"
                                    />
                                    <button type="button" onClick={() => removeCompositionItem(index)} className="text-red-500 hover:text-red-700 p-2">
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            ))}
                            {formData.composition.length === 0 && <p className="text-gray-500 text-sm italic">No composition details added yet.</p>}
                        </div>
                    </div>

                    <div className="pt-6 border-t flex justify-end gap-3 sticky bottom-0 bg-white pb-0">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                        >
                            Save Product
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
