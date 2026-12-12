__d(
  "WAWebLimitSharingModelUtils",
  [
    "WATimeUtils",
    "WAWebBackendApi",
    "WAWebChatConstants",
    "WAWebContactSystemMsg",
    "WAWebDBUpdateChatTable",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebLimitSharingGatingUtils",
    "WAWebModelStorageUtils",
    "WAWebOmittedConversationMetadataGating",
    "WAWebProtobufsProtocol.pb",
    "WAWebSchemaChat",
    "WAWebSyncGatingUtils",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1e3,
      s = 300 * 1e3,
      u = 600 * 1e3,
      c = 200,
      d = new Map(),
      m = new Map(),
      p = new Map(),
      _ = new Map(),
      f = 0,
      g = new Map(),
      h = new Map();
    function y(e, t) {
      var n = e.isGroup()
        ? s
        : o("WAWebLimitSharingGatingUtils").MAX_SETTING_FUTURE_DRIFT_MS;
      return Number(t != null ? t : 0) > o("WATimeUtils").unixTimeMs() + n;
    }
    async function C(e) {
      return o("WAWebSchemaChat").getChatTable().get(e, !1);
    }
    async function b(e, t) {
      (await o("WAWebDBUpdateChatTable").updateChatTable(e, {
        limitSharing: t,
      }),
        o("WAWebBackendApi").frontendFireAndForget("updateChatLimitSharing", {
          id: e,
          limitSharing: t,
        }));
    }
    async function v(e, t) {
      if (t.enabled === !1) {
        var n = await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["chat"],
            async function (n) {
              var r,
                a,
                i,
                l = n[0],
                s = await l.get(e.toString(), !1),
                u =
                  (s == null ? void 0 : s.endOfHistoryTransferType) ===
                  o("WAWebChatConstants")
                    .ConversationEndOfHistoryTransferModelPropType
                    .PAUSED_BY_ACP2;
              if (
                (u || t.groupOffObservedAtMs != null) &&
                Number((r = t.settingTimestamp) != null ? r : 0) <
                  Number(
                    (a =
                      s == null || (i = s.acp2Setting) == null
                        ? void 0
                        : i.settingTimestamp) != null
                      ? a
                      : 0,
                  )
              )
                return null;
              if (!u) {
                await o("WAWebDBUpdateChatTable").updateChatTable(e, {
                  acp2Setting: t,
                });
                var c = s == null ? void 0 : s.acp2Setting;
                return t.groupOffObservedAtMs != null &&
                  (c == null ? void 0 : c.enabled) === !1 &&
                  c.settingTimestamp === t.settingTimestamp
                  ? null
                  : !1;
              }
              return (
                await o("WAWebDBUpdateChatTable").updateChatTable(e, {
                  acp2Setting: t,
                  endOfHistoryTransferType:
                    o("WAWebChatConstants")
                      .ConversationEndOfHistoryTransferModelPropType
                      .NOT_INCLUDED_IN_HIST_SYNC,
                }),
                !0
              );
            },
            "updateChatAcp2Setting",
          );
        if (n == null) return;
        if (n) {
          await o("WAWebBackendApi").frontendSendAndReceive(
            "chatCollectionAdd",
            {
              things: [
                {
                  id: e,
                  acp2Setting: t,
                  endOfHistoryTransferType:
                    o("WAWebChatConstants")
                      .ConversationEndOfHistoryTransferModelPropType
                      .NOT_INCLUDED_IN_HIST_SYNC,
                },
              ],
              options: { merge: !0, add: !1 },
            },
          );
          return;
        }
      } else
        await o("WAWebDBUpdateChatTable").updateChatTable(e, {
          acp2Setting: t,
        });
      o("WAWebBackendApi").frontendFireAndForget("updateChatAcp2Setting", {
        id: e,
        acp2Setting: t,
      });
    }
    async function S(e) {
      var t,
        n = await C(e.toString());
      if (
        !L(n == null ? void 0 : n.acp2Setting, e) &&
        (n == null || (t = n.limitSharing) == null
          ? void 0
          : t.sharingLimited) === !0
      ) {
        var r = {
            sharingLimited: n.limitSharing.sharingLimited,
            trigger: n.limitSharing.trigger,
          },
          a = o("WAWebWidFactory").createWid(n.id);
        await q(a, r);
      }
    }
    async function R(e) {
      var t = await C(e.toString()),
        n = t == null ? void 0 : t.acp2Setting;
      n == null ||
        !L(n, e) ||
        (await W(e, { enabled: !0, trigger: n.trigger }));
    }
    function L(e, t) {
      return (
        (e == null ? void 0 : e.enabled) === !0 &&
        o("WAWebLimitSharingGatingUtils").isAcp2EnabledForWid(t)
      );
    }
    function E(e) {
      !e.isGroup() ||
        !o(
          "WAWebLimitSharingGatingUtils",
        ).isLimitSharingGroupProtoUpdateEnabled() ||
        (T(d, e, o("WATimeUtils").unixTimeMs()), g.delete(e.toString()));
    }
    function k(e, t) {
      var n = ++f;
      return (e.set(t.toString(), n), n);
    }
    function I(e, t, n) {
      var r = t.toString();
      return e.get(r) !== n ? !1 : (e.delete(r), !0);
    }
    function T(e, t, n) {
      var r,
        a = t.toString(),
        i = (r = e.get(a)) != null ? r : 0;
      if (!(n <= i)) {
        if (e.size >= c) {
          var l = o("WATimeUtils").unixTimeMs();
          for (var s of e) {
            var d = s[0],
              m = s[1];
            l - m > u && e.delete(d);
          }
        }
        e.set(a, n);
      }
    }
    function D(t, n) {
      return t == null
        ? null
        : n == null ||
            !o(
              "WAWebLimitSharingGatingUtils",
            ).isLimitSharingGroupProtoUpdateEnabled()
          ? t
          : Math.min(t, n + e - 1);
    }
    function x(e, t, n) {
      n == null ||
        !t.isGroup() ||
        !o(
          "WAWebLimitSharingGatingUtils",
        ).isLimitSharingGroupProtoUpdateEnabled() ||
        T(e, t, n);
    }
    async function $(e) {
      var t = e.acp2Enabled,
        n = e.chatWID,
        r = e.runSerialized,
        a = e.sharingLimited,
        i = e.snapshotEventTimeMs,
        l = e.snapshotRequestedAtMs;
      if (a != null) {
        if (
          !o(
            "WAWebLimitSharingGatingUtils",
          ).isLimitSharingGroupProtoUpdateEnabled()
        )
          return M(n, a, t);
        if (!o("WAWebLimitSharingGatingUtils").isOpusEnabled()) {
          var s = function () {
              return P({
                acp2Enabled: t,
                chatWID: n,
                sharingLimited: a,
                snapshotEventTimeMs: i,
                snapshotRequestedAtMs: l,
              });
            },
            u = await (r != null ? r(s) : s());
          if (u != null)
            return r != null && !I(g, n, u.token) ? void 0 : q(n, u.notice);
        }
      }
    }
    async function P(e) {
      var t = e.acp2Enabled,
        n = e.chatWID,
        r = e.sharingLimited,
        o = e.snapshotEventTimeMs,
        a = e.snapshotRequestedAtMs,
        i = await C(n.toString()),
        l = i == null ? void 0 : i.limitSharing,
        s = l != null && y(n, l.limitSharingSettingTimestamp),
        u = D(a, o);
      if (
        N(n, l, a, u, o, s) ||
        (x(p, n, u), (l == null ? void 0 : l.sharingLimited) === r && !s)
      )
        return null;
      if (r && (l == null ? void 0 : l.limitSharingSettingTimestamp) == null) {
        var c = await w(n, t);
        if (c == null) return (g.delete(n.toString()), null);
        var d = k(g, n);
        return { notice: c, token: d };
      }
      return (
        l != null &&
          (await b(
            n,
            babelHelpers.extends(
              {},
              l,
              { sharingLimited: r },
              s ? { limitSharingSettingTimestamp: 0 } : null,
            ),
          ),
          g.delete(n.toString())),
        null
      );
    }
    function N(e, t, n, r, o, a) {
      return z(d, e, n) || G(p, e, r)
        ? !0
        : !a && H(t == null ? void 0 : t.limitSharingSettingTimestamp, o);
    }
    async function M(e, t, n) {
      var r, o;
      if (t === !0) {
        var a = await C(e.toString());
        if (
          !(
            (a == null || (r = a.limitSharing) == null
              ? void 0
              : r.limitSharingSettingTimestamp) != null ||
            (a == null || (o = a.limitSharing) == null
              ? void 0
              : o.sharingLimited) === t
          )
        ) {
          var i = await w(e, n);
          if (i != null) return q(e, i);
        }
      }
    }
    async function w(e, t) {
      var n = {
        sharingLimited: !0,
        trigger: o("WAWebProtobufsProtocol.pb").LimitSharing$Trigger.UNKNOWN,
        limitSharingSettingTimestamp: 0,
      };
      return (
        await b(e, n),
        t === !0 && o("WAWebLimitSharingGatingUtils").isAcp2EnabledForWid(e)
          ? null
          : n
      );
    }
    function A(e) {
      var t,
        n = e.toString();
      if (
        !o(
          "WAWebLimitSharingGatingUtils",
        ).isLimitSharingGroupProtoUpdateEnabled()
      ) {
        m.set(n, Date.now());
        return;
      }
      var r = o("WATimeUtils").unixTimeMs();
      (r > ((t = m.get(n)) != null ? t : 0) && m.set(n, r),
        e.isGroup() && h.delete(n));
    }
    async function F(e) {
      var t = e.chatWID,
        n = e.enabled,
        r = e.runSerialized,
        o = e.snapshotEventTimeMs,
        a = e.snapshotRequestedAtMs,
        i = V(t, n);
      if (i != null) {
        var l = function () {
            return O({
              chatWID: t,
              resolvedEnabled: i,
              runSerialized: r,
              snapshotEventTimeMs: o,
              snapshotRequestedAtMs: a,
            });
          },
          s = await (r != null ? r(l) : l());
        if (s != null)
          return r != null && !I(h, t, s.token) ? void 0 : W(t, s.notice);
      }
    }
    async function O(e) {
      var t,
        n = e.chatWID,
        r = e.resolvedEnabled,
        a = e.runSerialized,
        i = e.snapshotEventTimeMs,
        l = e.snapshotRequestedAtMs,
        s = await C(n.toString()),
        u = s == null ? void 0 : s.acp2Setting,
        c =
          !r &&
          l != null &&
          n.isGroup() &&
          (s == null ? void 0 : s.endOfHistoryTransferType) !==
            o("WAWebChatConstants")
              .ConversationEndOfHistoryTransferModelPropType
              .COMPLETE_AND_NO_MORE_MESSAGE_REMAIN_ON_PRIMARY &&
          o("WAWebSyncGatingUtils").isHistorySyncOnDemandSupportedByPrimary(),
        d = z(m, n, l),
        p = D(l, i);
      if (
        B(n, u, d, p, i) ||
        (x(_, n, p), (u == null ? void 0 : u.enabled) === r && !c)
      )
        return null;
      if (r && (u == null ? void 0 : u.settingTimestamp) == null) {
        var f = {
          enabled: r,
          trigger: o("WAWebProtobufsProtocol.pb").LimitSharing$Trigger.UNKNOWN,
          settingTimestamp: 0,
        };
        await v(n, f);
        var g = a != null ? k(h, n) : 0;
        return { notice: f, token: g };
      }
      return (
        (u == null && U(n, s, c)) ||
          d ||
          (await v(
            n,
            babelHelpers.extends({}, u, {
              enabled: r,
              trigger:
                (t = u == null ? void 0 : u.trigger) != null
                  ? t
                  : o("WAWebProtobufsProtocol.pb").LimitSharing$Trigger.UNKNOWN,
              groupOffObservedAtMs: c ? o("WATimeUtils").unixTimeMs() : void 0,
            }),
          ),
          o(
            "WAWebLimitSharingGatingUtils",
          ).isLimitSharingGroupProtoUpdateEnabled() &&
            n.isGroup() &&
            h.delete(n.toString())),
        null
      );
    }
    function B(e, t, n, r, a) {
      return o(
        "WAWebLimitSharingGatingUtils",
      ).isLimitSharingGroupProtoUpdateEnabled()
        ? n || G(_, e, r) || H(t == null ? void 0 : t.settingTimestamp, a)
        : !1;
    }
    async function W(e, t, n) {
      var r = o("WAWebContactSystemMsg").genAcp2UpdateSystemMsg(e, t),
        a =
          (n == null ? void 0 : n.beforeTimestamp) != null
            ? babelHelpers.extends({}, r, { t: n.beforeTimestamp })
            : r;
      return (
        await o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
          chatId: e,
          newMsg: a,
          handleSingleMsgOrigin: "acp2",
        }),
        a
      );
    }
    async function q(e, t, n) {
      var r = o("WAWebContactSystemMsg").genLimitSharingUpdateSystemMsg(e, t),
        a =
          (n == null ? void 0 : n.beforeTimestamp) != null
            ? babelHelpers.extends({}, r, { t: n.beforeTimestamp })
            : r;
      return (
        await o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
          chatId: e,
          newMsg: a,
          handleSingleMsgOrigin: "limitSharing",
        }),
        a
      );
    }
    function U(e, t, n) {
      return !n ||
        t == null ||
        !o(
          "WAWebOmittedConversationMetadataGating",
        ).isOmittedConversationMetadataEnabled()
        ? !0
        : o(
            "WAWebLimitSharingGatingUtils",
          ).isLimitSharingGroupProtoUpdateEnabled() &&
            !o("WAWebLimitSharingGatingUtils").isAcp2EnabledForWid(e);
    }
    function V(e, t) {
      return t == null ||
        (t &&
          o(
            "WAWebLimitSharingGatingUtils",
          ).isLimitSharingGroupProtoUpdateEnabled() &&
          !o("WAWebLimitSharingGatingUtils").isAcp2EnabledForWid(e))
        ? null
        : t;
    }
    function H(t, n) {
      return !o(
        "WAWebLimitSharingGatingUtils",
      ).isLimitSharingGroupProtoUpdateEnabled() ||
        n == null ||
        t == null
        ? !1
        : Number(t) > n + e - 1;
    }
    function G(e, t, n) {
      var r;
      if (n == null) return !1;
      var o = (r = e.get(t.toString())) != null ? r : 0;
      return o > n;
    }
    function z(e, t, n) {
      var r;
      if (n == null)
        return o(
          "WAWebLimitSharingGatingUtils",
        ).isLimitSharingGroupProtoUpdateEnabled();
      var a = (r = e.get(t.toString())) != null ? r : 0;
      return a >= n;
    }
    ((l.isPoisonedStoredLimitSharingTimestamp = y),
      (l.getChat = C),
      (l.updateChat = b),
      (l.updateChatAcp2Setting = v),
      (l.createLimitSharingMsgOnChatClear = S),
      (l.createAcp2MsgOnChatClear = R),
      (l.noteDatedLimitSharingWrite = E),
      (l.genLimitSharingSystemMessageOnPersistedChat = $),
      (l.noteDatedAcp2Write = A),
      (l.genAcp2SystemMessageOnPersistedChat = F),
      (l.genAcp2SystemMessage = W),
      (l.genLimitSharingSystemMessage = q));
  },
  98,
);
