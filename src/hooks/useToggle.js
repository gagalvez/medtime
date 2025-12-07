// src/hooks/useToggle.js
// Aplicando SRP - Hook reutilizable para valores booleanos toggleables

import { useState, useCallback } from 'react';

/**
 * Hook personalizado para manejar valores booleanos con toggle
 * @param {boolean} initialValue - Valor inicial (default: false)
 * @returns {[boolean, function, function, function]} - [value, toggle, setTrue, setFalse]
 */
export function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  // Toggle: cambiar entre true y false
  const toggle = useCallback(() => {
    setValue(v => !v);
  }, []);

  // Establecer en true
  const setTrue = useCallback(() => {
    setValue(true);
  }, []);

  // Establecer en false
  const setFalse = useCallback(() => {
    setValue(false);
  }, []);

  return [value, toggle, setTrue, setFalse];
}
