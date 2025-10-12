import { useState } from 'react'
import './App.css'
import AppHeaderComponent from './components/app-header-component/AppHeaderComponent'
import LoaderComponent from './components/loader-component/LoaderComponent'
import MainComponent from './components/main-component/MainComponent'
import SolutionExplorerComponent from './components/solution-explorer-component/SolutionExplorerComponent'
import { useLocation } from 'react-router-dom';

function App() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const paramValue = queryParams.get('request_id');

  const [ layoutExpanded, setLayoutExpanded] = useState(false);
  const handleClickExpand = () => {    
    setLayoutExpanded(!layoutExpanded);
  }

  return (
    <>
      <LoaderComponent />
      <AppHeaderComponent requestId={paramValue} />
      <div className={`container-main flex h-full`}>
        <div className={`container container-left flex flex-col flex-1 ${layoutExpanded ? "hidden" : ""}`}>
          <SolutionExplorerComponent />
        </div>
        <div className="container container-center flex-3">
          <MainComponent expand={handleClickExpand} />
        </div>
        <div className={`container container-right flex-1 ${layoutExpanded ? "hidden" : ""}`}>
          <header className='flex p-3 justify-evenly'>
            <h4 className='font-semibold text-lg audiowide-regular'>Analysis Explorer</h4>
          </header>
        </div>
      </div>
    </>
  )
}

export default App
