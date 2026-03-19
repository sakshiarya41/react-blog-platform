import { Pagination, PaginationItem, PaginationLink } from "reactstrap";

export default function CustomPagination ({
    totalPages , currentPage, setCurrentPage , nextPage, previousPage}){

    const pages = [...Array(totalPages).keys()].map(n => n+1)
    return(
        <Pagination aria-label="Page navigation example">
            <PaginationItem disabled={currentPage==1}>
            <PaginationLink href="#" previous onClick={previousPage} />
            </PaginationItem>
            {pages.map(number => (
                <PaginationItem key={number} active={currentPage===number}>
                    <PaginationLink href="#" onClick={()=> setCurrentPage(number)}>
                        {number}
                    </PaginationLink>
                </PaginationItem>
            ))}
            <PaginationItem disabled={currentPage==totalPages}>
                <PaginationLink href="#" next onClick={nextPage}/>
            </PaginationItem>
        </Pagination>
    );
}