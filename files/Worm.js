__d(
  "Worm",
  [
    "FBLogger",
    "QPLFlow",
    "WormDump",
    "WormReadOnlyStoreAccessor",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1e4,
      s = (function () {
        function t(e, t) {
          ((this.$2 = e), (this.$1 = t));
        }
        var n = t.prototype;
        return (
          (n.init = function (t) {
            return this.$2.init(t);
          }),
          (n.close = function () {
            this.$2.close();
          }),
          (n.delete = function () {
            return this.$2.delete();
          }),
          (n.store = function (e) {
            return new (o("WormReadOnlyStoreAccessor").ReadOnlyStoreAccessor)(
              this.$2,
              e,
              this.$1,
            );
          }),
          (n.schemaUpdateTransaction = function (t, n) {
            var e = this;
            return this.$3(n, !1, async function (n) {
              if (n == null) return e.$2.schemaUpdateTransaction(t);
              var r = new Set(),
                o = !1;
              try {
                await e.$2.schemaUpdateTransaction(function (e) {
                  ((o = !0),
                    t({
                      createStore: function (n) {
                        (r.add(n), e.createStore(n));
                      },
                      deleteStore: function (n) {
                        (r.add(n), e.deleteStore(n));
                      },
                    }));
                });
              } finally {
                n.addAnnotations({
                  bool: { schemaUpdateCallbackRan: o },
                  int: { schemaUpdateStoreCount: r.size },
                });
              }
            });
          }),
          (n.dump = function (t) {
            var e = Object.keys(this.$2.getSchema());
            return o("WormDump").dump(t, this, e);
          }),
          (n.runInTransaction = function (t, n, r, o) {
            var e = this;
            return this.$3(o, n === "readonly", function (o) {
              return e.$2.runInTransaction(
                t,
                n,
                r,
                o === void 0 ? {} : { eventFlow: o },
              );
            });
          }),
          (n.$3 = async function (n, a, i) {
            var t =
              this.$1 != null
                ? o("QPLFlow").startQPLFlow(this.$1, {
                    annotations: {
                      bool: { isReadonly: a },
                      string: {
                        dbAlias: this.$2.getDbAlias(),
                        operationType: n,
                      },
                    },
                    timeoutInMs: e,
                  })
                : void 0;
            try {
              var l = await i(t);
              return (t == null || t.endSuccess(), l);
            } catch (e) {
              var s = r("getErrorSafe")(e);
              throw (
                t == null ||
                  t.endFail("error", { string: { error_name: s.name } }),
                r("FBLogger")("worm")
                  .catching(s)
                  .mustfix("Error performing %s", n),
                e
              );
            }
          }),
          t
        );
      })();
    ((l.OP_TIMEOUT_MS = e), (l.WormDatabase = s));
  },
  98,
);
