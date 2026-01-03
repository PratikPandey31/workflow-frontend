// store.js

import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  MarkerType,
} from 'reactflow';
import { create } from "zustand";

export const useStore = create((set, get) => ({
    nodes: [],
    edges: [],
    nodeIDs: {}, // Initialize nodeIDs object
    getNodeID: (type) => {
        const newIDs = {...(get().nodeIDs || {})};
        if (newIDs[type] === undefined) {
            newIDs[type] = 0;
        }
        newIDs[type] += 1;
        set({nodeIDs: newIDs});
        return `${type}-${newIDs[type]}`;
    },
    addNode: (node) => {
        set({
            nodes: [...get().nodes, node]
        });
    },
    onNodesChange: (changes) => {
      set({
        nodes: applyNodeChanges(changes, get().nodes),
      });
    },
    onEdgesChange: (changes) => {
      set({
        edges: applyEdgeChanges(changes, get().edges),
      });
    },
    onConnect: (connection) => {
      set({
        edges: addEdge({...connection, type: 'smoothstep', animated: true, markerEnd: {type: MarkerType.Arrow, height: '20px', width: '20px'}}, get().edges),
      });
    },
    updateNodeField: (nodeId, fieldName, fieldValue) => {
      set({
        nodes: get().nodes.map((node) => {
          if (node.id === nodeId) {
            // Create new node object to trigger React re-render
            return {
              ...node,
              data: { ...node.data, [fieldName]: fieldValue }
            };
          }
          return node;
        }),
      });
    },
    updateNodeDimensions: (nodeId, width, height) => {
      set({
        nodes: get().nodes.map((node) => {
          if (node.id === nodeId) {
            // Create new node object to trigger React re-render
            return {
              ...node,
              width,
              height
            };
          }
          return node;
        }),
      });
    },
    clearAll: () => {
      set({
        nodes: [],
        edges: [],
        nodeIDs: {},
      });
    },
  }));
