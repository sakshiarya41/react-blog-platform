import {Row, Col, Card, CardTitle, CardText, Button} from 'reactstrap';
import { Link } from 'react-router';

export default function PostCard({posts, inputtext}){
    return(
     <Row>
        {posts.map((post) => (
            <Col sm="6" className="my-4" key={post.id}>
                <Card body>
                    <CardTitle tag="h5">
                        {post.title}
                    </CardTitle>
                    <CardText>
                        {post.body}
                    </CardText>
                    <Button tag={Link} to={`/details/${post.id}`}>
                        Read More
                    </Button>
                </Card>
            </Col>
        ))}
    </Row>
    );
}