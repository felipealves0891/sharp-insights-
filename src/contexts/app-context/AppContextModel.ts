import type { Node } from "../../models/analysis-models";

export interface LoadingModel {
  state: boolean,
  text: string
}

export interface AppContextModel {
  loading: LoadingModel;
  displayLoadingScreen: (text: string) => void;
  hideLoadingScreen: () => void;
  explorer: Node | null;
  setExplorer: (node: Node | null) => void;
  itemId: string;
  setItemId: (itemId: string) => void;
  requestId: string;
  setRequestId: (requestId: string) => void;
  classDiagramText: string;
  setCallDiagramText: (callDiagramText: string) => void;
  flowTrackingText: string;
  setFlowTrackingText: (flowTrackingText: string) => void;
  callGraphText: string;
  setCallGraphText: (callGraphText: string) => void;
};