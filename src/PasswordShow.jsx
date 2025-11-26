import React, {useState} from "react";  

const PasswordShow = () => {
    const [showPass, setShowPass] = useState(false);
    console.log(showPass,"line");

    return (
        <>
        <div>PasswordShow</div>
        <input type = {showPass?"text":"password" }></input>
        <button onClick={() => setPassword(!showPass)}>{showPass?"Hide":"Show"}</button>
        </>
    )
}
export default PasswordShow;