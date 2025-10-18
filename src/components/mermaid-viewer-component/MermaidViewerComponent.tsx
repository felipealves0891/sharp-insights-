import './MermaidViewerComponent.css';
import { useEffect, useRef } from "react";
import mermaid from "mermaid";
import svgPanZoom from "svg-pan-zoom";

interface MermaidViewerComponentProps {
  code: string
}

mermaid.initialize({
  startOnLoad: true, 
  theme: "dark", 
  securityLevel: 'loose', 
  look: 'handDrawn',
  maxTextSize: 10000000,
  darkMode: true
});

export function MermaidViewerComponent(props: MermaidViewerComponentProps) {
  const code = props.code;
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const id = "mermaid-" + Math.random().toString(36).slice(2);
        
    mermaid.render(id, code).then(({ svg, bindFunctions }) => {
      if (!containerRef.current) return;
      containerRef.current.innerHTML = svg;
      
      if(bindFunctions)
        bindFunctions(containerRef.current as unknown as Element);
      
      const svgEl = containerRef.current.querySelector("svg");
      if (!svgEl) return;

      svgPanZoom(svgEl, {
        zoomEnabled: true,
        controlIconsEnabled: true,
        fit: true,
        contain: true,
        minZoom: 0.3,
        maxZoom: 15
      });
      
    });

  }, [code]);

  return (
    <div
      ref={containerRef}
      className="container-svg w-full overflow-hidden"
    />
  );
}
