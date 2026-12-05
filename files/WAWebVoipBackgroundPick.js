__d(
  "WAWebVoipBackgroundPick",
  [
    "WALogger",
    "WAWebVoipBackgroundImages",
    "WAWebVoipCustomBackground",
    "WAWebVoipVideoEffectsState",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 400,
      u = null,
      c = new Set();
    function d() {
      return u;
    }
    function m(e) {
      return (
        c.add(e),
        function () {
          c.delete(e);
        }
      );
    }
    function p(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.whileBrowsing,
        a = r === void 0 ? !1 : r;
      if (o("WAWebVoipBackgroundImages").isBackgroundImageUnusable(e)) {
        S({ id: e, state: "unusable" });
        return;
      }
      var i = o("WAWebVoipVideoEffectsState").getVideoEffectsSnapshot(),
        l = i.image,
        c = i.requested;
      if (a && c && l === e) {
        S(null);
        return;
      }
      var d = { id: e, state: "loading" };
      S(d);
      var m = o("WAWebVoipVideoEffectsState").subscribeToVideoEffectsStop(
        function () {
          u === d && S(null);
        },
      );
      a
        ? self.setTimeout(function () {
            u === d ? C(d, m) : m();
          }, s)
        : C(d, m);
    }
    function _(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.whileBrowsing,
        a = r === void 0 ? !1 : r;
      if (!a) {
        (S(null), y(e));
        return;
      }
      if (h() === e) {
        S(null);
        return;
      }
      var i = { room: e, state: "settling" };
      S(i);
      var l = o("WAWebVoipVideoEffectsState").subscribeToVideoEffectsStop(
        function () {
          u === i && e === "blur" && S(null);
        },
      );
      self.setTimeout(function () {
        (l(), u === i && (S(null), y(e)));
      }, s);
    }
    function f(e) {
      var t = { state: "adding" };
      S(t);
      var n = o("WAWebVoipVideoEffectsState").subscribeToVideoEffectsStop(
        function () {
          u === t && S(null);
        },
      );
      o("WAWebVoipCustomBackground")
        .makeCustomBackground(e)
        .then(function (e) {
          (n(),
            u === t &&
              (e.status === "made"
                ? p(
                    o("WAWebVoipCustomBackground").addCustomBackground(
                      e.picture,
                    ),
                  )
                : S({ state: e.status })));
        });
    }
    function g(e) {
      var t = (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          "id" in e
        ) {
          var t = e.id;
          return t;
        }
        return null;
      })(u);
      (t === e && S(null),
        o("WAWebVoipCustomBackground").removeCustomBackground(e),
        o("WAWebVoipVideoEffectsState").getVideoEffectsSnapshot().image === e &&
          o("WAWebVoipVideoEffectsState").blurInsteadOfBackgroundImage());
    }
    function h() {
      var e = o("WAWebVoipVideoEffectsState").getVideoEffectsSnapshot(),
        t = e.image,
        n = e.requested;
      return n ? (t == null ? "blur" : null) : "none";
    }
    function y(e) {
      e: {
        if (e === "none") {
          o("WAWebVoipVideoEffectsState").chooseNoBackground();
          break e;
        }
        if (e === "blur") {
          o("WAWebVoipVideoEffectsState").chooseBackgroundBlur();
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function C(t, n) {
      var a = t.id;
      o("WAWebVoipBackgroundImages")
        .getBackgroundImage(a)
        .then(
          function () {
            u === t &&
              (S(null),
              o("WAWebVoipVideoEffectsState").chooseBackgroundImage(a));
          },
          function (n) {
            (o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [effects] picked background ",
                    " failed to load",
                  ])),
                a,
              )
              .catching(r("getErrorSafe")(n)),
              u === t &&
                S({
                  id: a,
                  state: o(
                    "WAWebVoipBackgroundImages",
                  ).isBackgroundImageUnusable(a)
                    ? "unusable"
                    : "failed",
                }));
          },
        )
        .finally(n);
    }
    function b() {
      S(null);
    }
    function v() {
      var e, t;
      (((e = u) == null ? void 0 : e.state) === "loading" ||
        ((t = u) == null ? void 0 : t.state) === "settling") &&
        S(null);
    }
    function S(e) {
      e !== u &&
        ((u = e),
        c.forEach(function (e) {
          return e();
        }));
    }
    ((l.getBackgroundPick = d),
      (l.subscribeToBackgroundPick = m),
      (l.pickBackground = p),
      (l.pickRoom = _),
      (l.pickBackgroundPhoto = f),
      (l.removeBackgroundPhoto = g),
      (l.clearBackgroundPick = b),
      (l.dropPendingBackgroundPick = v));
  },
  98,
);
