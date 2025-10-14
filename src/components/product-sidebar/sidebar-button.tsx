'use client';
import React from 'react';

import { Button } from '@/components/ui/button';
import { useSidebar } from '@/components/ui/sidebar';

const SidebarButton = () => {
    const { toggleSidebar, open } = useSidebar();

    return <Button onClick={() => toggleSidebar()}>{open ? 'Close' : 'Open'} Upload</Button>;
};

export default SidebarButton;
