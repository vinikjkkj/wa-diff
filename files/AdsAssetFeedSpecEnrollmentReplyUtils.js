__d(
  "AdsAssetFeedSpecEnrollmentReplyUtils",
  ["areEqual"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      return e != null && typeof e == "object" && !Array.isArray(e) ? e : {};
    }
    function u(e) {
      return !Array.isArray(e) || e.length === 0
        ? "unset"
        : e.some(function (e) {
              return s(e).is_audio_swap === !0;
            })
          ? "unowned"
          : (function (e) {
              return e === "opted_out"
                ? "opted_out"
                : e === "random"
                  ? "random"
                  : e === "selected"
                    ? "selected"
                    : "unowned";
            })(s(e[0]).type);
    }
    function c(e) {
      return e === "random" || e === "selected";
    }
    function d(t, n, o, a) {
      if (a == null) return n;
      if (t !== "audios")
        return (e || (e = r("areEqual")))(
          n != null ? n : null,
          o != null ? o : null,
        )
          ? a
          : n;
      var i = u(o),
        l = u(a),
        s = u(n);
      return s === "unowned" ||
        l === "unowned" ||
        l === "unset" ||
        (i !== "unset" && c(i) === c(l))
        ? n
        : c(l)
          ? c(s)
            ? n
            : a
          : s === "random" || s === "unset"
            ? a
            : n;
    }
    l.mergeAssetFeedSpecReply = d;
  },
  98,
);
