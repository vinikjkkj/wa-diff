__d(
  "WAWebDeactivatedUserMsgBarLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebDeactivatedUserMsgBar.react",
        )
          .__setRef("WAWebDeactivatedUserMsgBarLoadable")
          .load();
        return e;
      }, "DeactivatedUserMsgBar"),
      c = r("WAWebLoadable")({
        loader: u,
        renderLoadingImmediately: !0,
        loading: function () {
          return s.jsx(d, {});
        },
      });
    function d() {
      return s.jsx("div", { "data-testid": "deactivated-user-msgbar-loading" });
    }
    ((d.displayName = d.name + " [from " + i.id + "]"),
      (l.WAWebDeactivatedUserMsgBarLoadable = c));
  },
  98,
);
