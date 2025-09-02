const Pagination = ({ currentPage, noOfPages, setCurrentPage }) => {
  const handlePageChange = (n) => {
    setCurrentPage(n);
  };

  const goToPrevPage = () => {
    setCurrentPage((prev) => prev - 1);
  };
  const goToNextPage = () => {
    setCurrentPage((prev) => prev + 1);
  };

  return (
    <div className='pagination-container'>
      <button
        className='page-number'
        onClick={() => goToPrevPage()}
        disabled={currentPage === 0}>
        ◀
      </button>
      {[...Array(noOfPages).keys()].map((n) => (
        <button
          className={"page-number " + (n === currentPage ? "active" : "")}
          key={n}
          onClick={() => handlePageChange(n)}>
          {n + 1}
        </button>
      ))}
      <button
        className='page-number'
        onClick={() => goToNextPage()}
        disabled={currentPage === noOfPages - 1}>
        ▶
      </button>
    </div>
  );
};

export default Pagination;
