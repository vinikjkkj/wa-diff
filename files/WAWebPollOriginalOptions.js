__d(
  "WAWebPollOriginalOptions",
  ["WAWebPollOptionHashUtils", "WAXplatTrim"],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t;
      return (t = e.pollOriginalOptionHashes) != null
        ? t
        : Promise.all(
            c(e.pollOptions).map(function (e) {
              return u(e.name);
            }),
          );
    }
    function s(e) {
      var t = o("WAXplatTrim").trim(e);
      return t !== "" ? t : e;
    }
    function u(e) {
      return o("WAWebPollOptionHashUtils").getHashHexForString(s(e));
    }
    function c(e) {
      return (e != null ? e : []).filter(function (e) {
        return e.addOptionMsgKey == null;
      });
    }
    function d(e, t) {
      var n = 0;
      for (var r of e) {
        for (; n < t.length && t[n] !== r; ) n++;
        if (n === t.length) return !1;
        n++;
      }
      return !0;
    }
    ((l.getOriginalOptionHashes = e),
      (l.toOptionIdentity = s),
      (l.getOptionIdentityHashHex = u),
      (l.isSubsequence = d));
  },
  98,
);
