__d(
  "WAWebGroupAgentPrivacyNotice",
  [
    "WALogger",
    "WAWebBotGroupGatingUtils",
    "WAWebBotProduct",
    "WAWebBotUtils",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebContactSystemMsg",
    "WAWebGroupAgentPrivacyNoticeParams",
    "WAWebGroupAgentRemovalSystemMsgs",
    "WAWebGroupMuseParticipantProduct",
    "WAWebGroupSystemMsg",
    "WAWebGroupsParticipantsApi",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebSchemaBotProfile",
    "WAWebSchemaChat",
    "WAWebUserUtils",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = "privacynotice",
      c = "genericprivacynotice",
      d = "groupmusenotice",
      m = "thirdpartyprivacynotice",
      p = "metaaiopennotice",
      _ = "metaaiteenotice",
      f = {
        hasAgentWithoutProfile: !1,
        hasGroupMuse: !1,
        hasMuse: !1,
        thirdPartyAgent: null,
      };
    function g(e, t) {
      return N(
        o("WAWebContactSystemMsg").genNotificationMsg(e, {
          type: "notification_template",
          kind: o("WAWebMsgType").MsgKind.NotificationTemplate,
          subtype: o("WAWebCommonMsgSubtypeTypes").MsgSubtype
            .GroupTransitionToBotGroupSystemMsg,
          templateParams: [
            o("WAWebGroupAgentPrivacyNoticeParams")
              .GROUP_AGENT_PRIVACY_NOTICE_PARAM,
          ],
        }),
        t,
        u,
      );
    }
    function h(e, t) {
      return N(
        o("WAWebContactSystemMsg").genNotificationMsg(e, {
          type: "notification_template",
          kind: o("WAWebMsgType").MsgKind.NotificationTemplate,
          subtype: o("WAWebCommonMsgSubtypeTypes").MsgSubtype
            .GroupTransitionToBotGroupSystemMsg,
          templateParams: [
            o("WAWebGroupAgentPrivacyNoticeParams")
              .GROUP_MUSE_PRIVACY_NOTICE_PARAM,
          ],
        }),
        t,
        d,
      );
    }
    function y(e, t) {
      return N(
        o("WAWebContactSystemMsg").genNotificationMsg(e, {
          type: "notification_template",
          kind: o("WAWebMsgType").MsgKind.NotificationTemplate,
          subtype: o("WAWebCommonMsgSubtypeTypes").MsgSubtype
            .GroupTransitionToBotGroupSystemMsg,
          templateParams: [
            o("WAWebGroupAgentPrivacyNoticeParams")
              .GENERIC_GROUP_AGENT_PRIVACY_NOTICE_PARAM,
          ],
        }),
        t,
        c,
      );
    }
    function C(e, t, n) {
      return N(
        o("WAWebContactSystemMsg").genNotificationMsg(e, {
          type: "notification_template",
          kind: o("WAWebMsgType").MsgKind.NotificationTemplate,
          subtype: o("WAWebCommonMsgSubtypeTypes").MsgSubtype
            .GroupTransitionToBotGroupSystemMsg,
          templateParams: [
            o("WAWebGroupAgentPrivacyNoticeParams")
              .THIRD_PARTY_GROUP_AGENT_PRIVACY_NOTICE_PARAM,
            t,
          ],
        }),
        n,
        m,
      );
    }
    function b(e) {
      var t = e.meta,
        n = e.participants,
        r = o("WAWebBotUtils").participantListIncludeOpenOrTeeGroupBotWid(n),
        a = r.includeOpenMetabot,
        i = r.includeTeeMetabot,
        l = [
          o("WAWebBotGroupGatingUtils").isOpenGroupBotParticipantAddEnabled() &&
          a
            ? {
                msg: o(
                  "WAWebGroupSystemMsg",
                ).genGroupTransitionToBotGroupNotificationMsg(t.chatId),
                suffix: p,
              }
            : null,
          o("WAWebBotGroupGatingUtils").isTEEGroupBotParticipantAddEnabled() &&
          i
            ? {
                msg: o(
                  "WAWebGroupSystemMsg",
                ).genGroupTransitionToTeeBotGroupNotificationMsg(t.chatId),
                suffix: _,
              }
            : null,
        ].filter(Boolean);
      return l.map(function (e) {
        var n = e.msg,
          r = e.suffix;
        return o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled()
          ? N(n, t, r)
          : n;
      });
    }
    async function v(e) {
      var t,
        n = e.addedParticipants,
        r = e.meta;
      if (
        !o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled() ||
        !n.some(function (e) {
          var t = e.id;
          return o("WAWebUserUtils").isMeAccount(t);
        })
      )
        return b({ meta: r, participants: n });
      var a = await o("WAWebGroupsParticipantsApi").getParticipants(r.chatId),
        i = ((t = a == null ? void 0 : a.participants) != null ? t : []).map(
          function (e) {
            return {
              id: o("WAWebWidFactory").createWid(e),
              isAdmin: !1,
              isSuperAdmin: !1,
            };
          },
        );
      return b({ meta: r, participants: [].concat(n, i) });
    }
    function S(e, t) {
      return o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled()
        ? [].concat(e, t)
        : [].concat(t, e);
    }
    async function R(e) {
      var t = e.meta,
        n = e.participants;
      if (!o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled())
        return [];
      var r = await E({
        chatId: t.chatId,
        groupMuseIds: $(n),
        meta: t,
        participantIds: n.map(function (e) {
          var t = e.id;
          return t;
        }),
      });
      return [].concat(r, b({ meta: t, participants: n }));
    }
    async function L(e) {
      var t,
        n = e.addedParticipantIds,
        r = e.addedParticipants,
        a = r === void 0 ? [] : r,
        i = e.chatId,
        l = e.meta;
      if (!o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled())
        return [];
      var s = await o("WAWebGroupsParticipantsApi").getParticipants(i),
        u = new Set(
          n.map(function (e) {
            return e.toString();
          }),
        ),
        c = ((t = s == null ? void 0 : s.participants) != null ? t : [])
          .filter(function (e) {
            return !u.has(e);
          })
          .map(function (e) {
            return o("WAWebWidFactory").createWid(e);
          });
      return T({
        addedGroupMuseIds: $(a),
        addedIds: n,
        chatId: i,
        meta: l,
        prevIds: c,
      });
    }
    async function E(e) {
      var t = e.chatId,
        n = e.groupMuseIds,
        r = n === void 0 ? [] : n,
        a = e.meta,
        i = e.participantIds;
      if (!o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled())
        return [];
      var l = await P(i, r);
      return [
        x({ chatId: t, meta: a, types: l }),
        l.thirdPartyAgent != null ? C(t, l.thirdPartyAgent, a) : null,
      ].filter(Boolean);
    }
    async function k(t) {
      if (
        !(
          !t.isGroup() ||
          !o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled()
        )
      )
        try {
          var n,
            a = await Promise.all([
              o("WAWebGroupsParticipantsApi").getParticipants(t),
              o("WAWebSchemaChat").getChatTable().get(t.toString()),
            ]),
            i = a[0],
            l = a[1];
          if (
            !o(
              "WAWebGroupsParticipantsApi",
            ).checkMyMembershipForParticipantRecord(i) ||
            (l == null ? void 0 : l.isReadOnly) === !0
          )
            return;
          var s = (
              (n = i == null ? void 0 : i.participants) != null ? n : []
            ).map(function (e) {
              return o("WAWebWidFactory").createWid(e);
            }),
            u = s.map(function (e) {
              return { id: e, isAdmin: !1, isSuperAdmin: !1 };
            }),
            c = await E({ chatId: t, participantIds: s }),
            d = [].concat(
              c,
              b({ meta: { author: null, chatId: t }, participants: u }),
            );
          await Promise.all(
            d.map(function (e) {
              return o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
                chatId: t,
                newMsg: e,
                handleSingleMsgOrigin: "botGroup",
              });
            }),
          );
        } catch (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[groupAgentPrivacyNotice] insert after clear chat failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("group-agent-privacy-notice-clear-chat-error");
        }
    }
    async function I(e) {
      var t = e.currentParticipantIds,
        n = e.groupWid,
        r = e.prevParticipantIds;
      if (
        !o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled() ||
        r == null
      )
        return !1;
      var a = new Set(r),
        i = t.filter(function (e) {
          return !a.has(e.toString());
        });
      if (i.length === 0) return !1;
      var l = await T({
        addedIds: i,
        chatId: n,
        prevIds: r.map(function (e) {
          return o("WAWebWidFactory").createWid(e);
        }),
      });
      return (
        await Promise.all(
          l.map(function (e) {
            return o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
              chatId: n,
              newMsg: e,
              handleSingleMsgOrigin: "botGroup",
            });
          }),
        ),
        l.length > 0
      );
    }
    async function T(e) {
      var t = e.addedGroupMuseIds,
        n = t === void 0 ? [] : t,
        r = e.addedIds,
        a = e.chatId,
        i = e.meta,
        l = e.prevIds,
        s = await Promise.all([P(r, n), P(l)]),
        u = s[0],
        c = s[1],
        d =
          r.some(function (e) {
            return o("WAWebUserUtils").isMeAccount(e);
          }) &&
          !l.some(function (e) {
            return o("WAWebUserUtils").isMeAccount(e);
          }),
        m = D({ addedTypes: u, addsMe: d, prevTypes: c }),
        p =
          u.thirdPartyAgent != null && c.thirdPartyAgent == null
            ? u.thirdPartyAgent
            : null,
        _ = p != null ? p : d ? c.thirdPartyAgent : null;
      return [
        x({ chatId: a, meta: i, types: m }),
        _ != null ? C(a, _, i) : null,
      ].filter(Boolean);
    }
    function D(e) {
      var t = e.addedTypes,
        n = e.addsMe,
        r = e.prevTypes;
      return n
        ? {
            hasAgentWithoutProfile:
              t.hasAgentWithoutProfile || r.hasAgentWithoutProfile,
            hasGroupMuse: t.hasGroupMuse || r.hasGroupMuse,
            hasMuse: t.hasMuse || r.hasMuse,
            thirdPartyAgent: null,
          }
        : r.hasMuse
          ? f
          : t;
    }
    function x(e) {
      var t = e.chatId,
        n = e.meta,
        r = e.types;
      return r.hasMuse
        ? g(t, n)
        : r.hasGroupMuse
          ? h(t, n)
          : r.hasAgentWithoutProfile
            ? y(t, n)
            : null;
    }
    function $(e) {
      return e
        .filter(function (e) {
          var t = e.botProduct;
          return o(
            "WAWebGroupMuseParticipantProduct",
          ).isGroupMuseParticipantProduct(t);
        })
        .map(function (e) {
          var t = e.id;
          return t;
        });
    }
    async function P(e, t) {
      t === void 0 && (t = []);
      var n = e.filter(function (e) {
        return o("WAWebBotUtils").isWidStandardGroupAgentFbidWid(e);
      });
      if (n.length === 0) return f;
      try {
        var a = await o("WAWebSchemaBotProfile")
            .getBotProfileTable()
            .bulkGet(
              n.map(function (e) {
                return e.toString();
              }),
            ),
          i = !1,
          l = !1,
          u = !1,
          c = null;
        return (
          a.forEach(function (e, r) {
            var a = o("WAWebBotProduct").botProductFromServerValue(
              e == null ? void 0 : e.product,
            );
            t.some(function (e) {
              return e.equals(n[r]);
            }) || a === o("WAWebBotProduct").BotProduct.GROUP_MUSE
              ? (l = !0)
              : (e == null ? void 0 : e.product) == null || e.product === ""
                ? (i = !0)
                : o("WAWebBotProduct").isMuseAgentProduct(n[r], a)
                  ? (u = !0)
                  : a === o("WAWebBotProduct").BotProduct.THIRD_PARTY &&
                    c == null &&
                    (c = n[r]);
          }),
          {
            hasAgentWithoutProfile: i,
            hasGroupMuse: l,
            hasMuse: u,
            thirdPartyAgent: c,
          }
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[groupAgentPrivacyNotice] bot profile read failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-agent-privacy-notice-profile-read-failed"),
          babelHelpers.extends({}, f, {
            hasAgentWithoutProfile: !0,
            hasGroupMuse: t.length > 0,
          })
        );
      }
    }
    function N(e, t, n) {
      var a = t == null ? void 0 : t.externalId;
      if (t == null || a == null) return e;
      var i = t.chatId,
        l = t.ts;
      return babelHelpers.extends({}, e, {
        id: new (r("WAWebMsgKey"))({
          fromMe: e.id.fromMe,
          remote: i,
          id:
            "" +
            a +
            o("WAWebGroupAgentRemovalSystemMsgs").toSystemMsgIdPart(n) +
            (l != null ? l : ""),
        }),
        t: l != null ? l : e.t,
      });
    }
    ((l.genMetaAiGroupNoticeMsgs = b),
      (l.genMetaAiGroupNoticeMsgsForAdd = v),
      (l.orderGroupAgentNoticesAndRows = S),
      (l.genGroupAgentNoticeMsgsForCreate = R),
      (l.genGroupAgentPrivacyNoticeMsgsForAdd = L),
      (l.genGroupAgentPrivacyNoticeMsgsForParticipants = E),
      (l.insertGroupAgentPrivacyNoticeAfterClearIfRequired = k),
      (l.insertGroupAgentPrivacyNoticeForMetadataIfRequired = I));
  },
  98,
);
