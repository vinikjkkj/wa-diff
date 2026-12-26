__d(
  "AdsObjectIDLevelRegistry",
  ["AdsStrongIDWarningSampling", "FBLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Map();
    function s(t, n) {
      for (var o of t) {
        var a = e.get(o);
        if (a != null && a !== n) {
          r("FBLogger")("ads_object_id_level_registry").warn(
            "Duplicate ID registration conflict: id=%s existingLevel=%s newLevel=%s",
            o,
            a,
            n,
          );
          continue;
        }
        e.set(o, n);
      }
    }
    function u(t, n, a) {
      var i = e.get(t);
      return i == null || i === n
        ? !0
        : (o("AdsStrongIDWarningSampling").SHOULD_LOG_STRONG_ID_WARNING &&
            r("FBLogger")("ads_object_id_level_registry").warn(
              "CombinedStore ID level mismatch: id=%s registeredLevel=%s expectedLevel=%s store=%s",
              t,
              i,
              n,
              a,
            ),
          !1);
    }
    function c(e, t, n) {
      return !u(e, t, n);
    }
    ((l.registerIDs = s),
      (l.checkIDLevel = u),
      (l.shouldBlockOnIDMismatch = c));
  },
  98,
);
