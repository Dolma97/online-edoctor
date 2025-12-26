import { useState } from "react";
import { createContext } from "react";

export const DocContext = createContext()

const DocContextProvider = (props) => {

    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const [dToken, setDToken] = useState(localStorage.getItem('dToken')?localStorage.getItem('dToken'):'')

    const value = {
        dToken, setDToken,
        backendUrl

    }
    
    return (
        <DocContext.Provider value={value}>

            {props.children}
        </DocContext.Provider>
    )

}

export default DocContextProvider