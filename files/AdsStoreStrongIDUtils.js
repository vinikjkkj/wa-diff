__d(
  "AdsStoreStrongIDUtils",
  ["LoadObject", "err", "unsafeCast"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1e3,
      s = new Map();
    function u(t, n, o) {
      var a = o != null ? o : "unknown store",
        l = a + "|" + n + "|" + t.type + "|" + t.fbid,
        u = s.get(l);
      return (
        u == null &&
          ((u = r("LoadObject").withError(
            r("err")("Strong ID %s is %s, not %s, in %s", t.fbid, t.type, n, a),
            { creatorModuleID: i.id },
          )),
          s.size >= e && s.clear(),
          s.set(l, u)),
        u
      );
    }
    function c(e, t) {
      var n = [],
        r = [];
      for (var o of e) o.type === t ? n.push(o.fbid) : r.push(o);
      return { fbids: n, rejected: r };
    }
    function d(e, t, n, r) {
      var o;
      if (t.length === 0) return e;
      var a =
          (r != null ? r : "") +
          "|" +
          n +
          "|" +
          t
            .map(function (e) {
              return e.type + ":" + e.fbid;
            })
            .join(","),
        i = (o = p().get(e)) == null ? void 0 : o.get(a);
      if (i != null) return i;
      var l = e.withMutations(function (e) {
          for (var o of t) e.set(o.fbid, u(o, n, r));
        }),
        s = p(),
        c = s.get(e);
      return (c == null && ((c = new Map()), s.set(e, c)), c.set(a, l), l);
    }
    var m = new WeakMap();
    function p() {
      return r("unsafeCast")(m);
    }
    ((l.wrongLevelStrongIDError = u),
      (l.partitionStrongIDs = c),
      (l.withWrongLevelStrongIDErrors = d));
  },
  98,
);
