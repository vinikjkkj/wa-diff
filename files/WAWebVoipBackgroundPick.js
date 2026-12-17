__d(
  "WAWebVoipBackgroundPick",
  [
    "WALogger",
    "WAWebVoipBackgroundImages",
    "WAWebVoipBackgroundPickStats",
    "WAWebVoipCustomBackground",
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
        (g(e, a), C({ id: e, state: "unusable" }));
        return;
      }
      o("WAWebVoipBackgroundPickStats").recordBackgroundChoice(e, a);
      var i = { id: e, state: "loading" };
      C(i);
      var l = o("WAWebVoipVideoEffectsState").subscribeToVideoEffectsStop(
        function () {
          s === i && C(null);
        },
      );
      h(i, l);
    }
    function p(e) {
      (o("WAWebVoipBackgroundPickStats").recordBackgroundChoice(), C(null));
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
      C(t);
      var n = o("WAWebVoipVideoEffectsState").subscribeToVideoEffectsStop(
        function () {
          s === t && C(null);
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
                : C({ state: e.status })));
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
      (t === e && C(null),
        o("WAWebVoipCustomBackground").removeCustomBackground(e),
        o("WAWebVoipVideoEffectsState").getVideoEffectsSnapshot().image === e &&
          o("WAWebVoipVideoEffectsState").blurInsteadOfBackgroundImage());
    }
    function g(e, t) {
      t
        ? (o("WAWebVoipBackgroundPickStats").recordBackgroundChoice(e, !0),
          o("WAWebVoipBackgroundPickStats").recordBackgroundPickLoad(!1))
        : o("WAWebVoipBackgroundPickStats").discardLoadingBackgroundPick();
    }
    function h(t, n) {
      var a = t.id;
      o("WAWebVoipBackgroundImages")
        .getBackgroundImage(a)
        .then(
          function () {
            s === t &&
              (o("WAWebVoipBackgroundPickStats").recordBackgroundPickLoad(!0),
              C(null),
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
                C({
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
    function y() {
      (o("WAWebVoipBackgroundPickStats").discardLoadingBackgroundPick(),
        C(null));
    }
    function C(e) {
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
      (l.clearBackgroundPick = y));
  },
  98,
);
