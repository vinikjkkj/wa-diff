__d(
  "adsReachFrequencyStateHasCampaignScheduleChanged",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e, t) {
      if (!e || !t) return !1;
      if (e.length !== t.length) return !0;
      for (var n = 0; n < e.length; n++) {
        if (
          e[n].start_minute != t[n].start_minute ||
          e[n].end_minute != t[n].end_minute ||
          e[n].days.length !== t[n].days.length
        )
          return !0;
        for (var r = 0; r < e[n].days.length; r++)
          if (e[n].days[r] != t[n].days[r]) return !0;
      }
      return !1;
    }
    i.default = e;
  },
  66,
);
