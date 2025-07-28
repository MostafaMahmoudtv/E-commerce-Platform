// /js/utils/pagination.js
export function renderPagination(
  containerId,
  totalPages,
  currentPage,
  onPageChange
) {
  var container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = "";
  var maxVisiblePages = 5;
  var createBtn = (label, page, disabled = false, active = false) => {
    var btn = document.createElement("button");
    btn.className = "pagination__btn";
    if (active) {
      btn.classList.add("pagination__btn--active");
      btn.setAttribute("aria-current", "page");
    }
    if (disabled) btn.disabled = true;
    btn.dataset.page = page;
    btn.innerHTML = label;
    return btn;
  };
  // << Prev
  container.appendChild(
    createBtn("&laquo;", currentPage - 1, currentPage <= 1)
  );

  // Page numbers
  var half = Math.floor(maxVisiblePages / 2);
  var startPage = Math.max(1, currentPage - half);
  var endPage = Math.min(totalPages, currentPage + half);
  // Adjust bounds if near edges
  if (currentPage <= half) {
    endPage = Math.min(totalPages, maxVisiblePages);
  } else if (currentPage + half > totalPages) {
    startPage = Math.max(1, totalPages - maxVisiblePages + 1);
  }

  // First page and ellipsis if needed
  if (startPage > 1) {
    container.appendChild(createBtn("1", 1));
    if (startPage > 2) container.appendChild(createBtn("...", null, true));
  }

  // Page numbers
  for (let i = startPage; i <= endPage; i++) {
    container.appendChild(createBtn(i, i, false, i === currentPage));
  }

  // Last page and ellipsis if needed
  if (endPage < totalPages) {
    if (endPage < totalPages - 1)
      container.appendChild(createBtn("...", null, true));
    container.appendChild(createBtn(totalPages, totalPages));
  }
  // >> Next
  container.appendChild(
    createBtn("&raquo;", currentPage + 1, currentPage >= totalPages)
  );

  // Add click handlers
  container.querySelectorAll("button").forEach((btn) => {
    const page = parseInt(btn.dataset.page);
    if (!isNaN(page) && page !== currentPage) {
      btn.addEventListener("click", () => {
        onPageChange(page);
      });
    }
  });
}
