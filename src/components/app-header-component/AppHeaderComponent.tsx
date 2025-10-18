import { useCallback, useContext, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Repository from '../../services/repository';
import AppContext from '../../contexts/app-context/AppContext';
import LogoComponent from '../logo-component/LogoComponent';

export enum AnalysisState {
  None = 0,
  Awaiting = 1,
  Processing = 2,
  Completed = 3
};

interface AppHeaderComponentProps {
  requestId?: string | null
}

export default function AppHeaderComponent(props: AppHeaderComponentProps) {
  const { 
    displayLoadingScreen, 
    hideLoadingScreen, 
    setExplorer, 
    setRequestId, 
    setCallDiagramText, 
    setFlowTrackingText,
    setCallGraphText
  } = useContext(AppContext);

  const fileInputRef = useRef<any>(null);
  const stateProcess = {
    0: () => displayLoadingScreen("Desculpe, Tivemos um problema!"),
    1: () => displayLoadingScreen("Aguarde, sua solução esta na fila para ser processada!"),
    2: () => displayLoadingScreen("Aguarde, sua solução esta sendo processada!"),
    3: () => hideLoadingScreen()
  };

  const navigate = useNavigate();
  const tracking = useCallback((async (repository: Repository, id: string): Promise<void> => {
    let processed = false;

    const interval = setInterval(async () => {
      if(processed) return;
      
      var response = await repository.State(id);
      stateProcess[response.data]();
      if (response.data != 3)
        return;

      processed = true;
      clearInterval(interval);
      hideLoadingScreen();
      navigate(`/?request_id=${id}`);
    }, 500);

  }), [displayLoadingScreen, hideLoadingScreen, setExplorer, stateProcess]);

  const processFile = useCallback((async (file: File): Promise<void> => {
    const formData = new FormData();
    formData.append("zip", file);
    displayLoadingScreen("Aguarde, sua solução esta na fila para ser processada!");
    var repository = new Repository();
    var id = await repository.Start(formData);
    setRequestId(id.data);
    await tracking(repository, id.data);
  }), [displayLoadingScreen, tracking, setRequestId]);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.currentTarget.files;
    if (!files || files.length <= 0)
      return;

    const file = files.item(0);
    if (file) processFile(file);
  }, [processFile]);

  const triggerFileInput = () => {
    fileInputRef?.current?.click(); // Programmatically click the hidden input
  };
  
  const loadData = useCallback(async (id: string) => {
    displayLoadingScreen("Preparando o ambiente!");
    var repository = new Repository();
    var result = await repository.GetExplorer(id);
    var diagram = await repository.GetDiagramClass(id);
    var flowTracking = await repository.GetDiagramTracking(id);
    var callGraph = await repository.GetDiagramCallGraph(id);
    setExplorer(result.data);
    setCallDiagramText(diagram.data);
    setFlowTrackingText(flowTracking.data);
    setCallGraphText(callGraph.data);
    hideLoadingScreen();
  }, [displayLoadingScreen, setExplorer, setCallDiagramText, setFlowTrackingText, hideLoadingScreen]);

  useEffect(() => {
    if(props.requestId){
      setRequestId(props.requestId);
      loadData(props.requestId);
    } 
  }, [props]);


  return (
    <header className='flex'>
      <nav className="border-gray-200 w-full ">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto">
          <LogoComponent />
          <div className="hidden w-full md:block md:w-auto" id="navbar-default">
            <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0">
              <li>
                <input
                  type="file"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  multiple={false}
                  onChange={handleFileChange}
                />
                <button onClick={triggerFileInput} className="bg-transparent p-5 hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded">
                  Selecione a Solução
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}