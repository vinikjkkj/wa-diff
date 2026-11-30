__d(
  "CometWarningScreenContext",
  ["emptyFunction", "react", "useStatesInMap"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.createContext,
      d = u.useCallback,
      m = u.useContext,
      p = u.useMemo,
      _ = c({
        makeContentVisibleDespiteOverlay: r("emptyFunction"),
        overlaySettings: {
          additionalRequiredHeight: 0,
          isContentVisibleDespiteOverlay: null,
          isOnFeedMedia: !1,
          overlayExists: !1,
          overlayShown: !1,
          parentRenderInstructions: "CLIP_TO_MEDIA",
          videoController: null,
        },
        setAdditionalRequiredHeight: r("emptyFunction"),
        setIsOnFeedMedia: r("emptyFunction"),
        setOverlayExists: r("emptyFunction"),
        setParentRenderInstructions: r("emptyFunction"),
        showOverlay: r("emptyFunction"),
      });
    function f(e) {
      var t = e.children,
        n = e.identifier,
        o = e.isOnFeedMedia,
        a = e.overlayExists,
        i = e.overlayShownOverride,
        l = e.videoController,
        u = r("useStatesInMap")(n, {
          additionalRequiredHeight: 0,
          isContentVisibleDespiteOverlay: null,
          isOnFeedMedia: o,
          overlayExists: a,
          overlayShown: i != null ? i : a,
          parentRenderInstructions: "CLIP_TO_MEDIA",
          videoController: l,
        }),
        c = u[0],
        m = u[1],
        f = d(
          function (e) {
            m(function (t) {
              return babelHelpers.extends({}, t, { overlayShown: e });
            });
          },
          [m],
        ),
        g = d(
          function (e) {
            m(function (t) {
              return babelHelpers.extends({}, t, {
                isContentVisibleDespiteOverlay: e,
              });
            });
          },
          [m],
        ),
        h = d(
          function (e) {
            m(function (t) {
              return babelHelpers.extends({}, t, { overlayExists: e });
            });
          },
          [m],
        ),
        y = d(
          function (e) {
            m(function (t) {
              return babelHelpers.extends({}, t, { isOnFeedMedia: e });
            });
          },
          [m],
        ),
        C = d(
          function (e) {
            m(function (t) {
              return babelHelpers.extends({}, t, {
                additionalRequiredHeight: e,
              });
            });
          },
          [m],
        ),
        b = d(
          function (e) {
            m(function (t) {
              return babelHelpers.extends({}, t, {
                parentRenderInstructions: e,
              });
            });
          },
          [m],
        ),
        v = p(
          function () {
            return {
              makeContentVisibleDespiteOverlay: g,
              overlaySettings: c,
              setAdditionalRequiredHeight: C,
              setIsOnFeedMedia: y,
              setOverlayExists: h,
              setParentRenderInstructions: b,
              showOverlay: f,
            };
          },
          [c, C, f, g, h, b, y],
        );
      return s.jsx(_.Provider, { value: v, children: t });
    }
    f.displayName = f.name + " [from " + i.id + "]";
    function g() {
      var e = m(_),
        t = e.overlaySettings;
      return t.overlayExists;
    }
    function h() {
      var e = m(_),
        t = e.overlaySettings;
      return t.videoController;
    }
    function y() {
      var e = m(_),
        t = e.overlaySettings;
      return t.overlayShown;
    }
    function C() {
      var e = m(_),
        t = e.overlaySettings;
      return t.isOnFeedMedia;
    }
    function b() {
      var e = m(_),
        t = e.overlaySettings;
      return t.isContentVisibleDespiteOverlay;
    }
    function v() {
      var e = y(),
        t = b();
      return e ? t : !0;
    }
    function S() {
      var e = m(_),
        t = e.overlaySettings;
      return t.additionalRequiredHeight;
    }
    function R() {
      var e = m(_),
        t = e.overlaySettings;
      return t.parentRenderInstructions;
    }
    function L() {
      var e = m(_),
        t = e.showOverlay;
      return t;
    }
    function E() {
      var e = m(_),
        t = e.makeContentVisibleDespiteOverlay;
      return t;
    }
    function k() {
      var e = m(_),
        t = e.setOverlayExists;
      return t;
    }
    function I() {
      var e = m(_),
        t = e.setIsOnFeedMedia;
      return t;
    }
    function T() {
      var e = m(_),
        t = e.setAdditionalRequiredHeight;
      return t;
    }
    function D() {
      var e = m(_),
        t = e.setParentRenderInstructions;
      return t;
    }
    ((l.CometWarningScreenContextProvider = f),
      (l.useHasOverlay = g),
      (l.useHasVideoController = h),
      (l.useIsOverlayShown = y),
      (l.useIsOnFeedMedia = C),
      (l.useIsContentVisibleDespiteOverlay = b),
      (l.useIsContentVisible = v),
      (l.useAdditionalRequiredHeight = S),
      (l.useParentRenderInstructions = R),
      (l.useShowOverlay = L),
      (l.useMakeContentVisibleDespiteOverlay = E),
      (l.useSetOverlayExists = k),
      (l.useSetIsOnFeedMedia = I),
      (l.useSetAdditionalRequiredHeight = T),
      (l.useSetParentRenderInstructions = D));
  },
  98,
);
