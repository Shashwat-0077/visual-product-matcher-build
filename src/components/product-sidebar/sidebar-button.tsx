'use client';
import { Button } from '@/components/ui/button';
import { useSidebar } from '@/components/ui/sidebar';
import React from 'react';

const SidebarButton = () => {
    const { toggleSidebar } = useSidebar();

    return <Button onClick={() => toggleSidebar()}>Open Sidebar</Button>;
};

export default SidebarButton;
