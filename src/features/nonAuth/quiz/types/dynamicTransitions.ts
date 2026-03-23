export interface IDynamicTransition {
  id: string;
  triggerStepId: string;
  triggerResponse: string;
  message: string;
  insertAfterStepId: string;
}

export interface IDynamicTransitionState {
  activeTransitions: IDynamicTransition[];
  shouldShowTransition: (
    stepId: string,
    response: string
  ) => IDynamicTransition | null;
}
