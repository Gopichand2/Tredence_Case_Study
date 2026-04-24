import React from 'react';

export const Sidebar = () => {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="sidebar">
      <h3>Nodes</h3>
      <div className="dndnode start" onDragStart={(e) => onDragStart(e, 'start')} draggable>
        Start Node
      </div>
      <div className="dndnode task" onDragStart={(e) => onDragStart(e, 'task')} draggable>
        Task Node
      </div>
      <div className="dndnode approval" onDragStart={(e) => onDragStart(e, 'approval')} draggable>
        Approval Node
      </div>
      <div className="dndnode automated" onDragStart={(e) => onDragStart(e, 'automated')} draggable>
        Automated Step
      </div>
      <div className="dndnode end" onDragStart={(e) => onDragStart(e, 'end')} draggable>
        End Node
      </div>
    </aside>
  );
};
