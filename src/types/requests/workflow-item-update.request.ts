export interface WorkflowItemUpdateRequest {
  workflowItemDocumentTypeCode?: string;
  workflowItemId: number;
  workflowItemStatus?: string;
  workflowItemWorkflowId?: number;
}
