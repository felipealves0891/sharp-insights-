import { useMemo, useState, type ReactNode } from "react";
import AppContext from "./AppContext";
import type { AppContextModel, LoadingModel } from "./AppContextModel";
import type { Node } from "../../models/analysis-models";

interface AppContextProviderProps {
  children: ReactNode
}

export default function AppContextProvider(props: AppContextProviderProps) {
  const [explorer, setExplorer] = useState<Node | null>(null);
  const [loading, setLoading] = useState<LoadingModel>({state: false, text: "Aguarde estamos preparando tudo..."});
  const [itemId, setItemId] = useState("");
  const [requestId, setRequestId] = useState("");
  const [ classDiagramText, setCallDiagramText ] = useState<string>('');
  const [ flowTrackingText, setFlowTrackingText ] = useState<string>('');
  const [ callGraphText, setCallGraphText ] = useState<string>('');

  const displayLoadingScreen = (text: string) => setLoading({ state: true, text: text });
  const hideLoadingScreen = () => setLoading({state: false, text: "Aguarde estamos preparando tudo..."});

  const memo = useMemo<AppContextModel>(() => ({
    displayLoadingScreen: displayLoadingScreen,
    hideLoadingScreen: hideLoadingScreen,
    explorer: explorer,
    setExplorer: setExplorer,
    loading: loading,
    itemId: itemId,
    setItemId: setItemId,
    requestId: requestId,
    setRequestId: setRequestId,
    classDiagramText: classDiagramText,
    setCallDiagramText: setCallDiagramText,
    flowTrackingText: flowTrackingText,
    setFlowTrackingText: setFlowTrackingText,
    callGraphText: callGraphText,
    setCallGraphText: setCallGraphText
  }), [
    displayLoadingScreen, 
    hideLoadingScreen, 
    setExplorer, 
    explorer, 
    loading, 
    requestId, 
    setRequestId,
    classDiagramText,
    setCallDiagramText,
    flowTrackingText,
    setFlowTrackingText,
    callGraphText,
    setCallGraphText
  ]);

  return (
    <AppContext.Provider value={memo}>
      {props.children}
    </AppContext.Provider>
  );
}