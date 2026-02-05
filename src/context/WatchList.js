import { createContext } from "react";


const WatchListContext = createContext({
    watchList: [],
    // can add additional functions that modify the state
    addMovie: () => {},
    removeMovie: () => {},
    toggleWatched: () => {}
})

export default WatchListContext;