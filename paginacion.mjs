export function pageSummary(totalItems, pageSize, pageNumber) {
  const totalPages = Math.ceil(totalItems / pageSize);

  return {
    pageNumber,
    totalPages,
    hasNextPage: pageNumber <= totalPages,
  };
}
