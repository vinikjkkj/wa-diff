__d(
  "LinkshimAnchorAttributes",
  [
    "ClickIDParameterUtils",
    "ExecutionEnvironment",
    "Href",
    "LinkshimHandlerConfig",
    "LynxGeneration",
    "NonFBLinkReferrerProtector",
    "Random",
    "URI",
    "cr:4655",
    "gkx",
    "isLinkshimURI",
    "isTrustedDestination",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = /^(#|\/\w)/,
      c = new RegExp("^(l|lm|h)\\..*$", "i");
    function d(e) {
      if (u.test(e.toString())) return !1;
      var t = e.getProtocol();
      return t !== "http" && t !== "https" ? !1 : !r("isTrustedDestination")(e);
    }
    function m(t) {
      var n = "#",
        a = null;
      if (t != null) {
        var i = o("Href").getTypedHref(t);
        if (i.type === "legacy") {
          n = i.value.url.toString();
          var l = i.value.shimhash;
          l != null && l !== "" && (a = l.toString());
        } else
          typeof i.value == "string"
            ? i.value !== "" && i.value !== "#" && (n = i.value)
            : (n = i.value.toString());
      }
      return (e || (e = r("URI"))).isValidURI(n)
        ? [new (e || (e = r("URI")))(n), a]
        : [null, a];
    }
    function p(e) {
      return e.getProtocol() !== "http" ||
        !r("isTrustedDestination")(e) ||
        c.test(e.getDomain())
        ? null
        : e.setProtocol("https");
    }
    function _(e) {
      return (
        e.getProtocol() !== "" && (e.getDomain() !== "" || e.getPort() !== "")
      );
    }
    function f(e) {
      if (!_(e)) return !1;
      var t = r("LinkshimHandlerConfig").current_domain;
      return t === "" ? e.getDomain().endsWith("." + t) : !0;
    }
    function g(e) {
      return e == null || e.length === 0
        ? null
        : e[Math.floor(r("Random").random() * e.length)];
    }
    function h(t, n) {
      var o = t != null ? t : new (e || (e = r("URI")))("#"),
        a = f(o),
        i = n || (a ? "_blank" : void 0);
      return {
        crossDomain: a,
        href: o,
        nofollow: a,
        noreferrer:
          r("LinkshimHandlerConfig").use_rel_no_referrer && i === "_blank",
        safeToSkipShim: !1,
        shimhash: null,
        target: i,
      };
    }
    function y(t, n, a, i) {
      var l = t != null ? t : new (e || (e = r("URI")))("#"),
        s = n;
      if (t != null) {
        if (r("isLinkshimURI")(l)) {
          var u = l.getQueryData(),
            c = u[r("LinkshimHandlerConfig").linkshim_url_param];
          (e || (e = r("URI"))).isValidURI(c) &&
            ((l = new (e || (e = r("URI")))(c)),
            s == null &&
              (s = u[r("LinkshimHandlerConfig").linkshim_enc_param]));
        }
        var m = g(r("LinkshimHandlerConfig").click_ids);
        if (
          (m != null &&
            (l = o("ClickIDParameterUtils").appendClickIDQueryParam(l, m)),
          r("gkx")("18296"))
        ) {
          var _ = g(r("LinkshimHandlerConfig").aggr_ids);
          _ != null &&
            (l = o("ClickIDParameterUtils").appendBRIDQueryParam(l, _));
        }
      }
      s == null &&
        d(l) &&
        (s = r("LinkshimHandlerConfig").link_react_default_hash);
      var h = p(l);
      h != null && (l = h);
      var y = a || (s !== null ? "_blank" : void 0),
        C =
          i != null &&
          i !== "" &&
          !(
            r("LinkshimHandlerConfig").onion_always_shim &&
            l.getDomain().endsWith(".onion")
          );
      return {
        crossDomain: f(l),
        href: l,
        nofollow: s != null,
        noreferrer:
          r("LinkshimHandlerConfig").use_rel_no_referrer &&
          s !== null &&
          y === "_blank",
        safeToSkipShim: C,
        shimhash: s,
        target: y,
      };
    }
    function C(e, t) {
      return e != null && e !== "" ? e + " " + t : t;
    }
    function b(e) {
      var t = e.href,
        o = e.rel,
        a = e.s,
        i = e.target,
        l = m(t),
        s = l[0],
        u = l[1],
        c = r("LinkshimHandlerConfig").is_linkshim_supported,
        d = c ? y(s, u, i, a) : h(s, i),
        p = d.href,
        _ = null,
        f = null;
      if (d.shimhash !== null) {
        p = r("LynxGeneration").getShimmedHref(d.href, d.shimhash || "");
        var g = n("cr:4655").getMode(d.safeToSkipShim);
        ((_ = g[0]), (f = g[1]));
      }
      var b = o;
      (d.nofollow && (b = C(b, "nofollow")),
        d.noreferrer && (b = C(b, "noreferrer")));
      var v =
        !c && d.crossDomain
          ? r("LinkshimHandlerConfig").non_linkshim_lnfb_mode
          : null;
      return {
        "data-lnfb-mode": v || null,
        "data-lynx-mode": _,
        "data-sigil": f,
        href: p.toString() || void 0,
        rel: b != null ? b : void 0,
        target: d.target,
      };
    }
    function v(e) {
      (s || (s = r("ExecutionEnvironment"))).canUseDOM &&
        (e != null
          ? o("NonFBLinkReferrerProtector").setupDelegation()
          : r("LinkshimHandlerConfig").is_linkshim_supported &&
            n("cr:4655").setupDelegation());
    }
    ((l.getLinkshimAnchorAttributes = b),
      (l.setupLinkshimAnchorDelegation = v));
  },
  98,
);
