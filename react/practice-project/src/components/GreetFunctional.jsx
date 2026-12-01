import { useContext } from "react"
import {ThemeContext} from "./ThemeProvider"

function GreetFunctional(props){
    const {theme, toggleTheme} = useContext(ThemeContext)
    console.log(props)
    function handleTheme(){
        console.log("hadle Theme")
        toggleTheme()
    }
    return(
        <div className={`${theme == 'light' ? 'lightTheme' : 'darkTheme'}`}>
            <button onClick={handleTheme}>Change Theme</button>
        <p>Welcome <b>{props.user}</b>;  to our React World.
            ....</p>
            </div>
    )
}



export default GreetFunctional