__d(
  "WAWebGroupAdminHubGroupInfoLoadable",
  [
    "fbt",
    "JSResourceForInteraction",
    "WAWebDrawerBody.react",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "WAWebTabOrder",
    "WDSButton.react",
    "WDSSpinner.react",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = r("WAWebLoadable")({
        loader: r("WAWebLazyLoadedRetriable")(function () {
          return r("JSResourceForInteraction")(
            "WAWebGroupAdminHubGroupInfo.react",
          )
            .__setRef("WAWebGroupAdminHubGroupInfoLoadable")
            .load();
        }, "GroupAdminHubGroupInfo"),
        renderLoadingImmediately: !0,
        loading: function (t) {
          var e = t.error,
            n = t.retry;
          return u.jsx(r("WAWebDrawerBody.react"), {
            ariaLabel: s._(/*BTDS*/ ""),
            ariaRole: "status",
            testid: "group_admin_hub_group_info_loading",
            theme: "center-content",
            children:
              e == null
                ? u.jsx(r("WDSSpinner.react"), {
                    testid: "group_admin_hub_group_info_spinner",
                  })
                : u.jsx(r("WDSButton.react"), {
                    label: s._(/*BTDS*/ ""),
                    onPress: function (t) {
                      var e;
                      ((e = t.currentTarget.closest(
                        '[data-testid="group_admin_hub_group_info_pane"]',
                      )) == null || e.focus({ preventScroll: !0 }),
                        n());
                    },
                    tabOrder: o("WAWebTabOrder").TAB_ORDER.DRAWER_CONTENT,
                    testid: "group_admin_hub_group_info_retry",
                    variant: "borderless",
                  }),
          });
        },
      }),
      d = c;
    l.default = d;
  },
  226,
);
