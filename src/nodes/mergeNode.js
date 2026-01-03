// mergeNode.js
// Merge node - merges multiple inputs into a single output

import { Position } from 'reactflow';
import { MergeIcon } from '../icons/NodeIcons';
import { BaseNode } from './BaseNode';

export const MergeNode = ({ id, data, selected }) => {
  // Generate default name from node ID (e.g., "merge-1" -> "merge_1")
  const defaultName = id.includes('-') ? id.replace(/-(\d+)$/, '_$1') : `${id}_0`;

  const config = {
    title: 'Merge',
    icon: MergeIcon,
    description: 'Merge multiple inputs into a single output',
    inputHandles: [
      {
        id: 'input1',
        label: 'input1',
        position: Position.Left,
        style: { top: '25%' }
      },
      {
        id: 'input2',
        label: 'input2',
        position: Position.Left,
        style: { top: '50%' }
      },
      {
        id: 'input3',
        label: 'input3',
        position: Position.Left,
        style: { top: '75%' }
      }
    ],
    outputHandles: [
      {
        id: 'merged',
        label: 'merged',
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
        name: 'mergeStrategy',
        dataKey: 'mergeStrategy',
        type: 'select',
        label: 'Merge Strategy',
        defaultValue: data?.mergeStrategy || 'concat',
        options: [
          { value: 'concat', label: 'Concatenate' },
          { value: 'merge', label: 'Merge Objects' },
          { value: 'array', label: 'Create Array' },
          { value: 'custom', label: 'Custom' }
        ]
      },
      {
        name: 'separator',
        dataKey: 'separator',
        type: 'text',
        label: 'Separator',
        defaultValue: data?.separator || ', ',
        placeholder: 'Separator for concatenation'
      }
    ],
    width: 330,
    height: 240
  };

  return <BaseNode id={id} data={data} config={config} selected={selected} />;
};

