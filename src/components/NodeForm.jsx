import React, { useEffect, useState } from 'react';
import { useWorkflow } from '../context/WorkflowContext';
import { fetchAutomations } from '../api';

export const NodeForm = () => {
  const { selectedNode, updateNodeData } = useWorkflow();
  const [automations, setAutomations] = useState([]);

  useEffect(() => {
    if (selectedNode?.type === 'automated') {
      fetchAutomations().then(setAutomations);
    }
  }, [selectedNode?.type]);

  if (!selectedNode) {
    return <div className="node-form empty">Select a node to edit its properties.</div>;
  }

  const { id, type, data } = selectedNode;

  const handleChange = (e) => {
    updateNodeData(id, { [e.target.name]: e.target.value });
  };

  const handleCheckbox = (e) => {
    updateNodeData(id, { [e.target.name]: e.target.checked });
  };

  return (
    <div className="node-form">
      <h3>Edit {type.charAt(0).toUpperCase() + type.slice(1)} Node</h3>
      
      <div className="form-group">
        <label>Title</label>
        <input name="title" value={data.title || ''} onChange={handleChange} placeholder="Node Title" />
      </div>

      {type === 'task' && (
        <>
          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={data.description || ''} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Assignee</label>
            <input name="assignee" value={data.assignee || ''} onChange={handleChange} placeholder="e.g. John Doe" />
          </div>
          <div className="form-group">
            <label>Due Date</label>
            <input type="date" name="dueDate" value={data.dueDate || ''} onChange={handleChange} />
          </div>
        </>
      )}

      {type === 'approval' && (
        <>
          <div className="form-group">
            <label>Approver Role</label>
            <select name="approverRole" value={data.approverRole || 'Manager'} onChange={handleChange}>
              <option value="Manager">Manager</option>
              <option value="HRBP">HRBP</option>
              <option value="Director">Director</option>
            </select>
          </div>
          <div className="form-group">
            <label>Auto-approve Threshold (Days)</label>
            <input type="number" name="threshold" value={data.threshold || 0} onChange={handleChange} />
          </div>
        </>
      )}

      {type === 'automated' && (
        <div className="form-group">
          <label>Action</label>
          <select name="actionId" value={data.actionId || ''} onChange={handleChange}>
            <option value="">Select an action...</option>
            {automations.map(act => (
              <option key={act.id} value={act.id}>{act.label}</option>
            ))}
          </select>
        </div>
      )}

      {type === 'end' && (
        <>
          <div className="form-group">
            <label>End Message</label>
            <input name="endMessage" value={data.endMessage || ''} onChange={handleChange} />
          </div>
          <div className="form-group row">
            <label>Generate Summary?</label>
            <input type="checkbox" name="summary" checked={data.summary || false} onChange={handleCheckbox} />
          </div>
        </>
      )}
    </div>
  );
};
