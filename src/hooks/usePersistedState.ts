import { useEffect, useState } from 'react';
import { readJson, writeJson } from '../utils/storage';
export function usePersistedState<T>(key: string, initial: T) { const [value, setValue] = useState<T>(() => readJson(key, initial)); useEffect(() => { writeJson(key, value); }, [key, value]); return [value, setValue] as const; }

