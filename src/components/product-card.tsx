import React from 'react';
import { Button } from '@/components/ui/button';
import { ViewMode } from '@/stores/product-view';

interface Product {
    pid: string;
    name: string;
    price: string;
    description: string;
    imageUrl: string;
    category: string;
}

interface ProductCardProps {
    item: Product;
    viewMode: ViewMode;
}

export const ProductCard: React.FC<ProductCardProps> = ({ item, viewMode }) => {
    if (viewMode === 'list') {
        return (
            <div className="bg-white dark:bg-gray-950 rounded-xl border border-gray-200 dark:border-gray-800 p-4 hover:shadow-lg transition-all duration-300 flex items-center gap-4">
                <div className="w-24 h-24 bg-gray-100 dark:bg-gray-900 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                    <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{item.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 line-clamp-2">{item.description}</p>
                    <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-gray-900 dark:text-white">${item.price}</span>
                        <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400 rounded-md">
                            {item.category}
                        </span>
                    </div>
                </div>
                <Button
                    size="sm"
                    className="self-center"
                >
                    Buy
                </Button>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-gray-950 rounded-xl border border-gray-200 dark:border-gray-800 p-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col h-full">
            <div className="aspect-square bg-gray-100 dark:bg-gray-900 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover"
                />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1 line-clamp-2">{item.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 line-clamp-2 flex-grow">{item.description}</p>
            <div className="flex flex-col mb-4">
                <span className="text-lg font-bold text-gray-900 dark:text-white">${item.price}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">{item.category}</span>
            </div>
            <Button
                size="sm"
                className="w-full mt-auto"
            >
                Buy
            </Button>
        </div>
    );
};
