__d(
  "WebBloksModalWrapper",
  [
    "WebBloksFocusScopeQueries",
    "WebBloksScreenHost",
    "WebBloksScreenWrapper",
    "WebBloksStyle",
    "react",
    "useWebBloksAccessibilityModule",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e,
      c = u.useEffect,
      d = u.useId,
      m = u.useLayoutEffect,
      p = u.useRef,
      _ = u.useState,
      f = 'h1, h2, h3, h4, h5, h6, [role="heading"]';
    function g(e) {
      var t = e.externalVariables,
        n = e.modal,
        a = r("useWebBloksAccessibilityModule")(),
        i = a.FocusRegion,
        l = _(n.value),
        u = l[0],
        g = l[1],
        y = p(null),
        C = d(),
        b = _(null),
        v = b[0],
        S = b[1],
        R = n.objectSet.environment.gkx.getGK(
          "wbloks_modal_dialog_name_from_heading",
        );
      (c(
        function () {
          return (
            n.stateChangeListener.on(g),
            function () {
              n.stateChangeListener.off(g);
            }
          );
        },
        [n],
      ),
        m(
          function () {
            var e = y.current;
            if (!(!R || v != null || e == null)) {
              var t = function () {
                var t = e.querySelector(f);
                return t == null
                  ? !1
                  : (t.id === "" && (t.id = C), S(t.id), !0);
              };
              if (!t()) {
                var n = new MutationObserver(function (e, n) {
                  t() && n.disconnect();
                });
                return (
                  n.observe(e, { childList: !0, subtree: !0 }),
                  function () {
                    return n.disconnect();
                  }
                );
              }
            }
          },
          [C, R, v],
        ));
      var L = n.objectSet,
        E = n.options,
        k = E.initialTreeResources,
        I = E.loadingScreen,
        T = E.ownerContext,
        D =
          u.state === "ready"
            ? s.jsx(
                r("WebBloksScreenHost"),
                { screen: n, externalVariables: t },
                n.screenId,
              )
            : u.state === "loading" && I
              ? o("WebBloksScreenWrapper").renderLoadingNode(L, I, k, T)
              : null;
      return (
        n.options.outerScreenComponent
          ? (D = n.options.outerScreenComponent(D))
          : (D = s.jsx("div", { className: h.modalContainer, children: D })),
        s.jsx(i, {
          autoFocusQuery: o("WebBloksFocusScopeQueries").dialogScopeQuery,
          autoRestoreFocus: !0,
          containFocusQuery: o("WebBloksFocusScopeQueries").tabbableScopeQuery,
          children: s.jsx("div", {
            "aria-labelledby": v != null ? v : void 0,
            "aria-modal": !0,
            ref: y,
            role: "dialog",
            children: D,
          }),
        })
      );
    }
    g.displayName = g.name + " [from " + i.id + "]";
    var h = o("WebBloksStyle").createStyles({
      modalContainer: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
      },
    });
    l.default = g;
  },
  98,
);
