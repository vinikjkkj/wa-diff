__d(
  "WAWebLimitSharingProtoUtils",
  [
    "WALogger",
    "WAPromiseQueue",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebLimitSharingGatingUtils",
    "WAWebLimitSharingModelUtils",
    "WAWebLimitSharingPropMappingUtils",
    "WAWebMsgType",
    "WAWebNoop",
    "WAWebParseLimitSharingHistorySyncProto",
    "WAWebProtobufsE2E.pb",
    "WAWebProtobufsWeb.pb",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _ = 6e4,
      f = new (o("WAPromiseQueue").PromiseQueueMap)(_),
      g = new Map(),
      h = 50,
      y = new Map(),
      C = new Map();
    function b(e) {
      var t = e == null ? void 0 : e.acp2Setting;
      return t == null ||
        !ge(t) ||
        !o("WAWebLimitSharingGatingUtils").isAcp2Enabled()
        ? null
        : o(
            "WAWebParseLimitSharingHistorySyncProto",
          ).getAcp2SettingFromEnvelope(t);
    }
    function v(e, t, n) {
      return e == null ||
        !o("WAWebLimitSharingGatingUtils").isAcp2EnabledForWid(t)
        ? !1
        : !n.some(function (e) {
            return (
              (e == null ? void 0 : e.subtype) ===
              o("WAWebCommonMsgSubtypeTypes").MsgSubtype.Acp2SystemMessage
            );
          });
    }
    function S(e, t) {
      var n,
        r = e == null ? void 0 : e.acp2Setting;
      if (r == null || !ge(r)) return !1;
      var a = e == null ? void 0 : e.id;
      if (
        a == null ||
        !o("WAWebLimitSharingGatingUtils").isAcp2EnabledForWid(
          o("WAWebWidFactory").createWid(a),
        )
      )
        return !1;
      var i = t == null ? void 0 : t.message;
      return !(
        (i == null ? void 0 : i.messageStubType) ===
          o("WAWebProtobufsWeb.pb").WebMessageInfo$StubType
            .CHANGE_ACP2_SETTING ||
        (i == null || (n = i.message) == null || (n = n.protocolMessage) == null
          ? void 0
          : n.type) ===
          o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type.ACP2_SETTING
      );
    }
    function R(t) {
      return Promise.all(
        Array.from(t, function (t) {
          var n = t[0],
            a = t[1];
          return ie(n, function () {
            return L(n, a);
          }).catch(function (t) {
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[acp2] history sync adoption failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("acp2-history-sync-adoption-failed");
          });
        }),
      ).then(r("WAWebNoop"));
    }
    async function L(e, t) {
      if (!de(t)) {
        var n = await o("WAWebLimitSharingModelUtils").getChat(e);
        n == null ||
          !_e(t, n) ||
          (await o("WAWebLimitSharingModelUtils").updateChatAcp2Setting(
            o("WAWebWidFactory").createWid(n.id),
            t,
          ));
      }
    }
    function E(e) {
      return {
        sharingLimited: e.limitSharing,
        trigger: o(
          "WAWebLimitSharingPropMappingUtils",
        ).getLimitSharingTriggerFromHistorySyncStubParameter(
          String(e.limitSharingTrigger),
        ),
        initiatedByMe: e.limitSharingInitiatedByMe,
        limitSharingSettingTimestamp: e.limitSharingSettingTimestamp,
      };
    }
    async function k(e, t, n, r) {
      var a;
      if (
        !(
          t == null ||
          (e == null ? void 0 : e.from) == null ||
          (e == null || (a = e.id) == null ? void 0 : a.remote) == null ||
          !I(t)
        )
      ) {
        if (
          !o(
            "WAWebLimitSharingGatingUtils",
          ).isLimitSharingGroupProtoUpdateEnabled()
        ) {
          await T(e, t, n);
          return;
        }
        await x(e, t, n, r);
      }
    }
    function I(e) {
      var t, n, r;
      return (
        ((t = o(
          "WAWebParseLimitSharingHistorySyncProto",
        ).getLimitSharingEnvelopeFromProtobuf(e)) == null
          ? void 0
          : t.limitSharing) != null ||
        ((n = e.messageContextInfo) == null ? void 0 : n.limitSharingV2) !=
          null ||
        ((r = e.messageContextInfo) == null ? void 0 : r.acp2Setting) != null
      );
    }
    async function T(e, t, n) {
      var r, a;
      if (!o("WAWebLimitSharingGatingUtils").isOpusEnabled()) {
        var i =
          (r = o(
            "WAWebParseLimitSharingHistorySyncProto",
          ).getLimitSharingEnvelopeFromProtobuf(t)) == null
            ? void 0
            : r.limitSharing;
        if (i) {
          await D(e, i);
          return;
        }
        var l = (a = t.messageContextInfo) == null ? void 0 : a.limitSharingV2,
          s = e.id.remote.isUser() && te(t) != null,
          u = s ? null : w(e, t, n, !1);
        (l != null || u != null) && (await A(e, l, u, n, !s));
      }
    }
    async function D(e, t) {
      var n = o(
        "WAWebParseLimitSharingHistorySyncProto",
      ).getLimitSharingFromEnvelope(
        t,
        o("WAWebWidFactory").createWid(e.from.toString()),
      );
      ((e.type = o("WAWebMsgType").MSG_TYPE.NOTIFICATION_TEMPLATE),
        (e.subtype = o(
          "WAWebCommonMsgSubtypeTypes",
        ).MsgSubtype.LimitSharingSystemMessage),
        (e.limitSharing = n),
        await H(e.id.remote.toString(), n));
    }
    async function x(e, t, n, r) {
      if (P(e, n)) {
        var o = be(t);
        if (o) {
          await M(e, o, n);
          return;
        }
        r !== !0 && (await N(e, t, n));
      }
    }
    function $(e) {
      return e === "quoted" || e === "history_quoted";
    }
    function P(e, t) {
      return $(t) || !e.id.remote.isUser()
        ? !1
        : !o("WAWebLimitSharingGatingUtils").isOpusEnabled();
    }
    async function N(e, t, n) {
      var r,
        o = (r = t.messageContextInfo) == null ? void 0 : r.limitSharingV2,
        a = pe(o == null ? void 0 : o.limitSharingSettingTimestamp, e.t, n)
          ? o
          : null,
        i = te(t),
        l = i != null && (n === "history" || pe(i.settingTimestamp, e.t, n)),
        s = l ? null : w(e, t, n, !0);
      (a != null || s != null) && (await A(e, a, s, n, !l));
    }
    async function M(e, t, n) {
      var r = o(
        "WAWebParseLimitSharingHistorySyncProto",
      ).getLimitSharingFromEnvelope(
        t,
        o("WAWebWidFactory").createWid(e.from.toString()),
      );
      pe(r.limitSharingSettingTimestamp, e.t, n) &&
        ((e.type = o("WAWebMsgType").MSG_TYPE.NOTIFICATION_TEMPLATE),
        (e.subtype = o(
          "WAWebCommonMsgSubtypeTypes",
        ).MsgSubtype.LimitSharingSystemMessage),
        (e.limitSharing = r),
        await H(e.id.remote.toString(), r));
    }
    function w(e, t, n, r) {
      var a, i;
      r === void 0 && (r = !0);
      var l = (a = t.messageContextInfo) == null ? void 0 : a.acp2Setting,
        s = r
          ? pe(l == null ? void 0 : l.settingTimestamp, e.t, n)
          : !(
              Number(
                (i = l == null ? void 0 : l.settingTimestamp) != null ? i : 0,
              ) <= 0
            );
      return (l == null ? void 0 : l.enabled) !== !0 ||
        !s ||
        n === "history" ||
        !e.id.remote.isUser() ||
        !o("WAWebLimitSharingGatingUtils").isAcp2Enabled()
        ? null
        : {
            enabled: !0,
            trigger: l.trigger,
            settingTimestamp: l.settingTimestamp,
          };
    }
    async function A(e, t, n, r, a) {
      var i = {
          limitSharing:
            t != null
              ? o(
                  "WAWebParseLimitSharingHistorySyncProto",
                ).getLimitSharingFromEnvelope(t)
              : null,
          acp2Rider: n,
          addsNotice: a,
        },
        l = e.id.remote.toString(),
        s = r === "history" ? null : e.id.toString(),
        u = function () {
          return F(l, i, s);
        };
      n != null ? await ie(l, u) : await f.enqueue(l, u);
    }
    async function F(e, t, n) {
      var r = await o("WAWebLimitSharingModelUtils").getChat(e);
      if (r == null) {
        n != null && W(y, n, t);
        return;
      }
      var a = o("WAWebWidFactory").createWid(r.id);
      if (!X(r, a)) {
        var i = t.acp2Rider,
          l = t.limitSharing;
        if (i != null && (await O(r, a, i))) {
          await K(
            babelHelpers.extends({}, r, { acp2Setting: i }),
            a,
            l != null ? l : B(i),
            "onValueChange",
          );
          return;
        }
        l != null &&
          (await K(r, a, l, t.addsNotice ? "onValueChange" : void 0));
      }
    }
    async function O(e, t, n) {
      return !o("WAWebLimitSharingGatingUtils").isAcp2EnabledForWid(t) ||
        de(n) ||
        !ue(n, e)
        ? !1
        : (o("WAWebLimitSharingModelUtils").noteDatedAcp2Write(t),
          await o("WAWebLimitSharingModelUtils").updateChatAcp2Setting(t, n),
          await o("WAWebLimitSharingModelUtils").genAcp2SystemMessage(t, n),
          !0);
    }
    function B(e) {
      return {
        sharingLimited: !0,
        trigger: e.trigger,
        limitSharingSettingTimestamp: e.settingTimestamp,
      };
    }
    function W(e, t, n) {
      if (e.size >= h) {
        var r = e.keys().next().value;
        r != null && e.delete(r);
      }
      e.set(t, n);
    }
    function q(e) {
      if (!(C.size === 0 && y.size === 0))
        for (var t of e) {
          var n = t.id.toString(),
            r = t.id.remote.toString();
          (V(r, n), U(r, n));
        }
    }
    function U(e, t) {
      var n = C.get(t);
      n != null &&
        (C.delete(t),
        Z(e, n).catch(function (e) {
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[acp2] applying held ACP2 setting failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("acp2-held-setting-apply-failed");
        }));
    }
    function V(e, t) {
      var n = y.get(t);
      n != null &&
        (y.delete(t),
        !o("WAWebLimitSharingGatingUtils").isOpusEnabled() &&
          f
            .enqueue(e, function () {
              return F(e, n, null);
            })
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[acp2] applying held riders failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("acp2-held-riders-apply-failed");
            }));
    }
    async function H(e, t, n) {
      if (!o("WAWebLimitSharingGatingUtils").isOpusEnabled())
        return f.enqueue(e, function () {
          return j(e, t, n);
        });
    }
    async function G(e, t, n) {
      return n == null
        ? t == null
          ? void 0
          : H(e, t, "onValueChange")
        : o("WAWebLimitSharingGatingUtils").isAcp2GroupEnabled()
          ? ie(e, function () {
              return z(e, t, n);
            })
          : (await ne(e, n), t == null ? void 0 : H(e, t, "onValueChange"));
    }
    async function z(e, t, n) {
      var r = t == null || n.enabled === t.sharingLimited,
        a = await se(e, n, r ? "onValueChange" : void 0);
      if (!(t == null || o("WAWebLimitSharingGatingUtils").isOpusEnabled())) {
        var i = !a && n.enabled !== !0;
        await j(e, t, i ? "onValueChange" : void 0);
      }
    }
    async function j(e, t, n) {
      var r = await o("WAWebLimitSharingModelUtils").getChat(e);
      r != null && (await K(r, o("WAWebWidFactory").createWid(r.id), t, n));
    }
    async function K(e, t, n, r) {
      var a, i;
      if (!ye(n, e)) {
        var l =
            t.isUser() &&
            e.acp2Setting != null &&
            o("WAWebLimitSharingGatingUtils").isAcp2EnabledForWid(t) &&
            Number((a = e.acp2Setting) == null ? void 0 : a.settingTimestamp) >=
              Number(n.limitSharingSettingTimestamp),
          s =
            !l &&
            (r === "always" ||
              (r === "onValueChange" &&
                (((i = e.limitSharing) == null ? void 0 : i.sharingLimited) ===
                  !0) !=
                  (n.sharingLimited === !0)));
        (await Q(e, t, n),
          o("WAWebLimitSharingModelUtils").noteDatedLimitSharingWrite(t),
          await o("WAWebLimitSharingModelUtils").updateChat(t, n),
          s &&
            (await o(
              "WAWebLimitSharingModelUtils",
            ).genLimitSharingSystemMessage(t, n)));
      }
    }
    async function Q(e, t, n) {
      var r;
      n.sharingLimited !== !1 ||
        !t.isUser() ||
        ((r = e.acp2Setting) == null ? void 0 : r.enabled) !== !0 ||
        (await se(e.id, {
          enabled: !1,
          trigger: n.trigger,
          settingTimestamp: n.limitSharingSettingTimestamp,
          initiatedBy: n.initiatedBy,
        }));
    }
    function X(e, t) {
      var n;
      return (
        ((n = e.acp2Setting) == null ? void 0 : n.enabled) === !0 &&
        o("WAWebLimitSharingGatingUtils").isAcp2EnabledForWid(t)
      );
    }
    async function Y(e, t, n) {
      var r;
      if (
        !(
          t == null ||
          (e == null ? void 0 : e.from) == null ||
          (e == null || (r = e.id) == null ? void 0 : r.remote) == null
        ) &&
        e.id.remote.isUser()
      ) {
        var a = fe(t);
        a != null &&
          (($(n) &&
            o(
              "WAWebLimitSharingGatingUtils",
            ).isLimitSharingGroupProtoUpdateEnabled()) ||
            (await J(e, a, n)));
      }
    }
    async function J(e, t, n) {
      var r = o(
        "WAWebParseLimitSharingHistorySyncProto",
      ).getAcp2SettingFromEnvelope(
        t,
        o("WAWebWidFactory").createWid(e.from.toString()),
      );
      (n !== "history" &&
        o(
          "WAWebLimitSharingGatingUtils",
        ).isLimitSharingGroupProtoUpdateEnabled() &&
        !pe(r.settingTimestamp, e.t, n)) ||
        ((e.type = o("WAWebMsgType").MSG_TYPE.NOTIFICATION_TEMPLATE),
        (e.subtype = o(
          "WAWebCommonMsgSubtypeTypes",
        ).MsgSubtype.Acp2SystemMessage),
        (e.acp2Setting = r),
        n !== "history" &&
          (await Z(e.id.remote.toString(), r, void 0, e.id.toString())));
    }
    function Z(e, t, n, r) {
      return o("WAWebLimitSharingGatingUtils").isAcp2Enabled()
        ? ie(e, async function () {
            await se(e, t, n, r);
          })
        : Promise.resolve();
    }
    async function ee(e, t, n) {
      var a,
        i = e == null || (a = e.id) == null ? void 0 : a.remote;
      if (
        !(
          t == null ||
          (e == null ? void 0 : e.from) == null ||
          i == null ||
          !i.isUser() ||
          n === "history"
        )
      ) {
        var l = te(t);
        if (!(l == null || he(l, e, n)))
          try {
            await ne(
              i.toString(),
              o(
                "WAWebParseLimitSharingHistorySyncProto",
              ).getAcp2SettingFromEnvelope(
                l,
                o("WAWebWidFactory").createWid(e.from.toString()),
              ),
            );
          } catch (e) {
            o("WALogger").WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[acp2] ACP2 update outside the rollout failed: ",
                  "",
                ])),
              r("getErrorSafe")(e),
            );
          }
      }
    }
    function te(e) {
      var t = o(
        "WAWebParseLimitSharingHistorySyncProto",
      ).getAcp2EnvelopeFromProtobuf(e);
      return (t == null ? void 0 : t.type) !==
        o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type.ACP2_SETTING
        ? null
        : t == null
          ? void 0
          : t.acp2Setting;
    }
    function ne(e, t) {
      return f.enqueue(e, async function () {
        var n = await o("WAWebLimitSharingModelUtils").getChat(e);
        (n == null ? void 0 : n.acp2Setting) != null && (await se(e, t));
      });
    }
    function re(e) {
      return f.waitIfPending(e);
    }
    function oe(e, t) {
      return f.enqueue(e, t);
    }
    function ae(e) {
      return g.has(e) ? f.waitIfPending(e) : null;
    }
    function ie(e, t) {
      return (
        le(e, 1),
        f.enqueue(e, async function () {
          try {
            return await t();
          } finally {
            le(e, -1);
          }
        })
      );
    }
    function le(e, t) {
      var n,
        r = ((n = g.get(e)) != null ? n : 0) + t;
      r > 0 ? g.set(e, r) : g.delete(e);
    }
    async function se(e, t, n, r) {
      var a, i;
      if (de(t)) return !1;
      var l = await o("WAWebLimitSharingModelUtils").getChat(e);
      if (l == null) return (r != null && W(C, r, t), !1);
      if (!ue(t, l)) return !1;
      var s = o("WAWebWidFactory").createWid(l.id),
        u =
          l.limitSharing != null &&
          Number(
            (a = l.limitSharing) == null
              ? void 0
              : a.limitSharingSettingTimestamp,
          ) === Number(t.settingTimestamp),
        c =
          o("WAWebLimitSharingGatingUtils").isAcp2EnabledForWid(s) &&
          !u &&
          (n === "always" ||
            (n === "onValueChange" &&
              (((i = l.acp2Setting) == null ? void 0 : i.enabled) === !0) !==
                t.enabled));
      return (
        o("WAWebLimitSharingModelUtils").noteDatedAcp2Write(s),
        await o("WAWebLimitSharingModelUtils").updateChatAcp2Setting(s, t),
        c &&
          (await o("WAWebLimitSharingModelUtils").genAcp2SystemMessage(s, t)),
        c
      );
    }
    function ue(e, t) {
      return _e(e, t) && !ce(e, t);
    }
    function ce(e, t) {
      var n,
        r,
        a =
          (n = t.limitSharing) == null
            ? void 0
            : n.limitSharingSettingTimestamp,
        i = o(
          "WAWebLimitSharingGatingUtils",
        ).isLimitSharingGroupProtoUpdateEnabled()
          ? o(
              "WAWebLimitSharingModelUtils",
            ).isPoisonedStoredLimitSharingTimestamp(
              o("WAWebWidFactory").createWid(t.id),
              a,
            )
          : o("WAWebLimitSharingGatingUtils").isImplausiblyFutureTimestamp(a);
      return (
        e.enabled === !0 &&
        !i &&
        Number((r = e.settingTimestamp) != null ? r : 0) <
          Number(a != null ? a : 0)
      );
    }
    function de(e) {
      return o("WAWebLimitSharingGatingUtils").isImplausiblyFutureTimestamp(
        e.settingTimestamp,
      )
        ? (o("WALogger").WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[acp2] ignoring a setting dated more than the drift allowance ahead",
              ])),
          ),
          !0)
        : !1;
    }
    function me(e) {
      return o("WAWebLimitSharingGatingUtils").isImplausiblyFutureTimestamp(
        e.limitSharingSettingTimestamp,
      )
        ? (o("WALogger").WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[limit-sharing] ignoring a setting dated more than the drift allowance ahead",
              ])),
          ),
          !0)
        : !1;
    }
    function pe(e, t, n) {
      return o(
        "WAWebLimitSharingGatingUtils",
      ).isValidIncomingLimitSharingTimestamp(e, t, n)
        ? !0
        : (e != null &&
            o("WALogger").WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[limit-sharing] ignoring an incoming setting with invalid or future timestamp",
                ])),
            ),
          !1);
    }
    function _e(e, t) {
      var n,
        r,
        o,
        a = (n = e == null ? void 0 : e.settingTimestamp) != null ? n : 0,
        i =
          (r =
            t == null || (o = t.acp2Setting) == null
              ? void 0
              : o.settingTimestamp) != null
            ? r
            : 0;
      return Number(a) > Number(i);
    }
    function fe(e) {
      return o("WAWebLimitSharingGatingUtils").isAcp2Enabled() ? te(e) : null;
    }
    function ge(e) {
      var t;
      return (
        e.enabled === !0 && Number((t = e.settingTimestamp) != null ? t : 0) > 0
      );
    }
    function he(e, t, n) {
      return o(
        "WAWebLimitSharingGatingUtils",
      ).isLimitSharingGroupProtoUpdateEnabled()
        ? $(n) || !pe(e.settingTimestamp, t.t, n)
        : !1;
    }
    function ye(e, t) {
      if (
        !o(
          "WAWebLimitSharingGatingUtils",
        ).isLimitSharingGroupProtoUpdateEnabled()
      ) {
        var n,
          r,
          a,
          i = (n = e.limitSharingSettingTimestamp) != null ? n : 0,
          l =
            (r =
              t == null || (a = t.limitSharing) == null
                ? void 0
                : a.limitSharingSettingTimestamp) != null
              ? r
              : 0;
        return !(Number(i) > Number(l));
      }
      return me(e) || !Ce(e, t);
    }
    function Ce(e, t) {
      var n,
        r,
        a,
        i = Number(
          (n = e == null ? void 0 : e.limitSharingSettingTimestamp) != null
            ? n
            : 0,
        );
      if (!Number.isFinite(i) || i <= 0) return !1;
      var l = Number(
          (r =
            t == null || (a = t.limitSharing) == null
              ? void 0
              : a.limitSharingSettingTimestamp) != null
            ? r
            : 0,
        ),
        s =
          t != null
            ? o(
                "WAWebLimitSharingModelUtils",
              ).isPoisonedStoredLimitSharingTimestamp(
                o("WAWebWidFactory").createWid(t.id),
                l,
              )
            : o("WAWebLimitSharingGatingUtils").isImplausiblyFutureTimestamp(l);
      return s ? !0 : i > l;
    }
    function be(e) {
      var t = o(
        "WAWebParseLimitSharingHistorySyncProto",
      ).getLimitSharingEnvelopeFromProtobuf(e);
      return (t == null ? void 0 : t.type) !==
        o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type.LIMIT_SHARING
        ? null
        : t == null
          ? void 0
          : t.limitSharing;
    }
    ((l.getAcp2SettingFromProtocolHistorySyncConversation = b),
      (l.shouldInjectAcp2HistorySyncNotice = v),
      (l.shouldWithholdHistorySyncMessage = S),
      (l.applyAcp2HistorySyncAdoptions = R),
      (l.getLimitSharingFromProtocolHistorySyncConversation = E),
      (l.parseLimitSharingFromMessage = k),
      (l.applyLimitSharingHeldForStoredMsgs = q),
      (l.updateChatWithLimitSharingIfNewer = H),
      (l.updateGroupWithLimitSharingIfNewer = G),
      (l.parseAcp2SettingFromMessage = Y),
      (l.updateChatWithAcp2IfNewer = Z),
      (l.updateExistingAcp2SettingFromMessage = ee),
      (l.getPendingLimitSharingUpdate = re),
      (l.enqueueLimitSharingUpdate = oe),
      (l.getPendingAcp2Update = ae),
      (l.enqueueAcp2Update = ie),
      (l.isApplicableAcp2Setting = ue),
      (l.isImplausiblyFutureAcp2Setting = de));
  },
  98,
);
