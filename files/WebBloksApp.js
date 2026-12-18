__d(
  "WebBloksApp",
  [
    "WebBloksAppAccessibilityStyles",
    "WebBloksEnvironmentContext",
    "WebBloksErrorBoundary",
    "WebBloksErrors",
    "WebBloksKeyboardModality",
    "WebBloksModalWrapper",
    "WebBloksObjectSet",
    "WebBloksParseResult",
    "WebBloksSSRUtils",
    "WebBloksScreenWrapper",
    "WebBloksStyle",
    "WebBloksToastPresenter",
    "WebBloksUtils",
    "react",
    "useFoldingAddressBar",
    "useWebBloksAccessibilityModule",
    "useWebBloksRefreshListener",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useEffect,
      d = u.useMemo,
      m = u.useRef,
      p = u.useState;
    function _(e) {
      var t,
        n = e._objectSetRef,
        a = e.appId,
        i = e.externalObjectSet,
        l = e.externalVariables,
        u = e.node,
        _ = e.onClose,
        b = e.onInitialRender,
        v = e.params,
        S = v === void 0 ? o("WebBloksUtils").EMPTY_OBJECT : v,
        R = o("WebBloksEnvironmentContext").useWebBloksEnvironment(),
        L = r("useWebBloksAccessibilityModule")(),
        E = L.FocusAppWrapper,
        k = p(function () {
          var e;
          return (
            i != null
              ? (e = i)
              : ((e = new (r("WebBloksObjectSet"))(R)), f(e, a, u, S)),
            n && (n.current = e),
            e
          );
        }),
        I = k[0];
      (c(function () {
        return o(
          "WebBloksKeyboardModality",
        ).installWebBloksKeyboardModalityTracker();
      }, []),
        c(
          function () {
            i != null && i.navigationManager.attachAndTriggerPopStateHandler();
          },
          [i],
        ));
      var T = p(function () {
          return I.navigationManager.getVisibleScreens();
        }),
        D = T[0],
        x = D.modal,
        $ = D.screens,
        P = T[1],
        N = p(function () {
          return $[0];
        }),
        M = N[0],
        w = m(!1);
      (c(
        function () {
          $.length > 0 || x != null
            ? (w.current = !0)
            : w.current && ((w.current = !1), _ == null || _());
        },
        [x, _, $.length],
      ),
        c(
          function () {
            return (
              I.navigationManager.attachNavigationListeners(),
              I.navigationManager.screenChangeListener.on(P),
              function () {
                (I.navigationManager.screenChangeListener.off(P),
                  I.navigationManager.destroy());
              }
            );
          },
          [I],
        ));
      var A = m(!0);
      (c(
        function () {
          if (A.current) A.current = !1;
          else {
            if (i != null) return;
            f(I, a, u, S);
          }
        },
        [I, a, u, S, i],
      ),
        r("useWebBloksRefreshListener")(I));
      var F = {};
      R.isRtl && (F = { direction: "rtl", textAlign: "right" });
      var O = r("useFoldingAddressBar")($),
        B = d(
          function () {
            return R.embedded === !0
              ? g.bloksAppEmbedded
              : O
                ? o("WebBloksStyle").classNames(
                    g.bloksAppFoldingAddressBar,
                    y.bloksAppFoldingAddressBarDVH,
                  )
                : o("WebBloksStyle").classNames(
                    g.bloksAppFullscreen,
                    h.bloksAppFullscreenDVH,
                    R.nonFABViewportFit ? C.nonFABViewportFitRoot : null,
                  );
          },
          [R.embedded, R.nonFABViewportFit, O],
        ),
        W = d(
          function () {
            return $.map(function (e) {
              var t;
              return s.jsx(
                o("WebBloksScreenWrapper").ScreenWrapper,
                {
                  screen: e,
                  externalVariables: l,
                  onInitialRender: e === M ? b : void 0,
                },
                (t = e.screenIdWithStackIndex) != null ? t : e.screenId,
              );
            });
          },
          [$, l, M, b],
        ),
        q = s.jsx(E, {
          children: s.jsxs("div", {
            style: babelHelpers.extends(
              {
                fontFamily: o("WebBloksUtils").getWrapperFontFamily(
                  R.fontFamilyMappings,
                ),
              },
              F,
              O ? { WebkitOverflowScrolling: "touch" } : null,
            ),
            "data-testid": void 0,
            className: o("WebBloksStyle").classNames(
              o("WebBloksAppAccessibilityStyles").ACCESSIBILITY_STYLES.outlines,
              B,
            ),
            children: [
              W,
              x &&
                s.jsx(
                  r("WebBloksModalWrapper"),
                  { modal: x, externalVariables: l },
                  (t = x.screenIdWithStackIndex) != null ? t : x.screenId,
                ),
              s.jsx(r("WebBloksToastPresenter"), { objectSet: I }),
            ],
          }),
        });
      return (
        I.environment.disableErrorBoundary !== !0 &&
          (q = s.jsx(r("WebBloksErrorBoundary"), {
            logger: I.environment.logger,
            children: q,
          })),
        q
      );
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f(e, t, n, a) {
      if (t == null && n == null)
        throw new (o("WebBloksErrors").WebBloksError)(
          "Both appId and node are null while creating initial screen",
        );
      if (
        (e.navigationManager.getScreenCount() +
          e.navigationManager.getModalCount() >
          0 && e.navigationManager.close("close_all"),
        n != null)
      )
        if (n instanceof r("WebBloksParseResult"))
          e.createInitialScreenWithParseResult(n, a);
        else if (n.screen_query_payload != null)
          e.createInitialScreenWithScreenQuery(n);
        else return e.createInitialScreenWithAppResponse(n, a);
      else if (t != null) return e.createInitialScreenWithAppId(t, a);
    }
    var g = o("WebBloksStyle").createStyles({
        bloksAppEmbedded: {
          position: "relative",
          height: "100%",
          width: "100%",
        },
        bloksAppFullscreen: { height: "100vh", width: "100%" },
        bloksAppFoldingAddressBar: {
          height: "auto !important",
          minHeight: "100vh !important",
          width: "100%",
          overflow: "visible !important",
          touchAction: "manipulation",
        },
      }),
      h = o("WebBloksStyle").createStylesIfSupported(
        { key: "height", value: "100dvh", type: "regular" },
        { bloksAppFullscreenDVH: { height: "100dvh !important" } },
      ),
      y = o("WebBloksStyle").createStylesIfSupported(
        { key: "min-height", value: "100dvh", type: "regular" },
        { bloksAppFoldingAddressBarDVH: { minHeight: "100dvh !important" } },
      ),
      C = o("WebBloksStyle").createStylesIfSupported(
        { key: "height", value: "100svh", type: "regular" },
        {
          nonFABViewportFitRoot: {
            height: "100svh !important",
            overflow: "hidden",
          },
        },
      ),
      b = { width: "100%", height: "100%" };
    ((l.WebBloksApp = _),
      (l.createInitialScreenForObjectSet = f),
      (l.bloksRootStyles = b));
  },
  98,
);
