__d(
  "WAWebPowerAdminHubRowDescription",
  ["WAWebFormat", "WAWebFormatConfiguration", "WAWebUnformatSerializer"],
  function (t, n, r, o, a, i, l) {
    var e = null;
    function s(t, n) {
      return !n || t === ""
        ? t
        : (e != null ||
            (e = o("WAWebFormatConfiguration").Unformat({ mentions: {} })),
          r("WAWebFormat")(t, e, r("WAWebUnformatSerializer")));
    }
    l.getPowerAdminHubRowDescription = s;
  },
  98,
);
