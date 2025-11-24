import { Package, ShoppingCart, Users, AlertTriangle, TrendingUp, DollarSign, Download, Image as ImageIcon, Layers } from 'lucide-react';

export default function Dashboard({ products = [], downloads = [] }) {
  // Calculate statistics
  const totalProducts = products.length;
  const activeProducts = products.filter(p => p.status === 'Active').length;
  const lowStockProducts = products.filter(p => p.stock < 10);
  const totalStockValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);

  // Downloads Statistics
  const totalDownloads = downloads.length;
  const totalVariants = downloads.reduce((acc, item) => acc + (item.variants?.length || 0), 0);

  // Category Distribution
  const categoryCounts = downloads.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});
  const categories = Object.keys(categoryCounts);
  const totalCategorized = downloads.length || 1; // Avoid division by zero

  // Recent Downloads (Last 4)
  const recentDownloads = [...downloads].reverse().slice(0, 4);

  const stats = [
    {
      title: "Total Products",
      value: totalProducts,
      icon: Package,
      color: "bg-blue-500",
      textColor: "text-blue-600"
    },
    {
      title: "Active Products",
      value: activeProducts,
      icon: TrendingUp,
      color: "bg-green-500",
      textColor: "text-green-600"
    },
    {
      title: "Inventory Value",
      value: `$${totalStockValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: DollarSign,
      color: "bg-purple-500",
      textColor: "text-purple-600"
    },
    {
      title: "Team Members",
      value: "89",
      icon: Users,
      color: "bg-orange-500",
      textColor: "text-orange-600"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard Overview</h1>
        <p className="text-gray-500">Last updated: {new Date().toLocaleDateString()}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg ${stat.color} bg-opacity-10`}>
                <stat.icon className={`w-6 h-6 ${stat.textColor}`} />
              </div>
              <span className={`text-2xl font-bold ${stat.textColor}`}>{stat.value}</span>
            </div>
            <h3 className="text-gray-500 font-medium">{stat.title}</h3>
          </div>
        ))}
      </div>

      {/* Downloads Overview Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Downloads Stats & Categories */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
              <Download size={24} />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Downloads Overview</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-100">
              <p className="text-indigo-600 font-medium mb-1">Total Resources</p>
              <h3 className="text-3xl font-bold text-indigo-900">{totalDownloads}</h3>
            </div>
            <div className="bg-pink-50 rounded-lg p-4 border border-pink-100">
              <p className="text-pink-600 font-medium mb-1">Total Language Variants</p>
              <h3 className="text-3xl font-bold text-pink-900">{totalVariants}</h3>
            </div>
          </div>

          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Category Distribution</h3>
          <div className="space-y-4">
            {categories.map((cat, index) => {
              const count = categoryCounts[cat];
              const percentage = Math.round((count / totalCategorized) * 100);
              const colors = ['bg-blue-500', 'bg-purple-500', 'bg-pink-500', 'bg-orange-500', 'bg-green-500'];
              const color = colors[index % colors.length];

              return (
                <div key={cat}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700">{cat}</span>
                    <span className="text-gray-500">{count} items ({percentage}%)</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                    <div className={`h-2.5 rounded-full ${color}`} style={{ width: `${percentage}%` }}></div>
                  </div>
                </div>
              );
            })}
            {categories.length === 0 && <p className="text-gray-400 text-sm">No categories available.</p>}
          </div>
        </div>

        {/* Recent Downloads Gallery */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-teal-100 rounded-lg text-teal-600">
              <ImageIcon size={24} />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Recent Additions</h2>
          </div>

          <div className="space-y-4">
            {recentDownloads.length > 0 ? (
              recentDownloads.map((item) => (
                <div key={item.id} className="group flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                  <div className="w-16 h-16 bg-gray-100 rounded-md overflow-hidden flex-shrink-0 border border-gray-200">
                    {item.variants?.[0]?.image ? (
                      <img src={item.variants[0].image} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <ImageIcon size={20} />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-medium text-gray-800 truncate group-hover:text-blue-600 transition-colors">{item.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">{item.category}</span>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Layers size={10} /> {item.variants?.length || 0}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-gray-400">
                No recent downloads.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Low Stock Alert Section */}
      {lowStockProducts.length > 0 && (
        <div className="bg-red-50 border border-red-100 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="text-red-500 w-6 h-6" />
            <h2 className="text-xl font-bold text-red-700">Low Stock Alerts</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {lowStockProducts.map(product => (
              <div key={product.id} className="bg-white p-4 rounded-lg border border-red-100 shadow-sm flex justify-between items-center">
                <div>
                  <p className="font-semibold text-gray-800">{product.name}</p>
                  <p className="text-sm text-gray-500">{product.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-red-600 font-bold">{product.stock} left</p>
                  <p className="text-xs text-gray-400">Stock Level</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Activity Placeholder */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800">Recent Activity</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                  <ShoppingCart size={18} className="text-gray-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">New order #102{i} received</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}