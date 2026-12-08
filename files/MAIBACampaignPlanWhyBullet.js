__d(
  "MAIBACampaignPlanWhyBullet",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      var t = e.evidenceTooltips,
        n = e.forecast,
        r = e.label,
        o = e.outcomeForecasts,
        a = e.source,
        i = e.text,
        l = e.topic,
        u = (function (e) {
          return Array.isArray(e) && e.length === 2 && e[0] === "declined"
            ? s._(/*BTDS*/ "")
            : Array.isArray(e) &&
                e.length === 2 &&
                e[0] === "rationale" &&
                e[1] === "budget"
              ? s._(/*BTDS*/ "")
              : Array.isArray(e) &&
                  e.length === 2 &&
                  e[0] === "rationale" &&
                  e[1] === "audience"
                ? s._(/*BTDS*/ "")
                : Array.isArray(e) &&
                    e.length === 2 &&
                    e[0] === "rationale" &&
                    e[1] === "schedule"
                  ? s._(/*BTDS*/ "")
                  : r;
        })([a, l]);
      return {
        evidenceTooltips: t,
        forecast: n,
        label: String(u),
        outcomeForecasts: o,
        text: i,
        topic: l,
      };
    }
    l.default = e;
  },
  226,
);
