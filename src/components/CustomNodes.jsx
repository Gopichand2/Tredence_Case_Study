import React from 'react';
import { Handle, Position } from '@xyflow/react';

const nodeStyle = {
  padding: '10px 15px',
  borderRadius: '8px',
  background: '#fff',
  border: '2px solid #333',
  minWidth: '150px',
  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  fontSize: '14px',
};

const titleStyle = {
  fontWeight: 'bold',
  marginBottom: '4px',
  borderBottom: '1px solid #eee',
  paddingBottom: '4px',
};

const contentStyle = {
  color: '#555',
  fontSize: '12px',
};

export const StartNode = ({ data }) => (
  <div style={{ ...nodeStyle, borderColor: '#4CAF50' }}>
    <Handle type="source" position={Position.Bottom} />
    <div style={titleStyle}>{data.title || 'Start Workflow'}</div>
    <div style={contentStyle}>Entry Point</div>
  </div>
);

export const TaskNode = ({ data }) => (
  <div style={{ ...nodeStyle, borderColor: '#2196F3' }}>
    <Handle type="target" position={Position.Top} />
    <Handle type="source" position={Position.Bottom} />
    <div style={titleStyle}>{data.title || 'New Task'}</div>
    <div style={contentStyle}>Assignee: {data.assignee || 'Unassigned'}</div>
  </div>
);

export const ApprovalNode = ({ data }) => (
  <div style={{ ...nodeStyle, borderColor: '#FF9800' }}>
    <Handle type="target" position={Position.Top} />
    <Handle type="source" position={Position.Bottom} />
    <div style={titleStyle}>{data.title || 'Approval Step'}</div>
    <div style={contentStyle}>Role: {data.approverRole || 'Manager'}</div>
  </div>
);

export const AutomatedNode = ({ data }) => (
  <div style={{ ...nodeStyle, borderColor: '#9C27B0' }}>
    <Handle type="target" position={Position.Top} />
    <Handle type="source" position={Position.Bottom} />
    <div style={titleStyle}>{data.title || 'Automated Action'}</div>
    <div style={contentStyle}>Action: {data.actionId || 'None'}</div>
  </div>
);

export const EndNode = ({ data }) => (
  <div style={{ ...nodeStyle, borderColor: '#F44336' }}>
    <Handle type="target" position={Position.Top} />
    <div style={titleStyle}>{data.title || 'End Workflow'}</div>
    <div style={contentStyle}>{data.endMessage || 'Completion'}</div>
  </div>
);

export const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};
