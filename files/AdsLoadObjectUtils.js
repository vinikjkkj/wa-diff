__d(
  "AdsLoadObjectUtils",
  [
    "AdsLoadState_LEGACY",
    "LoadObject",
    "err",
    "gkx",
    "immutable",
    "memoizeByReference",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return { type: "hasOperation" };
    }
    var s = {
      error: function (t) {
        return { type: "error", error: t, value: void 0 };
      },
      empty: function () {
        return { type: "empty" };
      },
      loaded: function (t) {
        return { type: "loaded", value: t };
      },
      loadedWithError: function (t, n) {
        return { type: "error", error: n, value: t };
      },
      loading: e,
      creating: e,
      updating: e,
      deleting: e,
    };
    function u(e, t) {
      var n = [],
        o = !1,
        a,
        l,
        u,
        c,
        d,
        m;
      for (var p of e) {
        if (!(p instanceof r("LoadObject"))) {
          n.push(p);
          continue;
        }
        var _ = p.match(s);
        switch (_.type) {
          case "hasOperation": {
            var f = p.getOperation();
            if (!t) {
              var g;
              if (d == null) {
                if (!r("gkx")("5498"))
                  return r("LoadObject")
                    .empty({ creatorModuleID: i.id })
                    .setOperation(f);
                ((d = p), (m = p));
              } else
                ((g = m) == null ? void 0 : g.getCreatorModuleIDs()) == null &&
                  p.getCreatorModuleIDs() != null &&
                  (m = p);
              break;
            }
            (n.push(p.getValue()), (a = a || f), (u = u != null ? u : p));
            break;
          }
          case "error":
            if (!t) {
              if (d != null) break;
              return r("gkx")("5498")
                ? r("LoadObject").withError(
                    _.error,
                    r("LoadObject").forwardMetadata(p, i.id),
                  )
                : r("LoadObject").withError(_.error, { creatorModuleID: i.id });
            }
            (n.push(_.value), (l = l || _.error), (c = c != null ? c : p));
            break;
          case "empty":
            (n.push(void 0), (o = !0));
            break;
          case "loaded":
            n.push(_.value);
            break;
        }
      }
      if (d != null)
        return r("LoadObject")
          .loading(r("LoadObject").forwardMetadata(m, i.id))
          .set("operation", d.getOperation());
      if (o && !t) return r("LoadObject").empty({ creatorModuleID: i.id });
      var h = n,
        y = u != null ? u : c,
        C =
          y != null
            ? r("LoadObject").withValue(
                h,
                r("LoadObject").forwardMetadata(y, i.id),
              )
            : r("LoadObject").withValue(h, { creatorModuleID: i.id });
      return C.setError(l).setOperation(a);
    }
    function c(e) {
      return u(e, !1);
    }
    function d(e) {
      return u(e, !0);
    }
    function m(e) {
      return c(e.values()).map(function (t) {
        var n = Array.from(e.keys()),
          o = n.map(function (e, n) {
            return [e, t[n]];
          });
        return r("immutable").Map(o);
      });
    }
    function p(e) {
      var t = Object.keys(e),
        n = Object.values(e);
      return c(n).map(function (e) {
        return t.reduce(function (t, n, r) {
          return ((t[n] = e[r]), t);
        }, {});
      });
    }
    function _(e) {
      for (var t of e) if (!t.hasValue() || !t.isDone()) return !0;
      return !1;
    }
    function f(e) {
      return Array.from(e)
        .filter(function (e) {
          return e.isDone() && e.hasValue();
        })
        .map(function (e) {
          return e.getValueEnforcing();
        });
    }
    function g(e) {
      return f(h(e));
    }
    function h(e) {
      var t = [];
      for (var n of e) {
        var r = n[0],
          o = n[1];
        t.push(o);
      }
      return t;
    }
    function y(e) {
      return e
        .filter(function (e) {
          return e.isDone() && e.hasValue();
        })
        .map(function (e) {
          return e.getValueEnforcing();
        });
    }
    function C(e) {
      return e == null
        ? r("LoadObject").withValue(e, { creatorModuleID: i.id })
        : e;
    }
    var b = r("memoizeByReference")(v);
    function v(e) {
      return e.loadState === r("AdsLoadState_LEGACY").NOT_LOADED
        ? r("LoadObject").empty({ creatorModuleID: i.id })
        : e.loadState === r("AdsLoadState_LEGACY").LOADING
          ? r("LoadObject").loading({ creatorModuleID: i.id })
          : e.loadState === r("AdsLoadState_LEGACY").DELETING
            ? r("LoadObject").deleting({ creatorModuleID: i.id })
            : e.loadState === r("AdsLoadState_LEGACY").PENDING_WRITE
              ? r("LoadObject").creating({ creatorModuleID: i.id })
              : e.loadState === r("AdsLoadState_LEGACY").UPDATING
                ? r("LoadObject").updating({ creatorModuleID: i.id })
                : e.loadState === r("AdsLoadState_LEGACY").ERROR
                  ? r("LoadObject").withError(
                      r("err")("Unknown AdsLoadState_LEGACY error"),
                      { creatorModuleID: i.id },
                    )
                  : e.loadState === r("AdsLoadState_LEGACY").LOADED
                    ? r("LoadObject").withValue(e, { creatorModuleID: i.id })
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            e.loadState,
                        );
                      })();
    }
    ((l.all = c),
      (l.allForceWithValues = d),
      (l.allByKey = m),
      (l.allByKeyFromObject = p),
      (l.anyLoadingOrEmpty = _),
      (l.getLoadedValues = f),
      (l.getLoadedValuesFromMap = g),
      (l.getValuesFromMap = h),
      (l.getLoadedValuesByKey = y),
      (l.wrapIfNull = C),
      (l.fromLegacyLoadStateObject = b));
  },
  98,
);
