__d(
  "UriNeedRawQuerySVChecker",
  ["PHPQuerySerializer", "URIBase", "UriNeedRawQuerySVConfig"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = {
        decodeComponent: (s || (s = o("PHPQuerySerializer"))).decodeComponent,
        deserialize: s.deserialize,
        encodeComponent: s.encodeComponent,
        serialize: s.serialize,
      },
      c = ["http", "https"];
    function d(t) {
      if (t == null) return !1;
      var n =
        t instanceof (e || (e = r("URIBase")))
          ? t
          : (e || (e = r("URIBase"))).tryParse(t, u);
      if (n == null) return !1;
      var o = n.getProtocol();
      return c.includes(o) ? m(n.getDomain()) : !1;
    }
    function m(t) {
      return (
        t != null &&
        r("UriNeedRawQuerySVConfig").uris.some(function (n) {
          return (e || (e = r("URIBase"))).isDomainSubdomainOfDomain(t, n, u);
        })
      );
    }
    ((l.isUriNeedRawQuery = d), (l.isDomainNeedRawQuery = m));
  },
  98,
);
