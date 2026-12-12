__d(
  "WAWebOpenCustomerManagerEducationDialog",
  ["WAWebCustomerManagerEducationDialog.react", "WAWebModalManager", "react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t = e.entry,
        n = e.initialIndex,
        a = e.units,
        i = e.view;
      o("WAWebModalManager").ModalManager.open(
        s.jsx(r("WAWebCustomerManagerEducationDialog.react"), {
          entry: t,
          initialIndex: n,
          units: a,
          view: i,
        }),
      );
    }
    l.openCustomerManagerEducationDialog = u;
  },
  98,
);
