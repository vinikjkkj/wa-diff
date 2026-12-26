__d(
  "AdsOSQuickViewExperimentUtils",
  ["AdsMgmtQuickViewsIDProvider", "CurrentAdAccount", "Laminar", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("gkx")("10386");
    }
    function s() {
      return r("gkx")("2192");
    }
    function u(e) {
      var t,
        n = o("Laminar").useProvider(r("AdsMgmtQuickViewsIDProvider")),
        a = n.quickViewID,
        i = r("CurrentAdAccount").getID();
      return (
        a != null &&
        i != null &&
        ((t = e.get(i).value) == null ||
        (t = t.find(function (e) {
          return e.id === a;
        })) == null
          ? void 0
          : t.quick_view_type) === "actions"
      );
    }
    ((l.getIsAccountInOSQuickViewActionsRenameWithoutExposure = e),
      (l.getIsAccountInOSQuickViewActionsRename = s),
      (l.useIsOSQuickViewActive = u));
  },
  98,
);
