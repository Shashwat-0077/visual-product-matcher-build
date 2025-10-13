import { SidebarProvider } from '@/components/ui/sidebar';
import { UploadSidebar } from '@/components/product-sidebar';
import React from 'react';
import SidebarButton from '@/components/product-sidebar/sidebar-button';

const ProductPage = () => {
    return (
        <SidebarProvider
            defaultOpen={true}
            style={{
                // @ts-ignore
                '--sidebar-width': '25rem',
                '--sidebar-width-mobile': '20rem',
            }}
        >
            <UploadSidebar />
            <SidebarButton />

            <div
                style={{
                    width: '100%',
                    height: '100px',
                    background: 'red',
                    border: '10px solid black',
                }}
            ></div>
        </SidebarProvider>
    );
};

export default ProductPage;
