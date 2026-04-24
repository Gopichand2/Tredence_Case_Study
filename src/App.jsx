import React from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import { WorkflowProvider } from './context/WorkflowContext';
import { Sidebar } from './components/Sidebar';
import { WorkflowCanvas } from './components/WorkflowCanvas';
import { NodeForm } from './components/NodeForm';
import { Sandbox } from './components/Sandbox';
import './index.css';

function App() {
  return (
    <WorkflowProvider>
      <div className="app-layout">
        <header className="header">
          <h1>HR Workflow Designer</h1>
        </header>
        <div className="main-content">
          <ReactFlowProvider>
            <div className="left-panel">
              <Sidebar />
              <Sandbox />
            </div>
            <WorkflowCanvas />
          </ReactFlowProvider>
          <div className="right-panel">
            <NodeForm />
          </div>
        </div>
      </div>
    </WorkflowProvider>
  );
}

export default App;
