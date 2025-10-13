'use client';
import React from 'react';

import { Button } from '@/components/ui/button';
import { useSidebar } from '@/components/ui/sidebar';

const SidebarButton = () => {
    const { toggleSidebar } = useSidebar();

    return <Button onClick={() => toggleSidebar()}>Open Sidebar</Button>;
};

export default SidebarButton;
