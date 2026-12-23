__d(
  "WAWebGroupMetaConfigFetchParser",
  ["WALogger"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = /^-?\d+$/,
      p = ["bln", "dbl", "i32", "i64", "ssmap", "str"];
    function _(t) {
      var n, r;
      try {
        r = JSON.parse(t);
      } catch (t) {
        return (
          o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] fetch_result_json is not valid JSON",
              ])),
          ),
          null
        );
      }
      var a = C((n = C(r)) == null ? void 0 : n.configs);
      if (a == null)
        return (
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] fetch_result_json has no configs object",
              ])),
          ),
          null
        );
      var i = new Map();
      for (var l of Object.entries(a)) {
        var c,
          d = l[0],
          m = l[1],
          p = (c = C(m)) == null ? void 0 : c.fields;
        if (!Array.isArray(p)) {
          o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] config ",
                " has no fields list",
              ])),
            d,
          );
          continue;
        }
        for (var _ of p) f(i, d, _);
      }
      return i;
    }
    function f(e, t, n) {
      var r = C(n),
        a = r == null ? void 0 : r.pname;
      if (r == null || typeof a != "string") {
        o("WALogger").WARN(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "[group-mc] config ",
              " has a field without pname",
            ])),
          t,
        );
        return;
      }
      var i = t + ":" + a,
        l = r.li,
        s = typeof l == "string" && l !== "" ? l : null;
      if (!g(r)) {
        s != null && e.set(i, { value: null, logId: s });
        return;
      }
      var u = h(r);
      if (u == null) {
        o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "[group-mc] skipping ",
              ": no usable value",
            ])),
          i,
        );
        return;
      }
      e.set(i, { value: u, logId: s });
    }
    function g(e) {
      return p.some(function (t) {
        return e[t] !== void 0;
      });
    }
    function h(e) {
      var t = e.bln,
        n = e.dbl,
        r = e.i64,
        o = e.str;
      return typeof t == "number" || typeof t == "boolean"
        ? !!t
        : typeof r == "number" || typeof r == "string"
          ? y(r)
          : typeof n == "number"
            ? n
            : typeof o == "string"
              ? o
              : null;
    }
    function y(e) {
      var t = typeof e == "string" && m.test(e) ? Number(e) : e;
      return typeof t == "number" && Number.isSafeInteger(t) ? t : null;
    }
    function C(e) {
      return e == null || typeof e != "object" || Array.isArray(e) ? null : e;
    }
    l.parseGroupMetaConfigFetchResult = _;
  },
  98,
);
