__d(
  "MAWDexieTable",
  ["MAWDexie", "justknobx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return Promise.resolve(e);
    }
    function s(e) {
      return r("MAWDexie").Promise.all(e);
    }
    function u(e) {
      return r("MAWDexie").Promise.PSD[e];
    }
    function c(e, t) {
      r("MAWDexie").Promise.PSD[e] = t;
    }
    var d = (function () {
      function t(e, t, n, o) {
        n === void 0 && (n = !0);
        var a = new (r("MAWDexie"))(
          e,
          babelHelpers.extends({}, o, {
            chromeTransactionDurability: "relaxed",
            modifyChunkSize: r("justknobx")._("3166"),
          }),
        );
        (t(a), (this.name = e), (this.stores = a), n && this.open());
      }
      var n = t.prototype;
      return (
        (n.open = function () {
          this.stores.open();
        }),
        (n.close = function () {
          this.stores.close();
        }),
        (n.transact = function (n, r, o) {
          var t = this;
          return e(
            this.stores.transaction(
              n,
              r.map(function (e) {
                return t.stores[e];
              }),
              async function () {
                var e = await o();
                return e;
              },
            ),
          );
        }),
        babelHelpers.createClass(t, [
          {
            key: "tables",
            get: function () {
              return this.stores.tables;
            },
          },
        ])
      );
    })();
    function m(e) {
      return r("MAWDexie").Promise.resolve(e);
    }
    ((l.undexify = e),
      (l.dexieAll = s),
      (l.getDexiePSDItem = u),
      (l.setDexiePSDItem = c),
      (l.DexieTable = d),
      (l.dexieResolve = m));
  },
  98,
);
