__d(
  "AdStudiesImpactingAdStudiesProviderPlugin",
  [
    "AdStudiesLoadedHelper",
    "AdStudiesLoader",
    "AdsLiftStudyCreationSourceDataType",
    "AdsReduceImmutableCPUExperiment",
    "LoadObjectMap",
    "cr:956",
    "gkx",
    "immutable",
    "promiseDone",
    "promiseLoadObjectsFromKeys",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("immutable").Record({
        adAccountID: "",
        filter: "",
        maxCooldownStartTime: null,
        minObservationEndTime: null,
      }),
      s = function (t) {
        var e,
          a = t.adAccountID,
          i = t.cursorAfter,
          l = t.filter,
          s = t.maxCooldownStartTime,
          u = t.maxCreationTime,
          c = t.minCooldownStartTime,
          d = t.minObservationEndTime,
          m = t.shouldLoadAllAtOnce,
          p,
          _ =
            (e = n("cr:956").getImpactingStudiesPreloader()) != null
              ? e
              : void 0,
          f =
            l === "Draft"
              ? {
                  creationSources: [
                    r("AdsLiftStudyCreationSourceDataType").LIFT_SELF_SERVE,
                    r("gkx")("3757")
                      ? r("AdsLiftStudyCreationSourceDataType")
                          .UNIFIED_LIFT_SETUP
                      : null,
                  ].filter(Boolean),
                }
              : {};
        if (m === !0)
          p = o("AdStudiesLoader")
            .loadAllAdStudies(
              a,
              babelHelpers.extends(
                {
                  maxCooldownStartTime: s,
                  maxCreationTime: u,
                  minCooldownStartTime: c,
                  minObservationEndTime: d,
                  status: l,
                  preloader: _,
                },
                f,
              ),
            )
            .then(function (e) {
              return (
                r("AdStudiesLoadedHelper")(a, e),
                { before: null, current: null, after: null }
              );
            });
        else {
          var g =
            i == null
              ? babelHelpers.extends(
                  {
                    maxCooldownStartTime: s,
                    maxCreationTime: u,
                    minCooldownStartTime: c,
                    minObservationEndTime: d,
                    status: l,
                    preloader: _,
                  },
                  f,
                )
              : babelHelpers.extends(
                  {
                    maxCooldownStartTime: s,
                    maxCreationTime: u,
                    minCooldownStartTime: c,
                    minObservationEndTime: d,
                    status: l,
                    preloader: _,
                    cursor: { after: i },
                  },
                  f,
                );
          p = o("AdStudiesLoader")
            .loadAdStudies(a, g)
            .then(function (e) {
              var t = e.cursors,
                n = e.studies;
              return (r("AdStudiesLoadedHelper")(a, n), t);
            });
        }
        return p;
      },
      u = null,
      c = !1,
      d = function (n) {
        var t = n.adAccountID,
          a = n.filter,
          i = n.maxCooldownStartTime,
          l = n.minObservationEndTime,
          s = {
            adAccountID: t,
            filter: a,
            maxCooldownStartTime: i,
            minObservationEndTime: l,
          };
        if (
          typeof t != "string" ||
          typeof a != "string" ||
          (i != null && typeof i != "number") ||
          (l != null && typeof l != "number")
        ) {
          var d = e(s);
          return ((c = !0), (u = null), d);
        }
        if (
          !o("AdsReduceImmutableCPUExperiment").isReduceImmutableCPUEnabled()
        ) {
          u = null;
          var m = e(s);
          return ((c = !0), m);
        }
        var p = u;
        if (
          p != null &&
          Object.is(p.values.adAccountID, t) &&
          Object.is(p.values.filter, a) &&
          Object.is(p.values.maxCooldownStartTime, i) &&
          Object.is(p.values.minObservationEndTime, l)
        ) {
          var _,
            f = (_ = p.map) != null ? _ : r("immutable").Map(s),
            g = e(f);
          return ((u = { values: s, map: f }), g);
        }
        if (!c) {
          var h = e(s);
          return ((c = !0), (u = { values: s, map: null }), h);
        }
        var y = r("immutable").Map(s),
          C = e(y);
        return ((u = { values: s, map: y }), C);
      },
      m = function (t, n) {
        return (
          !t.isLoading() &&
          (t.isEmpty() || n.cursorAfter != null || n.shouldReload === !0)
        );
      },
      p = {
        initialState: function (t) {
          return r("LoadObjectMap").createKeyed(
            function (e) {
              (t(function (t) {
                return t.setLoading(e);
              }),
                r("promiseDone")(
                  r("promiseLoadObjectsFromKeys")(e, s),
                  function (e) {
                    return t(function (t) {
                      return t.merge(e);
                    });
                  },
                ));
            },
            d,
            m,
          );
        },
      },
      _ = p;
    l.default = _;
  },
  98,
);
