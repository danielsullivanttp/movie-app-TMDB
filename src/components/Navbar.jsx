import {Link} from "react-router-dom";

function Navbar({favoritesCount}){
    return (
        <nav style={{display: "flex", justifyContent: "space-between", padding: 16}}>
            <Link to="/"><strong>Movie App</strong></Link>
            <span>{favoritesCount}</span>
        </nav>
    );
}

export default Navbar;