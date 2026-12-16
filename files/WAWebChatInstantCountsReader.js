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
    "WAWebCmd",
    "WAWebDBMessageRangeIndex",
    "WAWebDBMessageStoreUtils",
    "WAWebDBMessageUtils",
    "WAWebEventEmitter",
    "WAWebInstantMsgTypes",
    "WAWebMsgKey",
    "WAWebNoop",
    "WAWebOfflineHandler",
    "WAWebSchemaMessage",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = {
        unconsumedInstantCount: 0,
        nextInstantExpiryTs: null,
        unreadInstantCount: 0,
      },
      u = new Map(),
      c = new Map(),
      d = new (r("WAWebEventEmitter"))(),
      m = !1,
      p = new Map(),
      _ = new Map(),
      f = new Set(),
      g = null;
    function h() {
      return (
        !o("WAWebCmd").Cmd.isOfflineDeliveryEnd ||
        o(
          "WAWebOfflineHandler",
        ).OfflineMessageHandler.isResumeOnSocketDisconnectInProgress()
      );
    }
    function y(e) {
      return u.get(e.toString());
    }
    function C(e, t) {
      var n = "change:" + e.toString();
      return (
        d.on(n, t),
        function () {
          d.off(n, t);
        }
      );
    }
    function b(e, t) {
      if ((t && L(e), h())) {
        var n = e.id.toString(),
          o = u.get(n);
        (o == null || !S(e, o)) && D(n);
        return;
      }
      r("promiseDone")(E(e), r("WAWebNoop"), r("WAWebNoop"));
    }
    function v(e) {
      var t = e.id.toString(),
        n = u.get(t);
      return n != null && n.generation === x(t) && S(e, n) ? n.counts : null;
    }
    function S(e, t) {
      return t.key === $(e) && !R(t.counts);
    }
    function R(e) {
      var t = e.nextInstantExpiryTs;
      return t != null && t <= o("WATimeUtils").unixTime();
    }
    function L(e) {
      var t = e.id.toString();
      f.has(t) || (f.add(t), p.set(t, x(t) + 1));
    }
    function E(t) {
      var n = v(t);
      if (n != null) return Promise.resolve(n);
      var r = t.id.toString(),
        a = _.get(r);
      if (a != null) {
        var i,
          l = function () {
            var e;
            return E(
              (e = o("WAWebChatCollection").ChatCollection.get(t.id)) != null
                ? e
                : t,
            );
          };
        return (
          (i = a.queued) != null ||
            (a.queued = a.promise.then(
              function (e) {
                return h() ? e : l();
              },
              function (e) {
                return h() ? Promise.reject(e) : l();
              },
            )),
          a.queued
        );
      }
      var s = {
        promise: Promise.resolve()
          .then(function () {
            f.delete(r);
            var n = $(t),
              a = { chatT: t.t, loadedZapsAtChatT: O(t, t.t), gateKey: P() },
              i = x(r),
              l = t.unreadCount;
            return N(t, i, l).then(
              function (e) {
                var s = e.counts,
                  u = e.hasStoredInstant;
                return (
                  i === x(r) &&
                    o("WAWebChatCollection").ChatCollection.get(t.id) === t &&
                    (c.set(
                      r,
                      babelHelpers.extends({}, a, {
                        generation: i,
                        unconsumedInstantCount: s.unconsumedInstantCount,
                        nextInstantExpiryTs: s.nextInstantExpiryTs,
                        hasStoredInstant: u,
                      }),
                    ),
                    k(r, { key: n, generation: i, unreadCount: l, counts: s })),
                  s
                );
              },
              function (t) {
                throw (
                  D(r),
                  o("WALogger").WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "instants: counting a chat's Zaps failed",
                      ])),
                  ),
                  t
                );
              },
            );
          })
          .finally(function () {
            _.delete(r);
          }),
        queued: null,
      };
      return (_.set(r, s), s.promise);
    }
    function k(e, t) {
      m ||
        ((m = !0),
        o("WAWebChatCollection").ChatCollection.on("remove", function (e) {
          return D(e.id.toString());
        }));
      var n = u.get(e);
      (u.set(e, t),
        (n == null ? I(t.counts) : !T(n, t)) && d.trigger("change:" + e));
    }
    function I(e) {
      var t = e.nextInstantExpiryTs,
        n = e.unconsumedInstantCount,
        r = e.unreadInstantCount;
      return n > 0 || t != null || r > 0;
    }
    function T(e, t) {
      return (
        e.unreadCount === t.unreadCount &&
        e.counts.unconsumedInstantCount === t.counts.unconsumedInstantCount &&
        e.counts.nextInstantExpiryTs === t.counts.nextInstantExpiryTs &&
        e.counts.unreadInstantCount === t.counts.unreadInstantCount
      );
    }
    function D(e) {
      (c.delete(e), u.delete(e) && d.trigger("change:" + e));
    }
    function x(e) {
      var t;
      return (t = p.get(e)) != null ? t : 0;
    }
    function $(e) {
      return String(e.t) + "|" + e.unreadCount + "|" + P();
    }
    function P() {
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
    async function N(e, t, n) {
      var a, i;
      if (
        !o("WAWebABProps").getABPropConfigValue("instants_receiver_enabled") ||
        e.id.isNewsletter() ||
        e.id.isBroadcast() ||
        e.id.isStatus()
      )
        return { counts: s, hasStoredInstant: !1 };
      var l = o("WATimeUtils").unixTime(),
        u = A(e, t),
        c = W(e, l),
        d =
          u == null && (c || n > 0)
            ? (a = (await M()).get(e.id.toString())) != null
              ? a
              : []
            : [],
        m =
          (i = u == null ? void 0 : u.hasStoredInstant) != null
            ? i
            : d.length > 0,
        p = [];
      m &&
        n > 0 &&
        (await r("WAWeb-dexie").ignoreTransaction(async function () {
          p = await U(e, n);
        }));
      var _ = o("WAWebChatInstantCounts").countChatInstants({
        recentIncomingMsgs: c ? d : [],
        newestMsgs: p,
        unreadCount: n,
        now: l,
      });
      return {
        counts:
          u == null
            ? _
            : babelHelpers.extends({}, _, {
                unconsumedInstantCount: u.unconsumedInstantCount,
                nextInstantExpiryTs: u.nextInstantExpiryTs,
              }),
        hasStoredInstant: m,
      };
    }
    function M() {
      return (
        g != null ||
          (g = Promise.resolve().then(async function () {
            g = null;
            var e = o("WATimeUtils").unixTime(),
              t = [];
            await r("WAWeb-dexie").ignoreTransaction(async function () {
              t = await w(e);
            });
            var n = new Map();
            for (var a of t)
              if (o("WAWebInstantMsgTypes").isInstantMsgType(a.type)) {
                var i = r("WAWebMsgKey").fromString(a.id).remote.toString(),
                  l = n.get(i);
                l == null ? n.set(i, [a]) : l.push(a);
              }
            return n;
          })),
        g
      );
    }
    function w(e) {
      return o("WAWebSchemaMessage")
        .getMessageTable()
        .lessThan(["expiredTimestamp"], e + 2 * o("WATimeUtils").DAY_SECONDS, {
          inclusive: !0,
          shouldDecrypt: !1,
        });
    }
    function A(e, t) {
      var n = c.get(e.id.toString());
      return n != null &&
        n.generation === t &&
        n.gateKey === P() &&
        !R(n) &&
        !F(e, n)
        ? n
        : null;
    }
    function F(e, t) {
      var n,
        r = t.chatT,
        o = t.loadedZapsAtChatT;
      return ((n = e.msgs.last()) == null ? void 0 : n.t) !== e.t
        ? e.t !== r
        : O(e, r) > o;
    }
    function O(e, t) {
      return e.msgs.filter(function (e) {
        return (
          e.t >= (t != null ? t : 0) &&
          o("WAWebInstantMsgTypes").isInstantMsgType(e.type)
        );
      }).length;
    }
    async function B(e) {
      var t = o("WATimeUtils").unixTime();
      if (!W(e, t)) return [];
      var n = [];
      return (
        await r("WAWeb-dexie").ignoreTransaction(async function () {
          n = await q(e, t);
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
    function W(e, t) {
      return (
        e.t != null &&
        e.t > t - o("WATimeUtils").DAY_SECONDS &&
        !(e.id.isUser() && e.contact.isContactBlocked) &&
        !o("WAWebChatGroupUtils").isSuspendedGroup(e)
      );
    }
    function q(e, t) {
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
    function U(e, t) {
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
    ((l.getCountedChatInstants = y),
      (l.subscribeToChatInstantCounts = C),
      (l.recountChatInstants = b),
      (l.invalidateChatInstantCounts = L),
      (l.readChatInstantCounts = E),
      (l.readUnplayedInstantKeys = B));
  },
  98,
);
