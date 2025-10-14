'use client';

import { UploadCloud, X, Image, Sparkles, Scan, AlertCircle, Link2 } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader } from '@/components/ui/sidebar';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { cn } from '@/utils';
import { useFileStore } from '@/store/uploaded-file';
import { useProductStore } from '@/modules/products/store';
import { ALL, IMAGE_SEARCH } from '@/constants';

export function UploadSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    const [image, setImage] = useState<string | null>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState<boolean>(false);
    const [similarity, setSimilarity] = useState<number>(75);
    const [uploadMode, setUploadMode] = useState<'file' | 'url'>('file');
    const [imageUrl, setImageUrl] = useState<string>('');
    const [urlError, setUrlError] = useState<string>('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const setFile = useFileStore((state) => state.setFile);
    const setMinSimilarityScore = useFileStore((state) => state.setMinSimilarityScore);

    const isLoading = useProductStore((state) => state.isLoading);
    const initialized = useProductStore((state) => state.initialized);
    const setDataBy = useProductStore((state) => state.setDataBy);
    const error = useProductStore((state) => state.error);

    const handleFileSelect = (files: FileList | null): void => {
        if (files && files[0] && files[0].type.startsWith('image/')) {
            const file = files[0];
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const onDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    }, []);

    const onDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    }, []);

    const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        handleFileSelect(e.dataTransfer.files);
    }, []);

    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        handleFileSelect(e.target.files);
    };

    const triggerFileSelect = (): void => {
        fileInputRef.current?.click();
    };

    const removeImage = (): void => {
        setImage(null);
        setFile(null);
        setDataBy(ALL);
        setImageFile(null);
        setImageUrl('');
        setUrlError('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleScan = async () => {
        if (!imageFile || isLoading) return;
        setFile(imageFile);
        setMinSimilarityScore(similarity);
        setDataBy(IMAGE_SEARCH);
    };

    const handleUrlLoad = async () => {
        if (!imageUrl.trim()) {
            setUrlError('Please enter a valid URL');
            return;
        }

        setUrlError('');

        try {
            // Fetch the image from URL
            const response = await fetch(imageUrl);
            if (!response.ok) throw new Error('Failed to load image');

            const blob = await response.blob();

            // Check if it's an image
            if (!blob.type.startsWith('image/')) {
                setUrlError('URL does not point to a valid image');
                return;
            }

            // Create a File object from the blob
            const file = new File([blob], 'url-image.jpg', { type: blob.type });
            setImageFile(file);

            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result as string);
            };
            reader.readAsDataURL(blob);
        } catch (err) {
            setUrlError('Failed to load image from URL. Please check the URL and try again.');
            console.error('URL load failed:', err);
        }
    };

    // --- Render Logic ---

    const renderDropZone = () => (
        <motion.div
            className={cn(
                'relative flex flex-col items-center justify-center w-full px-6 py-16 border-2 border-dashed rounded-2xl transition-all duration-300 cursor-pointer group',
                isDragging
                    ? 'border-black dark:border-white bg-black/5 dark:bg-white/5 shadow-2xl'
                    : 'border-gray-300 dark:border-gray-700 hover:border-gray-900 dark:hover:border-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900/50',
            )}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onClick={triggerFileSelect}
            animate={isDragging ? { scale: 1.02 } : { scale: 1 }}
            transition={{ duration: 0.2 }}
        >
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={onFileChange}
            />
            <motion.div
                className="text-center"
                animate={isDragging ? { y: -8 } : { y: 0 }}
                transition={{ duration: 0.2 }}
            >
                <motion.div
                    className="relative mb-6"
                    animate={isDragging ? { scale: 1.15, rotate: [0, -8, 8, 0] } : { scale: 1 }}
                    transition={{ duration: 0.4 }}
                >
                    <div className="relative">
                        <UploadCloud className="w-20 h-20 mx-auto text-gray-900 dark:text-gray-100" />
                        <motion.div
                            className="absolute -top-1 -right-1"
                            animate={{
                                scale: isDragging ? [1, 1.2, 1] : 1,
                                rotate: isDragging ? [0, 180, 360] : 0,
                            }}
                            transition={{ duration: 0.6, repeat: isDragging ? Infinity : 0 }}
                        >
                            <Sparkles className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                        </motion.div>
                    </div>
                </motion.div>
                <p className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Drop your image here</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">or click to browse</p>
                <div className="flex items-center justify-center gap-2 text-xs text-gray-500 dark:text-gray-500">
                    <Image className="w-4 h-4" />
                    <span>PNG, JPG, GIF up to 10MB</span>
                </div>
            </motion.div>

            {/* Animated border effect on hover */}
            <motion.div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: isDragging ? 1 : 0 }}
                transition={{ duration: 0.3 }}
            >
                <div className="absolute inset-0 rounded-2xl bg-black/5 dark:bg-white/5 blur-xl" />
            </motion.div>
        </motion.div>
    );

    const renderImagePreview = () => (
        <motion.div
            className="relative group w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
        >
            <motion.div
                className="relative w-full rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-900 shadow-2xl border border-gray-200 dark:border-gray-800"
                initial={{ scale: 0.95 }}
                animate={{ scale: isLoading ? 0.95 : 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
            >
                {image && (
                    <>
                        <motion.img
                            src={image}
                            alt="Upload preview"
                            className="w-full h-auto rounded-2xl object-contain max-h-[400px]"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                            }}
                            transition={{ duration: 0.4 }}
                        />
                        {/* Gradient overlay on hover */}
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            initial={{ opacity: 0 }}
                        />

                        {/* Twinkling stars animation during scanning */}
                        <AnimatePresence>
                            {isLoading && (
                                <div className="absolute inset-0 pointer-events-none">
                                    {[...Array(12)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            className="absolute"
                                            style={{
                                                left: `${Math.random() * 100}%`,
                                                top: `${Math.random() * 100}%`,
                                            }}
                                            initial={{ opacity: 0, scale: 0 }}
                                            animate={{
                                                opacity: [0, 1, 0],
                                                scale: [0, 1, 0],
                                            }}
                                            transition={{
                                                duration: 2,
                                                repeat: Infinity,
                                                delay: i * 0.15,
                                                ease: 'easeInOut',
                                            }}
                                        >
                                            <svg
                                                width="20"
                                                height="22"
                                                viewBox="0 0 1474 1648"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="text-black dark:text-white"
                                            >
                                                <path
                                                    d="M0.5 868.727C233 868.727 759 1024.58 759 1648C759 1024.58 1254.33 868.727 1473.5 868.727C1254.33 868.727 759 694.982 759 0C759 694.982 233 868.727 0.5 868.727Z"
                                                    fill="currentColor"
                                                    stroke="currentColor"
                                                />
                                            </svg>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </AnimatePresence>
                    </>
                )}
            </motion.div>

            {/* Remove button */}
            <motion.button
                onClick={removeImage}
                className="absolute top-4 right-4 w-10 h-10 bg-black dark:bg-white rounded-full flex items-center justify-center text-white dark:text-black
                    opacity-0 group-hover:opacity-100 transition-all duration-300 hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black dark:focus:ring-white"
                aria-label="Remove image"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.4, delay: 0.3, type: 'spring', stiffness: 200 }}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
            >
                <X className="w-5 h-5" />
            </motion.button>

            {/* Image info badge */}
            <motion.div
                className="absolute bottom-4 left-4 px-3 py-1.5 bg-black/80 dark:bg-white/80 backdrop-blur-sm rounded-full flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 0, y: 0 }}
                whileHover={{ opacity: 1 }}
            >
                <Image className="w-4 h-4 text-white dark:text-black" />
                <span className="text-xs text-white dark:text-black font-medium">Ready to scan</span>
            </motion.div>
        </motion.div>
    );

    return (
        <Sidebar {...props}>
            <SidebarContent>
                <SidebarHeader className="border-b border-gray-200 dark:border-gray-800 pb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-black dark:bg-white flex items-center justify-center shadow-lg">
                            <Scan className="w-5 h-5 text-white dark:text-black" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">VPM</h2>
                            <p className="text-xs text-gray-500 dark:text-gray-400">AI-powered analysis</p>
                        </div>
                    </div>
                </SidebarHeader>

                <SidebarContent className="px-6 py-6">
                    <div className="flex flex-col space-y-8">
                        {/* Upload Mode Toggle */}
                        <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-900 rounded-xl">
                            <button
                                onClick={() => setUploadMode('file')}
                                className={cn(
                                    'flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300',
                                    uploadMode === 'file'
                                        ? 'bg-black dark:bg-white text-white dark:text-black shadow-lg'
                                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100',
                                )}
                            >
                                <div className="flex items-center justify-center gap-2">
                                    <UploadCloud className="w-4 h-4" />
                                    Upload File
                                </div>
                            </button>
                            <button
                                onClick={() => setUploadMode('url')}
                                className={cn(
                                    'flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300',
                                    uploadMode === 'url'
                                        ? 'bg-black dark:bg-white text-white dark:text-black shadow-lg'
                                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100',
                                )}
                            >
                                <div className="flex items-center justify-center gap-2">
                                    <Link2 className="w-4 h-4" />
                                    Image URL
                                </div>
                            </button>
                        </div>

                        {/* Image Upload Section */}
                        <div className="space-y-3">
                            <AnimatePresence mode="wait">
                                {image ? (
                                    renderImagePreview()
                                ) : uploadMode === 'file' ? (
                                    renderDropZone()
                                ) : (
                                    <motion.div
                                        key="url-input"
                                        className="space-y-3"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="space-y-2">
                                            <label
                                                htmlFor="image-url"
                                                className="text-sm font-medium text-gray-900 dark:text-gray-100"
                                            >
                                                Enter Image URL
                                            </label>
                                            <div className="flex gap-2">
                                                <Input
                                                    id="image-url"
                                                    type="url"
                                                    placeholder="https://example.com/image.jpg"
                                                    value={imageUrl}
                                                    onChange={(e) => {
                                                        setImageUrl(e.target.value);
                                                        setUrlError('');
                                                    }}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter') {
                                                            handleUrlLoad();
                                                        }
                                                    }}
                                                    className="flex-1 px-4 py-2.5 border-2 border-gray-300 dark:border-gray-700 rounded-xl focus:border-black dark:focus:border-white transition-colors"
                                                />
                                                <Button
                                                    onClick={handleUrlLoad}
                                                    disabled={!imageUrl.trim()}
                                                    className="px-6 bg-black dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-200 text-white dark:text-black font-medium shadow-lg disabled:opacity-50"
                                                >
                                                    Load
                                                </Button>
                                            </div>
                                            {urlError && (
                                                <motion.p
                                                    className="text-sm text-red-600 dark:text-red-400"
                                                    initial={{ opacity: 0, y: -5 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                >
                                                    {urlError}
                                                </motion.p>
                                            )}
                                        </div>
                                        <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800">
                                            <div className="flex items-start gap-3">
                                                <Link2 className="w-5 h-5 text-gray-600 dark:text-gray-400 flex-shrink-0 mt-0.5" />
                                                <div className="text-xs text-gray-600 dark:text-gray-400">
                                                    <p className="font-medium mb-1">Paste a direct image URL</p>
                                                    <p>
                                                        The URL should end with .jpg, .png, .gif or similar image format
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Similarity Score Slider Section */}
                        <motion.div
                            className="space-y-4 p-5 rounded-2xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="flex justify-between items-center">
                                <div className="space-y-1">
                                    <label
                                        htmlFor="similarity"
                                        className="text-sm font-semibold text-gray-900 dark:text-gray-100"
                                    >
                                        Similarity Threshold
                                    </label>
                                    <p className="text-xs text-gray-600 dark:text-gray-400">
                                        Adjust detection sensitivity
                                    </p>
                                </div>
                                <Badge className="bg-black dark:bg-white text-white dark:text-black border-none px-3 py-1 text-sm font-bold shadow-lg">
                                    {similarity}%
                                </Badge>
                            </div>
                            <Slider
                                min={0}
                                max={100}
                                step={1}
                                value={[similarity]}
                                onValueChange={([value]) => {
                                    setSimilarity(value);
                                }}
                                className="cursor-pointer"
                            />
                            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-500 pt-1">
                                <span>Less strict</span>
                                <span>More strict</span>
                            </div>
                        </motion.div>

                        {/* Error message */}
                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    className="flex items-start gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                >
                                    <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-red-900 dark:text-red-200">
                                            {error || 'An error occurred during scanning'}
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </SidebarContent>

                <SidebarFooter className="p-6 border-t border-gray-200 dark:border-gray-800">
                    <Button
                        onClick={handleScan}
                        disabled={!image || isLoading}
                        size="lg"
                        className="w-full bg-black dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-200 text-white dark:text-black font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
                    >
                        {!initialized ? (
                            <motion.div className="flex items-center gap-2">
                                <Scan className="w-5 h-5" />
                                Scan Image
                            </motion.div>
                        ) : isLoading ? (
                            <motion.div
                                className="flex items-center gap-2"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                >
                                    <Scan className="w-5 h-5" />
                                </motion.div>
                                Scanning...
                            </motion.div>
                        ) : (
                            <motion.div className="flex items-center gap-2">
                                <Scan className="w-5 h-5" />
                                Scan Image
                            </motion.div>
                        )}
                    </Button>
                </SidebarFooter>
            </SidebarContent>
        </Sidebar>
    );
}
