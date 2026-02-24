import React from 'react';
import { SecurityConfig } from './types';
import SecurityLock from './SecurityLock';

const DataManagementLock: React.FC<{ onUnlockSuccess: () => void, securityConfig?: SecurityConfig }> = ({ onUnlockSuccess, securityConfig }) => {
    return (
        <SecurityLock
            title="إدارة البيانات مقفلة"
            storageKey="dataManagementPassword"
            onUnlockSuccess={onUnlockSuccess}
            securityConfig={securityConfig}
        />
    );
};

export default DataManagementLock;
