import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { PostCommentsService } from "../services/PostsListervice";
import {Card, CardHeader,CardText, CardBody} from 'reactstrap';

export default function Details (){
    const [comments , setComments] = useState([]);
    const {id} = useParams();
    useEffect(()=>{
       
        const fetchcomments = async () =>{
            try{
                const data = await PostCommentsService(id);
                setComments(data);
            }
            catch(error){console.log(error);
            }
        } 
        fetchcomments();
    },[id]);
    console.log(comments);
    
    return(
    <div>
        <h1>This is details page</h1>
        <div>
            {comments.map(comment => (
                <Card key={comment.id} className="my-5"  style={{ width: '50rem'}}>
                    <CardHeader >
                        <h3>Name : {comment.name}</h3>
                        <h5>Email: {comment.email}</h5>
                    </CardHeader>
                    <CardBody>
                        <CardText>
                            {comment.body}
                        </CardText>
                    </CardBody>
                </Card>
            ))}
        </div>
    </div>

    );
}