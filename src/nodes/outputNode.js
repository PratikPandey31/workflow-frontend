// outputNode.js
// Output node - receives data from the pipeline

import { Position } from 'reactflow';
import { OutputIcon } from '../icons/NodeIcons';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data, selected }) => {
  // Generate default name from node ID
  const defaultName = id.replace('customOutput-', 'output_');

  const config = {
    title: 'Output',
    icon: OutputIcon,
    description: 'Receive and output data from your workflow',
    inputHandles: [
      {
        id: 'value',
        label: 'value',
        position: Position.Left
      }
    ],
    outputHandles: [],
    fields: [
      {
        name: 'outputName',
        dataKey: 'outputName', 
        type: 'text',
        label: 'Name',
        defaultValue: defaultName,
        placeholder: 'Enter output name'
      },
      {
        name: 'outputType',
        dataKey: 'outputType',
        type: 'select',
        label: 'Type',
        defaultValue: data?.outputType || 'Text',
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'Image', label: 'Image' }
        ]
      }
    ],
    width: 300,
    height: 150
  };

  return <BaseNode id={id} data={data} config={config} selected={selected} />;
};
