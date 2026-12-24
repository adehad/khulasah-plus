// Keeps the list in use in the address, so that Back from a dhikr and a copied link both open it again
document
  .querySelector(".bibliography")
  ?.addEventListener("click", ({ target }) => {
    const control = (target as Element).closest(
      ".cited-by summary, .cited-by a",
    );
    const list = control?.closest("details");
    if (!control || !list) return;
    const closing = control.matches("summary") && list.open;
    const shown = closing
      ? list.parentElement?.closest("details, article")
      : list;
    if (shown) history.replaceState(history.state, "", `#${shown.id}`);
  });
