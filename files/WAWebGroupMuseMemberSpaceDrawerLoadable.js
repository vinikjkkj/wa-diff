__d(
  "WAWebGroupMuseMemberSpaceDrawerLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadingDrawer.react",
    "react",
    "react-loadable",
    "useWAWebHatchDrawerChatGuard",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["onClose"],
      s,
      u = s || (s = o("react")),
      c = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebGroupMuseMemberSpaceDrawer.react",
        )
          .__setRef("WAWebGroupMuseMemberSpaceDrawerLoadable")
          .load();
        return e;
      }, "WAWebGroupMuseMemberSpaceDrawer"),
      d = r("react-loadable")({
        loader: c,
        loading: function (t) {
          return u.jsx(r("WAWebLoadingDrawer.react"), { error: !!t.error });
        },
      });
    function m(t) {
      var n = t.onClose,
        o = babelHelpers.objectWithoutPropertiesLoose(t, e);
      return (
        r("useWAWebHatchDrawerChatGuard")(n, function (e) {
          return e.id.equals(o.groupWid);
        }),
        u.jsx(d, babelHelpers.extends({}, o))
      );
    }
    ((m.displayName = m.name + " [from " + i.id + "]"),
      (l.WAWebGroupMuseMemberSpaceDrawerLoadable = m));
  },
  98,
);
