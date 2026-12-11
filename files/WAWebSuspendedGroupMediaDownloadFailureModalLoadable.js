__d(
  "WAWebSuspendedGroupMediaDownloadFailureModalLoadable",
  [
    "fbt",
    "JSResourceForInteraction",
    "WAWebFbtCommon",
    "WAWebLazyLoadLoading.react",
    "WAWebLazyLoadedRetriable",
    "WDSButton.react",
    "WDSFlex.stylex",
    "nullthrows",
    "react",
    "react-loadable",
    "stylex",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react")),
      d = {
        loading: {
          height: "x1vd4hg5",
          outline: "x1a2a7pz",
          maxWidth: "x16xn7b0",
          position: "x1n2onr6",
          width: "xdzyupr",
          $$css: !0,
        },
      },
      m = r("WAWebLazyLoadedRetriable")(async function () {
        return r("nullthrows")(
          await r("JSResourceForInteraction")(
            "WAWebSuspendedGroupMediaDownloadFailureModal.react",
          )
            .__setRef("WAWebSuspendedGroupMediaDownloadFailureModalLoadable")
            .load(),
        );
      }, "SuspendedGroupMediaDownloadFailureModal"),
      p = r("react-loadable")({
        loader: m,
        delay: 0,
        loading: function (n) {
          var t = n.error,
            a = n.retry;
          return c.jsx(
            "div",
            babelHelpers.extends(
              {
                "aria-label": s._(/*BTDS*/ "").toString(),
                "aria-modal": !0,
                "data-testid": "suspended-group-download-alert-loading",
                role: "dialog",
                tabIndex: -1,
              },
              (e || (e = r("stylex"))).props(
                d.loading,
                t != null && o("WDSFlex.stylex").wdsFlex.flexCenter,
              ),
              {
                children:
                  t != null
                    ? c.jsx(r("WDSButton.react"), {
                        label: r("WAWebFbtCommon")("Try again"),
                        onPress: a,
                        testid: "suspended-group-download-alert-retry",
                      })
                    : c.jsx(r("WAWebLazyLoadLoading.react"), { error: !1 }),
              },
            ),
          );
        },
      });
    l.SuspendedGroupMediaDownloadFailureModalLoadable = p;
  },
  226,
);
