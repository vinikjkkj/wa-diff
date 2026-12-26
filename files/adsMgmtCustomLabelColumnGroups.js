__d(
  "adsMgmtCustomLabelColumnGroups",
  [
    "AdsMgmtColumn",
    "AdsMgmtColumns",
    "AdsMgmtCustomLabelsStringOperations",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      r("observeRuntimeType")(
        e,
        "adsMgmtCustomLabelColumnGroups.getCustomLabelColumnConfigs.columnIDs",
      );
      var t = {};
      for (var n of e.filter(
        o("AdsMgmtCustomLabelsStringOperations").isCustomLabelColumnID,
      )) {
        var a = o("AdsMgmtColumns").getConfigOrNull(n);
        a != null && (t[n] = a);
      }
      return r("observeRuntimeType")(
        t,
        "adsMgmtCustomLabelColumnGroups.getCustomLabelColumnConfigs.return",
      );
    }
    function s(e) {
      r("observeRuntimeType")(
        e,
        "adsMgmtCustomLabelColumnGroups.groupCustomLabelColumns.columnGroupsSpec",
      );
      var t = e.findIndex(function (e) {
        var t = e.columnGroup;
        return o("AdsMgmtCustomLabelsStringOperations").isCustomLabelColumnID(
          t,
        );
      });
      if (t === -1)
        return r("observeRuntimeType")(
          e,
          "adsMgmtCustomLabelColumnGroups.groupCustomLabelColumns.return",
        );
      var n = e
          .filter(function (e) {
            var t = e.columnGroup;
            return o(
              "AdsMgmtCustomLabelsStringOperations",
            ).isCustomLabelColumnID(t);
          })
          .flatMap(function (e) {
            var t = e.columns;
            return t;
          }),
        a = e.filter(function (e) {
          var t = e.columnGroup;
          return !o(
            "AdsMgmtCustomLabelsStringOperations",
          ).isCustomLabelColumnID(t);
        });
      return r("observeRuntimeType")(
        [].concat(
          a.slice(0, t),
          [{ columnGroup: r("AdsMgmtColumn").CUSTOM_LABELS, columns: n }],
          a.slice(t),
        ),
        "adsMgmtCustomLabelColumnGroups.groupCustomLabelColumns.return",
      );
    }
    ((l.getCustomLabelColumnConfigs = e), (l.groupCustomLabelColumns = s));
  },
  98,
);
