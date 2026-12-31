__d(
  "WAWebOrgAdminDismissal",
  ["WAWebUim"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return (
        e === o("WAWebUim").DismissReason.UIM_INTERACTION &&
        (t == null ? void 0 : t.target) !== window
      );
    }
    l.isOrgAdminDismissedByPerson = e;
  },
  98,
);
