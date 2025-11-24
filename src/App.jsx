import { useState } from "react";
import SignIn from "./components/auth/SignIn";
import Layout from "./components/layout/Layout";
import Dashboard from "./components/layout/Dashboard";
import Products from "./components/products/Products";
import Downloads from "./components/downloads/Downloads";

// Mock Data
const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: 'Mei-K',
    category: 'Disinfectants',
    price: 45.00,
    stock: 500,
    status: 'Active',
    description: "Mei-K is a cutting-edge potassium-based solution formulated using advanced Microbe Assisted Micron-Sized Particles (MAMSP) technology. This innovative product addresses potassium deficiency in shrimp, a critical factor for their growth and productivity. Potassium deficiency can lead to irregular moulting and hindered development. Mei-K is enriched with Vitamin D3, B-complex vitamins, and fulvic acid compounds, ensuring optimal growth and health for aquatic animals.",
    benefits: [
      "Enhanced Nutrient Absorption: Micron-sized potassium particles maximize bioavailability for better nutrient uptake.",
      "Broad-spectrum pathogen control.",
      "Optimized Moulting Process: Improves and facilitates smooth moulting in aquatic species.",
      "Rejuvenation & Health: Boosts vitality and overall well-being of shrimp and aquatic animals.",
      "Accelerated Growth: Fortified vitamins promote faster and healthier growth rates.",
      "Strong Exoskeleton Development: Supports robust exoskeleton formation.",
      "Stress Reduction: Reduces stress levels, improving resilience and productivity."
    ],
    dosage: [
      "Pond Application: Dilute 500 ml of Mei-K in water and distribute evenly across the pond every two weeks.",
      "Feed Application: Mix 5 ml of Mei-K per kg of feed for regular use.",
      "Mei-K is suitable for both feed and water applications."
    ],
    composition: [
      { component: "Micron-Sized Potassium Particles", percentage: "15%" },
      { component: "Vitamin D3 & B-Complex", percentage: "20%" },
      { component: "Fulvic Acid Compounds", percentage: "20%" },
    ],
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
  },
  { id: 2, name: 'AquaPure 500ml', category: 'Bottles', price: 1.50, stock: 1200, status: 'Active', description: '', benefits: [], dosage: [], composition: [], image: "https://images.unsplash.com/photo-1602143407151-01114192003f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
  { id: 3, name: 'Water Dispenser Pro', category: 'Dispensers', price: 150.00, stock: 15, status: 'Active', description: '', benefits: [], dosage: [], composition: [], image: "https://images.unsplash.com/photo-1550505095-81378a5952c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
  { id: 4, name: 'Replacement Filter A1', category: 'Filters', price: 25.00, stock: 45, status: 'Inactive', description: '', benefits: [], dosage: [], composition: [], image: "https://images.unsplash.com/photo-1585837575652-267c041d77d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
  { id: 5, name: 'Glass Carafe', category: 'Accessories', price: 18.00, stock: 100, status: 'Active', description: '', benefits: [], dosage: [], composition: [], image: "https://images.unsplash.com/photo-1581546103311-2549094d7e49?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" },
];

const INITIAL_DOWNLOADS = [
  {
    id: 1,
    name: "Aqua Green",
    category: "Brochures",
    variants: [
      { language: "English", image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400" },
      { language: "Telugu", image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400" },
      { language: "Hindi", image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400" }
    ]
  },
  {
    id: 2,
    name: "Vikrant",
    category: "Brochures",
    variants: [
      { language: "English", image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400" },
      { language: "Hindi", image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400" }
    ]
  },
  {
    id: 4,
    name: "Aqua Green Info",
    category: "Leaflets",
    variants: [
      { language: "English", image: "https://images.unsplash.com/photo-1560264280-88b68371db39?w=400" }
    ]
  },
  {
    id: 7,
    name: "Aqua Green Quick Start",
    category: "Pamphlets",
    variants: [
      { language: "English", image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400" },
      { language: "Telugu", image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400" }
    ]
  },
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [downloads, setDownloads] = useState(INITIAL_DOWNLOADS);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setCurrentPage('dashboard');
  };

  if (!isLoggedIn) {
    return <SignIn onLogin={handleLogin} />;
  }

  const getPageTitle = () => {
    switch (currentPage) {
      case 'products': return 'Products';
      case 'downloads': return 'Download Center';
      case 'team': return 'Team Management';
      case 'reports': return 'Reports';
      case 'settings': return 'Settings';
      default: return 'Dashboard';
    }
  };

  return (
    <Layout
      title={getPageTitle()}
      user={user}
      onLogout={handleLogout}
      currentPage={currentPage}
      onNavigate={setCurrentPage}
    >
      {currentPage === 'dashboard' && <Dashboard products={products} downloads={downloads} />}
      {currentPage === 'products' && <Products products={products} setProducts={setProducts} />}
      {currentPage === 'downloads' && <Downloads downloads={downloads} setDownloads={setDownloads} />}
      {currentPage === 'team' && <div className="text-center text-gray-500 mt-10">Team Management Module (Coming Soon)</div>}
      {currentPage === 'reports' && <div className="text-center text-gray-500 mt-10">Reports Module (Coming Soon)</div>}
      {currentPage === 'settings' && <div className="text-center text-gray-500 mt-10">Settings Module (Coming Soon)</div>}
    </Layout>
  );
}