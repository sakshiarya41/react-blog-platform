
export  const PostsListService = async() =>{
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    if(!response.ok){
        throw new Error(`HTTP Error status ${response.status}`)
    }

    return  response.json();
}

export const PostCommentsService = async(id) => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`);
    if(!response.ok){
        throw new Error(`HTTP Error status ${response.status}`);
    }

    return response.json();
}