// conditionNode.js
// Condition node - branches logic based on conditional evaluation

import { Position } from 'reactflow';
import { ConditionIcon } from '../icons/NodeIcons';
import { BaseNode } from './BaseNode';

export const ConditionNode = ({ id, data, selected }) => {
  // Generate default name from node ID (e.g., "condition-1" -> "condition_1")
  const defaultName = id.includes('-') ? id.replace(/-(\d+)$/, '_$1') : `${id}_0`;

  const config = {
    title: 'Condition',
    icon: ConditionIcon,
    description: 'Branch logic based on conditional evaluation',
    inputHandles: [
      {
        id: 'input',
        label: 'input',
        position: Position.Left
      }
    ],
    outputHandles: [
      {
        id: 'true',
        label: 'true',
        position: Position.Right,
        style: { top: '30%' }
      },
      {
        id: 'false',
        label: 'false',
        position: Position.Right,
        style: { top: '70%' }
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
        name: 'condition',
        dataKey: 'condition',
        type: 'text',
        label: 'Condition',
        defaultValue: data?.condition || '',
        placeholder: 'e.g., value > 10'
      },
      {
        name: 'operator',
        dataKey: 'operator',
        type: 'select',
        label: 'Operator',
        defaultValue: data?.operator || 'equals',
        options: [
          { value: 'equals', label: 'Equals' },
          { value: 'greater', label: 'Greater Than' },
          { value: 'less', label: 'Less Than' },
          { value: 'contains', label: 'Contains' },
          { value: 'exists', label: 'Exists' }
        ]
      }
    ],
    width: 330,
    height: 210
  };

  return <BaseNode id={id} data={data} config={config} selected={selected} />;
};

