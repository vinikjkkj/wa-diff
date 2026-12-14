__d(
  "MAIBAOrgmanA2UICard",
  ["A2UITreeDataBinding"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = /^([a-z][a-z_]*)_\d+$/,
      s = "confirmation.confirm";
    function u(t) {
      var n;
      if ((t == null ? void 0 : t.kind) === "a2ui") return t.data;
      if ((t == null ? void 0 : t.kind) !== "tree") return null;
      var r = t.state,
        a = r.componentMap,
        i = r.dataModel,
        l = r.surfaceId,
        u = [],
        c = [],
        d = !1,
        m = null;
      for (var p of a.values())
        if (p.component === "Text") {
          var _ = o("A2UITreeDataBinding").resolveDynamicString(p.text, i);
          _ != null && c.push(_);
        } else if (p.component === "Button") {
          var f,
            g = o("A2UITreeDataBinding").resolveDynamicString(p.label, i),
            h = (f = p.action) != null ? f : {},
            y = h.args,
            C = h.call,
            b = p;
          (u.push({
            label: g,
            url: C === "openUrl" ? (y == null ? void 0 : y.url) : void 0,
            url_generator: b.url_generator,
          }),
            C === "postback" &&
              (y == null ? void 0 : y.payload) === s &&
              ((d = !0), (m = g)));
        }
      var v = d
        ? "confirmation"
        : l == null || (n = l.match(e)) == null
          ? void 0
          : n[1];
      return v == null
        ? null
        : babelHelpers.extends(
            { buttons: u },
            m == null ? {} : { confirm_label: m },
            { texts: c, type: v },
          );
    }
    l.orgmanA2UICard = u;
  },
  98,
);
