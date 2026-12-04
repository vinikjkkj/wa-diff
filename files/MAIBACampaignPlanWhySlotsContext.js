__d(
  "MAIBACampaignPlanWhySlotsContext",
  ["react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.createContext,
      d = u.useContext,
      m = u.useSyncExternalStore,
      p = c(null);
    function _() {
      return function () {};
    }
    function f() {
      return null;
    }
    function g() {
      var e,
        t,
        n,
        r,
        o = d(p),
        a = m(
          (e = o == null ? void 0 : o.confirmation.subscribe) != null ? e : _,
          (t = o == null ? void 0 : o.confirmation.getElement) != null ? t : f,
          f,
        ),
        i = m(
          (n = o == null ? void 0 : o.replyEnd.subscribe) != null ? n : _,
          (r = o == null ? void 0 : o.replyEnd.getElement) != null ? r : f,
          f,
        );
      return a != null ? a : i;
    }
    ((l.MAIBACampaignPlanWhySlotsContext = p),
      (l.useMAIBACampaignPlanWhySlot = g));
  },
  98,
);
