'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarTrigger } from '@/components/ui/sidebar';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/utils';
import { UploadCloud, X } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function UploadSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    const [image, setImage] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState<boolean>(false);
    const [similarity, setSimilarity] = useState<number>(75);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // --- Event Handlers ---

    const handleFileSelect = (files: FileList | null): void => {
        if (files && files[0] && files[0].type.startsWith('image/')) {
            const file = files[0];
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
        // Reset file input value to allow re-uploading the same file
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    // --- Render Logic ---

    const renderDropZone = () => (
        <motion.div
            className={`relative flex flex-col items-center justify-center w-full px-8 py-20 border-2 border-dashed rounded-xl transition-all duration-300
                ${
                    isDragging
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500'
                }`}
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
                className="text-center cursor-pointer"
                animate={isDragging ? { y: -5 } : { y: 0 }}
                transition={{ duration: 0.2 }}
            >
                <motion.div
                    animate={isDragging ? { scale: 1.2, rotate: [0, -10, 10, 0] } : { scale: 1 }}
                    transition={{ duration: 0.3 }}
                >
                    <UploadCloud className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-500 mb-4" />
                </motion.div>
                <p className="font-semibold text-gray-700 dark:text-gray-300">Click to upload or drag & drop</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">PNG, JPG, GIF up to 10MB</p>
            </motion.div>
        </motion.div>
    );

    const renderImagePreview = () => (
        <motion.div
            className="relative group w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
        >
            <motion.div
                className="relative w-full rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800"
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
            >
                {image && (
                    <motion.img
                        src={image}
                        alt="Upload preview"
                        className="w-full h-auto rounded-xl object-contain max-h-[500px]"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.15 }}
                    />
                )}
            </motion.div>
            <motion.button
                onClick={removeImage}
                className="absolute top-3 right-3 w-8 h-8 bg-black/60 rounded-full flex items-center justify-center text-white
                                opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black/50 focus:ring-white"
                aria-label="Remove image"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 0.3, type: 'spring', stiffness: 200 }}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
            >
                <X className="w-5 h-5" />
            </motion.button>
        </motion.div>
    );

    return (
        <Sidebar>
            <SidebarContent>
                <SidebarHeader>Image Scanner</SidebarHeader>
                <SidebarContent className="px-4">
                    <div className="flex flex-col space-y-8">
                        {/* Image Drop Zone Section */}
                        <div className="space-y-2">{image ? renderImagePreview() : renderDropZone()}</div>

                        {/* Similarity Score Slider Section */}
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <label
                                    htmlFor="similarity"
                                    className="text-sm font-medium text-gray-700 dark:text-gray-300"
                                >
                                    Similarity Score
                                </label>
                                <Badge>{similarity}%</Badge>
                            </div>
                            <Slider
                                min={0}
                                max={100}
                                step={1}
                                value={[similarity]}
                                onValueChange={([value]) => {
                                    setSimilarity(value);
                                }}
                            />
                        </div>
                    </div>
                </SidebarContent>
                <SidebarFooter>
                    <Button
                        onClick={() => console.log({ image, similarity })}
                        disabled={!image}
                        size={'lg'}
                    >
                        Scan Image
                    </Button>
                </SidebarFooter>
            </SidebarContent>
        </Sidebar>
    );
}
