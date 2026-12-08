import logoGithub from "../../assets/logoGitHub.svg"
import "./style.css"

export const Header = () =>{
    return(
        <header>
            <span>MatheusAlvarez</span>
            <img src={logoGithub} alt="" />
        </header>
    )
}

