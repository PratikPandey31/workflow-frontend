// delayNode.js
// Delay node - adds timing delay to pipeline execution

import { Position } from 'reactflow';
import { DelayIcon } from '../icons/NodeIcons';
import { BaseNode } from './BaseNode';

export const DelayNode = ({ id, data, selected }) => {
  // Generate default name from node ID (e.g., "delay-1" -> "delay_1")
  const defaultName = id.includes('-') ? id.replace(/-(\d+)$/, '_$1') : `${id}_0`;

  const config = {
    title: 'Delay',
    icon: DelayIcon,
    description: 'Add timing delay to pipeline execution',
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
        name: 'duration',
        dataKey: 'duration',
        type: 'number',
        label: 'Duration (ms)',
        defaultValue: data?.duration || 1000,
        placeholder: 'Delay in milliseconds',
        min: 0,
        step: 100
      },
      {
        name: 'unit',
        dataKey: 'unit',
        type: 'select',
        label: 'Time Unit',
        defaultValue: data?.unit || 'milliseconds',
        options: [
          { value: 'milliseconds', label: 'Milliseconds' },
          { value: 'seconds', label: 'Seconds' },
          { value: 'minutes', label: 'Minutes' }
        ]
      },
      {
        name: 'randomize',
        dataKey: 'randomize',
        type: 'checkbox',
        label: 'Randomize Delay',
        defaultValue: data?.randomize || false
      },
      {
        name: 'variance',
        dataKey: 'variance',
        type: 'number',
        label: 'Variance (%)',
        defaultValue: data?.variance || 0,
        placeholder: 'Percentage variance',
        min: 0,
        max: 100,
        step: 5
      }
    ],
    width: 330,
    height: 300
  };

  return <BaseNode id={id} data={data} config={config} selected={selected} />;
};

