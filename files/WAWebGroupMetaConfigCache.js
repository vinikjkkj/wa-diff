__d(
  "WAWebGroupMetaConfigCache",
  ["invariant", "WALogger", "WAWebEventEmitter", "gkx"],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(r("WAWebEventEmitter")),
      m = new d(),
      p = new Map(),
      _ = new Map(),
      f = 0;
    function g(e) {
      return _.size === 0 || !r("gkx")("16539") ? null : _.get(e);
    }
    function h(e) {
      _.delete(e) && m.trigger("change", e);
    }
    function y(e, t, n) {
      var o;
      r("gkx")("16539") || s(0, 203734);
      var a = new Map((o = _.get(e)) != null ? o : []);
      if (n == null) a.delete(t);
      else {
        var i,
          l =
            (i = p.get(e)) == null || (i = i.get(t)) == null ? void 0 : i.value;
        (typeof n == "boolean" ||
          typeof n == "string" ||
          (typeof n == "number" && Number.isFinite(n)) ||
          s(0, 203728),
          l == null || typeof l == typeof n || s(0, 203731),
          a.set(t, n));
      }
      (a.size === 0 ? _.delete(e) : _.set(e, a), m.trigger("change", e));
    }
    function C(e, t) {
      var n;
      return (n = p.get(e)) == null ? void 0 : n.get(t);
    }
    function b(e) {
      return p.get(e);
    }
    function v(e, t) {
      (p.set(e, t), m.trigger("change", e));
    }
    function S(e, t) {
      p.has(e) || v(e, t);
    }
    function R(e) {
      var t = _.delete(e);
      (p.delete(e) || t) && m.trigger("change", e);
    }
    function L() {
      return f;
    }
    function E() {
      (o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "[group-mc] clearing the cache of ",
            " groups",
          ])),
        p.size,
      ),
        p.clear(),
        _.clear(),
        f++);
    }
    function k(e) {
      return JSON.stringify(Object.fromEntries(e));
    }
    function I(e) {
      var t = new Map(),
        n;
      try {
        n = JSON.parse(e);
      } catch (e) {
        return (
          o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] stored values are not valid JSON",
              ])),
          ),
          t
        );
      }
      if (n == null || typeof n != "object" || Array.isArray(n))
        return (
          o("WALogger").WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] stored values are not an object",
              ])),
          ),
          t
        );
      for (var r of Object.entries(n)) {
        var a = r[0],
          i = r[1],
          l = T(i);
        l != null && t.set(a, l);
      }
      return t;
    }
    function T(e) {
      if (e == null || typeof e != "object" || Array.isArray(e)) return null;
      var t = e.logId,
        n = e.value;
      return n == null
        ? D(e, t)
        : typeof n != "boolean" && typeof n != "number" && typeof n != "string"
          ? null
          : { value: n, logId: typeof t == "string" ? t : null };
    }
    function D(e, t) {
      return "value" in e && typeof t == "string" && t !== ""
        ? { value: null, logId: t }
        : null;
    }
    ((l.GroupMetaConfigCacheEvents = m),
      (l.getGroupMetaConfigOverrides = g),
      (l.resetGroupMetaConfigOverrides = h),
      (l.updateGroupMetaConfigOverride = y),
      (l.getGroupMetaConfigEntry = C),
      (l.getCachedGroupMetaConfigValues = b),
      (l.replaceGroupMetaConfigValues = v),
      (l.addStoredGroupMetaConfigValues = S),
      (l.removeGroupMetaConfigValues = R),
      (l.getGroupMetaConfigCacheGeneration = L),
      (l.clearGroupMetaConfigCache = E),
      (l.encodeGroupMetaConfigValues = k),
      (l.decodeGroupMetaConfigValues = I));
  },
  98,
);
