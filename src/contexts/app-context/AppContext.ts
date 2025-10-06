import { createContext } from "react";
import { type AppContextModel } from "./AppContextModel";

const AppContext = createContext<AppContextModel>({
  loading: {
    state: false,
    text: ""
  },
  displayLoadingScreen: () => {},
  hideLoadingScreen: () => {},
  explorer: null,
  setExplorer: () => {},
  itemId: "",
  setItemId: () => {}
});

export default AppContext;