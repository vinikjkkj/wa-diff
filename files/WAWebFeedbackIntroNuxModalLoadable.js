__d(
  "WAWebFeedbackIntroNuxModalLoadable",
  [
    "fbt",
    "JSResourceForInteraction",
    "WAWebFbtCommon",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "WAWebTimeSpentLoggingNavigation",
    "WDSButtonGroup.react",
    "WDSDialog.react",
    "WDSDialogBridge",
    "WDSDialogDismissRegistry",
    "WDSSpinner.react",
    "react",
    "tabbable",
    "useWAWebFocusOnMount",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = e,
      d = c.useContext,
      m = c.useMemo,
      p = c.useRef,
      _ = u.createContext(null),
      f = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebFeedbackIntroNuxModal.react",
        )
          .__setRef("WAWebFeedbackIntroNuxModalLoadable")
          .load();
        return e;
      }, "FeedbackIntroNuxModal"),
      g = r("WAWebLoadable")({
        loader: f,
        renderLoadingImmediately: !0,
        loading: function (t) {
          return u.jsx(y, { error: !!t.error, retry: t.retry });
        },
      });
    function h(e) {
      var t = e.isCurrent,
        n = e.onAcknowledge,
        r = e.onClose,
        o = e.onPresented;
      return u.jsx(_.Provider, {
        value: m(
          function () {
            return { isCurrent: t, onClose: r };
          },
          [t, r],
        ),
        children: u.jsx(C, {
          children: u.jsx(g, {
            isCurrent: t,
            onAcknowledge: n,
            onClose: r,
            onPresented: o,
          }),
        }),
      });
    }
    h.displayName = h.name + " [from " + i.id + "]";
    function y(e) {
      var t = e.error,
        n = e.retry,
        a = d(_),
        i = function () {
          a == null || a.onClose();
        },
        l = function () {
          (a == null ? void 0 : a.isCurrent()) === !0 && n();
        };
      (o("WAWebTimeSpentLoggingNavigation").useTsNavigation({
        surface: "unknown",
        viewName: "loading-confirm",
      }),
        o("WDSDialogDismissRegistry").useWDSDialogDismissHandler(!0, i));
      var c = s._(/*BTDS*/ "");
      return u.jsx(r("WDSDialog.react"), {
        open: !0,
        title: c,
        headerType: "expressive",
        layoutType: "expressive",
        testid: "feedback-intro-loading",
        onDismiss: i,
        footer: u.jsx(r("WDSButtonGroup.react"), {
          orientation: "stacked",
          width: "fill",
          primaryButtonProps: {
            label: r("WAWebFbtCommon")(t ? "Try again" : "Cancel"),
            onPress: t ? l : i,
            testid: "feedback-intro-loading-action",
          },
          secondaryButtonProps: t
            ? { label: r("WAWebFbtCommon")("Cancel"), onPress: i }
            : void 0,
        }),
        children:
          !t &&
          u.jsx("div", {
            className: "x6s0dn4 x78zum5 xl56j7k",
            role: "status",
            "aria-label": c.toString(),
            "aria-busy": !0,
            "data-testid": "feedback-intro-loading-progress",
            children: u.jsx(r("WDSSpinner.react"), { size: 50 }),
          }),
      });
    }
    y.displayName = y.name + " [from " + i.id + "]";
    function C(e) {
      var t = e.children,
        n = p(null);
      return (
        r("useWAWebFocusOnMount")({ preventScroll: !0 }, function () {
          var e,
            t = n.current;
          if (!(t == null || !t.isConnected || t.closest("[inert]") != null)) {
            var r = o("WDSDialogBridge").getWDSDialogContentContainer(t);
            r != null &&
              ((r.contains(document.activeElement) &&
                !o("WDSDialogBridge").isWDSDialogFocusPlaceholder(
                  r,
                  document.activeElement,
                )) ||
                ((e = o("tabbable").tabbable(t)[0]) != null
                  ? e
                  : o("WDSDialogBridge").getWDSDialogFocusFallback(r)
                ).focus({ preventScroll: !0 }));
          }
        }),
        u.jsx("div", {
          ref: n,
          "data-testid": "feedback-intro-focus",
          children: t,
        })
      );
    }
    ((C.displayName = C.name + " [from " + i.id + "]"),
      (l.FeedbackIntroNuxModalLoadable = h));
  },
  226,
);
