import React from "react";
import Input from "./input";

function Register() {
    return (
        <div>
            <form className="container">
                <h1>Seja Bem-vindo!</h1>
                <Input
                    type="text"
                    placeholder="Digite seu nome" />
                <Input
                    type="password"
                    placeholder="Crie sua senha" />
                <button type="submit">Enviar</button>
            </form>
        </div>
    )
}

export default Register;