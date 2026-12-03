__d(
  "WAWebLinkActionParam",
  ["WAWebApi", "WAWebURLUtils"],
  function (t, n, r, o, a, i, l) {
    var e = "employee_action",
      s = "employee_text",
      u = null;
    function c() {
      if (!r("WAWebURLUtils").canMuckHistory()) return !1;
      var t = new URL(window.location.href),
        n = t.searchParams.get(e),
        o = new URLSearchParams(t.hash.slice(1)).get(s);
      return n == null && o == null
        ? !1
        : (t.searchParams.delete(e),
          (t.hash = ""),
          window.history.replaceState(window.history.state, "", t.toString()),
          (u = { value: n, href: t.toString(), text: o }),
          !0);
    }
    function d() {
      var e = u;
      return ((u = null), e);
    }
    function m(e) {
      var t,
        n = (t = u) == null ? void 0 : t.text;
      return n == null ||
        e.resultType !== o("WAWebApi").APICmd.MSG_SEND ||
        e.data.text != null
        ? e
        : babelHelpers.extends({}, e, {
            data: babelHelpers.extends({}, e.data, { text: n }),
          });
    }
    ((l.stripLinkActionParam = c),
      (l.takeStrippedLinkAction = d),
      (l.withLinkFragmentText = m));
  },
  98,
);
