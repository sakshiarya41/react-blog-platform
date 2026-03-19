import { Link } from "react-router";

export default function Error(){
    return(
        <>
            <h1>Page Not found</h1>
            <Link to='/Home'>Go to Home</Link>
        </>
    );
}