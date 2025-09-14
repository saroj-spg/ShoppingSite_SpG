import { Outlet } from "react-router-dom";
import bgImg from "@/assets/loginBG.jpg";

function AuthLayout() {
    return (
        <div className="flex min-h-screen w-full">
            <div
                className="hidden lg:flex items-center justify-center w-[50%] px-12"
                style={{
                    backgroundImage: `url(${bgImg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <div className="max-w-md space-y-6 text-center text-primary-foreground">
                    <h1 className="text-4xl text-blue-600 font-extrabold tracking-tight">
                        Welcome to Ecommerce shopping
                    </h1>
                </div>
            </div>
            <div className="flex flex-1 items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
                <Outlet />
            </div>
        </div>
    );
}

export default AuthLayout;
