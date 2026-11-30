__d(
  "AdsCreativeEditorUserFlowLoggingUtils",
  ["AdsCreativeEditorUserFlow", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = s.useEffect,
      c = s.useRef,
      d = s.useSyncExternalStore,
      m = new Map(),
      p = new Set(),
      _ = new Map(),
      f = 64;
    function g(e) {
      var t = c(null),
        n = c(e);
      return (
        u(
          function () {
            if (n.current !== e) {
              var r;
              (r = t.current) == null || r.cancelOnUnmount();
            }
            n.current = e;
          },
          [e],
        ),
        u(function () {
          return function () {
            var e;
            return (e = t.current) == null ? void 0 : e.cancelOnUnmount();
          };
        }, []),
        t
      );
    }
    function h() {
      var e = Array.from(m).filter(function (e) {
        var t = e[1];
        return !_.has(t);
      });
      if (!(e.length <= f)) {
        var t = new Map(m);
        for (var n of e.slice(0, e.length - f)) {
          var r = n[0];
          t.delete(r);
        }
        m = t;
      }
    }
    function y(e, t) {
      if (m.get(e) !== t) {
        var n = new Map(m);
        (n.set(e, t),
          (m = n),
          h(),
          p.forEach(function (e) {
            return e();
          }));
      }
    }
    function C(e) {
      return (
        p.add(e),
        function () {
          p.delete(e);
        }
      );
    }
    function b() {
      return m;
    }
    function v(e, t, n, r) {
      var o = d(C, b, b),
        a = r ? n : o.get(n);
      u(
        function () {
          var e;
          if (a != null)
            return (
              _.set(a, ((e = _.get(a)) != null ? e : 0) + 1),
              function () {
                var e,
                  t = ((e = _.get(a)) != null ? e : 1) - 1;
                (t === 0 ? _.delete(a) : _.set(a, t),
                  h(),
                  p.forEach(function (e) {
                    return e();
                  }));
              }
            );
        },
        [a],
      );
      var i = a != null ? "upload:" + a : "video:" + n;
      return g(e + ":" + t + ":" + i);
    }
    function S(e, t, n, r) {
      var o = r != null ? r : n;
      return (
        e && n != null && (o === t || (t === "video" && o === "localVideo"))
      );
    }
    function R(e, t, n, r) {
      r ? e == null || e.markError(t, n) : e == null || e.endFailure(t, n);
    }
    ((l.CREATIVE_EDITOR_OPERATION_TIMEOUT_MS = o(
      "AdsCreativeEditorUserFlow",
    ).CREATIVE_EDITOR_OPERATION_TIMEOUT_MS),
      (l.CreativeEditorUserFlowOwnerBoundary = o(
        "AdsCreativeEditorUserFlow",
      ).CreativeEditorUserFlowOwnerBoundary),
      (l.clearPlacementAssetCustomizationUserFlow = o(
        "AdsCreativeEditorUserFlow",
      ).clearPlacementAssetCustomizationUserFlow),
      (l.getPlacementAssetCustomizationUserFlow = o(
        "AdsCreativeEditorUserFlow",
      ).getPlacementAssetCustomizationUserFlow),
      (l.runCreativeEditorUserFlowAction = o(
        "AdsCreativeEditorUserFlow",
      ).runCreativeEditorUserFlowAction),
      (l.startCreativeEditorUserFlow = o(
        "AdsCreativeEditorUserFlow",
      ).startCreativeEditorUserFlow),
      (l.startPlacementAssetCustomizationUserFlow = o(
        "AdsCreativeEditorUserFlow",
      ).startPlacementAssetCustomizationUserFlow),
      (l.usePlacementAssetCustomizationUserFlow = o(
        "AdsCreativeEditorUserFlow",
      ).usePlacementAssetCustomizationUserFlow),
      (l.usePlacementAssetCustomizationUserFlowOwner = o(
        "AdsCreativeEditorUserFlow",
      ).usePlacementAssetCustomizationUserFlowOwner),
      (l.useCreativeEditorUserFlowRef = g),
      (l.rememberCreativeMediaUpload = y),
      (l.useCreativeVideoCropUserFlowRef = v),
      (l.isCreativeMediaCropWriteEligible = S),
      (l.reportCreativeEditorUserFlowError = R));
  },
  98,
);
