__d(
  "CacheStorage",
  [
    "ErrorGuard",
    "ExecutionEnvironment",
    "WebStorage",
    "cr:6943",
    "cr:8958",
    "emptyFunction",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = "_@_",
      m = "3b",
      p = "CacheStorageVersion",
      _ = {
        length: 0,
        getItem: (c = r("emptyFunction")),
        setItem: c,
        clear: c,
        removeItem: c,
        key: c,
      },
      f = (function () {
        function e(e) {
          this.store = e;
        }
        var t = e.prototype;
        return (
          (t.getStore = function () {
            return this.store;
          }),
          (t.keys = function () {
            for (var e = [], t = 0; t < this.store.length; t++) {
              var n = this.store.key(t);
              n != null && e.push(n);
            }
            return e;
          }),
          (t.get = function (t) {
            return this.store.getItem(t);
          }),
          (t.set = function (t, n) {
            this.store.setItem(t, n);
          }),
          (t.remove = function (t) {
            this.store.removeItem(t);
          }),
          (t.clear = function () {
            this.store.clear();
          }),
          (t.clearWithPrefix = function (t) {
            for (var e = t || "", n = this.keys(), r = 0; r < n.length; r++) {
              var o = n[r];
              o != null && o.startsWith(e) && this.remove(o);
            }
          }),
          e
        );
      })(),
      g = (function (t) {
        function n() {
          var n;
          return (
            t.call(
              this,
              (n = (e || (e = r("WebStorage"))).getLocalStorage()) != null
                ? n
                : _,
            ) || this
          );
        }
        return (
          babelHelpers.inheritsLoose(n, t),
          (n.available = function () {
            return !!(e || (e = r("WebStorage"))).getLocalStorage();
          }),
          n
        );
      })(f),
      h = (function (t) {
        function n() {
          var n;
          return (
            t.call(
              this,
              (n = (e || (e = r("WebStorage"))).getSessionStorage()) != null
                ? n
                : _,
            ) || this
          );
        }
        return (
          babelHelpers.inheritsLoose(n, t),
          (n.available = function () {
            return !!(e || (e = r("WebStorage"))).getSessionStorage();
          }),
          n
        );
      })(f),
      y = (function () {
        function e() {
          this.store = {};
        }
        var t = e.prototype;
        return (
          (t.getStore = function () {
            return this.store;
          }),
          (t.keys = function () {
            return Object.keys(this.store);
          }),
          (t.get = function (t) {
            return this.store[t] === void 0 ? null : this.store[t];
          }),
          (t.set = function (t, n) {
            this.store[t] = n;
          }),
          (t.remove = function (t) {
            t in this.store && delete this.store[t];
          }),
          (t.clear = function () {
            this.store = {};
          }),
          (t.clearWithPrefix = function (t) {
            for (var e = t || "", n = this.keys(), r = 0; r < n.length; r++) {
              var o = n[r];
              o.startsWith(e) && this.remove(o);
            }
          }),
          (e.available = function () {
            return !0;
          }),
          e
        );
      })(),
      C = { memory: y, localstorage: g, sessionstorage: h },
      b = (function () {
        function t(e, t) {
          var o = this;
          ((this.changeCallbacks = []), (this.keyPrefix = "_cs_"));
          var a;
          ((this.lastSetException = null),
            t != null && t !== "" && (this.keyPrefix = t),
            e === "AUTO" || !e ? (a = "memory") : (a = e),
            a &&
              (!C[a] || !C[a].available()
                ? ((s || (s = r("ExecutionEnvironment"))).canUseDOM,
                  (this.backend = new y()))
                : (this.backend = new C[a]())));
          var i = this.useBrowserStorage();
          i &&
            n("cr:6943").listen(window, "storage", function (e) {
              return o.onBrowserValueChanged(e);
            });
          var l = i
            ? this.backend.getStore().getItem(p)
            : this.backend.getStore()[p];
          l !== m && this.clearOwnKeys();
        }
        var o = t.prototype;
        return (
          (o.useBrowserStorage = function () {
            return (
              this.backend.getStore() ===
                (e || (e = r("WebStorage"))).getLocalStorage() ||
              this.backend.getStore() ===
                (e || (e = r("WebStorage"))).getSessionStorage()
            );
          }),
          (o.addValueChangeCallback = function (t) {
            var e = this;
            return (
              this.changeCallbacks.push(t),
              {
                remove: function () {
                  e.changeCallbacks.slice(e.changeCallbacks.indexOf(t), 1);
                },
              }
            );
          }),
          (o.onBrowserValueChanged = function (t) {
            this.changeCallbacks &&
              String(t.key).startsWith(this.keyPrefix) &&
              this.changeCallbacks.forEach(function (e) {
                e(t.key, t.oldValue, t.newValue);
              });
          }),
          (o.keys = function () {
            var e = this,
              t = [];
            return (
              (u || (u = r("ErrorGuard"))).guard(
                function () {
                  if (e.backend)
                    for (
                      var n = e.backend.keys(), r = e.keyPrefix.length, o = 0;
                      o < n.length;
                      o++
                    )
                      n[o].substr(0, r) == e.keyPrefix &&
                        t.push(n[o].substr(r));
                },
                { name: "CacheStorage" },
              )(),
              t
            );
          }),
          (o.set = function (o, a, i) {
            if (this.backend) {
              if (this.useBrowserStorage() && t.persistentWritesDisabled)
                return (
                  (this.lastSetException = r("err")("writes disabled")),
                  !1
                );
              var e;
              typeof a == "string"
                ? (e = d + a)
                : i !== !0
                  ? ((e = { __t: Date.now(), __v: a }),
                    (e = n("cr:8958").stringify(e)))
                  : (e = n("cr:8958").stringify(a));
              for (
                var l = this.backend, s = this.keyPrefix + o, u = !0, c = null;
                u;
              )
                try {
                  ((c = null), l.set(s, e), (u = !1));
                } catch (e) {
                  c = r("getErrorSafe")(e);
                  var m = l.keys().length;
                  (this.evictCacheEntries(), (u = l.keys().length < m));
                }
              return c !== null
                ? ((this.lastSetException = c), !1)
                : ((this.lastSetException = null), !0);
            }
            return ((this.lastSetException = r("err")("no back end")), !1);
          }),
          (o.getLastSetExceptionMessage = function () {
            return this.lastSetException ? this.lastSetException.message : null;
          }),
          (o.getLastSetException = function () {
            return this.lastSetException;
          }),
          (o.getStorageKeyCount = function () {
            var e = this.backend;
            return e ? e.keys().length : 0;
          }),
          (o.evictCacheEntries = function () {
            var e = [],
              r = this.backend;
            (r.keys().forEach(function (o) {
              if (o !== p) {
                var a = r.get(o);
                if (a === void 0) {
                  r.remove(o);
                  return;
                }
                if (!t.hasMagicPrefix(a)) {
                  try {
                    a = n("cr:8958").parse(a);
                  } catch (e) {
                    r.remove(o);
                    return;
                  }
                  a &&
                    a.__t !== void 0 &&
                    a.__v !== void 0 &&
                    e.push([o, a.__t]);
                }
              }
            }),
              e.sort(function (e, t) {
                return e[1] - t[1];
              }));
            for (var o = 0; o < Math.ceil(e.length / 2); o++) r.remove(e[o][0]);
          }),
          (o.get = function (o, a) {
            var e = this,
              i;
            if (this.backend)
              if (
                ((u || (u = r("ErrorGuard"))).applyWithGuard(
                  function () {
                    i = e.backend.get(e.keyPrefix + o);
                  },
                  this,
                  [],
                  {
                    onError: function () {
                      i = null;
                    },
                    name: "CacheStorage:get",
                  },
                ),
                i != null)
              )
                if (t.hasMagicPrefix(i)) i = i.substr(d.length);
                else
                  try {
                    ((i = n("cr:8958").parse(i)),
                      i && i.__t !== void 0 && i.__v !== void 0 && (i = i.__v));
                  } catch (e) {
                    i = void 0;
                  }
              else i = void 0;
            return (
              i === void 0 && a !== void 0 && ((i = a), this.set(o, i)),
              i
            );
          }),
          (o.remove = function (t) {
            this.backend &&
              (u || (u = r("ErrorGuard"))).applyWithGuard(
                this.backend.remove,
                this.backend,
                [this.keyPrefix + t],
                { name: "CacheStorage:remove" },
              );
          }),
          (o.setVersion = function () {
            var e = this;
            (u || (u = r("ErrorGuard"))).applyWithGuard(
              function () {
                e.useBrowserStorage()
                  ? e.backend.getStore().setItem(p, m)
                  : (e.backend.getStore()[p] = m);
              },
              this,
              [],
              { name: "CacheStorage:setVersion" },
            );
          }),
          (o.clear = function () {
            this.backend &&
              ((u || (u = r("ErrorGuard"))).applyWithGuard(
                this.backend.clear,
                this.backend,
                [],
                { name: "CacheStorage:clear" },
              ),
              this.setVersion());
          }),
          (o.clearOwnKeys = function () {
            this.backend &&
              ((u || (u = r("ErrorGuard"))).applyWithGuard(
                this.backend.clearWithPrefix,
                this.backend,
                [this.keyPrefix],
                { name: "CacheStorage:clearOwnKeys" },
              ),
              this.setVersion());
          }),
          (t.getAllStorageTypes = function () {
            return Object.keys(C);
          }),
          (t.hasMagicPrefix = function (t) {
            return t.substr(0, d.length) === d;
          }),
          (t.disablePersistentWrites = function () {
            t.persistentWritesDisabled = !0;
          }),
          t
        );
      })();
    ((b.persistentWritesDisabled = !1), (l.default = b));
  },
  98,
);
