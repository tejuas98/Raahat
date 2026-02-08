import { observable } from '@legendapp/state';
import { persistObservable } from '@legendapp/state/persist';
import { ObservablePersistMMKV } from '@legendapp/state/persist-plugins/mmkv';

// Risk Levels
export type RiskLevel = 'LOW' | 'MODERATE' | 'HIGH';

export interface UserProfile {
    name: string;
    email: string;
    collegeId: string;
    isLoggedIn: boolean;
    language: 'English' | 'Hindi' | 'Dogri' | 'Marathi';
}

export interface RiskProfile {
    scoreGAD7: number;
    scorePHQ9: number;
    scorePSS: number;
    criticalFlag: boolean;
    level: RiskLevel;
}

export const appState = observable({
    user: {
        name: 'Tejas', // Default/Mock
        email: '',
        collegeId: '',
        isLoggedIn: false,
        language: 'English',
    } as UserProfile,

    risk: {
        scoreGAD7: 0,
        scorePHQ9: 0,
        scorePSS: 0,
        criticalFlag: false,
        level: 'LOW',
    } as RiskProfile, // Default to Low

    settings: {
        theme: 'dark',
    }
});

// Persist state to MMKV
persistObservable(appState, {
    local: 'raahat_state',
    pluginLocal: ObservablePersistMMKV,
});

// Helper to update risk level based on scores
export const updateRiskLevel = () => {
    const risk = appState.risk.get();
    if (risk.criticalFlag || risk.scorePHQ9 > 15) {
        appState.risk.level.set('HIGH');
    } else if (risk.scoreGAD7 > 10 || risk.scorePSS > 20) {
        appState.risk.level.set('MODERATE');
    } else {
        appState.risk.level.set('LOW');
    }
};
