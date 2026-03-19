import { useEffect, useMemo, useState } from "react";
import {PostsListService} from '../services/PostsListervice';
import PostCard from "./PostCard";
import Searchbar from './Searchbar';
import { useNavigate } from "react-router";
import CustomPagination from './Pagination';
import usePagination from "../hooks/usePagination";
import List from "./List";
import useDebounce from "../hooks/useDebounce";


export default function Home(){
    const [posts , setPosts] = useState([]);
    const [inputtext, setInputText] = useState('');

    const debouncedSearch = useDebounce(inputtext, 500);
    
    useEffect(() => {
        const fetchPosts = async() => {
            try{
                const data = await PostsListService();
                setPosts(data);
            }
            catch(error){
                console.log(error);
            }
        }
        fetchPosts();
    },[]);

    const filteredPosts = posts.filter((post => {
        console.log("Posts Called");
        if(debouncedSearch === '') return post;
        
        else{
            return (post.title.toLowerCase().includes(debouncedSearch) || post.body.toLowerCase().includes(debouncedSearch));
        }
    
    }))
    const {totalPages , currentItems, currentPage, setCurrentPage , nextPage, previousPage} = usePagination(filteredPosts , 10);


    const handleSearch = (value) => {
        setInputText(value.toLowerCase());
        console.log("search called: ");
        
    }
    return(
        <div>
            <Searchbar handleChange={handleSearch}/>
            <h1>Posts List</h1>
            <PostCard posts={currentItems} inputtext={inputtext}/>
            <CustomPagination totalPages={totalPages}
            currentPage={currentPage} setCurrentPage={setCurrentPage} nextPage={nextPage} previousPage={previousPage} />
        </div>
        
    )
}