__d(
  "WASignalIdentityStore",
  ["WACryptoUtils", "WAJids", "WALogger", "WASignalEntityStoreV2"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 0,
      u = new Map();
    function c() {
      return s;
    }
    function d(e) {
      return u.get(e);
    }
    var m = (function () {
      function t() {
        ((this.$1 = new Map()),
          (this.$2 = new (o("WASignalEntityStoreV2").SignalEntityStore)()),
          (this.$3 = new Map()));
      }
      var n = t.prototype;
      return (
        (n.hasCachedIdentity = function (t) {
          return this.$2.peekCached(t) != null;
        }),
        (n.isKnownIdentityReplaced = function (t, n) {
          var e,
            r = (e = this.$2.peekCached(t)) != null ? e : this.$3.get(t);
          return r != null && !o("WACryptoUtils").uint8ArraysEqual(r, n);
        }),
        (n.recordIdentityChange = function (t) {
          ((s += 1), u.set(t, s));
        }),
        (n.bulkLoadIdentities = async function (t) {
          var e = this,
            n = async function () {
              var t = r[0],
                n = r[1];
              await e.loadIdentitiesByUser(t, function () {
                return Promise.resolve(n);
              });
            };
          for (var r of t) await n();
          return t;
        }),
        (n.loadIdentitiesByUser = async function (n, r) {
          var t = this.$1.get(n);
          if (t == null) {
            var a = this.$4(n, await r(n)),
              i = Array.from(a.keys());
            return (
              this.$1.set(n, new Set(i)),
              this.$2.bulkLoad(i, function () {
                return Promise.resolve(a);
              })
            );
          } else
            return this.$2.bulkLoad(Array.from(t), function (t) {
              return (
                t.length > 0 &&
                  o("WALogger").ERROR(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "[WASignalIdentityStore] This should never happen.",
                      ])),
                  ),
                Promise.resolve(new Map())
              );
            });
        }),
        (n.$4 = function (t, n) {
          var e = new Map(n),
            r = this.$2.pureSnapshot(),
            a = r.remove,
            i = r.update;
          for (var l of a) {
            var s = l.id;
            e.delete(s);
          }
          for (var u of i) {
            var c = u.cachedEntity,
              d = u.id;
            c != null && o("WAJids").extractUserJid(d) === t && e.set(d, c);
          }
          return e;
        }),
        (n.store = function (t, n) {
          (this.$3.delete(t), this.$2.store(t, n));
          var e = o("WAJids").extractUserJid(t),
            r = this.$1.get(e);
          r != null && r.add(t);
        }),
        (n.remove = function (t) {
          var e = this.$2.peekCached(t);
          (e != null && this.$3.set(t, e), this.$2.remove(t));
          var n = o("WAJids").extractUserJid(t),
            r = this.$1.get(n);
          r != null && r.delete(t);
        }),
        (n.clear = function () {
          (this.$2.clear(), (this.$1 = new Map()), this.$3.clear(), u.clear());
        }),
        (n.load = function (t, n) {
          return this.$2.load(t, n);
        }),
        (n.bulkLoad = function (t, n) {
          return this.$2.bulkLoad(t, n);
        }),
        (n.snapshot = function () {
          return this.$2.snapshot();
        }),
        (n.pureSnapshot = function () {
          return this.pureSnapshot();
        }),
        (n.markSnapshotAsCommitted = function () {
          this.$2.markSnapshotAsCommitted();
        }),
        (n.markSnapshotAsFailed = function () {
          this.$2.markSnapshotAsFailed();
        }),
        t
      );
    })();
    ((l.getLatestIdentityChangeSeq = c),
      (l.getIdentityChangeSeqForDevice = d),
      (l.SignalIdentityStore = m));
  },
  98,
);
