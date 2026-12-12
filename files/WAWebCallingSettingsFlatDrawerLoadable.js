__d(
  "WAWebCallingSettingsFlatDrawerLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "WAWebLoadingDrawer.react",
    "WAWebSettingsFBT",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebCallingSettingsFlatDrawer.react",
        )
          .__setRef("WAWebCallingSettingsFlatDrawerLoadable")
          .load();
        return e;
      }, "WAWebCallingSettingsFlatDrawerLoadable"),
      c = r("WAWebLoadable")({
        loader: u,
        loading: function (t) {
          return s.jsx(r("WAWebLoadingDrawer.react"), {
            error: !!t.error,
            title: o("WAWebSettingsFBT").callingSettingsTitle(),
          });
        },
      });
    l.WAWebCallingSettingsFlatDrawerLoadable = c;
  },
  98,
);
