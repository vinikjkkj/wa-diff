__d(
  "toWAWebBizAdCreationServerSideNotices",
  ["CometRelay", "toWAWebBizAdCreationServerSideNotices_validateSpec.graphql"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        e !== void 0
          ? e
          : (e = n(
              "toWAWebBizAdCreationServerSideNotices_validateSpec.graphql",
            ));
    function u(e) {
      var t = {};
      return (
        e == null ||
          e.length === 0 ||
          e.forEach(function (e) {
            var n,
              r,
              a = o("CometRelay").readInlineData(s, e),
              i = a.action,
              l = a.body,
              u = a.severity,
              d = a.specElement,
              m = a.title,
              p = a.validationModule,
              _ = a.zeroOutcomeBudget;
            if (!(d == null || u == null)) {
              var f = null,
                g = i == null || (n = i.display_text) == null ? void 0 : n.text,
                h = i == null ? void 0 : i.uri;
              g != null && h != null && (f = { label: g, url: h });
              var y = babelHelpers.extends({}, c(f, l), {
                  noticeName: p,
                  severity: u,
                  title: (r = m == null ? void 0 : m.text) != null ? r : "",
                  zeroOutcomeBudget: _,
                }),
                C = t[d];
              C != null ? (t[d] = [].concat(C, [y])) : (t[d] = [y]);
            }
          }),
        t
      );
    }
    function c(e, t) {
      var n = t == null ? void 0 : t.text;
      if (e != null || n == null) return { cta: e, description: n };
      var r = n.trimEnd().length;
      for (var o of (a = t == null ? void 0 : t.ranges) != null ? a : []) {
        var a,
          i = o.entity,
          l = o.length,
          s = o.offset,
          u = i == null ? void 0 : i.url;
        if (u != null && s != null && l != null && s + l === r)
          return {
            cta: { label: n.slice(s, r), url: u },
            description: n.slice(0, s).trimEnd(),
          };
      }
      return { cta: null, description: n };
    }
    l.default = u;
  },
  98,
);
