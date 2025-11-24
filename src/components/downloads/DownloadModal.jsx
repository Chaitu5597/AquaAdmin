import { useState, useEffect, useRef } from 'react';
import { X, Upload, Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

export default function DownloadModal({ isOpen, onClose, onSave, downloadItem }) {
    const fileInputRef = useRef(null);
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        variants: []
    });

    // State for new variant input
    const [newVariant, setNewVariant] = useState({ language: '', image: '' });
    const [isAddingVariant, setIsAddingVariant] = useState(false);
    const [expandedVariant, setExpandedVariant] = useState(null);

    useEffect(() => {
        if (downloadItem) {
            setFormData({
                ...downloadItem,
                variants: downloadItem.variants || []
            });
        } else {
            setFormData({
                name: '',
                category: '',
                variants: []
            });
        }
        setNewVariant({ language: '', image: '' });
        setIsAddingVariant(false);
    }, [downloadItem, isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleVariantImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setNewVariant(prev => ({ ...prev, image: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const addVariant = () => {
        if (!newVariant.language || !newVariant.image) {
            alert("Please provide both a language and an image.");
            return;
        }
        setFormData(prev => ({
            ...prev,
            variants: [...prev.variants, { ...newVariant, id: Date.now() }]
        }));
        setNewVariant({ language: '', image: '' });
        setIsAddingVariant(false);
    };

    const removeVariant = (index) => {
        setFormData(prev => ({
            ...prev,
            variants: prev.variants.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.variants.length === 0) {
            alert("Please add at least one language variant.");
            return;
        }
        onSave({
            ...formData,
            id: downloadItem?.id || Date.now()
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto py-10">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 my-auto">
                <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white rounded-t-lg z-10">
                    <h2 className="text-xl font-bold text-gray-800">
                        {downloadItem ? 'Edit Resource' : 'Add New Resource'}
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="e.g. Product Catalog"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                            <input
                                type="text"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="e.g. Brochures"
                            />
                        </div>
                    </div>

                    {/* Variants Section */}
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <label className="block text-sm font-medium text-gray-700">Language Versions</label>
                            <button
                                type="button"
                                onClick={() => setIsAddingVariant(true)}
                                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
                            >
                                <Plus size={16} /> Add Version
                            </button>
                        </div>

                        {/* Add New Variant Form */}
                        {isAddingVariant && (
                            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4 animate-fadeIn">
                                <div className="flex justify-between items-start mb-4">
                                    <h4 className="text-sm font-semibold text-gray-700">New Version</h4>
                                    <button onClick={() => setIsAddingVariant(false)} className="text-gray-400 hover:text-gray-600">
                                        <X size={16} />
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 mb-1">Language</label>
                                        <input
                                            type="text"
                                            value={newVariant.language}
                                            onChange={(e) => setNewVariant(prev => ({ ...prev, language: e.target.value }))}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                                            placeholder="e.g. English"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 mb-1">Image</label>
                                        <div className="flex gap-4 items-center">
                                            <div className="w-16 h-16 bg-white border border-gray-300 rounded-md flex items-center justify-center overflow-hidden">
                                                {newVariant.image ? (
                                                    <img src={newVariant.image} alt="Preview" className="w-full h-full object-cover" />
                                                ) : (
                                                    <span className="text-gray-300 text-xs">No Img</span>
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <input
                                                    type="file"
                                                    ref={fileInputRef}
                                                    onChange={handleVariantImageUpload}
                                                    accept="image/*"
                                                    className="hidden"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => fileInputRef.current.click()}
                                                    className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50 flex items-center justify-center gap-2"
                                                >
                                                    <Upload size={14} /> Upload Image
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={addVariant}
                                        className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium"
                                    >
                                        Add Version
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Variants List */}
                        <div className="space-y-2">
                            {formData.variants.length > 0 ? (
                                formData.variants.map((variant, index) => (
                                    <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                                        <div
                                            className="flex items-center justify-between p-3 bg-white cursor-pointer hover:bg-gray-50"
                                            onClick={() => setExpandedVariant(expandedVariant === index ? null : index)}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-gray-100 rounded-md overflow-hidden border border-gray-200">
                                                    {variant.image && <img src={variant.image} alt={variant.language} className="w-full h-full object-cover" />}
                                                </div>
                                                <span className="font-medium text-gray-700">{variant.language}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={(e) => { e.stopPropagation(); removeVariant(index); }}
                                                    className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                                {expandedVariant === index ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
                                            </div>
                                        </div>

                                        {expandedVariant === index && (
                                            <div className="p-4 bg-gray-50 border-t border-gray-200">
                                                <div className="flex justify-center">
                                                    <img src={variant.image} alt={variant.language} className="max-h-48 rounded-md shadow-sm" />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200 text-gray-500 text-sm">
                                    No language versions added yet.
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="pt-6 border-t flex justify-end gap-3">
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
                            Save Resource
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
