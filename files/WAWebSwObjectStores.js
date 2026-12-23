__d(
  "WAWebSwObjectStores",
  ["WALogger", "WAWebIndexedDB", "getErrorSafe", "justknobx", "nullthrows"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _ = "sw",
      f = 2,
      g = { prefs: {}, pp: {}, stickers: {} },
      h;
    function y() {
      return (
        h ||
        (h = new Promise(function (t, n) {
          var a = r("nullthrows")(r("WAWebIndexedDB")).open(_, f);
          ((a.onupgradeneeded = function (t) {
            var n = a.result;
            t.target.transaction.onerror = function (t) {
              o("WALogger").WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "Unable to upgrade database, error: ",
                    "",
                  ])),
                t.target.error,
              );
            };
            for (var r in g)
              (n.objectStoreNames.contains(r) && n.deleteObjectStore(r),
                n.createObjectStore(r, g[r]));
          }),
            (a.onsuccess = function () {
              var e = a.result;
              ((e.onversionchange = function () {
                C() || (e.close(), (h = void 0));
              }),
                t(e));
            }),
            (a.onerror = function () {
              n(a.error);
            }));
        }).catch(function (e) {
          throw (
            o("WALogger").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "Unable to open sw database, error: ",
                  "",
                ])),
              e,
            ),
            (h = void 0),
            e
          );
        }))
      );
    }
    function C() {
      try {
        return r("justknobx")._("9293") === !0;
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[sw-db] close on versionchange killswitch read failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("sw-db-close-on-versionchange-killswitch-read-failed"),
          !1
        );
      }
    }
    var b = (function () {
        function e(e) {
          ((this.storeName = e), (this.storeCache = {}));
        }
        var t = e.prototype;
        return (
          (t.$1 = async function (t, n) {
            var e = await y(),
              r = e
                .transaction([this.storeName], "readwrite")
                .objectStore(this.storeName),
              o = r[t].apply(r, n);
            return new Promise(function (e, t) {
              ((o.onsuccess = function () {
                e(o.result);
              }),
                (o.onerror = function () {
                  t(o.error);
                }));
            });
          }),
          (t.get = function (t) {
            var e = this;
            return this.storeCache[t] !== void 0
              ? this.storeCache[t]
              : (this.storeCache[t] = this.$1("get", [t]).catch(function (n) {
                  (o("WALogger").WARN(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "Unable to fetch from db, object store: ",
                        ", key: ",
                        ", error: ",
                        "",
                      ])),
                    e.storeName,
                    t,
                    n,
                  ),
                    (e.storeCache[t] = void 0));
                }));
          }),
          (t.put = function (t, n) {
            var e = this;
            return (
              (this.storeCache[t] = Promise.resolve(n)),
              this.$1("put", [n, t]).catch(function (r) {
                o("WALogger").WARN(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "Unable to put to db, object store: ",
                      ", key: ",
                      ", value: ",
                      ", error: ",
                      "",
                    ])),
                  e.storeName,
                  t,
                  n,
                  r,
                );
              })
            );
          }),
          (t.delete = function (t) {
            var e = this;
            return (
              (this.storeCache[t] = Promise.resolve(void 0)),
              this.$1("delete", [t]).catch(function (n) {
                o("WALogger").WARN(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "Unable to delete in db, object store: ",
                      ", key: ",
                      ", error: ",
                      "",
                    ])),
                  e.storeName,
                  t,
                  n,
                );
              })
            );
          }),
          (t.clear = function () {
            var e = this;
            return (
              (this.storeCache = {}),
              this.$1("clear").catch(function (t) {
                o("WALogger").WARN(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "Unable to clear object store: ",
                      ", error: ",
                      "",
                    ])),
                  e.storeName,
                  t,
                );
              })
            );
          }),
          e
        );
      })(),
      v = { ObjectStore: b };
    for (var S in g) v[S] = new b(S);
    var R = v;
    l.default = R;
  },
  98,
);
