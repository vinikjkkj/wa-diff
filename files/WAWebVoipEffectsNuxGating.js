__d(
  "WAWebVoipEffectsNuxGating",
  [
    "WALogger",
    "WAWebCurrentMoment",
    "WAWebNux",
    "WAWebNuxAction",
    "WAWebUserPrefsNuxPreferences",
    "WAWebUserPrefsStore",
    "WAWebVoipVideoEffectsState",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "web_calling_effects_nux_shown_at",
      u = 864e5;
    function c() {
      var e, t;
      if (
        ((e =
          (t = o("WAWebUserPrefsNuxPreferences").getNUX(
            o("WAWebNux").NUX.WEB_CALLING_EFFECTS_NUX,
          )) == null
            ? void 0
            : t.views) != null
          ? e
          : 0) === 0
      )
        return null;
      var n = r("WAWebUserPrefsStore").getUser(s),
        a = typeof n == "string" ? Number(n) : NaN;
      return Number.isFinite(a) ? a : null;
    }
    function d() {
      if (
        o("WAWebVoipVideoEffectsState").isVideoEffectsRequested() ||
        !o("WAWebUserPrefsNuxPreferences").shouldShowNUX(
          o("WAWebNux").NUX.WEB_CALLING_EFFECTS_NUX,
        )
      )
        return !1;
      var e = c();
      return (
        e == null ||
        o("WAWebCurrentMoment").getCurrentMoment().valueOf() - e >= u
      );
    }
    function m() {
      return document.hasFocus() && d();
    }
    function p() {
      return !document.hasFocus() && d();
    }
    function _(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [effects] could not store the tooltip's state",
            ])),
        )
        .catching(r("getErrorSafe")(t));
    }
    function f(e) {
      try {
        var t;
        (t = e()) == null || t.catch(_);
      } catch (e) {
        _(e);
      }
    }
    function g() {
      (f(function () {
        return o("WAWebNuxAction").viewNux(
          o("WAWebNux").NUX.WEB_CALLING_EFFECTS_NUX,
        );
      }),
        f(function () {
          r("WAWebUserPrefsStore").setUser(
            s,
            String(o("WAWebCurrentMoment").getCurrentMoment().valueOf()),
          );
        }));
    }
    function h() {
      (f(function () {
        return o("WAWebUserPrefsNuxPreferences").shouldShowNUX(
          o("WAWebNux").NUX.WEB_CALLING_EFFECTS_NUX,
        )
          ? o("WAWebNuxAction").dismissNux(
              o("WAWebNux").NUX.WEB_CALLING_EFFECTS_NUX,
            )
          : null;
      }),
        o("WAWebUserPrefsNuxPreferences").NuxPrefsEvent.close(
          o("WAWebNux").NUX.WEB_CALLING_EFFECTS_NUX,
        ));
    }
    ((l.EFFECTS_NUX_SHOWN_AT_KEY = s),
      (l.shouldShowVideoEffectsNux = m),
      (l.isVideoEffectsNuxWaitingForFocus = p),
      (l.recordVideoEffectsNuxShown = g),
      (l.retireVideoEffectsNux = h));
  },
  98,
);
