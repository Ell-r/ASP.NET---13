import {Link} from "react-router-dom"
import "./Header.css";

const Header = () =>{
    return(
        <div className="d-flex flex-row header align-items-center gap-3 justify-content-evenly">

            <div className = "d-flex flex-row gap-3">
                <h2><Link to = "/">Країни</Link></h2>
                <p className={"mt-2"}><Link to = "/CreateCountry">Створити</Link></p>
                <p className={"mt-2"}><Link to = "/DeleteCountry">Видалити</Link></p>
                <p className={"mt-2"}><Link to = "/UpdateCountry">Редагувати</Link></p>

                <h2 className={"ms-5"}><Link to = "/">Міста</Link></h2>
                <p className={"mt-2"}><Link to = "/CreateCity">Створити</Link></p>

            </div>


            <div className = "d-flex flex-row gap-3">
                <p className={"mt-2"}><Link to = "/Login">Увійти</Link></p>
            </div>
        </div>
    );
}

export default Header;