__d(
  "WAWebForwardMessagesToChat",
  [
    "WALogger",
    "WAPromiseProps",
    "WAWebAiResponseUserJourneyMenuActionLogger",
    "WAWebBizCoexUtils",
    "WAWebBlockContactAction",
    "WAWebChatForwardMessage",
    "WAWebChatGetters",
    "WAWebChatGroupUtils",
    "WAWebContactGetters",
    "WAWebFormatForwardErrorChatAction",
    "WAWebForwardAssociatedChildren",
    "WAWebForwardContentMsgs",
    "WAWebForwardErrorChatAction",
    "WAWebForwardReachGating",
    "WAWebForwardReachScore",
    "WAWebFrontendChatGetters",
    "WAWebHatchJarvisForwardSend",
    "WAWebLimitSharingGatingUtils",
    "WAWebLogNewsletterMessageForward",
    "WAWebMsgActionCapability",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebNewsletterGatingUtils",
    "WAWebRichResponseForwardMediaResolver",
    "WAWebStickerPackChannelRefusal.react",
    "WAWebUserUtils",
    "WAWebWamChatPSALogger",
    "WAWebWid",
    "compactMap",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(e) {
      var t = e.appendedText,
        n = e.chats,
        a = e.includeCaption,
        i = a === void 0 ? !1 : a,
        l = e.msgs,
        s = o("WAWebForwardContentMsgs").getForwardContentMsgs(l);
      for (var c of s)
        (o("WAWebMsgGetters").getIsPSA(c) &&
          o("WAWebWamChatPSALogger").logChatPSAForward(c),
          o(
            "WAWebNewsletterGatingUtils",
          ).isNewsletterMessageForwardLoggingEnabled() &&
            o("WAWebMsgGetters").getHasOriginatedFromNewsletter(c) &&
            o("WAWebLogNewsletterMessageForward").logNewsletterMessageForward(
              c,
              n,
            ));
      var m = o(
          "WAWebHatchJarvisForwardSend",
        ).createHatchJarvisForwardSendSession(),
        f = l.some(function (e) {
          return e.type === o("WAWebMsgType").MSG_TYPE.RICH_RESPONSE;
        })
          ? o(
              "WAWebRichResponseForwardMediaResolver",
            ).createRichResponseForwardMediaCache()
          : void 0,
        g = n.filter(function (e) {
          return (
            e.canSend &&
            !o("WAWebLimitSharingGatingUtils").isChatAcp2Restricted(e)
          );
        }),
        h = o("WAWebForwardReachGating").isForwardReachFeatureEnabled(),
        y = g.map(function (e) {
          return babelHelpers.extends(
            { chat: e, countsAsReach: h && p(e) },
            u(l, e),
          );
        }),
        C = h ? _(l, y) : void 0,
        b = await Promise.all(
          y.map(async function (e) {
            var n = e.chat,
              r = e.countsAsReach,
              a = e.isTrimmedForDestination,
              l = e.msgsThatCanBeforwarded,
              s = e.msgsThatCannotBeForwarded;
            return (
              o("WAWebChatGetters").getIsUser(n) &&
                n.contact.isContactBlocked &&
                (await o("WAWebBlockContactAction").unblockContact(n.contact)),
              o("WAPromiseProps").promiseProps({
                chat: n,
                undelivered: o("WAWebChatForwardMessage").forwardMessages({
                  chat: n,
                  hatchJarvisSession: m,
                  msgs: l,
                  forwardReachScores: C != null && d(n, r) ? C : void 0,
                  multicast: !0,
                  includeCaption: i,
                  appendedText: t,
                  richResponseMediaCache: f,
                }),
                isTrimmedForDestination: a,
                msgsThatCanBeforwarded: l,
                msgsThatCannotBeForwarded: s,
              })
            );
          }),
        );
      o("WAWebAiResponseUserJourneyMenuActionLogger")
        .logAiResponseForwardSuccess == null ||
        o(
          "WAWebAiResponseUserJourneyMenuActionLogger",
        ).logAiResponseForwardSuccess(
          l,
          r("compactMap")(b, function (e) {
            return e.undelivered.length === 0 &&
              !e.isTrimmedForDestination &&
              e.msgsThatCannotBeForwarded.length === 0 &&
              e.msgsThatCanBeforwarded.length > 0
              ? e.chat.id
              : null;
          }),
        );
      var v = r("compactMap")(b, function (e) {
        var t = e.chat,
          n = e.msgsThatCanBeforwarded,
          o = e.msgsThatCannotBeForwarded,
          a = e.undelivered,
          i = null;
        return (
          (a.length || o.length) &&
            (i = r("WAWebFormatForwardErrorChatAction")({
              chat: t,
              undelivered: a,
              canForward: n,
              cannotForward: o,
            })),
          i != null && i !== "" ? { chat: t, reason: i } : null
        );
      });
      if (v.length) throw new (r("WAWebForwardErrorChatAction"))(v);
      return !0;
    }
    function u(e, t) {
      var n = o("WAWebForwardContentMsgs").getForwardContentMsgsForDestination(
          e,
          o("WAWebForwardAssociatedChildren").getForwardDestination(t),
        ),
        r = o(
          "WAWebStickerPackChannelRefusal.react",
        ).withoutSoundPacksRefusedByChannel(n, t.id);
      return babelHelpers.extends(
        { isTrimmedForDestination: r.length < n.length },
        c(r),
      );
    }
    function c(e) {
      var t = [],
        n = [];
      for (var r of e) {
        var a =
          o("WAWebMsgActionCapability").canForwardMsg(r) &&
          (o("WAWebMsgCollection").MsgCollection.get(r.id) != null ||
            o("WAWebMsgGetters").getIsEphemeral(r));
        a ? t.push(r) : n.push(r);
      }
      return { msgsThatCanBeforwarded: t, msgsThatCannotBeForwarded: n };
    }
    function d(e, t) {
      return t && !m(e.contact);
    }
    function m(e) {
      return (
        o("WAWebContactGetters").getIsHosted(e) === !0 ||
        o("WAWebBizCoexUtils").isCloudApiContact(e)
      );
    }
    function p(e) {
      return r("WAWebWid").isNewsletter(e.id) ||
        e.id.isStatus() ||
        r("WAWebWid").isBot(e.id) ||
        r("WAWebWid").isAiHub(e.id) ||
        o("WAWebUserUtils").isMeAccount(e.id)
        ? !1
        : o("WAWebChatGetters").getIsUser(e) ||
            o("WAWebChatGetters").getIsGroup(e);
    }
    function _(t, n) {
      try {
        var a = f(t, n);
        return a.length === 0 ? void 0 : (g(a), h(a));
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[forward reach] score computation failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("forward-reach-score-fail");
        return;
      }
    }
    function f(e, t) {
      return Array.from(y(e, t), function (e) {
        var t = e[0],
          n = e[1];
        return { source: t, destinationCount: n.length, outgoing: C(t, n) };
      });
    }
    function g(e) {
      for (var t of e) {
        var n = t.destinationCount,
          r = t.outgoing,
          a = t.source;
        o("WAWebForwardReachScore").recordForwardReachScore(r, n, L(a));
      }
    }
    function h(e) {
      var t = new Map();
      for (var n of e) {
        var r = n.outgoing,
          a = n.source,
          i = o("WAWebForwardReachScore").roundForwardReachScore(r);
        for (var l of [a].concat(
          o("WAWebForwardContentMsgs").getForwardContentMsgs([a]),
        ))
          t.set(l.id.toString(), i);
      }
      return t;
    }
    function y(e, t) {
      var n = new Map();
      for (var r of e)
        for (var a of o("WAWebForwardContentMsgs").getForwardContentMsgs([r]))
          n.set(a.id.toString(), r);
      var i = new Map();
      for (var l of t) {
        var s = l.chat,
          u = l.countsAsReach,
          c = l.msgsThatCanBeforwarded;
        if (u)
          for (var d of c) {
            var m,
              p = (m = n.get(d.id.toString())) != null ? m : d,
              _ = i.get(p);
            _ == null ? i.set(p, [s]) : _.includes(s) || _.push(s);
          }
      }
      return i;
    }
    function C(e, t) {
      var n = b(t);
      if (n != null)
        return o("WAWebForwardReachScore").computeOutgoingForwardReachScore({
          inherited: E(e),
          oneToOneCount: t.length - n.length,
          groupMemberCountsExcludingSender: n,
        });
    }
    function b(e) {
      var t = [];
      for (var n of e)
        if (o("WAWebChatGetters").getIsGroup(n)) {
          var r = v(n);
          if (r == null) return null;
          t.push(r);
        }
      return t;
    }
    function v(e) {
      var t = e.groupMetadata;
      if (t == null) return null;
      var n = S(e)
        ? o("WAWebChatGroupUtils").getGroupParticipantsCount(t)
        : t.participants.length;
      return n > 0 ? n - 1 : null;
    }
    function S(e) {
      return (
        o("WAWebFrontendChatGetters").getIsCAG(e) ||
        o("WAWebFrontendChatGetters").getIsCommunity(e)
      );
    }
    var R = "passed";
    function L(e) {
      var t;
      return (
        ((t = o("WAWebMsgGetters").getForwardedAiBotMessageInfo(e)) == null
          ? void 0
          : t.validationStatus) === R
      );
    }
    function E(e) {
      return o("WAWebMsgGetters").getIsNewsletterMsg(e) ||
        o("WAWebMsgGetters").getIsStatus(e) ||
        !e.isForwarded
        ? 0
        : o("WAWebMsgGetters").getForwardReachScore(e);
    }
    l.forwardMessagesToChats = s;
  },
  98,
);
