__d(
  "AdsEventsManagerLoadUserSignalsReducerPlugins",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n, r) {
          var e = r.createdData,
            o = e.data.map(function (e) {
              var t = e.id;
              return t;
            }),
            a = Array.from(
              t
                .getData()
                .filter(function (e, t) {
                  var n,
                    r = (n = e.getValue()) != null ? n : { dataSources: [] },
                    a = r.dataSources,
                    i = a.map(function (e) {
                      return e.id;
                    });
                  return i.some(function (e) {
                    return o.includes(e);
                  });
                })
                .keys(),
            ).filter(function (e) {
              return e.get("queryString") === "";
            });
          return a.reduce(function (e, n) {
            return e.set(
              n,
              t.get(n).map(function (e) {
                return babelHelpers.extends({}, e, {
                  dataSources: e.dataSources.filter(function (e) {
                    return !o.includes(e.id);
                  }),
                });
              }),
            );
          }, t);
        },
      },
      l = {
        reduce: function (t, n, r) {
          var e = r.globalContextData,
            o = r.urlData,
            a = n.appCursor,
            i = n.customConversionCursor,
            l = n.dataSetCursor,
            s = n.eventNamesCursor,
            u = n.pageCursor,
            c = n.pixelCursor,
            d = n.queryString,
            m = e.globalScopeID,
            p = e.globalScopeType,
            _ = {
              accountID: o.params.accountID,
              appCursor: a,
              businessAssetGroupID: p === "business_asset_group" ? m : null,
              businessID: p === "business" ? m : null,
              customConversionCursor: i,
              dataSetCursor: l,
              eventNamesCursor: s,
              pageCursor: u,
              pixelCursor: c,
              queryString: d,
            };
          return t.set(_, t.get(_));
        },
      },
      s = {
        reduce: function (t, n) {
          var e = n.dataSourceObject,
            r = e.dataSourceType,
            o = e.id;
          if (r !== "CRM") return t;
          var a = Array.from(
            t
              .getData()
              .filter(function (e, t) {
                var n,
                  r = (n = e.getValue()) != null ? n : { dataSources: [] },
                  a = r.dataSources,
                  i = a.map(function (e) {
                    return e.id;
                  });
                return i.includes(o);
              })
              .keys(),
          );
          return a.reduce(function (e, n) {
            return n.get("queryString") === ""
              ? e.set(
                  n,
                  t.get(n).map(function (e) {
                    return babelHelpers.extends({}, e, {
                      dataSources: e.dataSources.filter(function (e) {
                        return e.id !== o;
                      }),
                    });
                  }),
                )
              : e.set(
                  n,
                  t.get(n).map(function (e) {
                    return babelHelpers.extends({}, e, {
                      dataSources: e.dataSources.map(function (e) {
                        return e.id !== o
                          ? e
                          : babelHelpers.extends({}, e, {
                              dataSourceType: "CRM",
                            });
                      }),
                    });
                  }),
                );
          }, t);
        },
      },
      u = {
        reduce: function (t, n, r) {
          var e = n.dataSourceID,
            o = n.error,
            a = r.update;
          if (o != null || a == null) return t;
          var i = t,
            l = Array.from(
              t
                .getData()
                .filter(function (t, n) {
                  var r,
                    o = (r = t.getValue()) != null ? r : { dataSources: [] },
                    a = o.dataSources,
                    i = a.map(function (e) {
                      var t = e.id;
                      return t;
                    });
                  return i.includes(e);
                })
                .keys(),
            ),
            s = l[0];
          if (s == null) return t;
          var u = a.metadata;
          return (
            (i = t.set(
              s,
              t.get(s).map(function (t) {
                return babelHelpers.extends({}, t, {
                  dataSources: t.dataSources.map(function (t) {
                    var n;
                    return t.id !== e
                      ? t
                      : babelHelpers.extends({}, t, {
                          name: (n = u.name) != null ? n : t.name,
                        });
                  }),
                });
              }),
            )),
            i
          );
        },
      },
      c = {
        reduce: function (t, n) {
          return t.setAllExistingKeysStale();
        },
      },
      d = {
        reduce: function (t, n) {
          return t.setAllExistingKeysStale();
        },
      },
      m = {
        reduce: function (t, n) {
          return t.setAllExistingKeysStale();
        },
      };
    ((i.onLoaded = e),
      (i.onLoad = l),
      (i.onCreateCRM = s),
      (i.onUpdate = u),
      (i.onAssociateWithApp = c),
      (i.onRelinkApp = d),
      (i.onConvertOesToDataset = m));
  },
  66,
);
