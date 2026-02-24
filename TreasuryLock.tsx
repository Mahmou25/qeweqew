import React from 'react';
import { SecurityConfig } from './types';
import SecurityLock from './SecurityLock';

const TreasuryLock: React.FC<{ onUnlockSuccess: () => void, securityConfig?: SecurityConfig }> = ({ onUnlockSuccess, securityConfig }) => {
    return (
        <SecurityLock
            title="الخزنة مقفلة"
            storageKey="treasuryPassword"
            onUnlockSuccess={onUnlockSuccess}
            securityConfig={securityConfig}
        />
    );
};

export default TreasuryLock;
