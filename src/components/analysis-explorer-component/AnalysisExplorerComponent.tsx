import { useContext, useEffect } from "react"
import AppContext from "../../contexts/app-context/AppContext";
import Repository from "../../services/repository";

export default function AnalysisExplorerComponent() {
  const { requestId, itemId } = useContext(AppContext);

  const getData = async (requestId: string, itemId: string) => {
    var repository = new Repository();
    await repository.GetEntriesMethods(requestId, itemId);
  };

  useEffect(() => {
    console.log(`Call effect with ${requestId} and ${itemId}`);
    if(!requestId || !itemId) return;
    getData(requestId, itemId);
  }, [requestId, itemId]);

  return (
    <header className='flex p-3 justify-evenly'>
      <h4 className='font-semibold text-lg audiowide-regular'>Analysis Explorer</h4>
    </header>
  )
}