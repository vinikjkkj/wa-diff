__d(
  "SignalSearchDataManager",
  ["AdsGraphAPI"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["id", "name"],
      s = [].concat(e),
      u = "NAME",
      c = 300;
    function d(e) {
      return o("AdsGraphAPI")
        .get(i.id)
        .adaccount(e)
        .edge("adspixels")
        .batched()
        .get({ fields: s, sort_by: u })
        .then(function (e) {
          var t = e.data;
          return t.map(function (e) {
            var t = e.id,
              n = e.name,
              r = n === void 0 ? "" : n;
            return { hasPermission: !0, id: t, name: r, type: "PIXEL" };
          });
        });
    }
    function m(e) {
      return o("AdsGraphAPI")
        .get(i.id)
        .object("business", e)
        .edge("adspixels")
        .batched()
        .get({ fields: s, limit: c, sort_by: u })
        .then(function (e) {
          var t = e.data;
          return t.map(function (e) {
            var t = e.id,
              n = e.name,
              r = n === void 0 ? "" : n;
            return { hasPermission: !0, id: t, name: r, type: "PIXEL" };
          });
        });
    }
    ((l.loadAdAccountPixels = d), (l.loadBusinessAccountPixels = m));
  },
  98,
);
