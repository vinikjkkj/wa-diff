__d(
  "adsCallToActionFilterTypesForCatalogItemType",
  [],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Map([
      ["BUY_ACTIVITY_TICKETS", "ACTIVITY"],
      ["WATCH_NOW", "MEDIA_TITLE"],
      ["STREAM_NOW", "MEDIA_TITLE"],
    ]);
    function s(t, n) {
      return t.filter(function (t) {
        var r = e.get(t.name);
        return r == null || n === r;
      });
    }
    l.default = s;
  },
  98,
);
