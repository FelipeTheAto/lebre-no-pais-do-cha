(function () {
  try {
    if (sessionStorage.getItem("lebre-recarregou")) return;
    sessionStorage.setItem("lebre-recarregou", "1");
  } catch (e) { return; }
  location.reload();
})();
