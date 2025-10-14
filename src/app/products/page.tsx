'use client';

import React, { useEffect } from 'react';
import { Search, Filter, Grid, List, AlertCircle } from 'lucide-react';

import { SidebarProvider } from '@/components/ui/sidebar';
import { UploadSidebar } from '@/components/product-sidebar';
import SidebarButton from '@/components/product-sidebar/sidebar-button';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product-card';
import { useProductStore } from '@/modules/products/store';
import { useProductQuery } from '@/modules/products/api/client';
import { useFileStore } from '@/store/uploaded-file';
import { ALL } from '@/constants';

const ProductPage: React.FC = () => {
    const { viewMode, setViewMode, dataBy } = useProductStore();
    const file = useFileStore((state) => state.file);
    const setLoading = useProductStore((state) => state.setIsLoading);
    const setInitialized = useProductStore((state) => state.setInitialized);
    const setError = useProductStore((state) => state.setError);
    const similarity = useFileStore((state) => state.minSimilarityScore);

    const {
        data: products,
        isLoading,
        error,
    } = useProductQuery(
        dataBy === ALL
            ? { mode: dataBy, enabled: true }
            : { mode: dataBy, photo: file, minSimilarityScore: similarity / 100 },
    );

    console.log({
        products,
    });

    useEffect(() => {
        setInitialized(true);
    }, [products, setInitialized]);

    useEffect(() => {
        setLoading(isLoading);
    }, [isLoading, setLoading]);

    useEffect(() => {
        setError(error ? (error as Error).message : null);
    }, [error, setError]);

    return (
        <SidebarProvider
            defaultOpen={true}
            style={{
                // @ts-expect-error CSS Variables
                '--sidebar-width': '25rem',
                '--sidebar-width-mobile': '20rem',
            }}
        >
            <UploadSidebar />

            <div className="flex flex-col w-full h-screen bg-gray-50 dark:bg-gray-900">
                {/* Header Section */}
                <div className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
                    <div className="px-6 py-5">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Products</h1>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                    Discover and manage your product catalog
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button
                                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                                    size="icon"
                                    className="h-9 w-9"
                                    onClick={() => setViewMode('grid')}
                                >
                                    <Grid className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant={viewMode === 'list' ? 'default' : 'outline'}
                                    size="icon"
                                    className="h-9 w-9"
                                    onClick={() => setViewMode('list')}
                                >
                                    <List className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>

                        {/* Search and Filters Bar */}
                        <div className="flex items-center gap-3">
                            <div className="relative flex-1 max-w-md">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <Input
                                    placeholder="Search products by name, SKU, or category..."
                                    className="pl-10 h-10 bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800"
                                />
                            </div>

                            <div className="flex items-center gap-2">
                                <SidebarButton />
                                <Button
                                    variant="outline"
                                    className="h-10"
                                >
                                    <Filter className="h-4 w-4 mr-2" />
                                    Filters
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-6">
                    {/* Loading State */}
                    {isLoading && (
                        <div className="flex items-center justify-center h-full">
                            <div className="text-center">
                                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-black dark:border-gray-700 dark:border-t-black"></div>
                                <p className="mt-4 text-gray-600 dark:text-gray-400">Loading products...</p>
                            </div>
                        </div>
                    )}

                    {/* Error State */}
                    {error && !isLoading && (
                        <div className="flex items-center justify-center h-full">
                            <div className="text-center max-w-md">
                                <div className="flex justify-center mb-4">
                                    <AlertCircle className="h-12 w-12 text-red-500" />
                                </div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                    Failed to load products
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-4">
                                    {error?.message || 'An error occurred while fetching products. Please try again.'}
                                </p>
                                <Button
                                    onClick={() => window.location.reload()}
                                    className="bg-blue-600 hover:bg-blue-700 text-white"
                                >
                                    Retry
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* Empty State */}
                    {!isLoading && !error && (!products || products.length === 0) && (
                        <div className="flex items-center justify-center h-full">
                            <div className="text-center">
                                <p className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                    No products found
                                </p>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Upload a new image, or change filters
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Products Grid/List */}
                    {!isLoading && !error && products && products.length > 0 && (
                        <div
                            className={
                                viewMode === 'grid'
                                    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                                    : 'flex flex-col gap-4'
                            }
                        >
                            {products.map((product) => (
                                <ProductCard
                                    key={product.pid}
                                    item={product}
                                    viewMode={viewMode}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </SidebarProvider>
    );
};

export default ProductPage;
