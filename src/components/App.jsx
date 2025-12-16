import React from "react";
import Login from "./login";
import Register from "./register";

let isLoggedIn = true;

function renderConditionally() {
    return isLoggedIn ? <Register /> : <Login />;
}


function App() {
    return <div>
        {renderConditionally()}
    </div>;
}

export default App;
