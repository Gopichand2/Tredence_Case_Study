import React, { useState } from 'react';
import { useWorkflow } from '../context/WorkflowContext';
import { simulateWorkflow } from '../api';

export const Sandbox = () => {
  const { nodes, edges } = useWorkflow();
  const [log, setLog] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  const handleSimulate = async () => {
    setIsRunning(true);
    setLog(['Starting simulation...']);
    const result = await simulateWorkflow(nodes, edges);
    setLog(result.log);
    setIsRunning(false);
  };

  return (
    <div className="sandbox">
      <h3>Sandbox Validation</h3>
      <button onClick={handleSimulate} disabled={isRunning || nodes.length === 0}>
        {isRunning ? 'Running...' : 'Run Simulation'}
      </button>
      <div className="log-output">
        {log.map((entry, idx) => (
          <div key={idx} className={`log-entry ${entry.startsWith('Error') ? 'error' : entry.startsWith('Warning') ? 'warning' : ''}`}>
            {entry}
          </div>
        ))}
      </div>
    </div>
  );
};
