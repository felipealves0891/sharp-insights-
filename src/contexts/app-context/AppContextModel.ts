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
};