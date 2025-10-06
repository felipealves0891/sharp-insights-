import { ClassDiagramIcon } from "./ClassDiagramIcon";
import DependencyGraphIcon from "./DependencyGraphIcon";
import ValueTrackingIcon from "./ValueTrackingIcon";

type icons = 'dependency-graph' | "class-diagram" | "value-tracking";
interface IconProps {
  icon: icons;
  size?: number;
}

export default function IconComponent(props: IconProps) {
  if(props.icon === 'dependency-graph') {
    return <DependencyGraphIcon size={props.size ?? 24} />;
  }
  else if(props.icon === 'class-diagram') {
    return <ClassDiagramIcon size={props.size ?? 24} />;
  }
  else if(props.icon === 'value-tracking') {
    return <ValueTrackingIcon size={props.size ?? 24} />;
  }
  return null;
}