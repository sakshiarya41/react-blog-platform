import { Routes, Route } from "react-router";
import Home from "../components/Home"
import Details from "../components/Details";
import Error from "../components/Error";

export default function AppRouter(){
    
    return(
        <Routes>
            <Route index element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/details/:id" element={<Details />} />
            <Route path="*" element={<Error />} />
        </Routes>
    );
}