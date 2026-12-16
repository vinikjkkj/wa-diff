__d(
  "WAWebBotUtils",
  [
    "WALogger",
    "WAWebBotMaibaConstants",
    "WAWebBotTypes",
    "WAWebDebugHiddenBotChats",
    "WAWebMsgKey",
    "WAWebUserUtils",
    "WAWebWid",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = (s = o("WAWebWidFactory")).createUserWidOrThrow("13135550002@c.us"),
      c = s.createUserWidOrThrow("867051314767696@bot"),
      d = s.createUserWidOrThrow("13135550202@c.us"),
      m = s.createUserWidOrThrow("718584497008509@bot"),
      p = s.createUserWidOrThrow("1273596044787272@bot"),
      _ = s.createUserWidOrThrow("1807055946647697@bot"),
      f = s.createUserWidOrThrow(
        o("WAWebBotMaibaConstants").MAIBA_AI_HUB_FBID_USER + "@bot",
      ),
      g = s.createUserWidOrThrow("165332417282214@lid"),
      h = s.createUserWidOrThrow("2942131436135992@bot"),
      y = s.createUserWidOrThrow("867051314767696555@bot"),
      C = s.createUserWidOrThrow("103242709127222@lid"),
      b = s.createUserWidOrThrow("1@bot"),
      v = [_];
    function S(e) {
      return e.equals(u) || e.equals(c);
    }
    function R(e) {
      return e.equals(d) || e.equals(m);
    }
    function L(e) {
      return e.equals(h) || e.equals(y);
    }
    function E(e) {
      return e.equals(p) || L(e);
    }
    function k(e) {
      return e.isFbidBot() && !E(e);
    }
    function I(e) {
      return S(e) || $(e) || e.equals(p) || L(e);
    }
    function T(e) {
      return (
        I(e) ||
        R(e) ||
        e.isPSA() ||
        e.isIAS() ||
        e.isOfficialBizAccount() ||
        e.isSupportAccount() ||
        e.isCAPISupportAccount() ||
        e.isAiHub()
      );
    }
    function D(e) {
      return e.equals(_);
    }
    function x(e) {
      return e.equals(f);
    }
    function $(e) {
      return v.some(function (t) {
        return e.equals(t);
      });
    }
    function P(e) {
      var t = e.botResponseTargetId;
      return t == null
        ? null
        : new (r("WAWebMsgKey"))({ fromMe: !0, remote: e.id.remote, id: t });
    }
    function N(e) {
      var t = e.botResponseTargetId,
        n = e.botTargetSenderJid;
      if (t == null || t === "") return null;
      var a = e.id.remote,
        i = a.isGroup() ? n : null;
      return new (r("WAWebMsgKey"))(
        babelHelpers.extends(
          {
            fromMe: n == null || o("WAWebUserUtils").isMeAccount(n),
            id: t,
            remote: a,
          },
          i != null ? { participant: i } : null,
        ),
      );
    }
    function M(e) {
      return e instanceof r("WAWebWid")
        ? e == null
          ? void 0
          : e.equals(c)
        : !1;
    }
    function w(e) {
      return e instanceof r("WAWebWid")
        ? e == null
          ? void 0
          : e.equals(p)
        : !1;
    }
    function A(e) {
      return M(e) || w(e);
    }
    function F(e) {
      return e instanceof r("WAWebWid") && e.isFbidBot() && !M(e) && !w(e);
    }
    function O(e) {
      return e instanceof r("WAWebWid") && e.isFbidBot();
    }
    function B(e) {
      return o("WAWebDebugHiddenBotChats").isShowHiddenBotChatsEnabled()
        ? !1
        : e instanceof r("WAWebWid")
          ? e.equals(p) || L(e) || e.equals(C)
          : !1;
    }
    function W(t) {
      var n = !1;
      for (var r of t) {
        var a = M(r.id),
          i = w(r.id);
        if (a)
          return (
            n &&
              o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "unexpected tee and open bot in same group",
                    ])),
                )
                .sendLogs("unexpected tee and open bot in same group"),
            { includeOpenMetabot: !0, includeTeeMetabot: !1 }
          );
        i && (n = !0);
      }
      return { includeOpenMetabot: !1, includeTeeMetabot: n };
    }
    function q(e) {
      return (
        e === o("WAWebBotTypes").BotMsgEditType.LAST ||
        e === o("WAWebBotTypes").BotMsgEditType.FULL
      );
    }
    ((l.META_BOT_PN_WID = u),
      (l.META_BOT_FBID_WID = c),
      (l.META_BOT_SMB_PN_WID = d),
      (l.META_BOT_SMB_FBID_WID = m),
      (l.META_BOT_TEE_FBID_WID = p),
      (l.HATCH_BOT_FBID_WID = _),
      (l.MAIBA_AI_HUB_FBID_WID = f),
      (l.MAIBA_AI_HUB_LID_WID = g),
      (l.META_BOT_SIDECHAT_FBID_WID = h),
      (l.META_BOT_SIDECHAT_LEGACY_FBID_WID = y),
      (l.META_BOT_LID_WID = C),
      (l.SHARED_PREKEY_BUNDLE_WID = b),
      (l.isMetaAiBot = S),
      (l.isBusinessAssistantBot = R),
      (l.isSideChatBotWid = L),
      (l.isTeeBotWid = E),
      (l.isSimpleSignalBotWid = k),
      (l.isAnyMetaAiBot = I),
      (l.isMetaOperatedAccount = T),
      (l.isHatchBot = D),
      (l.isMaibaAiHubFbid = x),
      (l.isBotChannelFBID = $),
      (l.getBotResponseTargetMsgKey = P),
      (l.getBotPromptMsgKey = N),
      (l.isWidOpenGroupMetaBotFbidWid = M),
      (l.isWidTeeGroupMetaBotFbidWid = w),
      (l.isWidOpenOrTeeGroupMetaBotFbidWid = A),
      (l.isWidStandardGroupAgentFbidWid = F),
      (l.isWidGroupAgentFbidWid = O),
      (l.isHiddenBotWid = B),
      (l.participantListIncludeOpenOrTeeGroupBotWid = W),
      (l.isFinalBotEditType = q));
  },
  98,
);
