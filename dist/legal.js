// The pages whose text is in the HTML itself: this only adds the header and the footer around it.
$("main").insertAdjacentHTML("beforebegin", header);
$("main").insertAdjacentHTML("afterend", footer);
// Opened as files, the pages need their names
if (local)
  all("main a[hreflang]").forEach((a) => (a.href = a.getAttribute("href").replace(/^[^?#]+/, "$&.html")));
wire();
