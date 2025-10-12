import { useContext, useState } from "react";
import type { TreeNodeModel } from "./TreeNodeComponent";
import TreeNodeComponent from "./TreeNodeComponent";
import AppContext from "../../contexts/app-context/AppContext";

interface TreeViewProps {
  data: TreeNodeModel[];
  
};

export default function TreeViewComponent(props: TreeViewProps) {
  const { setItemId } = useContext(AppContext);
  const [_, selectItem] = useState<TreeNodeModel | null>(null);
  const [name, setName] = useState<string>("");

  const handleSelect = async (node: TreeNodeModel) => {
    if(node.type != "Class") return;
    setName(node.name);
    selectItem(node);
    setItemId(node.id);
  };

  return (
    <div style={{ fontSize: "0.750em" }}>
      <div className="mb-2"><b>Selected Item:</b> {name}</div>
      {props.data.map((node) => (
        <TreeNodeComponent 
          key={node.id} 
          node={node}
          level={0}
          onSelect={handleSelect}
          onToggle={x => x.isExpanded = !x.isExpanded} />
      ))}
    </div>
  );
}