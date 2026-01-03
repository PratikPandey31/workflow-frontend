// llmNode.js
// LLM node - processes data through language model

import { Position } from 'reactflow';
import { LLMIcon } from '../icons/NodeIcons';
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data, selected }) => {
  // Generate default name from node ID (e.g., "llm-1" -> "llm_1")
  const defaultName = id.includes('-') ? id.replace(/-(\d+)$/, '_$1') : `${id}_0`;

  const config = {
    title: 'LLM',
    icon: LLMIcon,
    description: 'Process data through a language model',
    inputHandles: [
      {
        id: 'system',
        label: 'system',
        position: Position.Left,
        style: { top: '33%' }
      },
      {
        id: 'prompt',
        label: 'prompt',
        position: Position.Left,
        style: { top: '67%' }
      }
    ],
    outputHandles: [
      {
        id: 'response',
        label: 'response',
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
        name: 'system',
        dataKey: 'system',
        type: 'textarea',
        label: 'System (Instructions)',
        defaultValue: data?.system || '',
        placeholder: 'Answer the Question based on Context.',
        rows: 3
      },
      {
        name: 'prompt',
        dataKey: 'prompt',
        type: 'textarea',
        label: 'Prompt',
        defaultValue: data?.prompt || '',
        placeholder: 'Type "{{" to utilize variables E.g., Question: {{input_0.text}}',
        rows: 4
      },
      {
        name: 'model',
        dataKey: 'model',
        type: 'text',
        label: 'Model',
        defaultValue: data?.model || 'gpt-4',
        placeholder: 'Model name'
      }
    ],
    width: 375,
    height: 420
  };

  return <BaseNode id={id} data={data} config={config} selected={selected} />;
};
