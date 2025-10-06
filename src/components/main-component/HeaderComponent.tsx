import IconComponent from "../icon-component/IconComponent";

export function HeaderComponent() {
  return (
    <header className="border-b border-gray-200 dark:border-gray-700">
      <ul className="flex flex-wrap -mb-px text-sm font-medium text-center text-gray-500 dark:text-gray-400">
        <li className="me-2">
          <a href="#" className="inline-flex items-center justify-center p-4 border-b-2 border-transparent rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300 group">
            <span className="mr-2 text-gray-400">
              <IconComponent icon="dependency-graph" size={22} />
            </span>
            Dependency Graph
          </a>
        </li>
        <li className="me-2">
          <a href="#" className="inline-flex items-center justify-center p-4 text-blue-600 border-b-2 border-blue-600 rounded-t-lg active dark:text-blue-500 dark:border-blue-500 group" aria-current="page">
            <span className="mr-2 text-gray-400">
              <IconComponent icon="class-diagram" size={22} />
            </span>
            Class Diagram
          </a>
        </li>
        <li className="me-2">
          <a href="#" className="inline-flex items-center justify-center p-4 border-b-2 border-transparent rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300 group">
            <span className="mr-2 text-gray-400">
              <IconComponent icon="value-tracking" size={22} />
            </span>
            Value Tracking
          </a>
        </li>
      </ul>
    </header>
  )
}