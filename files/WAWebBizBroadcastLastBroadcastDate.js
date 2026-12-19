__d(
  "WAWebBizBroadcastLastBroadcastDate",
  ["WAWebL10nGetRenderedLocale"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = o("WAWebL10nGetRenderedLocale")
        .WAWebL10nGetRenderedLocale()
        .replace("_", "-");
      return new Intl.DateTimeFormat(t, {
        day: "numeric",
        month: "short",
      }).format(e);
    }
    l.formatLastBroadcastDate = e;
  },
  98,
);
