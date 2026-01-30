import { useState } from "react";
import Api from "./Api";
import { useNavigate } from "react-router-dom";
function Login(){
    const navigate = useNavigate();
    const [input,setinput] = useState({
        email:"",
        password:"",
        level:"",

    })

    const [errors,seterrors] = useState({});
    const [isChecked, setIsChecked] = useState(false);

    const hasInput = (e) => {
        const nameInput = e.target.name;
        const value = e.target.value;
        const checked = e.target.checked;
        const type = e.target.type;
        if (type == "checkbox") {
            setIsChecked(checked);
        }else{
        setinput(state => ({...state,[nameInput]:value})
        )
        }
    }
    function hasInputSubmit(e){
        e.preventDefault();
        let errorsSubmit = {};
        let flag = true;

        if(input.email == ""){
            errorsSubmit.email = "vui lòng nhập email";
            flag = false;
        } 
        if(input.password == ""){
            errorsSubmit.password = "vui long nhap password";
            flag = false;
        }
        if(!isChecked){
            errorsSubmit.checked = "bạn phai tick vào";
            flag = false;
        }            
        if(!flag){
            seterrors(errorsSubmit);
            
        }else {
            const data = {
                email:input.email,
                password:input.password,
                level:0
            }    
            // console.log(data)
            Api.post('login',data)
            .then(response=>{
                if(response.data.errors){
                    // đưa data qua bên api rồi be nó kiểm tra
                    seterrors(response.data.errors);
                }else{
                    // log ra xem no co len api hay khong
                    console.log(response);
                    navigate('/');
                    alert("thanh cong")
                //     // Lưu vào localStorage
                localStorage.setItem("save", JSON.stringify(response.data)); 
                }
            })
            .catch(function (errors){
                console.log(errors)
            })
        }
    }

    function renderError(){
        if(Object.keys(errors).length > 0){
            return Object.keys(errors).map((key,index) =>{
                return(
                    <li key={index}>{errors[key]}</li>
                )
            })
        }
       }
    return(
        <div>
            {renderError()}
            <div className="col-sm-4 col-sm-offset-1">
                    <div className="login-form">{/*login form*/}
                        <h2>Login to your account</h2>
                        <form action="#" onSubmit={hasInputSubmit}>
                        <input type="text" placeholder="Email Address" onChange={hasInput} value={input.email} name="email"/>
                        <input type="text" placeholder="Password" onChange={hasInput} value={input.password}  name="password"/>
                        <span>
                            <input type="checkbox" className="checkbox" checked={isChecked} onChange={hasInput}/> 
                            Keep me signed in
                        </span>
                        <button type="submit" className="btn btn-default">Login</button>
                        </form>
                    </div>{/*/login form*/}
            </div>
        </div>
    );
}
export default Login;