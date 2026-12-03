__d(
  "FieldGranularDerivedStore",
  [
    "invariant",
    "AdsLoadObjectUtils",
    "FBLogger",
    "FluxDerivedStoreNew",
    "immutable",
    "isValidID",
    "mapObject",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = "-fieldsMap-",
      c = (function (t) {
        function n(e) {
          var o;
          return (
            r("observeRuntimeType")(
              e,
              "FieldGranularDerivedStore.constructor.dispatcher",
            ),
            (o = t.call(this, e) || this),
            (o.$FieldGranularDerivedStore$p_2 = new Set()),
            (o.$FieldGranularDerivedStore$p_1 = new Map()),
            (o.$FieldGranularDerivedStore$p_3 = n.serializeFieldsMap(
              o.__getAllFields(),
            )),
            o
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.getCachedByFields = function (o, a, i) {
            var t = this;
            (r("observeRuntimeType")(
              o,
              "FieldGranularDerivedStore.getCachedByFields.id",
            ),
              r("observeRuntimeType")(
                a,
                "FieldGranularDerivedStore.getCachedByFields.fieldsMap",
              ));
            var l = n.getKey(o, a);
            return r("observeRuntimeType")(
              this.$FieldGranularDerivedStore$p_5(a, l, function (n) {
                return (e || (e = r("mapObject")))(n, function (e, n) {
                  return t.getCachedSingleField(o, n);
                });
              }),
              "FieldGranularDerivedStore.getCachedByFields.return",
            );
          }),
          (a.$FieldGranularDerivedStore$p_6 = function (t) {
            (r("observeRuntimeType")(
              t,
              "FieldGranularDerivedStore.#trackValidKey.key",
            ),
              this.$FieldGranularDerivedStore$p_2.add(t));
          }),
          (a.getByFields = function (o, a, i) {
            var t = this;
            (r("observeRuntimeType")(
              o,
              "FieldGranularDerivedStore.getByFields.id",
            ),
              r("observeRuntimeType")(
                a,
                "FieldGranularDerivedStore.getByFields.fieldsMap",
              ));
            var l = a != null ? a : this.__getAllFields();
            r("isValidID")(o) ||
              r("FBLogger")("ads")
                .blameToPreviousFrame()
                .warn(
                  "FieldGranularDerivedStore getByFields called with invalid id: %s",
                  o,
                );
            var s = n.getKey(o, l),
              u = this.$FieldGranularDerivedStore$p_5(l, s, function (n) {
                return (e || (e = r("mapObject")))(n, function (e, n) {
                  return t.getSingleField(o, n);
                });
              });
            return (
              this.$FieldGranularDerivedStore$p_6(s),
              r("observeRuntimeType")(
                u,
                "FieldGranularDerivedStore.getByFields.return",
              )
            );
          }),
          (a.__getFieldsString = function (t, n, o) {
            (r("observeRuntimeType")(
              t,
              "FieldGranularDerivedStore.__getFieldsString.fieldsMap",
            ),
              r("observeRuntimeType")(
                n,
                "FieldGranularDerivedStore.__getFieldsString.trimKey",
              ),
              r("observeRuntimeType")(
                o,
                "FieldGranularDerivedStore.__getFieldsString.module",
              ));
            var e = o != null ? o.split(".")[0] + "-" : "";
            return r("observeRuntimeType")(
              e +
                Object.keys(t)
                  .map(function (e) {
                    return n ? e.substring(0, 10) : e;
                  })
                  .join("."),
              "FieldGranularDerivedStore.__getFieldsString.return",
            );
          }),
          (a.getCachedSingleField = function (o, a) {
            return (
              r("observeRuntimeType")(
                o,
                "FieldGranularDerivedStore.getCachedSingleField.id",
              ),
              r("observeRuntimeType")(
                a,
                "FieldGranularDerivedStore.getCachedSingleField.field",
              ),
              r("observeRuntimeType")(
                t.prototype.getCached.call(this, n.getSingleFieldKey(o, a)),
                "FieldGranularDerivedStore.getCachedSingleField.return",
              )
            );
          }),
          (a.getSingleField = function (o, a) {
            return (
              r("observeRuntimeType")(
                o,
                "FieldGranularDerivedStore.getSingleField.id",
              ),
              r("observeRuntimeType")(
                a,
                "FieldGranularDerivedStore.getSingleField.field",
              ),
              r("observeRuntimeType")(
                t.prototype.get.call(this, n.getSingleFieldKey(o, a)),
                "FieldGranularDerivedStore.getSingleField.return",
              )
            );
          }),
          (a.$FieldGranularDerivedStore$p_5 = function (t, n, a) {
            if (
              (r("observeRuntimeType")(
                t,
                "FieldGranularDerivedStore.#getObjectInstance.fieldsMap",
              ),
              r("observeRuntimeType")(
                n,
                "FieldGranularDerivedStore.#getObjectInstance.key",
              ),
              r("observeRuntimeType")(
                a,
                "FieldGranularDerivedStore.#getObjectInstance.fieldToLoadObjectGenerator",
              ),
              !this.$FieldGranularDerivedStore$p_2.has(n))
            ) {
              var e = this.$FieldGranularDerivedStore$p_1.get(n),
                i = a(t),
                l = o("AdsLoadObjectUtils").allByKeyFromObject(i);
              (!e || !e.shallowEquals(l)) &&
                this.$FieldGranularDerivedStore$p_1.set(n, l);
            }
            var u = this.$FieldGranularDerivedStore$p_1.get(n);
            return (
              u != null || s(0, 31859),
              r("observeRuntimeType")(
                u,
                "FieldGranularDerivedStore.#getObjectInstance.return",
              )
            );
          }),
          (a.getAllByFieldsImpl = function (t, o, a, i) {
            var e;
            ((e = r("observeRuntimeType"))(
              t,
              "FieldGranularDerivedStore.getAllByFieldsImpl.ids",
            ),
              e(o, "FieldGranularDerivedStore.getAllByFieldsImpl.fieldsMap"),
              e(a, "FieldGranularDerivedStore.getAllByFieldsImpl.useCache"),
              e(i, "FieldGranularDerivedStore.getAllByFieldsImpl.module"));
            var l = new Set(t),
              s = Array.from(l).map(function (e) {
                return n.getKey(e, o);
              }),
              c = this.$FieldGranularDerivedStore$p_7(s, a, null, i);
            return e(
              c.mapKeys(function (e) {
                return e.split(u)[0];
              }),
              "FieldGranularDerivedStore.getAllByFieldsImpl.return",
            );
          }),
          (a.$FieldGranularDerivedStore$p_7 = function (t, o, a, i) {
            var e = this,
              l;
            ((l = r("observeRuntimeType"))(
              t,
              "FieldGranularDerivedStore.#getAll.keys",
            ),
              l(o, "FieldGranularDerivedStore.#getAll.useCache"),
              l(a, "FieldGranularDerivedStore.#getAll.prev"),
              l(i, "FieldGranularDerivedStore.#getAll.module"));
            var s = new Set(t),
              u =
                a ||
                this.$FieldGranularDerivedStore$p_4 ||
                r("immutable").Map(),
              c = u.withMutations(function (t) {
                (u.forEach(function (e, n) {
                  s.has(n) || t.delete(n);
                }),
                  s.forEach(function (r) {
                    var a = n.deserializeKey(r),
                      l = a[0],
                      s = a[1],
                      u = o
                        ? e.getCachedByFields(l, s, i)
                        : e.getByFields(l, s, i);
                    t.set(r, u);
                  }));
              });
            return (
              (this.$FieldGranularDerivedStore$p_4 = c),
              r("observeRuntimeType")(
                c,
                "FieldGranularDerivedStore.#getAll.return",
              )
            );
          }),
          (a.getAllByFields = function (t, n, o) {
            var e;
            return (
              (e = r("observeRuntimeType"))(
                t,
                "FieldGranularDerivedStore.getAllByFields.ids",
              ),
              e(n, "FieldGranularDerivedStore.getAllByFields.fieldsMap"),
              e(o, "FieldGranularDerivedStore.getAllByFields.module"),
              e(
                this.getAllByFieldsImpl(t, n, !1, o),
                "FieldGranularDerivedStore.getAllByFields.return",
              )
            );
          }),
          (a.getAllCachedByFields = function (t, n, o) {
            var e;
            return (
              (e = r("observeRuntimeType"))(
                t,
                "FieldGranularDerivedStore.getAllCachedByFields.ids",
              ),
              e(n, "FieldGranularDerivedStore.getAllCachedByFields.fieldsMap"),
              e(o, "FieldGranularDerivedStore.getAllCachedByFields.module"),
              e(
                this.getAllByFieldsImpl(t, n, !0, o),
                "FieldGranularDerivedStore.getAllCachedByFields.return",
              )
            );
          }),
          (a.getObject = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "FieldGranularDerivedStore.getObject.id",
              ),
              r("observeRuntimeType")(
                this.getByFields(t, this.__getAllFields()),
                "FieldGranularDerivedStore.getObject.return",
              )
            );
          }),
          (a.getCachedObject = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "FieldGranularDerivedStore.getCachedObject.id",
              ),
              r("observeRuntimeType")(
                this.getCachedByFields(t, this.__getAllFields()),
                "FieldGranularDerivedStore.getCachedObject.return",
              )
            );
          }),
          (a.getAllObjects = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "FieldGranularDerivedStore.getAllObjects.ids",
              ),
              r("observeRuntimeType")(
                this.getAllByFields(t, this.__getAllFields()),
                "FieldGranularDerivedStore.getAllObjects.return",
              )
            );
          }),
          (a.getAllCachedObjects = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "FieldGranularDerivedStore.getAllCachedObjects.ids",
              ),
              r("observeRuntimeType")(
                this.getAllCachedByFields(t, this.__getAllFields()),
                "FieldGranularDerivedStore.getAllCachedObjects.return",
              )
            );
          }),
          (n.getKey = function (t, o) {
            (r("observeRuntimeType")(t, "FieldGranularDerivedStore.getKey.id"),
              r("observeRuntimeType")(
                o,
                "FieldGranularDerivedStore.getKey.fieldsMap",
              ));
            var e = n.serializeFieldsMap(o);
            return r("observeRuntimeType")(
              n.createFieldsKey(t, e),
              "FieldGranularDerivedStore.getKey.return",
            );
          }),
          (n.getSingleFieldKey = function (t, o) {
            return (
              r("observeRuntimeType")(
                t,
                "FieldGranularDerivedStore.getSingleFieldKey.id",
              ),
              r("observeRuntimeType")(
                o,
                "FieldGranularDerivedStore.getSingleFieldKey.field",
              ),
              r("observeRuntimeType")(
                n.createFieldsKey(t, o),
                "FieldGranularDerivedStore.getSingleFieldKey.return",
              )
            );
          }),
          (n.serializeFieldsMap = function (t) {
            return (
              r("observeRuntimeType")(
                t,
                "FieldGranularDerivedStore.serializeFieldsMap.fieldsMap",
              ),
              r("observeRuntimeType")(
                Object.keys(t).sort().join(","),
                "FieldGranularDerivedStore.serializeFieldsMap.return",
              )
            );
          }),
          (n.createFieldsKey = function (t, n) {
            return (
              r("observeRuntimeType")(
                t,
                "FieldGranularDerivedStore.createFieldsKey.id",
              ),
              r("observeRuntimeType")(
                n,
                "FieldGranularDerivedStore.createFieldsKey.fields",
              ),
              r("observeRuntimeType")(
                "" + t + u + n,
                "FieldGranularDerivedStore.createFieldsKey.return",
              )
            );
          }),
          (a.__deserializeSingleFieldKey = function (t) {
            r("observeRuntimeType")(
              t,
              "FieldGranularDerivedStore.__deserializeSingleFieldKey.idFields",
            );
            var e = t.split(u),
              n = e[0],
              o = e[1];
            return r("observeRuntimeType")(
              [n, o],
              "FieldGranularDerivedStore.__deserializeSingleFieldKey.return",
            );
          }),
          (n.deserializeKey = function (t) {
            r("observeRuntimeType")(
              t,
              "FieldGranularDerivedStore.deserializeKey.idFields",
            );
            var e = t.split(u),
              n = e[0],
              o = e[1],
              a = Object.fromEntries(
                o.split(",").map(function (e) {
                  return [e, null];
                }),
              );
            return r("observeRuntimeType")(
              [n, a],
              "FieldGranularDerivedStore.deserializeKey.return",
            );
          }),
          (a.__invalidateCache = function () {
            (t.prototype.__invalidateCache.call(this),
              this.$FieldGranularDerivedStore$p_2.clear());
          }),
          (a.clearCacheForTestsOnly = function () {
            (t.prototype.clearCacheForTestsOnly.call(this),
              this.$FieldGranularDerivedStore$p_2.clear(),
              this.$FieldGranularDerivedStore$p_1.clear());
          }),
          (a.get = function (n) {
            return (
              r("observeRuntimeType")(n, "FieldGranularDerivedStore.get.key"),
              r("observeRuntimeType")(
                t.prototype.get.call(this, n),
                "FieldGranularDerivedStore.get.return",
              )
            );
          }),
          (a.getCached = function (n) {
            return (
              r("observeRuntimeType")(
                n,
                "FieldGranularDerivedStore.getCached.key",
              ),
              r("observeRuntimeType")(
                t.prototype.getCached.call(this, n),
                "FieldGranularDerivedStore.getCached.return",
              )
            );
          }),
          (a.getAll = function (n) {
            return (
              r("observeRuntimeType")(
                n,
                "FieldGranularDerivedStore.getAll.keys",
              ),
              r("observeRuntimeType")(
                t.prototype.getAll.call(this, n),
                "FieldGranularDerivedStore.getAll.return",
              )
            );
          }),
          (a.getAllCached = function (n) {
            return (
              r("observeRuntimeType")(
                n,
                "FieldGranularDerivedStore.getAllCached.keys",
              ),
              r("observeRuntimeType")(
                t.prototype.getAllCached.call(this, n),
                "FieldGranularDerivedStore.getAllCached.return",
              )
            );
          }),
          n
        );
      })(r("FluxDerivedStoreNew"));
    l.default = c;
  },
  98,
);
