import { X, Download } from 'lucide-react';

export default function DownloadDetailsModal({ isOpen, onClose, downloadItem }) {
    if (!isOpen || !downloadItem) return null;

    const handleDownload = (variant) => {
        // Create a temporary link to trigger download
        const link = document.createElement('a');
        link.href = variant.image;
        link.download = `${downloadItem.name}-${variant.language}.jpg`; // Suggest a filename
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto py-10">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl mx-4 my-auto">
                <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white rounded-t-lg z-10">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">{downloadItem.name}</h2>
                        <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full mt-1 inline-block">
                            {downloadItem.category}
                        </span>
                    </div>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <X size={24} />
                    </button>
                </div>

                <div className="p-6 bg-gray-50 min-h-[400px]">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">Available Versions</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {downloadItem.variants && downloadItem.variants.length > 0 ? (
                            downloadItem.variants.map((variant, index) => (
                                <div key={index} className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                                    <div className="aspect-video bg-gray-100 relative group">
                                        <img
                                            src={variant.image}
                                            alt={`${downloadItem.name} - ${variant.language}`}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-200" />
                                    </div>

                                    <div className="p-4 flex items-center justify-between mt-auto">
                                        <span className="font-medium text-gray-700">{variant.language}</span>
                                        <button
                                            onClick={() => handleDownload(variant)}
                                            className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors shadow-sm"
                                        >
                                            <Download size={16} />
                                            Download
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-12 text-gray-500">
                                No variants available for this resource.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
