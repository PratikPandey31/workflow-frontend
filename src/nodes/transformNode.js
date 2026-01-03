// transformNode.js
// Transform node - applies data transformation operations

import { Position } from 'reactflow';
import { TransformIcon } from '../icons/NodeIcons';
import { BaseNode } from './BaseNode';

export const TransformNode = ({ id, data, selected }) => {
  // Generate default name from node ID (e.g., "transform-1" -> "transform_1")
  const defaultName = id.includes('-') ? id.replace(/-(\d+)$/, '_$1') : `${id}_0`;

  const config = {
    title: 'Transform',
    icon: TransformIcon,
    description: 'Apply data transformation operations',
    inputHandles: [
      {
        id: 'input',
        label: 'input',
        position: Position.Left
      }
    ],
    outputHandles: [
      {
        id: 'output',
        label: 'output',
        position: Position.Right
      }
    ],
    fields: [
      {
        name: 'nodeName',
        dataKey: 'nodeName',
        type: 'text',
        label: 'Name',
        defaultValue: data?.nodeName || defaultName,
        placeholder: 'Enter node name'
      },
      {
        name: 'operation',
        dataKey: 'operation',
        type: 'select',
        label: 'Operation',
        defaultValue: data?.operation || 'uppercase',
        options: [
          { value: 'uppercase', label: 'Uppercase' },
          { value: 'lowercase', label: 'Lowercase' },
          { value: 'trim', label: 'Trim' },
          { value: 'reverse', label: 'Reverse' },
          { value: 'capitalize', label: 'Capitalize' },
          { value: 'custom', label: 'Custom' }
        ]
      },
      {
        name: 'customFunction',
        dataKey: 'customFunction',
        type: 'textarea',
        label: 'Custom Function',
        defaultValue: data?.customFunction || '',
        placeholder: 'Enter custom transformation function',
        rows: 2
      }
    ],
    width: 330,
    height: 240
  };

  return <BaseNode id={id} data={data} config={config} selected={selected} />;
};

