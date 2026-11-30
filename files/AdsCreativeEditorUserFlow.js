__d(
  "AdsCreativeEditorUserFlow",
  [
    "AdsManagerQPLUserFlowLogger",
    "CometPlaceholder.react",
    "QPLUserFlow",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useEffect,
      d = u.useSyncExternalStore,
      m = 6e5,
      p = 1,
      _ = null,
      f = new Set();
    function g(e, t) {
      var n = p++,
        a = !1,
        i = !1;
      o("AdsManagerQPLUserFlowLogger").start(e, {
        cancelExisting: !0,
        cancelOnUnload: !0,
        instanceKey: n,
        timeoutInMs: t,
        trackedForLoss: !0,
      });
      function l(e) {
        a || ((a = !0), e());
      }
      return {
        endSuccess: function () {
          return l(function () {
            return r("QPLUserFlow").endSuccess(e, { instanceKey: n });
          });
        },
        endFailure: function (o, a) {
          return l(function () {
            return r("QPLUserFlow").endFailure(e, o, {
              error: a,
              instanceKey: n,
            });
          });
        },
        endCancel: function () {
          return l(function () {
            return r("QPLUserFlow").endCancel(e, { instanceKey: n });
          });
        },
        cancelOnUnmount: function () {
          i ||
            l(function () {
              return r("QPLUserFlow").endCancel(e, {
                cancelReason: 615,
                instanceKey: n,
              });
            });
        },
        markError: function (o, i) {
          a || r("QPLUserFlow").markError(e, o, { error: i, instanceKey: n });
        },
        moveToBackground: function () {
          i = !0;
        },
        moveToForeground: function () {
          i = !1;
        },
      };
    }
    function h(e) {
      var t;
      ((t = _) == null || t.cancelOnUnmount(),
        (_ = g(e, 18e5)),
        f.forEach(function (e) {
          return e();
        }));
    }
    function y() {
      var e;
      ((e = _) == null || e.cancelOnUnmount(),
        (_ = null),
        f.forEach(function (e) {
          return e();
        }));
    }
    function C() {
      return _;
    }
    function b(e) {
      return (
        f.add(e),
        function () {
          f.delete(e);
        }
      );
    }
    function v() {
      return d(b, C, function () {
        return null;
      });
    }
    function S(e) {
      var t = v();
      (c(
        function () {
          e || t == null || t.cancelOnUnmount();
        },
        [t, e],
      ),
        c(function () {
          return function () {
            var e;
            return (e = C()) == null ? void 0 : e.cancelOnUnmount();
          };
        }, []));
    }
    function R(e) {
      var t = e.children,
        n = e.isVisible;
      return (
        S(n),
        s.jsx(r("CometPlaceholder.react"), {
          fallback: null,
          name: i.id,
          children: t,
        })
      );
    }
    R.displayName = R.name + " [from " + i.id + "]";
    function L(e, t, n) {
      n === void 0 && (n = !1);
      try {
        return t();
      } catch (t) {
        var o = typeof n == "function" ? n() : n;
        throw (
          o
            ? (e == null || e.moveToForeground(),
              e == null || e.markError("apply_failed", r("getErrorSafe")(t)))
            : e == null || e.endFailure("apply_failed", r("getErrorSafe")(t)),
          t
        );
      }
    }
    ((l.CREATIVE_EDITOR_OPERATION_TIMEOUT_MS = m),
      (l.startCreativeEditorUserFlow = g),
      (l.startPlacementAssetCustomizationUserFlow = h),
      (l.clearPlacementAssetCustomizationUserFlow = y),
      (l.getPlacementAssetCustomizationUserFlow = C),
      (l.usePlacementAssetCustomizationUserFlow = v),
      (l.usePlacementAssetCustomizationUserFlowOwner = S),
      (l.CreativeEditorUserFlowOwnerBoundary = R),
      (l.runCreativeEditorUserFlowAction = L));
  },
  98,
);
