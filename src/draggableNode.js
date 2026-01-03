// draggableNode.js
// Draggable node component for toolbar - VectorShift inspired design

const colorClasses = {
  emerald: 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-300',
  violet: 'bg-violet-50 border-violet-200 text-violet-700 hover:bg-violet-100 hover:border-violet-300',
  blue: 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100 hover:border-blue-300',
  amber: 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100 hover:border-amber-300',
  rose: 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100 hover:border-rose-300',
  cyan: 'bg-cyan-50 border-cyan-200 text-cyan-700 hover:bg-cyan-100 hover:border-cyan-300',
  orange: 'bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100 hover:border-orange-300',
  indigo: 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100 hover:border-indigo-300',
  slate: 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300',
  purple: 'bg-vs-purple-50 border-vs-purple-200 text-vs-purple-700 hover:bg-vs-purple-100 hover:border-vs-purple-300',
};

const iconColorClasses = {
  emerald: 'text-emerald-500',
  violet: 'text-violet-500',
  blue: 'text-blue-500',
  amber: 'text-amber-500',
  rose: 'text-rose-500',
  cyan: 'text-cyan-500',
  orange: 'text-orange-500',
  indigo: 'text-indigo-500',
  slate: 'text-slate-500',
  purple: 'text-vs-purple-500',
};

export const DraggableNode = ({ type, label, icon: Icon, color = 'purple' }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.opacity = '0.7';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  const onDragEnd = (event) => {
    event.target.style.opacity = '1';
  };

  return (
    <div
      className={`
        ${colorClasses[color] || colorClasses.purple}
        cursor-grab active:cursor-grabbing
        px-3 py-2 
        flex items-center gap-2
        rounded-lg border
        transition-all duration-150
        hover:shadow-sm
        active:scale-95
        select-none
      `}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={onDragEnd}
      draggable
    >
      {Icon && (
        <Icon className={`w-4 h-4 ${iconColorClasses[color] || iconColorClasses.purple}`} />
      )}
      <span className="text-xs font-medium">{label}</span>
    </div>
  );
};
