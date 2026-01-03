import { useEffect, useRef, useMemo, useState } from 'react';
import { useStore } from '../store';

export const useFieldSync = (nodeId, data, fields) => {
  const { updateNodeField } = useStore();
  const isInitialMount = useRef(true);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const initialFieldState = useMemo(() => {
    const initialState = {};
    fields.forEach(field => {
      const dataKey = field.dataKey || field.name;
      initialState[field.name] = data?.[dataKey] ?? field.defaultValue ?? '';
    });
    return initialState;
  }, []);

  const [fieldValues, setFieldValues] = useState(initialFieldState);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      fields.forEach(field => {
        const dataKey = field.dataKey || field.name;
        const stateValue = fieldValues[field.name];
        if (stateValue !== undefined && data?.[dataKey] === undefined) {
          updateNodeField(nodeId, dataKey, stateValue);
        }
      });
      return;
    }

    fields.forEach(field => {
      const dataKey = field.dataKey || field.name;
      const stateValue = fieldValues[field.name];
      if (stateValue !== undefined && stateValue !== data?.[dataKey]) {
        updateNodeField(nodeId, dataKey, stateValue);
      }
    });
  }, [fieldValues, nodeId, fields, updateNodeField]);

  const handleFieldChange = (fieldName, value) => {
    setFieldValues(prev => ({ ...prev, [fieldName]: value }));
  };

  return { fieldValues, handleFieldChange };
};


