__d(
  "AdsEventsManagerNotificationCenterStateTriggerReducerPlugin",
  ["LoadObject", "immutable"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e = t.hasInitializedLO,
            o = t.selectableSourceDetails,
            a = t.selectedSourceIDs,
            l = !1,
            s = !1,
            u = !1,
            c = n.getLoadedMap().reduce(function (e, t) {
              var n = t.cursorInfo,
                r = t.dataSources,
                o = n.appCursor,
                a = n.dataSetCursor,
                i = n.pixelCursor;
              (o === "COMPLETED" && (l = !0),
                a === "COMPLETED" && (s = !0),
                i === "COMPLETED" && (u = !0));
              var c = e;
              return (
                r.forEach(function (e) {
                  e.isDisabled || (c = c.set(e.id, e));
                }),
                c
              );
            }, r("immutable").Map());
          return babelHelpers.extends({}, t, {
            allSourceDetails: c.toArray(),
            allSourcesLoaded: l && s && u,
            hasInitializedLO:
              e.isLoading() &&
              n.getData().some(function (e) {
                return e.hasValue();
              })
                ? r("LoadObject").withValue(!0, { creatorModuleID: i.id })
                : e,
            selectableSourceDetails: e.getValue() === !0 ? o : c.toArray(),
            selectedSourceIDs:
              e.getValue() === !0
                ? a
                : c.toArray().map(function (e) {
                    return e.id;
                  }),
          });
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
