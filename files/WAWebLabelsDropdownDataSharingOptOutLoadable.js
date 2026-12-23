__d(
  "WAWebLabelsDropdownDataSharingOptOutLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebNullFunc",
    "react",
    "react-loadable",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebLabelsDropdownDataSharingOptOut.react",
        )
          .__setRef("WAWebLabelsDropdownDataSharingOptOutLoadable")
          .load();
        return e;
      }, "LabelsDropdownDataSharingOptOut"),
      c = r("react-loadable")({
        loader: u,
        loading: o("WAWebNullFunc").returnNull,
      });
    function d(e) {
      return e.isShown ? s.jsx(c, babelHelpers.extends({}, e)) : null;
    }
    ((d.displayName = d.name + " [from " + i.id + "]"), (l.default = d));
  },
  98,
);
