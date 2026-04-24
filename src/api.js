export const fetchAutomations = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
        { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
      ]);
    }, 500);
  });
};

export const simulateWorkflow = async (nodes, edges) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Basic topological sort / simulation
      const log = [];
      const startNode = nodes.find(n => n.type === 'start');
      
      if (!startNode) {
        resolve({ success: false, log: ['Error: No Start Node found.'] });
        return;
      }

      log.push(`Started workflow at: ${startNode.data.title || 'Start'}`);
      
      let currentNode = startNode;
      const visited = new Set([currentNode.id]);
      
      while (currentNode) {
        const outgoingEdges = edges.filter(e => e.source === currentNode.id);
        if (outgoingEdges.length === 0) {
          if (currentNode.type !== 'end') {
            log.push(`Warning: Workflow ended abruptly at ${currentNode.data.title || currentNode.id}`);
          } else {
            log.push(`Workflow completed successfully at: ${currentNode.data.title || 'End'}`);
          }
          break;
        }

        const nextEdge = outgoingEdges[0]; // Just taking the first path for simple simulation
        const nextNode = nodes.find(n => n.id === nextEdge.target);

        if (!nextNode) {
          log.push('Error: Broken connection detected.');
          break;
        }

        if (visited.has(nextNode.id)) {
          log.push('Error: Cycle detected in workflow.');
          break;
        }

        visited.add(nextNode.id);
        
        // Execute node logic
        if (nextNode.type === 'task') {
          log.push(`Task assigned to ${nextNode.data.assignee || 'Unassigned'}: ${nextNode.data.title || 'Untitled'}`);
        } else if (nextNode.type === 'approval') {
          log.push(`Pending Approval from ${nextNode.data.approverRole || 'Manager'}: ${nextNode.data.title || 'Untitled'}`);
        } else if (nextNode.type === 'automated') {
          log.push(`System Action Executed: ${nextNode.data.actionId || 'Unknown action'}`);
        }
        
        currentNode = nextNode;
      }

      resolve({ success: true, log });
    }, 1000);
  });
};
