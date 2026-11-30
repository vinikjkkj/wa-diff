__d(
  "AdsSiteLinksComparableDomain",
  ["ConstUriUtils", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set([
        "ac",
        "co",
        "com",
        "edu",
        "gob",
        "gov",
        "ne",
        "net",
        "or",
        "org",
      ]),
      s = new Set(["MANUAL", "MANUAL_CAMPAIGN", "STICKY"]),
      u = /^[a-z][a-z0-9+.-]*:\/\//i,
      c = /^\d{1,3}(\.\d{1,3}){3}$/;
    function d(e) {
      return e.startsWith("www.") ? e.slice(4) : e;
    }
    function m(t) {
      var n,
        r,
        a = (n = t == null ? void 0 : t.trim()) != null ? n : "";
      if (a === "") return null;
      var i = o("ConstUriUtils").getUri(u.test(a) ? a : "https://" + a),
        l = d(
          ((r = i == null ? void 0 : i.getDomain()) != null ? r : "")
            .toLowerCase()
            .replace(/\.$/, ""),
        );
      if (l === "" || l.includes(":") || c.test(l)) return null;
      var s = l.split(".");
      if (
        s.length < 2 ||
        s.some(function (e) {
          return e === "";
        })
      )
        return null;
      var m = s[s.length - 1];
      if (m.length < 2 || /^\d+$/.test(m)) return null;
      var p = m.length === 2 && s.length >= 3 && e.has(s[s.length - 2]);
      return s.slice(p ? -3 : -2).join(".");
    }
    function p(e, t) {
      var n = m(e);
      return n != null && n === m(t);
    }
    function _(e) {
      var t,
        n = ((t = e == null ? void 0 : e.trim()) != null ? t : "").replace(
          u,
          "",
        ),
        r = n.search(/[/?#]/),
        o = r === -1 ? n : n.slice(0, r),
        a = r === -1 ? "" : n.slice(r);
      return ("" + d(o.toLowerCase()) + a).replace(/\/+$/, "");
    }
    function f(e) {
      var t = function (n) {
        var t = e.get(n);
        return typeof t == "string" ? t : null;
      };
      return {
        site_link_id: t("site_link_id"),
        site_link_recommendation_type: t("site_link_recommendation_type"),
        site_link_url: t("site_link_url"),
      };
    }
    function g(e) {
      var t;
      return ((t = e == null ? void 0 : e.toArray()) != null ? t : []).map(f);
    }
    function h(e) {
      return (
        e.site_link_id != null ||
        (e.site_link_recommendation_type != null &&
          s.has(e.site_link_recommendation_type))
      );
    }
    function y(e) {
      return e
        .filter(function (e) {
          return !h(e);
        })
        .map(function (e) {
          return _(e.site_link_url);
        })
        .sort();
    }
    function C(e) {
      var t = new Map();
      e.forEach(function (e) {
        if (!h(e)) {
          var n = m(e.site_link_url);
          if (n != null) {
            var r;
            t.set(n, ((r = t.get(n)) != null ? r : 0) + 1);
          }
        }
      });
      var n = null,
        r = 0;
      return (
        t.forEach(function (e, t) {
          e > r && ((n = t), (r = e));
        }),
        n
      );
    }
    function b(e) {
      var t,
        n =
          (t = e.creative) == null ||
          (t = t.degrees_of_freedom_spec) == null ||
          (t = t.creative_features_spec) == null ||
          (t = t.site_extensions) == null ||
          (t = t.customizations) == null
            ? void 0
            : t.is_shopping_links;
      return n != null ? n === !0 : r("gkx")("12472");
    }
    ((l.getSiteLinksComparableDomain = m),
      (l.isSameSiteLinksDomain = p),
      (l.normalizeSiteLinkURL = _),
      (l.readStoredSiteLink = f),
      (l.readStoredSiteLinks = g),
      (l.isKeptSiteLink = h),
      (l.getReplaceableSiteLinkURLs = y),
      (l.getLinksDomain = C),
      (l.isRetailerMode = b));
  },
  98,
);
