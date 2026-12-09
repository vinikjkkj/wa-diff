__d(
  "WAWebPowerAdminHubPeopleContactInfoLoadable",
  [
    "fbt",
    "CometHeroHoldTrigger.react",
    "JSResourceForInteraction",
    "WAWebDrawer.react",
    "WAWebDrawerBody.react",
    "WAWebDrawerHeader.react",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "WAWebTabOrder",
    "WDSButton.react",
    "WDSSpinner.react",
    "WDSText.react",
    "react",
    "useWAWebUIM",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = e.useRef,
      d = r("WAWebLoadable")({
        loader: r("WAWebLazyLoadedRetriable")(function () {
          return r("JSResourceForInteraction")(
            "WAWebPowerAdminHubPeopleContactInfo.react",
          )
            .__setRef("WAWebPowerAdminHubPeopleContactInfoLoadable")
            .load();
        }, "PowerAdminHubPeopleContactInfo"),
        renderLoadingImmediately: !0,
        loading: function (t) {
          var e = t.error,
            n = t.retry;
          return u.jsx(p, { error: e, retry: n });
        },
      }),
      m = d;
    function p(e) {
      var t = e.error,
        n = e.retry,
        a = r("useWAWebUIM")(),
        i = c(null),
        l = function () {
          a == null || a.requestDismiss();
        },
        d = function (t) {
          var e = t.currentTarget;
          if (e.ownerDocument.activeElement === e) {
            var r;
            (r = i.current) == null || r.focus({ preventScroll: !0 });
          }
          n();
        };
      return u.jsxs(r("WAWebDrawer.react"), {
        disableNavigationLogging: !0,
        children: [
          u.jsx(r("CometHeroHoldTrigger.react"), {
            description: "WAWebPowerAdminHubPeopleContactInfoLoading",
            hold: !0,
          }),
          u.jsx(o("WAWebDrawerHeader.react").DrawerHeader, {
            backOrCancelTabOrder: o("WAWebTabOrder").TAB_ORDER.DRAWER_CONTENT,
            onCancel: l,
            type: o("WAWebDrawerHeader.react").DRAWER_HEADER_TYPE.SMALL,
          }),
          u.jsxs(r("WAWebDrawerBody.react"), {
            ref: i,
            tabIndex: -1,
            testid: "power_admin_hub_contact_info_loading",
            theme: "center-content",
            children: [
              u.jsx("div", {
                "data-testid": "power_admin_hub_contact_info_status",
                role: "status",
                children:
                  t != null &&
                  u.jsx(r("WDSText.react"), {
                    colorName: "contentDefault",
                    type: "Body2",
                    children: s._(/*BTDS*/ ""),
                  }),
              }),
              t == null
                ? u.jsx(r("WDSSpinner.react"), {
                    testid: "power_admin_hub_contact_info_spinner",
                  })
                : u.jsx(r("WDSButton.react"), {
                    label: s._(/*BTDS*/ ""),
                    onPress: d,
                    tabOrder: o("WAWebTabOrder").TAB_ORDER.DRAWER_CONTENT,
                    testid: "power_admin_hub_contact_info_retry",
                    variant: "borderless",
                  }),
            ],
          }),
        ],
      });
    }
    ((p.displayName = p.name + " [from " + i.id + "]"), (l.default = m));
  },
  226,
);
