__d(
  "AdsBaseCombinedIDNameStore",
  ["AdsDataAtom", "FluxDerivedStore", "LoadObject", "observeRuntimeType"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (function (t) {
        function n() {
          return t.call(this, e || (e = r("AdsDataAtom"))) || this;
        }
        babelHelpers.inheritsLoose(n, t);
        var o = n.prototype;
        return (
          (o.$AdsBaseCombinedIDNameStore$p_1 = function (n) {
            var e = this;
            r("observeRuntimeType")(
              n,
              "AdsBaseCombinedIDNameStore.#getAllInternal.keys",
            );
            var o = t.prototype.getAll.call(this, n),
              a = new Map();
            return (
              o.forEach(function (t, n) {
                var r = e.$AdsBaseCombinedIDNameStore$p_2(n),
                  o = r.parentID;
                a.set(o, t);
              }),
              r("observeRuntimeType")(
                a,
                "AdsBaseCombinedIDNameStore.#getAllInternal.return",
              )
            );
          }),
          (o.__startLoadingDataFor = function (t, n, r) {}),
          (o.__getFor = function (t, n, o) {
            var e;
            return (
              (e = r("observeRuntimeType"))(
                t,
                "AdsBaseCombinedIDNameStore.__getFor.accountID",
              ),
              e(n, "AdsBaseCombinedIDNameStore.__getFor.parentType"),
              e(o, "AdsBaseCombinedIDNameStore.__getFor.parentID"),
              e(
                this.get(this.$AdsBaseCombinedIDNameStore$p_3(t, n, o)),
                "AdsBaseCombinedIDNameStore.__getFor.return",
              )
            );
          }),
          (o.__getForAll = function (t, n, o) {
            var e = this,
              a;
            ((a = r("observeRuntimeType"))(
              t,
              "AdsBaseCombinedIDNameStore.__getForAll.accountID",
            ),
              a(n, "AdsBaseCombinedIDNameStore.__getForAll.parentType"),
              a(o, "AdsBaseCombinedIDNameStore.__getForAll.parentIDs"));
            var i = o.map(function (r) {
              return e.$AdsBaseCombinedIDNameStore$p_3(t, n, r);
            });
            return (
              this.__startLoadingDataFor(t, n, o),
              a(
                this.$AdsBaseCombinedIDNameStore$p_1(i),
                "AdsBaseCombinedIDNameStore.__getForAll.return",
              )
            );
          }),
          (o.__computeResult = function (t, n) {
            var e = this;
            r("observeRuntimeType")(
              n,
              "AdsBaseCombinedIDNameStore.__computeResult.required",
            );
            var o = n.allDraftChildIDs,
              a = n.liveIDNameList,
              l = n.parentID,
              s = n.parentType,
              u = o.filter(function (t) {
                return e.__getParentIDForDraftChild(t, s) === l;
              });
            if (this.__isNewParentID(l) && u.size === 0)
              return r("observeRuntimeType")(
                r("LoadObject").withValue([], { creatorModuleID: i.id }),
                "AdsBaseCombinedIDNameStore.__computeResult.return",
              );
            if (u.size === 0)
              return r("observeRuntimeType")(
                a,
                "AdsBaseCombinedIDNameStore.__computeResult.return",
              );
            var c = a.getValue(),
              d = u.toArray().map(function (t) {
                return { id: t, name: e.__getNameForDraftChildID(t) };
              });
            if (!c)
              return r("observeRuntimeType")(
                r("LoadObject").withValue(d, { creatorModuleID: i.id }),
                "AdsBaseCombinedIDNameStore.__computeResult.return",
              );
            var m = d.concat(c).reduce(function (e, t) {
              var n;
              return t.id in e
                ? e
                : babelHelpers.extends({}, e, ((n = {}), (n[t.id] = t), n));
            }, {});
            return r("observeRuntimeType")(
              r("LoadObject").withValue(
                Object.keys(m).map(function (e) {
                  return m[e];
                }),
                { creatorModuleID: i.id },
              ),
              "AdsBaseCombinedIDNameStore.__computeResult.return",
            );
          }),
          (o.__getData = function (t) {
            r("observeRuntimeType")(
              t,
              "AdsBaseCombinedIDNameStore.__getData.key",
            );
            var e = this.$AdsBaseCombinedIDNameStore$p_2(t),
              n = e.accountID,
              o = e.parentID,
              a = e.parentType,
              i = this.__getAllDraftIDsForAccount(n),
              l = this.__getLiveList(n, a, o);
            return r("observeRuntimeType")(
              {
                allDraftChildIDs: i,
                liveIDNameList: l,
                parentID: o,
                parentType: a,
              },
              "AdsBaseCombinedIDNameStore.__getData.return",
            );
          }),
          (o.__areEqual = function (t, n) {
            return !1;
          }),
          (o.$AdsBaseCombinedIDNameStore$p_3 = function (t, n, o) {
            var e;
            return (
              (e = r("observeRuntimeType"))(
                t,
                "AdsBaseCombinedIDNameStore.#composeKey.accountID",
              ),
              e(n, "AdsBaseCombinedIDNameStore.#composeKey.parentType"),
              e(o, "AdsBaseCombinedIDNameStore.#composeKey.parentID"),
              e(
                [t, n, o].join(":"),
                "AdsBaseCombinedIDNameStore.#composeKey.return",
              )
            );
          }),
          (o.$AdsBaseCombinedIDNameStore$p_2 = function (t) {
            r("observeRuntimeType")(
              t,
              "AdsBaseCombinedIDNameStore.#decomposeKey.key",
            );
            var e = t.split(":"),
              n = e[0],
              o = e[1],
              a = e[2],
              i = o;
            return (
              r("observeRuntimeType")(
                i,
                "AdsBaseCombinedIDNameStore.#decomposeKey.parentType",
              ),
              r("observeRuntimeType")(
                { accountID: n, parentType: i, parentID: a },
                "AdsBaseCombinedIDNameStore.#decomposeKey.return",
              )
            );
          }),
          n
        );
      })(r("FluxDerivedStore"));
    ((s.__moduleID = i.id), (l.default = s));
  },
  98,
);
