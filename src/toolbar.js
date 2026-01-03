// toolbar.js
// Toolbar with draggable node components - VectorShift inspired design

import { DraggableNode } from './draggableNode';
import { 
  InputIcon, 
  OutputIcon, 
  LLMIcon, 
  TextIcon, 
  ConditionIcon, 
  TransformIcon, 
  FilterIcon, 
  MergeIcon, 
  DelayIcon 
} from './icons/NodeIcons';

// Node configurations with icons and colors
const nodeConfigs = [
  { type: 'customInput', label: 'Input', icon: InputIcon, color: 'emerald' },
  { type: 'llm', label: 'LLM', icon: LLMIcon, color: 'violet' },
  { type: 'customOutput', label: 'Output', icon: OutputIcon, color: 'blue' },
  { type: 'text', label: 'Text', icon: TextIcon, color: 'amber' },
  { type: 'condition', label: 'Condition', icon: ConditionIcon, color: 'rose' },
  { type: 'transform', label: 'Transform', icon: TransformIcon, color: 'cyan' },
  { type: 'filter', label: 'Filter', icon: FilterIcon, color: 'orange' },
  { type: 'merge', label: 'Merge', icon: MergeIcon, color: 'indigo' },
  { type: 'delay', label: 'Delay', icon: DelayIcon, color: 'slate' },
];

export const PipelineToolbar = () => {
  return (
    <div className="bg-white border-b border-gray-100 shadow-sm">
      <div className="px-4 py-3">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-1 h-5 bg-vs-purple-500 rounded-full" />
          <h3 className="text-sm font-semibold text-gray-700 tracking-tight">
            Pipeline Nodes
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {nodeConfigs.map((config) => (
            <DraggableNode 
              key={config.type}
              type={config.type} 
              label={config.label}
              icon={config.icon}
              color={config.color}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
