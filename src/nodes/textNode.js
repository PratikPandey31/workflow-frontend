// textNode.js
// Text node - provides text content with template variables
// Note: Phase 3 will enhance this with auto-resize and dynamic handles

import { Position } from 'reactflow';
import { TextIcon } from '../icons/NodeIcons';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data, selected }) => {
  // Generate default name from node ID (e.g., "text-1" -> "text_1")
  const defaultName = id.includes('-') ? id.replace(/-(\d+)$/, '_$1') : `${id}_0`;

  const config = {
    title: 'Text',
    icon: TextIcon,
    description: 'Add text content with template variables',
    inputHandles: [],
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
        name: 'text',
        dataKey: 'text', // Maps to existing data structure
        type: 'textarea',
        label: 'Text',
        defaultValue: data?.text || '',
        placeholder: 'Enter text with {{variables}}',
        rows: 3
      }
    ],
    width: 300,
    height: 570
  };

  return <BaseNode id={id} data={data} config={config} selected={selected} />;
};
