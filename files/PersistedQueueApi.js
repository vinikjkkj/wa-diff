__d(
  "PersistedQueueApi",
  [
    "FBLogger",
    "PersistedQueueDB",
    "WALogger",
    "WAThrottle",
    "WormIDbRetry",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = 36e5,
      c = function (t, n) {
        return "PersistedQueue:" + t + ":" + n;
      };
    function d() {
      return {
        ack: _,
        clear: f,
        count: T,
        delete: h,
        get: m,
        index: p,
        keys: E,
        read: L,
        write: k,
      };
    }
    function m(e, t) {
      return o("PersistedQueueDB")
        .getPersistedQueues()
        .runInTransaction(
          [e],
          "readonly",
          function (n) {
            var r = n.stores[e];
            return r.get(t);
          },
          c(e, "get"),
        );
    }
    function p(e, t) {
      return {
        equals: function (r) {
          return {
            read: function (a) {
              return o("PersistedQueueDB")
                .getPersistedQueues()
                .runInTransaction(
                  [e],
                  "readonly",
                  function (n) {
                    return n.stores[e].readIndexRange(t, { only: r }, a);
                  },
                  c(e, "index-equal"),
                );
            },
          };
        },
        keys: function () {
          return o("PersistedQueueDB")
            .getPersistedQueues()
            .runInTransaction(
              [e],
              "readonly",
              function (n) {
                return n.stores[e].readIndexKeys(t);
              },
              "index-keys",
            );
        },
        read: async function (r) {
          var n = await o("PersistedQueueDB")
            .getPersistedQueues()
            .runInTransaction(
              [e],
              "readonly",
              function (n) {
                return n.stores[e].readIndex(t, void 0, r);
              },
              c(e, "index-read"),
            );
          return n;
        },
      };
    }
    function _(e, t) {
      return h(e, t);
    }
    function f(e) {
      return g(e, "clear");
    }
    function g(e, t) {
      return o("PersistedQueueDB")
        .getPersistedQueues()
        .runInTransaction(
          [e],
          "readwrite",
          function (t) {
            return t.stores[e].clear();
          },
          c(e, t),
        );
    }
    async function h(e, t) {
      await o("WormIDbRetry").withRetry({
        fn: function (o) {
          var n = o.attempt,
            a = o.error;
          return (
            a != null &&
              r("FBLogger")("worm")
                .catching(r("getErrorSafe")(a))
                .warn("Failed persistedQueueDelete attempt: %d", n),
            n === 0
              ? S(e, t, "delete")
              : n === 1 && b(e)
                ? y(e)
                : n === 1
                  ? R(e, t)
                  : n === 2
                    ? C()
                    : Promise.reject(a)
          );
        },
        maxRetries: 2,
        shouldRetry: function (n) {
          var t = n.attempt,
            o = n.error;
          return t === 1 && b(e)
            ? v(o)
            : t === 1
              ? r("justknobx")._("7903")
              : t === 2
                ? b(e)
                : !1;
        },
      });
    }
    function y(e) {
      return o("PersistedQueueDB")
        .getPersistedQueues()
        .schemaUpdateTransaction(
          function (t) {
            (t.deleteStore(e), t.createStore(e));
          },
          c(e, "repair-store"),
        );
    }
    function C() {
      return o("PersistedQueueDB").getPersistedQueues().delete();
    }
    function b(e) {
      return r("justknobx")._("8838") && e === "stanzaQueue";
    }
    function v(e) {
      var t = r("getErrorSafe")(e);
      return (
        t.name === "UnknownError" &&
        t.message.includes(
          "Failed to delete index entries for object store record",
        )
      );
    }
    function S(e, t, n) {
      return o("PersistedQueueDB")
        .getPersistedQueues()
        .runInTransaction(
          [e],
          "readwrite",
          async function (n) {
            var r = n.stores[e];
            (await r.bulkDelete(t), D(e));
          },
          c(e, n),
        );
    }
    async function R(t, n) {
      try {
        await S(t, n, "delete-retry");
      } catch (n) {
        if (r("getErrorSafe")(n).name !== "UnknownError") throw n;
        (o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[PersistedQueueV2] Clearing ",
              " after repeated delete failure",
            ])),
          String(t),
        ),
          await g(t, "clear-after-delete-failure"));
      }
    }
    function L(e, t) {
      return o("PersistedQueueDB")
        .getPersistedQueues()
        .runInTransaction(
          [e],
          "readonly",
          function (n) {
            return n.stores[e].readAll(t);
          },
          c(e, "read"),
        );
    }
    function E(e) {
      return o("PersistedQueueDB")
        .getPersistedQueues()
        .runInTransaction(
          [e],
          "readonly",
          function (t) {
            return t.stores[e].readKeys();
          },
          c(e, "keys"),
        );
    }
    function k(e, t) {
      return o("PersistedQueueDB")
        .getPersistedQueues()
        .runInTransaction(
          [e],
          "readwrite",
          function (n) {
            return n.stores[e].bulkAdd(t);
          },
          c(e, "write"),
        );
    }
    function I(e) {
      return o("PersistedQueueDB")
        .getPersistedQueues()
        .runInTransaction(
          [e],
          "readwrite",
          async function (t) {
            var n = t.stores[e],
              r = await n.readAll({ limit: 1 });
            r.length === 0 && (await n.clear());
          },
          c(e, "ClearIfEmpty"),
        );
    }
    function T(e) {
      return o("PersistedQueueDB")
        .getPersistedQueues()
        .runInTransaction(
          [e],
          "readonly",
          function (t) {
            return t.stores[e].count();
          },
          c(e, "count"),
        );
    }
    var D = o("WAThrottle").throttle(function (e) {
      I(e).catch(function (t) {
        o("WALogger").ERROR(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[PersistedQueueV2] Error during PQ clear operation of ",
              ": ",
              "",
            ])),
          e,
          t,
        );
      });
    }, u);
    l.persistedQueueApi = d;
  },
  98,
);
