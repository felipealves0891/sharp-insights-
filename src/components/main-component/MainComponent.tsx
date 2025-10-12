import { useContext, useState } from "react";
import { HeaderComponent, type View } from "./HeaderComponent";
import { MermaidViewerComponent } from "../mermaid-viewer-component/MermaidViewerComponent";
import AppContext from "../../contexts/app-context/AppContext";

interface MainComponentProps {
  expand: () => void
}

export default function MainComponent(props: MainComponentProps) {
  const { classDiagramText, flowTrackingText, callGraphText } = useContext(AppContext);
  const [ tab, setTab ] = useState<View>("class-diagram");
  
  return (
    <>
      <HeaderComponent tabChange={setTab} expand={() => props.expand()} />
      {
        classDiagramText && tab == "class-diagram" 
        ? (<MermaidViewerComponent code={classDiagramText} />)
        : (<></>)
      }
      {
        flowTrackingText && tab == "value-tracking" 
        ? (<MermaidViewerComponent code={flowTrackingText} />)
        : (<></>)
      }
      
      {
        callGraphText && tab == "dependency-graph"
        ? (<MermaidViewerComponent code={callGraphText} />)
        : (<></>)
      }
    </>
  )
}