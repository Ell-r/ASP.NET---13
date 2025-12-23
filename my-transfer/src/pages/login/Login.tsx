import {GoogleLogin} from "@react-oauth/google";
import {useNavigate} from "react-router-dom";
import axiosInstance from "../../api/axiosInstance.ts";
import InputWTextComponent from "../../components/inputs/InputWTextComponent.tsx";

const Login = () =>{

    const navigate = useNavigate();

    return(
        <>
            <div className="container w-25">
                <h2 className={"text-center mt-5"}>Увійти в акаунт</h2>

                <div className="d-flex flex-column align-items-center mt-5 mb-5">
                    <GoogleLogin
                        width={400}
                        onSuccess={async (credentialResponse)=> {
                            if (!credentialResponse.credential) {
                                console.error("No credential");
                                return;
                            }

                            const response = await axiosInstance.post("/auth/GoogleLogin", {
                                idToken: credentialResponse.credential
                            });
                            console.log("Упішно", response);

                            navigate("/");
                        }}
                        onError={()=>console.log("error")}
                        auto_select={true}
                    />
                </div>

                <div className="d-flex align-items-center my-3">
                    <div className="flex-grow-1 border-bottom"></div>
                    <span className="mx-2 text-muted">Або</span>
                    <div className="flex-grow-1 border-bottom"></div>
                </div>

                <div className="d-flex flex-column gap-3">
                    <InputWTextComponent type={"text"} label={"Введіть пошту"} name={"email"}/>
                    <InputWTextComponent type={"password"} label={"Введіть пароль"} name={"password"}/>
                </div>

                <button className="btn border border-gray mt-5 w-100" type="submit">Увійти</button>

            </div>
        </>
    );
}

export default Login;