// inputNode.js
// Input node - allows data to enter the pipeline

import { Position } from 'reactflow';
import { InputIcon } from '../icons/NodeIcons';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data, selected }) => {
  // Generate default name from node ID
  const defaultName = id.replace('customInput-', 'input_');

  const config = {
    title: 'Input',
    icon: InputIcon,
    description: 'Pass data of different types into your workflow',
    inputHandles: [],
    outputHandles: [
      {
        id: 'value',
        label: 'text',
        position: Position.Right
      }
    ],
    fields: [
      {
        name: 'inputName',
        dataKey: 'inputName', // Maps to existing data structure
        type: 'text',
        label: 'Name',
        defaultValue: defaultName,
        placeholder: 'Enter input name'
      },
      {
        name: 'inputType',
        dataKey: 'inputType',
        type: 'select',
        label: 'Type',
        defaultValue: data?.inputType || 'Text',
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'File', label: 'File' }
        ]
      }
    ],
    width: 300,
    height: 150
  };

  return <BaseNode id={id} data={data} config={config} selected={selected} />;
};
