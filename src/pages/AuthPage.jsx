import AuthForm from "../components/AuthForm";

export default function AuthPage({mode}){

  

    return(
        <>
            <div>
                <AuthForm key={mode} mode={mode} />
            </div>
        </>
        

    );

}