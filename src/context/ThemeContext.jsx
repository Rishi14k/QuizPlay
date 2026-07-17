import { createContext, useContext } from "react";
import useDarkMode from "../hook/useDarkMode";


const ThemeContext = createContext()

export function ThemeProvider ({children}){
    const theme = useDarkMode()

    return (
        <ThemeContext.Provider value={theme}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme(){
    return useContext(ThemeContext)
}