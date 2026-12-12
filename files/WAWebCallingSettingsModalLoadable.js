__d(
  "WAWebCallingSettingsModalLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "WAWebLoadingModal.react",
    "WAWebSettingsFBT",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebCallingSettingsModal.react",
        )
          .__setRef("WAWebCallingSettingsModalLoadable")
          .load();
        return e;
      }, "WAWebCallingSettingsModalLoadable"),
      c = r("WAWebLoadable")({
        loader: u,
        loading: function (t) {
          return s.jsx(r("WAWebLoadingModal.react"), {
            error: !!t.error,
            title: o("WAWebSettingsFBT").callingSettingsTitle(),
          });
        },
      });
    l.WAWebCallingSettingsModalLoadable = c;
  },
  98,
);
