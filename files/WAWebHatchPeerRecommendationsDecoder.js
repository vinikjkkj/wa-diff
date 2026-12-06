__d(
  "WAWebHatchPeerRecommendationsDecoder",
  ["WAWebHatchJsonReaders", "WAWebHatchMetaCdnImageUrl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Map([
        ["facebook", "facebook"],
        ["instagram", "instagram"],
        ["messenger", "messenger"],
      ]),
      s = new Set(["none", "requested"]),
      u = 256,
      c = /^[A-Za-z0-9_-]{22}$/;
    function d(e) {
      var t,
        n =
          (t = o("WAWebHatchJsonReaders").readArray(e, "people")) != null
            ? t
            : o("WAWebHatchJsonReaders").readArray(
                o("WAWebHatchJsonReaders").readObject(e, "result"),
                "people",
              );
      if (n == null) return null;
      var r = new Map();
      for (var a of n) {
        var i = m(a);
        i != null && !r.has(i.key) && r.set(i.key, i);
      }
      return Array.from(r.values());
    }
    function m(t) {
      var n,
        r = f(t),
        a = o("WAWebHatchJsonReaders").readTrimmedString(t, "display_name"),
        i = o("WAWebHatchJsonReaders").readString(t, "state");
      if (r == null || a === "" || !s.has(i)) return null;
      var l = o("WAWebHatchJsonReaders").nonBlank(
        o("WAWebHatchJsonReaders").readTrimmedString(t, "subtitle"),
      );
      return {
        app:
          (n = e.get(o("WAWebHatchJsonReaders").readString(t, "app"))) != null
            ? n
            : null,
        isOnMuse: o("WAWebHatchJsonReaders").readBool(t, "on_muse") === !0,
        key: "person:" + r,
        name: a,
        personId: r,
        photoUrl: o("WAWebHatchMetaCdnImageUrl").hatchMetaCdnImageUrl({
          source: "peerRecommendationPhoto",
          url: o("WAWebHatchJsonReaders").readString(t, "photo_url"),
        }),
        request: i === "requested" ? p(t) : null,
        subtitle: l !== a ? l : null,
      };
    }
    function p(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "request");
      return {
        inviteId: _(t, "invite_id"),
        isSent:
          t === void 0 ||
          o("WAWebHatchJsonReaders").readString(t, "delivery") === "on_muse",
      };
    }
    function _(e, t) {
      var n = o("WAWebHatchJsonReaders").readString(e, t);
      return n != null && c.test(n) ? n : null;
    }
    function f(e) {
      var t = o("WAWebHatchJsonReaders").nonBlank(
        o("WAWebHatchJsonReaders").readString(e, "id"),
      );
      return t != null && t.length <= u ? t : null;
    }
    ((l.decodeHatchPeerSuggestions = d), (l.readHatchPeerInviteId = _));
  },
  98,
);
