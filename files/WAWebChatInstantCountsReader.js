__d(
  "WAWebChatInstantCountsReader",
  [
    "WALogger",
    "WATimeUtils",
    "WAWeb-dexie",
    "WAWebABProps",
    "WAWebChatCollection",
    "WAWebChatGroupUtils",
    "WAWebChatInstantCounts",
    "WAWebChatInstantHoldingChats",
    "WAWebCmd",
    "WAWebDBMessageRangeIndex",
    "WAWebDBMessageStoreUtils",
    "WAWebDBMessageUtils",
    "WAWebEventEmitter",
    "WAWebInstantMsgTypes",
    "WAWebMsgCollection",
    "WAWebMsgKey",
    "WAWebNoop",
    "WAWebOfflineHandler",
    "WAWebSchemaMessage",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = {
        unconsumedInstantCount: 0,
        nextInstantExpiryTs: null,
        unreadInstantCount: 0,
      },
      c = new Map(),
      d = new Map(),
      m = new (r("WAWebEventEmitter"))(),
      p = !1,
      _ = new Map(),
      f = new Map(),
      g = new Set(),
      h = null,
      y = !1,
      C = !1,
      b = !1;
    function v() {
      return (
        !o("WAWebCmd").Cmd.isOfflineDeliveryEnd ||
        o(
          "WAWebOfflineHandler",
        ).OfflineMessageHandler.isResumeOnSocketDisconnectInProgress()
      );
    }
    function S(e) {
      return c.get(e.toString());
    }
    function R(e, t) {
      var n = "change:" + e.toString();
      return (
        m.on(n, t),
        function () {
          m.off(n, t);
        }
      );
    }
    function L() {
      (E(),
        !o(
          "WAWebChatInstantHoldingChats",
        ).haveChatsHoldingInstantsBeenListed() &&
          !C &&
          I());
    }
    function E() {
      y ||
        ((y = !0),
        o("WAWebMsgCollection").MsgCollection.on("add", k),
        o("WAWebMsgCollection").MsgCollection.on("change:type", k),
        o("WAWebCmd").Cmd.on("offline_delivery_end_from_bridge", I),
        o("WAWebCmd").Cmd.on(
          "new_history_sync_chunk_processed_from_bridge",
          I,
        ));
    }
    function k(e) {
      o("WAWebInstantMsgTypes").isInstantMsgType(e.type) &&
        o("WAWebChatInstantHoldingChats").noteChatHoldingInstant(e.id.remote);
    }
    function I() {
      if (!v()) {
        if (C) {
          b = !0;
          return;
        }
        ((C = !0),
          r("promiseDone")(
            U()
              .then(function () {
                return o(
                  "WAWebChatInstantHoldingChats",
                ).markChatsHoldingInstantsListed();
              })
              .finally(function () {
                ((C = !1), b && ((b = !1), I()));
              }),
            r("WAWebNoop"),
            function (t) {
              o("WALogger").WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "instants: listing the chats that hold a Zap failed",
                  ])),
              );
            },
          ));
      }
    }
    function T(e, t) {
      if ((t && P(e), v())) {
        var n = e.id.toString(),
          o = c.get(n);
        (o == null || !x(e, o)) && F(n);
        return;
      }
      r("promiseDone")(N(e), r("WAWebNoop"), r("WAWebNoop"));
    }
    function D(e) {
      var t = e.id.toString(),
        n = c.get(t);
      return n != null && n.generation === O(t) && x(e, n) ? n.counts : null;
    }
    function x(e, t) {
      return t.key === B(e) && !$(t.counts);
    }
    function $(e) {
      var t = e.nextInstantExpiryTs;
      return t != null && t <= o("WATimeUtils").unixTime();
    }
    function P(e) {
      var t = e.id.toString();
      g.has(t) || (g.add(t), _.set(t, O(t) + 1));
    }
    function N(e) {
      var t = D(e);
      if (t != null) return Promise.resolve(t);
      var n = e.id.toString(),
        r = f.get(n);
      if (r != null) {
        var a,
          i = function () {
            var t;
            return N(
              (t = o("WAWebChatCollection").ChatCollection.get(e.id)) != null
                ? t
                : e,
            );
          };
        return (
          (a = r.queued) != null ||
            (r.queued = r.promise.then(
              function (e) {
                return v() ? e : i();
              },
              function (e) {
                return v() ? Promise.reject(e) : i();
              },
            )),
          r.queued
        );
      }
      var l = {
        promise: Promise.resolve()
          .then(function () {
            g.delete(n);
            var t = B(e),
              r = { chatT: e.t, loadedZapsAtChatT: z(e, e.t), gateKey: W() },
              a = O(n),
              i = e.unreadCount;
            return q(e, a, i).then(
              function (l) {
                var s = l.counts,
                  u = l.hasStoredInstant;
                return (
                  a === O(n) &&
                    o("WAWebChatCollection").ChatCollection.get(e.id) === e &&
                    (d.set(
                      n,
                      babelHelpers.extends({}, r, {
                        generation: a,
                        unconsumedInstantCount: s.unconsumedInstantCount,
                        nextInstantExpiryTs: s.nextInstantExpiryTs,
                        hasStoredInstant: u,
                      }),
                    ),
                    M(n, { key: t, generation: a, unreadCount: i, counts: s })),
                  s
                );
              },
              function (e) {
                throw (
                  F(n),
                  o("WALogger").WARN(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "instants: counting a chat's Zaps failed",
                      ])),
                  ),
                  e
                );
              },
            );
          })
          .finally(function () {
            f.delete(n);
          }),
        queued: null,
      };
      return (f.set(n, l), l.promise);
    }
    function M(e, t) {
      p ||
        ((p = !0),
        o("WAWebChatCollection").ChatCollection.on("remove", function (e) {
          return F(e.id.toString());
        }));
      var n = c.get(e);
      (c.set(e, t),
        (n == null ? w(t.counts) : !A(n, t)) && m.trigger("change:" + e));
    }
    function w(e) {
      var t = e.nextInstantExpiryTs,
        n = e.unconsumedInstantCount,
        r = e.unreadInstantCount;
      return n > 0 || t != null || r > 0;
    }
    function A(e, t) {
      return (
        e.unreadCount === t.unreadCount &&
        e.counts.unconsumedInstantCount === t.counts.unconsumedInstantCount &&
        e.counts.nextInstantExpiryTs === t.counts.nextInstantExpiryTs &&
        e.counts.unreadInstantCount === t.counts.unreadInstantCount
      );
    }
    function F(e) {
      (d.delete(e), c.delete(e) && m.trigger("change:" + e));
    }
    function O(e) {
      var t;
      return (t = _.get(e)) != null ? t : 0;
    }
    function B(e) {
      return String(e.t) + "|" + e.unreadCount + "|" + W();
    }
    function W() {
      var e = o("WAWebABProps").getABPropConfigValue(
          "instants_receiver_enabled",
        ),
        t =
          e &&
          o("WAWebABProps").getABPropConfigValue(
            "android_instants_video_enabled",
          );
      return String(e) + "_" + String(t);
    }
    async function q(e, t, n) {
      var a, i;
      if (
        !o("WAWebABProps").getABPropConfigValue("instants_receiver_enabled") ||
        e.id.isNewsletter() ||
        e.id.isBroadcast() ||
        e.id.isStatus()
      )
        return { counts: u, hasStoredInstant: !1 };
      var l = o("WATimeUtils").unixTime(),
        s = H(e, t),
        c = K(e, l),
        d =
          s == null && (c || n > 0)
            ? (a = (await U()).get(e.id.toString())) != null
              ? a
              : []
            : [],
        m =
          (i = s == null ? void 0 : s.hasStoredInstant) != null
            ? i
            : d.length > 0,
        p = [];
      m &&
        n > 0 &&
        (await r("WAWeb-dexie").ignoreTransaction(async function () {
          p = await X(e, n);
        }));
      var _ = o("WAWebChatInstantCounts").countChatInstants({
        recentIncomingMsgs: c ? d : [],
        newestMsgs: p,
        unreadCount: n,
        now: l,
      });
      return {
        counts:
          s == null
            ? _
            : babelHelpers.extends({}, _, {
                unconsumedInstantCount: s.unconsumedInstantCount,
                nextInstantExpiryTs: s.nextInstantExpiryTs,
              }),
        hasStoredInstant: m,
      };
    }
    function U() {
      return (
        h != null ||
          (h = Promise.resolve().then(async function () {
            h = null;
            var e = o("WATimeUtils").unixTime(),
              t = [];
            await r("WAWeb-dexie").ignoreTransaction(async function () {
              t = await V(e);
            });
            var n = new Map();
            for (var a of t)
              if (o("WAWebInstantMsgTypes").isInstantMsgType(a.type)) {
                var i = r("WAWebMsgKey").fromString(a.id).remote;
                o("WAWebChatInstantHoldingChats").noteChatHoldingInstant(i);
                var l = i.toString(),
                  s = n.get(l);
                s == null ? n.set(l, [a]) : s.push(a);
              }
            return n;
          })),
        h
      );
    }
    function V(e) {
      return o("WAWebSchemaMessage")
        .getMessageTable()
        .lessThan(["expiredTimestamp"], e + 2 * o("WATimeUtils").DAY_SECONDS, {
          inclusive: !0,
          shouldDecrypt: !1,
        });
    }
    function H(e, t) {
      var n = d.get(e.id.toString());
      return n != null &&
        n.generation === t &&
        n.gateKey === W() &&
        !$(n) &&
        !G(e, n)
        ? n
        : null;
    }
    function G(e, t) {
      var n,
        r = t.chatT,
        o = t.loadedZapsAtChatT;
      return ((n = e.msgs.last()) == null ? void 0 : n.t) !== e.t
        ? e.t !== r
        : z(e, r) > o;
    }
    function z(e, t) {
      return e.msgs.filter(function (e) {
        return (
          e.t >= (t != null ? t : 0) &&
          o("WAWebInstantMsgTypes").isInstantMsgType(e.type)
        );
      }).length;
    }
    async function j(e) {
      var t = o("WATimeUtils").unixTime();
      if (!K(e, t)) return [];
      var n = [];
      return (
        await r("WAWeb-dexie").ignoreTransaction(async function () {
          n = await Q(e, t);
        }),
        n
          .filter(function (e) {
            return o("WAWebChatInstantCounts").isUnconsumedIncomingInstant(
              e,
              t,
            );
          })
          .map(function (e) {
            return e.id;
          })
          .reverse()
      );
    }
    function K(e, t) {
      return (
        e.t != null &&
        e.t > t - o("WATimeUtils").DAY_SECONDS &&
        !(e.id.isUser() && e.contact.isContactBlocked) &&
        !o("WAWebChatGroupUtils").isSuspendedGroup(e)
      );
    }
    function Q(e, t) {
      return o("WAWebSchemaMessage")
        .getMessageTable()
        .between(
          ["messageRangeIndex"],
          o("WAWebDBMessageStoreUtils").beginningOfMessageRange(
            e.id,
            o("WAWebDBMessageRangeIndex").MessagePropertyType
              .IncomingChatMessage,
            t - o("WATimeUtils").DAY_SECONDS,
          ),
          o("WAWebDBMessageStoreUtils").endOfMessageRange(
            e.id,
            o("WAWebDBMessageRangeIndex").MessagePropertyType
              .IncomingChatMessage,
          ),
          { lowerInclusive: !0, reverse: !0, shouldDecrypt: !1 },
        );
    }
    function X(e, t) {
      var n = t;
      return o("WAWebSchemaMessage")
        .getMessageTable()
        .between(
          ["internalId"],
          o("WAWebDBMessageUtils").beginningOfChat(e.id),
          o("WAWebDBMessageUtils").endOfChat(e.id),
          {
            reverse: !0,
            limit: o("WAWebChatInstantCounts").UNREAD_INSTANT_WALK_LIMIT,
            shouldDecrypt: !1,
          },
          function (e) {
            return n <= 0
              ? !0
              : (o("WAWebChatInstantCounts").takesUnreadSlot(e) && n--, !1);
          },
        );
    }
    ((l.getCountedChatInstants = S),
      (l.subscribeToChatInstantCounts = R),
      (l.listChatsHoldingInstants = L),
      (l.recountChatInstants = T),
      (l.invalidateChatInstantCounts = P),
      (l.readChatInstantCounts = N),
      (l.readUnplayedInstantKeys = j));
  },
  98,
);
