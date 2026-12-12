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
    function m(e) {
      if (o("WAWebVoipBackgroundImages").isBackgroundImageUnusable(e)) {
        y({ id: e, state: "unusable" });
        return;
      }
      var t = { id: e, state: "loading" };
      y(t);
      var n = o("WAWebVoipVideoEffectsState").subscribeToVideoEffectsStop(
        function () {
          s === t && y(null);
        },
      );
      g(t, n);
    }
    function p(e) {
      y(null);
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
      var t = { state: "adding" };
      y(t);
      var n = o("WAWebVoipVideoEffectsState").subscribeToVideoEffectsStop(
        function () {
          s === t && y(null);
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
                : y({ state: e.status })));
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
      (t === e && y(null),
        o("WAWebVoipCustomBackground").removeCustomBackground(e),
        o("WAWebVoipVideoEffectsState").getVideoEffectsSnapshot().image === e &&
          o("WAWebVoipVideoEffectsState").blurInsteadOfBackgroundImage());
    }
    function g(t, n) {
      var a = t.id;
      o("WAWebVoipBackgroundImages")
        .getBackgroundImage(a)
        .then(
          function () {
            s === t &&
              (y(null),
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
                y({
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
    function h() {
      y(null);
    }
    function y(e) {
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
      (l.clearBackgroundPick = h));
  },
  98,
);
