__d(
  "WAWebInboundMsgQueueStore",
  [
    "QPLFlow",
    "WALogger",
    "WAWebBoolFunc",
    "WAWebInboundMsgQueueDef",
    "WAWebInboundMsgQueueGating",
    "WAWebInboundMsgQueueRow",
    "WAWebLazyPersistedQueue",
    "WAWebPersistedQueueIds",
    "WAWebPersistedQueueQpl",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = [
        o("WAWebInboundMsgQueueRow").InboundRowDrainRule.DEFAULT,
        o("WAWebInboundMsgQueueRow").InboundRowDrainRule
          .AFTER_OFFLINE_DELIVERY_END,
      ],
      u = null;
    function c(e, t) {
      return o("WAWebLazyPersistedQueue")
        .whenPersistedQueuesReadyDuringResume(e)
        .then(async function () {
          (await o("WAWebPersistedQueueIds").countQueueIdCollisions(
            o("WAWebInboundMsgQueueDef").INBOUND_MSG_QUEUE,
            t.map(function (e) {
              var t = e.queueId;
              return t;
            }),
            d,
          ),
            await o("WAWebInboundMsgQueueDef").INBOUND_MSG_QUEUE.put(t));
        });
    }
    async function d(e) {
      var t = new Set(e),
        n = [].concat(e).sort(),
        r = n[0],
        a = n[n.length - 1],
        i = await Promise.all(
          s.map(function (e) {
            return o(
              "WAWebInboundMsgQueueDef",
            ).INBOUND_MSG_QUEUE.readFromIndexRange("priority", {
              greaterThanOrEqual: [e, r],
              lessThanOrEqual: [e, a],
            });
          }),
        );
      return i.flat().filter(function (e) {
        var n = e.queueId;
        return t.has(n);
      }).length;
    }
    function m(e, t) {
      return o("WAWebLazyPersistedQueue")
        .whenPersistedQueuesReadyDuringResume(e)
        .then(function () {
          return o("WAWebInboundMsgQueueDef").INBOUND_MSG_QUEUE.put(t);
        });
    }
    function p(e, t) {
      return o("WAWebLazyPersistedQueue")
        .whenPersistedQueuesReadyDuringResume(e)
        .then(function () {
          return o("WAWebInboundMsgQueueDef").INBOUND_MSG_QUEUE.ack(t);
        });
    }
    function _(e, t, n, r, a) {
      return o("WAWebLazyPersistedQueue")
        .whenPersistedQueuesReadyDuringResume(e)
        .then(function () {
          return o("WAWebInboundMsgQueueGating").isWAWebPersistedQueueEnabled()
            ? v(
                function (e, n) {
                  return o(
                    "WAWebInboundMsgQueueDef",
                  ).INBOUND_MSG_QUEUE.getAllFromIndexRange(
                    "priority",
                    e == null
                      ? { only: [t] }
                      : { greaterThan: [t, e], lessThanOrEqual: [t] },
                    n,
                  );
                },
                n,
                r,
                a,
              )
            : o("WAWebInboundMsgQueueDef").INBOUND_MSG_QUEUE.readFromIndexRange(
                "priority",
                { only: [t] },
                { filter: r, limit: n, order: "asc" },
              );
        });
    }
    function f(e, t, n, r, a) {
      return o("WAWebLazyPersistedQueue")
        .whenPersistedQueuesReadyDuringResume(e)
        .then(function () {
          return C(t, n, r, a, new Map());
        });
    }
    function g(e, t) {
      var n = u;
      return n == null || (t != null && t >= n)
        ? Promise.resolve([])
        : o("WAWebInboundMsgQueueDef").INBOUND_MSG_QUEUE.getAllFromIndexRange(
            "priority",
            t == null
              ? {
                  greaterThanOrEqual: [
                    o("WAWebInboundMsgQueueRow").InboundRowDrainRule.DEFAULT,
                  ],
                  lessThanOrEqual: [
                    o("WAWebInboundMsgQueueRow").InboundRowDrainRule.DEFAULT,
                    n,
                  ],
                }
              : {
                  greaterThan: [
                    o("WAWebInboundMsgQueueRow").InboundRowDrainRule.DEFAULT,
                    t,
                  ],
                  lessThanOrEqual: [
                    o("WAWebInboundMsgQueueRow").InboundRowDrainRule.DEFAULT,
                    n,
                  ],
                },
            e,
          );
    }
    function h(e) {
      return u != null && e <= u;
    }
    function y() {
      var t = o("QPLFlow").startQPLFlow(
        o("WAWebPersistedQueueQpl").PERSISTED_QUEUE_EVENT,
        {
          annotations: {
            bool: { isPQ: !0 },
            string: { operationType: "inbound_preload" },
          },
          timeoutInMs: o("WAWebPersistedQueueQpl").PERSISTED_QUEUE_TIMEOUT_MS,
        },
      );
      return o("QPLFlow")
        .endWith(t, async function () {
          await o(
            "WAWebLazyPersistedQueue",
          ).whenPersistedQueuesReadyDuringResume(t);
          var e = await o("WAWebInboundMsgQueueDef").INBOUND_MSG_QUEUE.read({
              limit: 1,
              order: "desc",
            }),
            n = e[0];
          u = n == null ? void 0 : n.queueId;
        })
        .then(o("WAWebBoolFunc").returnTrue, function (t) {
          return (
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[inbound-msg-queue] preload failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .tags("messaging")
              .sendLogs("inbound-msg-queue-preload-failed"),
            !1
          );
        });
    }
    async function C(e, t, n, r, a) {
      if (e.length === 0 || n <= 0) return a;
      var i = e[0],
        l = babelHelpers.arrayLikeToArray(e).slice(1),
        s = o("WAWebInboundMsgQueueGating").isWAWebPersistedQueueEnabled()
          ? await v(
              function (e, n) {
                return S(i, t, e, n);
              },
              n,
              r,
              null,
            )
          : await b(i, t, { filter: r, limit: n, order: "asc" });
      return (a.set(i, s), C(l, t, n - s.length, r, a));
    }
    function b(e, t, n) {
      var r = t.before,
        a = t.upTo;
      return r != null
        ? o("WAWebInboundMsgQueueDef").INBOUND_MSG_QUEUE.readFromIndexRange(
            "chatKey",
            { greaterThanOrEqual: [e], lessThan: [e, r] },
            n,
          )
        : a != null
          ? o("WAWebInboundMsgQueueDef").INBOUND_MSG_QUEUE.readFromIndexRange(
              "chatKey",
              { greaterThanOrEqual: [e], lessThanOrEqual: [e, a] },
              n,
            )
          : o("WAWebInboundMsgQueueDef").INBOUND_MSG_QUEUE.readFromIndexRange(
              "chatKey",
              { only: [e] },
              n,
            );
    }
    async function v(e, t, n, r, o, a) {
      (o === void 0 && (o = null), a === void 0 && (a = []));
      var i = t - a.length,
        l = await e(o, i),
        s = [].concat(a, n == null ? l : l.filter(n)),
        u = l.at(-1);
      return l.length < i ||
        u == null ||
        s.length >= t ||
        (r == null ? void 0 : r()) === !0
        ? s
        : v(e, t, n, r, u.queueId, s);
    }
    function S(e, t, n, r) {
      var a = t.before,
        i = t.upTo,
        l = a != null ? a : i;
      return n != null && l != null && n >= l
        ? Promise.resolve([])
        : a != null
          ? o("WAWebInboundMsgQueueDef").INBOUND_MSG_QUEUE.getAllFromIndexRange(
              "chatKey",
              n == null
                ? { greaterThanOrEqual: [e], lessThan: [e, a] }
                : { greaterThan: [e, n], lessThan: [e, a] },
              r,
            )
          : i != null
            ? o(
                "WAWebInboundMsgQueueDef",
              ).INBOUND_MSG_QUEUE.getAllFromIndexRange(
                "chatKey",
                n == null
                  ? { greaterThanOrEqual: [e], lessThanOrEqual: [e, i] }
                  : { greaterThan: [e, n], lessThanOrEqual: [e, i] },
                r,
              )
            : o(
                "WAWebInboundMsgQueueDef",
              ).INBOUND_MSG_QUEUE.getAllFromIndexRange(
                "chatKey",
                n == null
                  ? { only: [e] }
                  : { greaterThan: [e, n], lessThanOrEqual: [e] },
                r,
              );
    }
    ((l.putNewInboundMsgs = c),
      (l.putInboundMsgs = m),
      (l.ackInboundMsgs = p),
      (l.readInboundMsgs = _),
      (l.readInboundMsgsForChats = f),
      (l.readLeftoverInboundMsgs = g),
      (l.isLeftoverInboundMsg = h),
      (l.preloadInboundMsgQueue = y));
  },
  98,
);
