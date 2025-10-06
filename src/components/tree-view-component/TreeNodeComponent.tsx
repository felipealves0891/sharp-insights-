import { useState } from "react";

export interface TreeNodeModel {
  id: string;
  name: string;
  fullname: string;
  children?: TreeNodeModel[];
  isExpanded?: boolean;
  isSelected?: boolean;
}

interface TreeNodeProps {
  node: TreeNodeModel;
  level: number;
  onToggle: (node: TreeNodeModel) => void;
  onSelect: (node: TreeNodeModel) => void;
}

export default function TreeNodeComponent(props: TreeNodeProps) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = props.node.children && props.node.children.length > 0;

  const nameParts = props.node.name.split(".");
  const name = nameParts[nameParts.length - 1];

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    props.onSelect(props.node);
    if(hasChildren) setExpanded(!expanded)
  }

  return (
    <>
      <div className="flex items-center cursor-pointer select-none hover:text-(--color-accent-blue)"
        style={{ paddingLeft: `${props.level * .50}rem` }}
        onClick={handleClick}>

        {hasChildren ? (
          <span title={props.node.id}>
            <span className="mr-2 text-xs">
              {expanded ? "▼" : "▶"}
            </span>
            <span>
              {"📁"}
            </span>
          </span>
        ) : (
          <span className="mr-2 text-xs">{"📄"}</span>
        )}
        <span>{name}</span>
      </div>
      {expanded && hasChildren && (
        <div>
          {props.node.children!.map((child) => (
            <TreeNodeComponent
              key={child.id}
              node={child}
              level={props.level + 1}
              onSelect={props.onSelect}
              onToggle={x => x.isExpanded = !x.isExpanded}
            />
          ))}
        </div>
      )}
    </>
  );
} 

