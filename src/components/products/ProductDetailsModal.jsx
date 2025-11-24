import { X, Package, DollarSign, Activity, Layers, FileText, CheckCircle, List } from 'lucide-react';

export default function ProductDetailsModal({ isOpen, onClose, product }) {
    if (!isOpen || !product) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto py-10">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl mx-4 my-auto relative">
                {/* Header */}
                <div className="flex justify-between items-start p-6 border-b bg-gray-50 rounded-t-lg">
                    <div className="flex gap-6">
                        <div className="w-32 h-32 bg-white rounded-lg border border-gray-200 p-1 shadow-sm flex-shrink-0">
                            {product.image ? (
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-md" />
                            ) : (
                                <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">
                                    <Package size={32} />
                                </div>
                            )}
                        </div>
                        <div>
                            <div className="flex items-center gap-3">
                                <h2 className="text-2xl font-bold text-gray-800">{product.name}</h2>
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${product.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                    }`}>
                                    {product.status}
                                </span>
                            </div>
                            <p className="text-gray-500 mt-1 flex items-center gap-2">
                                <Package size={16} /> {product.category}
                            </p>
                        </div>
                    </div>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 p-1 hover:bg-gray-200 rounded-full transition">
                        <X size={24} />
                    </button>
                </div>

                <div className="p-8 space-y-8">
                    {/* Overview Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                            <div className="flex items-center gap-3 mb-1">
                                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                                    <DollarSign size={20} />
                                </div>
                                <span className="text-sm text-gray-500 font-medium">Price</span>
                            </div>
                            <p className="text-2xl font-bold text-gray-800">${parseFloat(product.price).toFixed(2)}</p>
                        </div>

                        <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
                            <div className="flex items-center gap-3 mb-1">
                                <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                                    <Layers size={20} />
                                </div>
                                <span className="text-sm text-gray-500 font-medium">Stock</span>
                            </div>
                            <p className="text-2xl font-bold text-gray-800">{product.stock} <span className="text-sm font-normal text-gray-500">units</span></p>
                        </div>

                        <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
                            <div className="flex items-center gap-3 mb-1">
                                <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                                    <Activity size={20} />
                                </div>
                                <span className="text-sm text-gray-500 font-medium">Total Value</span>
                            </div>
                            <p className="text-2xl font-bold text-gray-800">${(product.price * product.stock).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                        </div>
                    </div>

                    {/* Description */}
                    {product.description && (
                        <div>
                            <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                                <FileText size={20} className="text-blue-600" /> Description
                            </h3>
                            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 text-gray-700 leading-relaxed whitespace-pre-wrap">
                                {product.description}
                            </div>
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Benefits */}
                        {product.benefits && product.benefits.length > 0 && (
                            <div>
                                <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                                    <CheckCircle size={20} className="text-green-600" /> Benefits
                                </h3>
                                <ul className="space-y-2">
                                    {product.benefits.map((benefit, index) => (
                                        <li key={index} className="flex items-start gap-2 text-gray-700">
                                            <span className="mt-1.5 w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0"></span>
                                            <span>{benefit}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Dosage */}
                        {product.dosage && product.dosage.length > 0 && (
                            <div>
                                <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                                    <List size={20} className="text-blue-600" /> Dosage
                                </h3>
                                <ul className="space-y-2">
                                    {product.dosage.map((item, index) => (
                                        <li key={index} className="flex items-start gap-2 text-gray-700">
                                            <span className="mt-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0"></span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Composition */}
                    {product.composition && product.composition.length > 0 && (
                        <div>
                            <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                                <Layers size={20} className="text-purple-600" /> Composition
                            </h3>
                            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50 text-gray-600 text-sm uppercase">
                                        <tr>
                                            <th className="py-3 px-4">Component</th>
                                            <th className="py-3 px-4 text-right">Percentage</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {product.composition.map((item, index) => (
                                            <tr key={index} className="hover:bg-gray-50">
                                                <td className="py-3 px-4 text-gray-800 font-medium">{item.component}</td>
                                                <td className="py-3 px-4 text-right text-gray-600">{item.percentage}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>

                <div className="p-6 border-t bg-gray-50 rounded-b-lg flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 bg-white border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 font-medium shadow-sm"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
