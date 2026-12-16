__d(
  "WAWebVoipFieldstatsRows",
  ["WAWebWamEnumFieldStatsRowType"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e.videoEnabled === !0 || e.videoEnabledAtCallStart === !0;
    }
    function s(e) {
      return (
        e === o("WAWebWamEnumFieldStatsRowType").FIELD_STATS_ROW_TYPE.SELF ||
        e === o("WAWebWamEnumFieldStatsRowType").FIELD_STATS_ROW_TYPE.BOTH
      );
    }
    ((l.isVideoCallStats = e), (l.isSelfOrBothRowType = s));
  },
  98,
);
