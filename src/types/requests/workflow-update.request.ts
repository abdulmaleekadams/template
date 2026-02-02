export interface WorkflowUpdateRequest {
  workflowId: number;
  workflowName?: string;
  workflowStatus?: string;
  workflowTierId?: number;
}
