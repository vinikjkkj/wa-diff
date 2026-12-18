__d(
  "WAWebVoipBackgroundPick",
  [
    "WALogger",
    "WAWebVoipBackgroundImages",
    "WAWebVoipBackgroundPickStats",
    "WAWebVoipCustomBackground",
    "WAWebVoipLazyVideoEffectsProcessor",
    "WAWebVoipVideoEffectsState",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = null,
      u = new Set();
    function c() {
      return s;
    }
    function d(e) {
      return (
        u.add(e),
        function () {
          u.delete(e);
        }
      );
    }
    function m(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.isNewStockPick,
        a = r === void 0 ? !1 : r;
      if (o("WAWebVoipBackgroundImages").isBackgroundImageUnusable(e)) {
        (h(e, a), b({ id: e, state: "unusable" }));
        return;
      }
      o("WAWebVoipBackgroundPickStats").recordBackgroundChoice(e, a);
      var i = { id: e, state: "loading" };
      b(i);
      var l = o("WAWebVoipVideoEffectsState").subscribeToVideoEffectsStop(
        function () {
          s === i && b(null);
        },
      );
      (y(i, l), g(i, a));
    }
    function p(e) {
      (o("WAWebVoipBackgroundPickStats").recordBackgroundChoice(), b(null));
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
    function _(e) {
      o("WAWebVoipBackgroundPickStats").recordBackgroundChoice();
      var t = { state: "adding" };
      b(t);
      var n = o("WAWebVoipVideoEffectsState").subscribeToVideoEffectsStop(
        function () {
          s === t && b(null);
        },
      );
      o("WAWebVoipCustomBackground")
        .makeCustomBackground(e)
        .then(function (e) {
          (n(),
            s === t &&
              (e.status === "made"
                ? m(
                    o("WAWebVoipCustomBackground").addCustomBackground(
                      e.picture,
                    ),
                  )
                : b({ state: e.status })));
        });
    }
    function f(e) {
      var t = (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          "id" in e
        ) {
          var t = e.id;
          return t;
        }
        return null;
      })(s);
      (t === e && b(null),
        o("WAWebVoipCustomBackground").removeCustomBackground(e),
        o("WAWebVoipVideoEffectsState").getVideoEffectsSnapshot().image === e &&
          o("WAWebVoipVideoEffectsState").blurInsteadOfBackgroundImage());
    }
    function g(e, t) {
      t &&
        !o("WAWebVoipVideoEffectsState").getVideoEffectsSnapshot().requested &&
        o("WAWebVoipLazyVideoEffectsProcessor").requestBackgroundWarmup(
          function () {
            var t;
            return (
              ((t = s) == null ? void 0 : t.state) === "loading" &&
              s.id === e.id
            );
          },
        );
    }
    function h(e, t) {
      t
        ? (o("WAWebVoipBackgroundPickStats").recordBackgroundChoice(e, !0),
          o("WAWebVoipBackgroundPickStats").recordBackgroundPickLoad(!1))
        : o("WAWebVoipBackgroundPickStats").discardLoadingBackgroundPick();
    }
    function y(t, n) {
      var a = t.id;
      o("WAWebVoipBackgroundImages")
        .getBackgroundImage(a)
        .then(
          function () {
            s === t &&
              (o("WAWebVoipBackgroundPickStats").recordBackgroundPickLoad(!0),
              b(null),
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
              s === t &&
                (o("WAWebVoipBackgroundPickStats").recordBackgroundPickLoad(!1),
                b({
                  id: a,
                  state: o(
                    "WAWebVoipBackgroundImages",
                  ).isBackgroundImageUnusable(a)
                    ? "unusable"
                    : "failed",
                })));
          },
        )
        .finally(n);
    }
    function C() {
      (o("WAWebVoipBackgroundPickStats").discardLoadingBackgroundPick(),
        b(null));
    }
    function b(e) {
      e !== s &&
        ((s = e),
        u.forEach(function (e) {
          return e();
        }));
    }
    ((l.getBackgroundPick = c),
      (l.subscribeToBackgroundPick = d),
      (l.pickBackground = m),
      (l.pickRoom = p),
      (l.pickBackgroundPhoto = _),
      (l.removeBackgroundPhoto = f),
      (l.clearBackgroundPick = C));
  },
  98,
);
