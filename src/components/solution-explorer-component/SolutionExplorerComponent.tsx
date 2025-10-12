import { useContext } from "react";
import type { TreeNodeModel } from "../tree-view-component/TreeNodeComponent";
import TreeViewComponent from "../tree-view-component/TreeViewComponent";
import AppContext from "../../contexts/app-context/AppContext";
import type { Node } from  "../../models/analysis-models";

export default function SolutionExplorerComponent() {
  const { explorer } = useContext(AppContext);
  let data: TreeNodeModel[] = [];

  if(explorer){
    data = [explorer].map(mapNodeToTreeNodeModel)
  }
  
  function mapNodeToTreeNodeModel(sourceNode: Node): TreeNodeModel {
    const targetNode: TreeNodeModel = { id: sourceNode.id, name: sourceNode.name, type: sourceNode.type };
    if (sourceNode.children && sourceNode.children.length > 0) {
      targetNode.children = sourceNode.children.map(child =>
        mapNodeToTreeNodeModel(child)
      );
    }
    return targetNode;
  }

  return (
    <>
      <header className='flex p-3 mb-2 justify-evenly'>
        <h3 className="font-semibold text-lg audiowide-regular">Solution Explorer</h3>
      </header>
      <div className="p-3" style={{ overflow: "auto" }}>
        <TreeViewComponent data={data} />
      </div>
    </>
  )
}