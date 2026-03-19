import { useState, useMemo } from "react";

const usePagination = (data =[], itemsPerPage= 10) => {

   const [currentPage, setCurrentPage] = useState(1);
   const totalPages = Math.ceil(data.length / itemsPerPage);
   
   const currentItems = useMemo(()=> {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return data.slice(startIndex , endIndex);
   },[currentPage, itemsPerPage, data]);

   const nextPage = () => {
    if(currentPage < totalPages) setCurrentPage(prev => prev + 1)
   }
   const previousPage = () => {
        if(currentPage>1) setCurrentPage(prev => prev - 1)
   }

   return  {totalPages , currentItems, itemsPerPage, currentPage, setCurrentPage , nextPage, previousPage};
}

export default usePagination;