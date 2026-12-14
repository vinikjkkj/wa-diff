__d(
  "WAWebGroupMembershipFormNewGroupEditorDrawerLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "WAWebLoadingDrawer.react",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebGroupMembershipFormNewGroupEditorDrawer.react",
        )
          .__setRef("WAWebGroupMembershipFormNewGroupEditorDrawerLoadable")
          .load();
        return e;
      }, "GroupMembershipFormNewGroupEditorDrawer"),
      c = r("WAWebLoadable")({
        loader: u,
        loading: function (t) {
          return s.jsx(r("WAWebLoadingDrawer.react"), {
            error: !!t.error,
            cancellable: !1,
          });
        },
      });
    l.GroupMembershipFormNewGroupEditorDrawerLoadable = c;
  },
  98,
);
