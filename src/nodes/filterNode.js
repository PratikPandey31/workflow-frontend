// filterNode.js
// Filter node - filters data based on criteria

import { Position } from 'reactflow';
import { FilterIcon } from '../icons/NodeIcons';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data, selected }) => {
  // Generate default name from node ID (e.g., "filter-1" -> "filter_1")
  const defaultName = id.includes('-') ? id.replace(/-(\d+)$/, '_$1') : `${id}_0`;

  const config = {
    title: 'Filter',
    icon: FilterIcon,
    description: 'Filter data based on specified criteria',
    inputHandles: [
      {
        id: 'input',
        label: 'input',
        position: Position.Left
      }
    ],
    outputHandles: [
      {
        id: 'filtered',
        label: 'filtered',
        position: Position.Right
      },
      {
        id: 'rejected',
        label: 'rejected',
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
        name: 'criteria',
        dataKey: 'criteria',
        type: 'text',
        label: 'Filter Criteria',
        defaultValue: data?.criteria || '',
        placeholder: 'e.g., length > 5'
      },
      {
        name: 'filterType',
        dataKey: 'filterType',
        type: 'select',
        label: 'Filter Type',
        defaultValue: data?.filterType || 'include',
        options: [
          { value: 'include', label: 'Include Matching' },
          { value: 'exclude', label: 'Exclude Matching' }
        ]
      },
      {
        name: 'caseSensitive',
        dataKey: 'caseSensitive',
        type: 'checkbox',
        label: 'Case Sensitive',
        defaultValue: data?.caseSensitive || false
      }
    ],
    width: 330,
    height: 270
  };

  return <BaseNode id={id} data={data} config={config} selected={selected} />;
};

