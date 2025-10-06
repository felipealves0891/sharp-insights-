import './App.css'
import AppHeaderComponent from './components/app-header-component/AppHeaderComponent'
import LoaderComponent from './components/loader-component/LoaderComponent'
import MainComponent from './components/main-component/MainComponent'
import SolutionExplorerComponent from './components/solution-explorer-component/SolutionExplorerComponent'


function App() {
  return (
    <>
      <LoaderComponent />
      <AppHeaderComponent />
      <div className="container-main flex h-full">
        <div className="container container-left flex flex-col flex-1">
          <SolutionExplorerComponent />
        </div>
        <div className="container container-center flex-3">
          <MainComponent />
        </div>
        <div className="container container-right flex-1 ">
          <header className='flex p-3 justify-evenly'>
            <h4 className='font-semibold text-lg audiowide-regular'>Analysis Explorer</h4>
          </header>
        </div>
      </div>
    </>
  )
}

export default App
