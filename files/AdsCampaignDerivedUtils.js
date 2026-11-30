__d(
  "AdsCampaignDerivedUtils",
  ["AdsTimeUtils", "DateConsts", "DateTime", "unixTimestampFromDate"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = r("DateTime").now(0).getUnixTimestampSeconds(),
        n =
          e.start_time != null
            ? r("unixTimestampFromDate")(e.start_time)
            : null;
      n = n == null || n >= t ? n : t;
      var a = e.end_time,
        i = a != null ? r("unixTimestampFromDate")(a) : null;
      return n != null && i != null && i > n
        ? o("AdsTimeUtils").getDifferenceInDays(
            n * o("DateConsts").MS_PER_SEC,
            i * o("DateConsts").MS_PER_SEC,
          )
        : 0;
    }
    l.getRemainingCampaignDurationInDays = e;
  },
  98,
);
