import './index.css';
import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
    const token = Cookies.get("myToken");

    useEffect(() => {
        if (token !== undefined) {
            navigate("/");
        }
    },[]);

    const [allValues, setAllValues] = useState({
        username: "",
        password: "",
        errorMsg: ""
    });

    const onSubmitUser = async (e) => {
        e.preventDefault();
        
        const api = "https://apis.ccbp.in/login";

		const userDetails = {
			username:allValues.username,
			password:allValues.password
		};

		const options = {
			method: "POST",
			body: JSON.stringify(userDetails)
		};

		try{
			const response = await fetch(api,options);
			const data = await response.json();

            if( response.ok){
                Cookies.set("myToken",data.jwt_token);
                setAllValues({...allValues, errorMsg: ""});
                navigate("/");
            } else {
                setAllValues({...allValues, errorMsg: data.error_msg});
            }

		}catch (error){
			console.log("Error Fetching Data",error);
		};



    }

    return (
        <div className='login-cont'>
            <form className="shadow w-50 p-5"
                style={{ width: "40%" }}
                onSubmit={onSubmitUser}>
				
                <div className="form-group">
                    <label htmlFor="inputUsername1">Username:</label>
                    <input type="text" className="form-control"
                        id="inputUsername1" 
                        onChange={(e) => setAllValues({...allValues, username: e.target.value})} />
                    
                </div>
                <div className="form-group">
                    <label htmlFor="inputPassword1">Password:</label>
                    <input type="password" id="inputPassword1"
                        className="form-control"
                        onChange={(e) => setAllValues({...allValues, password: e.target.value})} />
                </div>

                <button type="submit" className="btn btn-primary"
                >Submit</button>
                <b className="text-danger d-block mt-2">{allValues.errorMsg}</b>

            </form>
        </div>
    )
}

export default Login;