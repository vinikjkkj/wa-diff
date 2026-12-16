__d(
  "WAWebVoipVideoEffectsState",
  [
    "WALogger",
    "WAWebUserPrefsVoip",
    "WAWebVoipBackgroundBlurLevel",
    "WAWebVoipBackgroundBlurStrength",
    "WAWebVoipColorBackground",
    "WAWebVoipVideoEffectsCallStats",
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
      S = !1,
      R = new Set(),
      L = new Set();
    function E() {
      if (y == null) {
        var e = o("WAWebUserPrefsVoip").getBackgroundImagePreference();
        y = Q({
          blur: j(),
          color: K(e),
          image: e,
          requested: o("WAWebUserPrefsVoip").getVideoEffectsEnabled(),
          status: "off",
        });
      }
      return y;
    }
    function k() {
      return E().requested;
    }
    function I(e) {
      U(e, e ? "turned_on" : "turned_off");
    }
    function T() {
      U(!0, "turned_back_on");
    }
    function D(e) {
      Y(babelHelpers.extends({}, E(), { blur: e }));
    }
    function x() {
      var e = E(),
        t = e.blur,
        n = e.color,
        r = e.image;
      H(t, r, n);
    }
    function $(e) {
      var t,
        n = E(),
        r =
          (t = o("WAWebVoipColorBackground").getBackgroundColor(e)) != null
            ? t
            : n.color;
      (H(n.blur, e, r),
        V(n, !0, "turned_on"),
        Y(babelHelpers.extends({}, n, { color: r, image: e, requested: !0 })));
    }
    function P() {
      var e = E(),
        t = Q(babelHelpers.extends({}, e, { image: null, requested: !0 }));
      (H(t.blur, null, t.color), V(e, !0, "turned_on"), Y(t));
    }
    function N() {
      var e = E();
      (H(e.blur, null, e.color),
        V(e, !1, "turned_off"),
        Y(babelHelpers.extends({}, e, { image: null, requested: !1 })));
    }
    function M() {
      var e = E(),
        t = Math.max(
          e.blur,
          o("WAWebVoipBackgroundBlurStrength").DEFAULT_BLUR_STRENGTH,
        );
      (H(t, null, e.color),
        Y(babelHelpers.extends({}, e, { blur: t, image: null })));
    }
    function w(e) {
      Y(babelHelpers.extends({}, E(), { status: e }));
    }
    function A(t, n) {
      var a = n === void 0 ? {} : n,
        i = a.detail,
        l = a.isRepeat,
        u = l === void 0 ? !1 : l,
        c = E();
      if (c.requested) {
        X();
        var d =
          f(t) &&
          (u ||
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
          d ? ", choice kept" : "",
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
          ),
          i != null && o("WAWebVoipVideoEffectsODS").logVideoEffects(i));
        try {
          (d
            ? u || o("WAWebUserPrefsVoip").setVideoEffectsOnMsSinceKeptChoice(0)
            : o("WAWebUserPrefsVoip").setVideoEffectsEnabled(!1),
            (S = !1));
        } catch (e) {
          ((v = v || d),
            (S = !d),
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [effects] could not store the stop",
                  ])),
              )
              .catching(r("getErrorSafe")(e)));
        }
        ((C = { atMs: self.performance.now(), keptChoice: d, reason: t }),
          o("WAWebVoipVideoEffectsCallStats").recordVideoEffectsCallStop(),
          Y(babelHelpers.extends({}, c, { requested: !1, status: "off" })),
          L.forEach(function (e) {
            return J(function () {
              return e(t);
            });
          }));
      }
    }
    function F() {
      return (
        !S && o("WAWebUserPrefsVoip").getVideoEffectsEnabled() !== E().requested
      );
    }
    function O() {
      if (!S) {
        var e = E(),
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
          Y(babelHelpers.extends({}, e, { requested: t })));
      }
    }
    function B() {
      var e = C;
      return (
        (C = null),
        e == null || self.performance.now() - e.atMs > g
          ? null
          : { keptChoice: e.keptChoice, reason: e.reason }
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
    function q(e) {
      return (
        L.add(e),
        function () {
          L.delete(e);
        }
      );
    }
    function U(e, t) {
      var n = E();
      (V(n, e, t), Y(babelHelpers.extends({}, n, { requested: e })));
    }
    function V(e, t, n) {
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
        (S = !z("the choice", function () {
          return o("WAWebUserPrefsVoip").setVideoEffectsEnabled(t);
        })));
    }
    function H(e, t, n) {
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
        z("the blur strength", function () {
          return o("WAWebUserPrefsVoip").setBackgroundBlurStrengthPreference(e);
        }),
        z("the background", function () {
          return o("WAWebUserPrefsVoip").setBackgroundImagePreference(t);
        }),
        G(n));
    }
    function G(e) {
      z("the color", function () {
        var t,
          n =
            (t = o("WAWebUserPrefsVoip").getBackgroundColorPreference()) != null
              ? t
              : o("WAWebVoipColorBackground").DEFAULT_BACKGROUND_COLOR;
        n !== e && o("WAWebUserPrefsVoip").setBackgroundColorPreference(e);
      });
    }
    function z(e, t) {
      try {
        return (t(), !0);
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [effects] could not store ",
                  "",
                ])),
              e,
            )
            .catching(r("getErrorSafe")(t)),
          !1
        );
      }
    }
    function j() {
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
    function K(e) {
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
    function Q(e) {
      return e.requested && e.image == null && e.blur === 0
        ? babelHelpers.extends({}, e, {
            blur: o("WAWebVoipBackgroundBlurStrength").DEFAULT_BLUR_STRENGTH,
          })
        : e;
    }
    function X() {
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
    function Y(e) {
      var t = Q(e),
        n = E();
      (n.blur === t.blur &&
        n.color === t.color &&
        n.image === t.image &&
        n.requested === t.requested &&
        n.status === t.status) ||
        (n.status !== "on" && t.status === "on"
          ? (b = self.performance.now())
          : n.status === "on" && t.status !== "on" && X(),
        (y = t),
        o("WAWebVoipVideoEffectsCallStats").recordVideoEffectsCallState(
          t.requested,
          t.status,
          self.performance.now(),
        ),
        R.forEach(function (e) {
          return J(e);
        }));
    }
    function J(e) {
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
      (l.getVideoEffectsSnapshot = E),
      (l.isVideoEffectsRequested = k),
      (l.setVideoEffectsRequested = I),
      (l.turnVideoEffectsBackOn = T),
      (l.setBackgroundBlurStrength = D),
      (l.rememberBackgroundBlurStrength = x),
      (l.chooseBackgroundImage = $),
      (l.chooseBackgroundBlur = P),
      (l.chooseNoBackground = N),
      (l.blurInsteadOfBackgroundImage = M),
      (l.setVideoEffectsStatus = w),
      (l.stopVideoEffects = A),
      (l.hasVideoEffectsChoiceToRestore = F),
      (l.restoreRememberedVideoEffectsChoice = O),
      (l.takeUnseenVideoEffectsStop = B),
      (l.subscribeToVideoEffects = W),
      (l.subscribeToVideoEffectsStop = q));
  },
  98,
);
