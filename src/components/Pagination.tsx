import ReactPaginate from "react-paginate";

interface Props {
  pageCount: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

function Pagination({ pageCount, currentPage, onPageChange }: Props) {
  if (pageCount <= 1) return null;

  return (
    <ReactPaginate
      pageCount={pageCount}
      forcePage={currentPage}
      onPageChange={({ selected }) => onPageChange(selected)}
      previousLabel="Previous"
      nextLabel="Next"
      breakLabel="..."
      containerClassName="pagination"
      activeClassName="active"
      disabledClassName="disabled"
      pageRangeDisplayed={3}
      marginPagesDisplayed={1}
    />
  );
}

export default Pagination;
