__d(
  "WAWebOpenLegacyEventDetailsFromListAction",
  ["WAWebDrawerManager", "WAWebLegacyEventDetailsFromList.react", "react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      o("WAWebDrawerManager").DrawerManager.openDrawerRight(
        s.jsx(
          r("WAWebLegacyEventDetailsFromList.react"),
          { msgKey: e, onClose: o("WAWebDrawerManager").closeDrawerRight },
          e.toString(),
        ),
      );
    }
    l.openLegacyEventDetailsFromList = u;
  },
  98,
);
