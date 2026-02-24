
import React from 'react';
import { SecurityConfig } from './types';
import SecurityLock from './SecurityLock';

const InventoryLock: React.FC<{ onUnlockSuccess: () => void, securityConfig?: SecurityConfig }> = ({ onUnlockSuccess, securityConfig }) => {
    return (
        <SecurityLock
            title="المخازن مقفلة"
            storageKey="inventoryPassword"
            onUnlockSuccess={onUnlockSuccess}
            securityConfig={securityConfig}
        />
    );
};

export default InventoryLock;
