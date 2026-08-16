import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import { resetService } from '../services/caseService';
import { scenarios } from '../services/scenarioController';
afterEach(() => { cleanup(); localStorage.clear(); resetService(); scenarios.reset(); });

