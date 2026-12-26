__d(
  "AdsBaseDerivedSelectionStore",
  [
    "invariant",
    "AdsAdObjectIDUtils",
    "AdsLoadObjectUtils",
    "AdsObjectTypeUtils",
    "AdsSelectionUtils",
    "FluxDerivedStore",
    "gkx",
    "immutable",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = [],
      u = (function (t) {
        function n() {
          return t.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.__getData = function (t) {
            var e = this.__getCurrentSection(),
              n = o("AdsObjectTypeUtils").getObjectLevelFromAdLevel(t);
            if (!e || !c.has(e) || n == null) return null;
            var a = this.__getCurrentAdObjectLevel(),
              i = o("AdsSelectionUtils").currentLevelToAncestorIDFields.get(a);
            i || s(0, 164080);
            var l = i.ancestorIDFields,
              u = null,
              d;
            if (r("gkx")("24808")) {
              if (
                ((u = this.__getSelectedStrongIDs(e)),
                u.some(function (e) {
                  return !o("AdsAdObjectIDUtils").isStrongAdObjectIDAtLevel(
                    e,
                    a,
                  );
                }))
              )
                return null;
              d = u.map(function (e) {
                var t = e.fbid;
                return t;
              });
            } else d = this.__getSelectedIDs(e);
            var m = l.get(n),
              p = null,
              _;
            return (
              m != null &&
                m !== "" &&
                ((_ = this.__getSelectedObjects(e, d)),
                (p = !o("AdsLoadObjectUtils").anyLoadingOrEmpty(_.values()))),
              {
                allLoaded: p,
                currentAdObjectLevel: a,
                selectedObjectLoaderByID: _,
                currentLevelSelectedIDs: d,
                currentLevelSelectedStrongIDs: u,
                ancestorIDField: m,
              }
            );
          }),
          (a.__computeResult = function (n, r) {
            if (!r) return e;
            var t = r.ancestorIDField,
              a = r.currentAdObjectLevel,
              i = r.currentLevelSelectedIDs,
              l = r.selectedObjectLoaderByID,
              u = o("AdsObjectTypeUtils").getObjectLevelFromAdLevel(n);
            if (a === u) return i;
            if (t != null && t !== "") {
              if (l && l.isEmpty()) return e;
              l || s(0, 3590);
              var c = new Set();
              for (var d of i) {
                var m = l.get(d),
                  p = m ? m.getValue() : null,
                  _ = p != null && typeof p == "object" ? p[t] : null;
                typeof _ == "string" && _ !== "" && c.add(_);
              }
              return Array.from(c);
            }
            return e;
          }),
          (a.__areEqual = function (t, n) {
            if (!t || !n) return t == n;
            var e =
              t.currentLevelSelectedIDs === n.currentLevelSelectedIDs ||
              (t.currentLevelSelectedStrongIDs != null &&
                t.currentLevelSelectedStrongIDs ===
                  n.currentLevelSelectedStrongIDs);
            return t.allLoaded === n.allLoaded && e;
          }),
          n
        );
      })(r("FluxDerivedStore"));
    u.__moduleID = i.id;
    var c = r("immutable").Set([
      "L1",
      "L2",
      "L3",
      "PACKAGE_AD_CREATION",
      "CAMPAIGN_OVERVIEW",
    ]);
    l.default = u;
  },
  98,
);
