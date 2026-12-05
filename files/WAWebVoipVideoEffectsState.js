__d(
  "WAWebVoipVideoEffectsState",
  [
    "WALogger",
    "WAWebUserPrefsVoip",
    "WAWebVoipBackgroundBlurLevel",
    "WAWebVoipBackgroundBlurStrength",
    "WAWebVoipColorBackground",
    "WAWebVoipVideoEffectsODS",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d, m, p, _;
    function f(e) {
      return e === "start_timeout" ||
        e === "start_error" ||
        e === "failed" ||
        e === "overloaded"
        ? !0
        : e === "start_failed" || e === "too_slow"
          ? !1
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    var g = 12e4,
      h = 6e4,
      y = null,
      C = null,
      b = null,
      v = !1,
      S = new Set(),
      R = new Set();
    function L() {
      if (y == null) {
        var e = o("WAWebUserPrefsVoip").getBackgroundImagePreference();
        y = j({
          blur: G(),
          color: z(e),
          image: e,
          requested: o("WAWebUserPrefsVoip").getVideoEffectsEnabled(),
          status: "off",
        });
      }
      return y;
    }
    function E() {
      return L().requested;
    }
    function k(e) {
      q(e, e ? "turned_on" : "turned_off");
    }
    function I() {
      q(!0, "turned_back_on");
    }
    function T(e) {
      Q(babelHelpers.extends({}, L(), { blur: e }));
    }
    function D() {
      var e = L(),
        t = e.blur,
        n = e.color,
        r = e.image;
      V(t, r, n);
    }
    function x(e) {
      var t,
        n = L(),
        r =
          (t = o("WAWebVoipColorBackground").getBackgroundColor(e)) != null
            ? t
            : n.color;
      (V(n.blur, e, r),
        U(n, !0, "turned_on"),
        Q(babelHelpers.extends({}, n, { color: r, image: e, requested: !0 })));
    }
    function $() {
      var e = L(),
        t = j(babelHelpers.extends({}, e, { image: null, requested: !0 }));
      (V(t.blur, null, t.color), U(e, !0, "turned_on"), Q(t));
    }
    function P() {
      var e = L();
      (V(e.blur, null, e.color),
        U(e, !1, "turned_off"),
        Q(babelHelpers.extends({}, e, { image: null, requested: !1 })));
    }
    function N() {
      var e = L(),
        t = Math.max(
          e.blur,
          o("WAWebVoipBackgroundBlurStrength").DEFAULT_BLUR_STRENGTH,
        );
      (V(t, null, e.color),
        Q(babelHelpers.extends({}, e, { blur: t, image: null })));
    }
    function M(e) {
      Q(babelHelpers.extends({}, L(), { status: e }));
    }
    function w(t, n) {
      var a = n === void 0 ? {} : n,
        i = a.isRepeat,
        l = i === void 0 ? !1 : i,
        u = L();
      if (u.requested) {
        K();
        var c =
          f(t) &&
          (l ||
            (!v &&
              o("WAWebUserPrefsVoip").getVideoEffectsOnMsSinceKeptChoice() ==
                null));
        (o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [effects] turned off: ",
              "",
              "",
            ])),
          t,
          c ? ", choice kept" : "",
        ),
          o("WAWebVoipVideoEffectsODS").logVideoEffects(
            t === "start_timeout"
              ? "stopped_start_timeout"
              : t === "start_error"
                ? "stopped_start_error"
                : t === "start_failed"
                  ? "stopped_start_failed"
                  : t === "failed"
                    ? "stopped_failed"
                    : t === "overloaded"
                      ? "stopped_overloaded"
                      : t === "too_slow"
                        ? "stopped_too_slow"
                        : (function () {
                            throw Error(
                              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                t,
                            );
                          })(),
          ));
        try {
          c
            ? l || o("WAWebUserPrefsVoip").setVideoEffectsOnMsSinceKeptChoice(0)
            : o("WAWebUserPrefsVoip").setVideoEffectsEnabled(!1);
        } catch (e) {
          ((v = v || c),
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [effects] could not store the stop",
                  ])),
              )
              .catching(r("getErrorSafe")(e)));
        }
        ((C = { atMs: self.performance.now(), keptChoice: c, reason: t }),
          Q(babelHelpers.extends({}, u, { requested: !1, status: "off" })),
          R.forEach(function (e) {
            return X(function () {
              return e(t);
            });
          }));
      }
    }
    function A() {
      return o("WAWebUserPrefsVoip").getVideoEffectsEnabled() !== L().requested;
    }
    function F() {
      var e = L(),
        t = o("WAWebUserPrefsVoip").getVideoEffectsEnabled();
      t !== e.requested &&
        (o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [effects] requested=",
              ", as remembered",
            ])),
          String(t),
        ),
        o("WAWebVoipVideoEffectsODS").logVideoEffects("restored"),
        (C = null),
        Q(babelHelpers.extends({}, e, { requested: t })));
    }
    function O() {
      var e = C;
      return (
        (C = null),
        e == null || self.performance.now() - e.atMs > g
          ? null
          : { keptChoice: e.keptChoice, reason: e.reason }
      );
    }
    function B(e) {
      return (
        S.add(e),
        function () {
          S.delete(e);
        }
      );
    }
    function W(e) {
      return (
        R.add(e),
        function () {
          R.delete(e);
        }
      );
    }
    function q(e, t) {
      var n = L();
      (U(n, e, t), Q(babelHelpers.extends({}, n, { requested: e })));
    }
    function U(e, t, n) {
      (o("WALogger").LOG(
        c ||
          (c = babelHelpers.taggedTemplateLiteralLoose([
            "voip: [effects] requested=",
            "",
          ])),
        String(t),
      ),
        (C = null),
        t !== e.requested && o("WAWebVoipVideoEffectsODS").logVideoEffects(n),
        o("WAWebUserPrefsVoip").setVideoEffectsEnabled(t));
    }
    function V(e, t, n) {
      (o("WALogger").LOG(
        d ||
          (d = babelHelpers.taggedTemplateLiteralLoose([
            "voip: [effects] blur=",
            ", image=",
            "",
          ])),
        e,
        t != null ? t : "none",
      ),
        o("WAWebUserPrefsVoip").setBackgroundBlurStrengthPreference(e),
        o("WAWebUserPrefsVoip").setBackgroundImagePreference(t),
        H(n));
    }
    function H(e) {
      try {
        var t,
          n =
            (t = o("WAWebUserPrefsVoip").getBackgroundColorPreference()) != null
              ? t
              : o("WAWebVoipColorBackground").DEFAULT_BACKGROUND_COLOR;
        n !== e && o("WAWebUserPrefsVoip").setBackgroundColorPreference(e);
      } catch (e) {
        o("WALogger")
          .WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [effects] could not store the color",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    function G() {
      var e, t;
      return (e = o("WAWebVoipBackgroundBlurStrength").parseBlurStrength(
        o("WAWebUserPrefsVoip").getBackgroundBlurStrengthPreference(),
      )) != null
        ? e
        : o("WAWebVoipBackgroundBlurStrength").getBlurLevelStrength(
            (t = o("WAWebVoipBackgroundBlurLevel").parseBackgroundBlurLevel(
              o("WAWebUserPrefsVoip").getBackgroundBlurLevelPreference(),
            )) != null
              ? t
              : o("WAWebVoipBackgroundBlurLevel").DEFAULT_BACKGROUND_BLUR_LEVEL,
          );
    }
    function z(e) {
      var t, n;
      return (t =
        (n =
          e != null
            ? o("WAWebVoipColorBackground").getBackgroundColor(e)
            : null) != null
          ? n
          : o("WAWebVoipColorBackground").parseBackgroundColor(
              o("WAWebUserPrefsVoip").getBackgroundColorPreference(),
            )) != null
        ? t
        : o("WAWebVoipColorBackground").DEFAULT_BACKGROUND_COLOR;
    }
    function j(e) {
      return e.requested && e.image == null && e.blur === 0
        ? babelHelpers.extends({}, e, {
            blur: o("WAWebVoipBackgroundBlurStrength").DEFAULT_BLUR_STRENGTH,
          })
        : e;
    }
    function K() {
      var e = b;
      if (e != null) {
        b = null;
        var t = o("WAWebUserPrefsVoip").getVideoEffectsOnMsSinceKeptChoice();
        if (t != null) {
          var n = t + self.performance.now() - e;
          try {
            o("WAWebUserPrefsVoip").setVideoEffectsOnMsSinceKeptChoice(
              n >= h ? null : n,
            );
          } catch (e) {
            o("WALogger")
              .WARN(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [effects] could not store the time on",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          }
        }
      }
    }
    function Q(e) {
      var t = j(e),
        n = L();
      (n.blur === t.blur &&
        n.color === t.color &&
        n.image === t.image &&
        n.requested === t.requested &&
        n.status === t.status) ||
        (n.status !== "on" && t.status === "on"
          ? (b = self.performance.now())
          : n.status === "on" && t.status !== "on" && K(),
        (y = t),
        S.forEach(function (e) {
          return X(e);
        }));
    }
    function X(e) {
      try {
        e();
      } catch (e) {
        o("WALogger")
          .ERROR(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [effects] a listener failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("voip-effects-listener-failed");
      }
    }
    ((l.isVideoEffectsStopTemporary = f),
      (l.getVideoEffectsSnapshot = L),
      (l.isVideoEffectsRequested = E),
      (l.setVideoEffectsRequested = k),
      (l.turnVideoEffectsBackOn = I),
      (l.setBackgroundBlurStrength = T),
      (l.rememberBackgroundBlurStrength = D),
      (l.chooseBackgroundImage = x),
      (l.chooseBackgroundBlur = $),
      (l.chooseNoBackground = P),
      (l.blurInsteadOfBackgroundImage = N),
      (l.setVideoEffectsStatus = M),
      (l.stopVideoEffects = w),
      (l.hasVideoEffectsChoiceToRestore = A),
      (l.restoreRememberedVideoEffectsChoice = F),
      (l.takeUnseenVideoEffectsStop = O),
      (l.subscribeToVideoEffects = B),
      (l.subscribeToVideoEffectsStop = W));
  },
  98,
);
