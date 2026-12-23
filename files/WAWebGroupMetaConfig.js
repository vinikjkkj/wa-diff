__d(
  "WAWebGroupMetaConfig",
  [
    "WALogger",
    "WAWebGroupMetaConfigCache",
    "WAWebGroupMetaConfigExposure",
    "WAWebGroupMetaConfigGating",
    "WAWebWidToJid",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Set();
    function u(e, t, n) {
      return h(e, t, n, !0);
    }
    function c(e, t, n) {
      return h(e, t, n, !1);
    }
    function d(e, t, n) {
      return y(e, t, n, !0);
    }
    function m(e, t, n) {
      return y(e, t, n, !1);
    }
    function p(e, t, n) {
      return C(e, t, n, !0);
    }
    function _(e, t, n) {
      return C(e, t, n, !1);
    }
    function f(e, t, n, r) {
      var a = g(e, t, n);
      if (a == null) return null;
      var i = a.logId,
        l = a.value;
      return (
        r &&
          i != null &&
          o("WAWebGroupMetaConfigExposure").logGroupMetaConfigExposure(
            o("WAWebWidToJid").widToGroupJid(t),
            e,
            i,
          ),
        l
      );
    }
    function g(e, t, n) {
      var r;
      if (!o("WAWebGroupMetaConfigGating").isGroupMetaConfigEnabled())
        return null;
      var a = o("WAWebWidToJid").widToGroupJid(t),
        i =
          (r = o("WAWebGroupMetaConfigCache").getGroupMetaConfigOverrides(a)) ==
          null
            ? void 0
            : r.get(e),
        l =
          i == null
            ? o("WAWebGroupMetaConfigCache").getGroupMetaConfigEntry(a, e)
            : { value: i, logId: null },
        s = l == null ? void 0 : l.value;
      return s == null ? l : b(s) !== n ? (v(e, s, n), null) : l;
    }
    function h(e, t, n, r) {
      var o = f(e, t, "bool", r);
      return typeof o == "boolean" ? o : n != null ? n : !1;
    }
    function y(e, t, n, r) {
      var o = f(e, t, "number", r);
      return typeof o == "number" ? o : n != null ? n : 0;
    }
    function C(e, t, n, r) {
      var o = f(e, t, "string", r);
      return typeof o == "string" ? o : n != null ? n : "";
    }
    function b(e) {
      return typeof e == "boolean"
        ? "bool"
        : typeof e == "number"
          ? "number"
          : "string";
    }
    function v(t, n, r) {
      s.has(t) ||
        (s.add(t),
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[group-mc] ",
              " holds a ",
              " but is read as ",
              "; returning the default",
            ])),
          t,
          b(n),
          r,
        ));
    }
    ((l.getGroupMCBool = u),
      (l.getGroupMCBoolWithoutLogging = c),
      (l.getGroupMCNumber = d),
      (l.getGroupMCNumberWithoutLogging = m),
      (l.getGroupMCString = p),
      (l.getGroupMCStringWithoutLogging = _),
      (l.readGroupMetaConfigValue = f),
      (l.getReadableGroupMetaConfigEntry = g));
  },
  98,
);
