__d(
  "AdsStoreReadIDLogger",
  ["ODS", "Random", "immutable", "justknobx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "ads_store_read_ids",
      u = 0.01,
      c;
    function d() {
      return (
        c == null &&
          (c = o("Random").random() < u && !r("justknobx")._("8515")),
        c
      );
    }
    function m(t, n, r, a) {
      a > 0 &&
        (e || (e = o("ODS"))).bumpEntityKey(
          68,
          s,
          t + "." + n + "." + r,
          a / u,
        );
    }
    function p(e, t, n) {
      d() && m(e, t, n, 1);
    }
    function _(e, t, n, r) {
      if (d()) {
        var o = f(r);
        o != null && m(e, t, n, o);
      }
    }
    function f(e) {
      return Array.isArray(e)
        ? e.length
        : e instanceof Set || e instanceof Map
          ? e.size
          : r("immutable").Iterable.isIterable(e)
            ? r("immutable").Seq(e).count()
            : null;
    }
    ((l.logStoreReadID = p), (l.logStoreReadIDs = _));
  },
  98,
);
