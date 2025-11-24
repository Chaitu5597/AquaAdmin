import { useState } from 'react';
import { Plus } from 'lucide-react';
import ProductTable from './ProductTable';
import ProductModal from './ProductModal';
import ProductDetailsModal from './ProductDetailsModal';

export default function Products({ products, setProducts }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [currentProduct, setCurrentProduct] = useState(null);
    const [viewProduct, setViewProduct] = useState(null);

    const handleAdd = () => {
        setCurrentProduct(null);
        setIsModalOpen(true);
    };

    const handleEdit = (product) => {
        setCurrentProduct(product);
        setIsModalOpen(true);
    };

    const handleView = (product) => {
        setViewProduct(product);
        setIsViewModalOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            setProducts(products.filter(p => p.id !== id));
        }
    };

    const handleSave = (product) => {
        if (currentProduct) {
            // Edit existing
            setProducts(products.map(p => p.id === product.id ? product : p));
        } else {
            // Add new
            setProducts([...products, { ...product, id: Date.now() }]);
        }
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Products Management</h1>
                    <p className="text-gray-600 mt-1">Manage your product inventory, prices, and stock.</p>
                </div>
                <button
                    onClick={handleAdd}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition shadow-md"
                >
                    <Plus size={20} />
                    Add Product
                </button>
            </div>

            <ProductTable
                products={products}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onView={handleView}
            />

            <ProductModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                product={currentProduct}
            />

            <ProductDetailsModal
                isOpen={isViewModalOpen}
                onClose={() => setIsViewModalOpen(false)}
                product={viewProduct}
            />
        </div>
    );
}
