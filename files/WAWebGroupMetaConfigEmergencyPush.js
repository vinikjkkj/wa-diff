__d(
  "WAWebGroupMetaConfigEmergencyPush",
  ["WALogger", "WATimeUtils", "WAWebLocalStorage", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = "group-meta-config-ep-version",
      p = "group-meta-config-stale-before-ms",
      _ = null,
      f = null;
    function g(t) {
      if (t == null || t <= 0) return !1;
      var n = h();
      if (n != null && t <= n) return !1;
      if (((_ = t), n == null))
        return (
          S(m, t) &&
            o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-mc] mc_ep_version baseline ",
                  "",
                ])),
              t,
            ),
          !1
        );
      var r = o("WATimeUtils").unixTimeMs();
      return (
        (f = r),
        S(p, r) && S(m, t),
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[group-mc] emergency push: mc_ep_version ",
              " -> ",
              "; groups fetched before ",
              "ms refetch on their next open",
            ])),
          n,
          t,
          r,
        ),
        !0
      );
    }
    function h() {
      return b(v(m), _);
    }
    function y() {
      var e = b(v(p), f),
        t = o("WATimeUtils").unixTimeMs();
      return e == null || e <= t
        ? e
        : (o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] stale boundary ",
                "ms is later than now; using ",
                "ms",
              ])),
            e,
            t,
          ),
          (f = t),
          S(p, t) ||
            r("WAWebLocalStorage") == null ||
            r("WAWebLocalStorage").removeItem(p),
          t);
    }
    function C() {
      ((_ = null),
        (f = null),
        r("WAWebLocalStorage") == null || r("WAWebLocalStorage").removeItem(m),
        r("WAWebLocalStorage") == null || r("WAWebLocalStorage").removeItem(p));
    }
    function b(e, t) {
      return e == null || t == null ? (e != null ? e : t) : Math.max(e, t);
    }
    function v(e) {
      var t;
      try {
        t =
          r("WAWebLocalStorage") == null
            ? void 0
            : r("WAWebLocalStorage").getItem(e);
      } catch (t) {
        return (
          o("WALogger").WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] could not read ",
                ": ",
                "",
              ])),
            e,
            r("getErrorSafe")(t).message,
          ),
          null
        );
      }
      if (t == null) return null;
      var n = Number(t);
      return Number.isFinite(n) ? n : null;
    }
    function S(e, t) {
      if (r("WAWebLocalStorage") == null) return !1;
      try {
        return (r("WAWebLocalStorage").setItem(e, String(t)), !0);
      } catch (t) {
        return (
          o("WALogger").WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[group-mc] could not store ",
                ": ",
                "",
              ])),
            e,
            r("getErrorSafe")(t).message,
          ),
          !1
        );
      }
    }
    ((l.noteGroupMetaConfigEpVersion = g),
      (l.getGroupMetaConfigEpVersion = h),
      (l.getGroupMetaConfigStaleBeforeMs = y),
      (l.clearGroupMetaConfigEmergencyPushState = C));
  },
  98,
);
