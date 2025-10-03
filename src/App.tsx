import './App.css'
import MainComponent from './components/main-component/MainComponent'
import SolutionExplorerComponent from './components/solution-explorer-component/SolutionExplorerComponent'

function App() {
  return (
    <>
      <header className='mb-5 logo-header'>
        <h1><b>#</b> Sharp Insights</h1>
      </header>
      <div className="container-main flex h-full">
        
        <div className="container container-left flex-1">
          <SolutionExplorerComponent />
        </div>
        
        <div className="container container-center flex-3">
          <MainComponent />
        </div>
        
        <div className="container container-right flex-1 ">
          <header className='flex p-3 justify-evenly'>
            <h4>Analysis Explorer</h4>
          </header>
        </div>

      </div>
    </>
  )
}

export default App
