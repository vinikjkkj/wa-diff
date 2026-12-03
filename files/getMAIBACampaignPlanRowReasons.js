__d(
  "getMAIBACampaignPlanRowReasons",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      var n = new Map(),
        r = [];
      for (var o of e) {
        var a =
          o.topic === "optimization"
            ? "goal"
            : o.topic === "budget" || o.topic === "schedule"
              ? "spend"
              : o.topic === "audience"
                ? "audience"
                : o.topic === "structure"
                  ? "ad-setup"
                  : null;
        if (a != null && t.includes(a)) {
          var i,
            l = (i = n.get(a)) != null ? i : [];
          (l.push(o), n.set(a, l));
        } else r.push(o);
      }
      return { rows: n, top: r };
    }
    i.default = e;
  },
  66,
);
