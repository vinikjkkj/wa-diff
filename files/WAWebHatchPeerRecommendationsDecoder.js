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
      u = /^[A-Za-z0-9_-]{22}$/;
    function c(e) {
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
        var i = d(a);
        i != null && !r.has(i.key) && r.set(i.key, i);
      }
      return Array.from(r.values());
    }
    function d(t) {
      var n,
        r,
        a = (r = o("WAWebHatchJsonReaders")).nonBlank(r.readString(t, "id")),
        i = r.readTrimmedString(t, "display_name"),
        l = r.readString(t, "state");
      if (a == null || i === "" || !s.has(l)) return null;
      var u = o("WAWebHatchJsonReaders").nonBlank(
        o("WAWebHatchJsonReaders").readTrimmedString(t, "subtitle"),
      );
      return {
        app:
          (n = e.get(o("WAWebHatchJsonReaders").readString(t, "app"))) != null
            ? n
            : null,
        isOnMuse: o("WAWebHatchJsonReaders").readBool(t, "on_muse") === !0,
        key: "person:" + a,
        name: i,
        personId: a,
        photoUrl: o("WAWebHatchMetaCdnImageUrl").hatchMetaCdnImageUrl({
          source: "peerRecommendationPhoto",
          url: o("WAWebHatchJsonReaders").readString(t, "photo_url"),
        }),
        request: l === "requested" ? m(t) : null,
        subtitle: u !== i ? u : null,
      };
    }
    function m(e) {
      var t = o("WAWebHatchJsonReaders").readField(e, "request");
      return {
        inviteId: p(t, "invite_id"),
        isSent:
          t === void 0 ||
          o("WAWebHatchJsonReaders").readString(t, "delivery") === "on_muse",
      };
    }
    function p(e, t) {
      var n = o("WAWebHatchJsonReaders").readString(e, t);
      return n != null && u.test(n) ? n : null;
    }
    ((l.decodeHatchPeerSuggestions = c), (l.readHatchPeerInviteId = p));
  },
  98,
);
