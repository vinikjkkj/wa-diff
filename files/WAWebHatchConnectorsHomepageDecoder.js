__d(
  "WAWebHatchConnectorsHomepageDecoder",
  ["WAWebHatchConnectorsListDecoder", "WAWebHatchJsonReaders"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n = o("WAWebHatchJsonReaders").readArray(e, "categories");
      if (n == null) return null;
      var r = [];
      for (var a of n) {
        var i = s(a);
        i != null && r.push(i);
      }
      return {
        featured: o("WAWebHatchConnectorsListDecoder").decodeHatchConnectorRows(
          (t = o("WAWebHatchJsonReaders").readArray(e, "featured")) != null
            ? t
            : [],
        ),
        categories: r,
      };
    }
    function s(e) {
      var t,
        n = o("WAWebHatchJsonReaders").readTrimmedString(e, "id"),
        r = o("WAWebHatchJsonReaders").readTrimmedString(e, "title");
      if (
        o("WAWebHatchJsonReaders").isBlankText(n) ||
        o("WAWebHatchJsonReaders").isBlankText(r)
      )
        return null;
      var a =
        (t = o("WAWebHatchJsonReaders").readArray(e, "connectors")) != null
          ? t
          : [];
      return {
        id: n,
        title: r,
        connectors: o(
          "WAWebHatchConnectorsListDecoder",
        ).decodeHatchConnectorRows(a),
        previewCount: a.length,
      };
    }
    l.decodeHatchConnectorsHomepage = e;
  },
  98,
);
