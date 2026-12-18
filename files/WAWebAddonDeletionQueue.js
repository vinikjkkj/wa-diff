__d(
  "WAWebAddonDeletionQueue",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebAddonDeleteForParents",
    "WAWebAddonDeletionQueueDef",
    "WAWebScheduledOperations",
    "WAWormQueueDef",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = !1,
      c = !1,
      d = Date.now() - self.performance.now();
    function m() {
      (o("WAWebAddonDeletionQueueDef").ADDON_DELETION_QUEUE.subscribe(
        function (e) {
          e: {
            if (e.type === "new_entities") {
              _();
              break e;
            }
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                e.type,
            );
          }
        },
      ),
        _());
    }
    async function p(e) {
      if (o("WAWebAddonDeletionQueueDef").ADDON_DELETION_QUEUE.isReady()) {
        await o("WAWebAddonDeletionQueueDef").ADDON_DELETION_QUEUE.add(e);
        return;
      }
      await o("WAWebScheduledOperations").scheduleOperation(
        o("WAWebScheduledOperations").ScheduledOperation.DELETE_ADD_ONS,
        function () {
          return h(e, "direct");
        },
      );
    }
    function _() {
      ((c = !0), u || f());
    }
    function f() {
      ((u = !0),
        (c = !1),
        o("WAWebScheduledOperations")
          .scheduleOperation(
            o("WAWebScheduledOperations").ScheduledOperation.DELETE_ADD_ONS,
            g,
          )
          .then(function (e) {
            ((u = !1), (e || c) && f());
          })
          .catch(function (t) {
            ((u = !1),
              o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "[addon-deletion-queue] drain failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .tags("addons", "messaging")
                .sendLogs("addon-deletion-queue-drain-failed"));
          }));
    }
    async function g() {
      var e = await o("WAWebAddonDeletionQueueDef").ADDON_DELETION_QUEUE.read({
        limit: o("WAWormQueueDef").WA_WORM_QUEUE_DRAIN_LIMIT,
      });
      return e.length === 0
        ? !1
        : (await h(e, "queue"),
          await o("WAWebAddonDeletionQueueDef").ADDON_DELETION_QUEUE.ack(
            e.map(function (e) {
              return e.queueId;
            }),
          ),
          e.length === o("WAWormQueueDef").WA_WORM_QUEUE_DRAIN_LIMIT);
    }
    async function h(e, t) {
      var n = new Map();
      for (var r of e) {
        var o = n.get(r.chatId);
        o == null ? n.set(r.chatId, [r]) : o.push(r);
      }
      await Array.from(n).reduce(function (e, n) {
        var r = n[0],
          o = n[1];
        return e.then(function () {
          return y(r, o, t);
        });
      }, Promise.resolve());
    }
    async function y(e, t, n) {
      try {
        await o("WAWebAddonDeleteForParents").deleteAddOnsForParents({
          chatId: e,
          parentMsgKeys: t.map(function (e) {
            return e.parentMsgKey;
          }),
          origin: { src: n, restored: C(t) },
        });
      } catch (n) {
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[addon-deletion-queue] delete failed for ",
                ", dropping ",
                " rows",
              ])),
            e,
            t.length,
          )
          .catching(r("getErrorSafe")(n))
          .tags("addons", "messaging")
          .sendLogs("addon-deletion-queue-failed");
      }
    }
    function C(e) {
      var t = d - o("WATimeUtils").getClockSkew() * 1e3;
      return e.some(function (e) {
        return e.addedAtMs < t;
      });
    }
    ((l.startAddonDeletionQueueDrain = m), (l.recordAddonDeletions = p));
  },
  98,
);
