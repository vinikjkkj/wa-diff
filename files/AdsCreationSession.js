__d(
  "AdsCreationSession",
  ["AdsPECreationSource", "uuidv4"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = null;
    function s(t, n) {
      n === void 0 && (n = null);
      var o =
        n == null ||
        n === r("AdsPECreationSource").CREATION_BUTTON ||
        n === r("AdsPECreationSource").CONTEXTUAL_MENU ||
        n === r("AdsPECreationSource").CONTEXTUAL_MENU_CREATE_AD ||
        n === r("AdsPECreationSource").CONTEXTUAL_MENU_CREATE_AD_SET;
      return e != null && !e.closed
        ? ((e.isOrdinaryCreate = e.isOrdinaryCreate && o), e.id)
        : ((e = {
            closed: !1,
            isOrdinaryCreate: o,
            id: r("uuidv4")(),
            source: t,
          }),
          e.id);
    }
    function u(t) {
      return e != null && !e.closed && (t == null || e.id === t) ? e : null;
    }
    function c() {
      (e != null && (e.closed = !0), (e = null));
    }
    ((l.beginCreationSession = s),
      (l.getActiveCreationSession = u),
      (l.endCreationSession = c));
  },
  98,
);
