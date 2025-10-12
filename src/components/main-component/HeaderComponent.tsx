import { useState } from "react";
import IconComponent from "../icon-component/IconComponent";
import WindowHandleIcon from "../icon-component/WindowHandleIcon";

export type View = "dependency-graph" | "value-tracking" | "class-diagram" 

interface HeaderComponentProps {
  tabChange: (name: View) => void;
  expand: () => void;
}

export function HeaderComponent(props: HeaderComponentProps) {
  const [localView, setLocalView] = useState<View>();
  const [windowType, setWindowType] = useState<"minimize" | "maximize">("minimize");

  const tabSelected: string = "inline-flex items-center justify-center p-4 text-blue-600 border-b-2 border-blue-600 rounded-t-lg active dark:text-blue-500 dark:border-blue-500 group";
  const tabNormal: string = "inline-flex items-center justify-center p-4 border-b-2 border-transparent rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300 group";

  const handleTabChange = (tabName: View) => {
    setLocalView(tabName);
    props.tabChange(tabName);
  }

  const handleClickExpand = () => {
    setWindowType(windowType === "maximize" ? "minimize" : "maximize");
    props.expand();
  }

  return (
    <header className="border-b flex justify-between space-y-4 border-gray-200 dark:border-gray-700">
      <ul className="flex flex-wrap -mb-px text-sm font-medium text-center text-gray-500 dark:text-gray-400">
        <li className="me-2">
          <button type="button" onClick={() => handleTabChange("dependency-graph")} className={localView == "dependency-graph" ? tabSelected : tabNormal}>
            <span className="mr-2 text-gray-400">
              <IconComponent icon="dependency-graph" size={22} />
            </span>
            Dependency Graph
          </button>
        </li>
        <li className="me-2">
          <button type="button" onClick={() => handleTabChange("class-diagram")} className={localView == "class-diagram" ? tabSelected : tabNormal}>
            <span className="mr-2 text-gray-400">
              <IconComponent icon="class-diagram" size={22} />
            </span>
            Class Diagram
          </button>
        </li>
        <li className="me-2">
          <button type="button" onClick={() => handleTabChange("value-tracking")} className={localView == "value-tracking" ? tabSelected : tabNormal}>
            <span className="mr-2 text-gray-400">
              <IconComponent icon="value-tracking" size={22} />
            </span>
            Value Tracking
          </button>
        </li>
      </ul>
      <button type="button" onClick={handleClickExpand} className="inline-flex p-4 border-b-2 border-transparent rounded-t-lg group">
        <span className="mr-2 text-gray-400">
          <WindowHandleIcon type={windowType} size={22} />
        </span>
      </button>
    </header>
  )
}