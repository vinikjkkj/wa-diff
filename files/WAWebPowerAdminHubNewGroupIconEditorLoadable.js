__d(
  "WAWebPowerAdminHubNewGroupIconEditorLoadable",
  [
    "fbt",
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "WDSButton.react",
    "WDSSpinner.react",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = 500,
      d = 32,
      m = r("WAWebLoadable")({
        loader: r("WAWebLazyLoadedRetriable")(function () {
          return r("JSResourceForInteraction")(
            "WAWebPowerAdminHubNewGroupIconEditor.react",
          )
            .__setRef("WAWebPowerAdminHubNewGroupIconEditorLoadable")
            .load();
        }, "PowerAdminHubNewGroupIconEditor"),
        renderLoadingImmediately: !0,
        loading: function (t) {
          var e = t.error,
            n = t.retry;
          return u.jsx("div", {
            className:
              "x6s0dn4 x16w0wmm xuqqiot x1lkg3h2 x17mbzc4 xcouhex xvktan5 x78zum5 xdt5ytf x1egiwwb xl56j7k xs8sm83 xw7nakj x1f0uite xvue9z",
            "aria-label": String(
              e == null ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
            ),
            "aria-modal": "true",
            "data-testid": "power_admin_hub_new_group_icon_editor_loading",
            role: "dialog",
            children:
              e == null
                ? u.jsx(r("WDSSpinner.react"), {
                    testid: "power_admin_hub_new_group_icon_editor_spinner",
                  })
                : u.jsx(r("WDSButton.react"), {
                    label: s._(/*BTDS*/ ""),
                    onPress: n,
                    testid: "power_admin_hub_new_group_icon_editor_retry",
                    variant: "borderless",
                  }),
          });
        },
      }),
      p = m;
    l.default = p;
  },
  226,
);
