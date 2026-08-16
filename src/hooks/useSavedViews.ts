import { useReducer } from 'react';
import type { SavedView } from '../domain/view';
import { savedViewReducer } from '../state/savedViewReducer';
import { readJson, writeJson } from '../utils/storage';
import { useEffect } from 'react';
const KEY = 'minerva.savedViews';
export function useSavedViews() { const [views, dispatch] = useReducer(savedViewReducer, undefined, () => readJson<SavedView[]>(KEY, [])); useEffect(() => writeJson(KEY, views), [views]); return { views, dispatch }; }

