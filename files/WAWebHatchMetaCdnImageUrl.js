__d(
  "WAWebHatchMetaCdnImageUrl",
  ["WAWebHatchUrl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [".fbcdn.net", ".whatsapp.net"],
      s = [].concat(e, [".facebook.com"]),
      u = {
        approvalHistoryLogo: e,
        connectorArtwork: e,
        groupMuseConnectorArtwork: [".whatsapp.net"],
        linkedAccountAvatar: s,
        peerRecommendationPhoto: s,
        shoppingProductPhoto: [".fbcdn.net"],
      },
      c = /[^!-~]|[@\\]/;
    function d(e) {
      var t = e.source,
        n = e.url;
      if (n == null || c.test(n)) return null;
      var r = o("WAWebHatchUrl").toHttpsUrl(n);
      if (r == null) return null;
      var a = new URL(r),
        i = a.hostname,
        l = a.port;
      return l === "" &&
        u[t].some(function (e) {
          return i.endsWith(e);
        })
        ? r
        : null;
    }
    l.hatchMetaCdnImageUrl = d;
  },
  98,
);
