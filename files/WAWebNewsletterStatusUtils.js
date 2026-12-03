__d(
  "WAWebNewsletterStatusUtils",
  [
    "WAAckLevel",
    "WALogger",
    "WAWebE2EProtoParser",
    "WAWebEmoji",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterMsgUtils",
    "WAWebProtobufsE2E.pb",
    "WAWebUserUtils",
    "WAWebViewMode.flow",
    "decodeProtobuf",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "0";
    function u(e, t, n) {
      var r = _(e, t),
        a = o("decodeProtobuf").decodeProtobuf(
          o("WAWebProtobufsE2E.pb").MessageSpec,
          n,
        ),
        i = o("WAWebE2EProtoParser").parseMsgProto({
          messageProtobuf: a,
          message: r,
          msgContext: "relay",
        });
      return o("WAWebNewsletterMsgUtils").cleanupMediaFields(
        babelHelpers.extends({}, i, {
          serverId: e.serverId,
          isNewMsg: !0,
          latestEditMsgKey: void 0,
        }),
      );
    }
    function c(e, t) {
      var n = _(e, t),
        a = e.isSender === "true",
        i = new (r("WAWebMsgKey"))({ remote: t, fromMe: a, id: e.id });
      return babelHelpers.extends({}, n, {
        serverId: e.serverId,
        isNewMsg: !0,
        id: new (r("WAWebMsgKey"))({
          remote: t,
          fromMe: a,
          id: r("WAWebMsgKey").newId_DEPRECATED(),
        }),
        type: o("WAWebMsgType").MSG_TYPE.PROTOCOL,
        kind: o("WAWebMsgType").MsgKind.ProtocolRevoke,
        subtype: "admin_revoke",
        protocolMessageKey: i,
        viewMode: o("WAWebViewMode.flow").ViewModeType.NEWSLETTER_TOMBSTONE,
      });
    }
    function d(t, n) {
      var r = t.statusNewsletterContentMixin;
      if (r == null) return null;
      var a = r.newsletterStatusContentTypeMixins;
      switch (a.name) {
        case "StatusNewsletterReaction":
        case "StatusNewsletterReactionRevoke":
        case "StatusNewsletterRevoke":
          return null;
        case "StatusNewsletterText":
        case "StatusNewsletterMedia": {
          var i;
          if (t.id == null || t.t == null) return null;
          var l = a.value.plaintextNewsletterPlaintextPayloadMixin.elementValue,
            s = {
              id: t.id,
              serverId: t.serverId,
              t: t.t,
              isSender: t.isSender === "true",
              from: n,
              to: o("WAWebUserUtils").getMeUserOrThrow(),
              offline: null,
              newsletterAdminProfile: null,
              payload: l,
            },
            u =
              a.name === "StatusNewsletterText"
                ? babelHelpers.extends({}, s, { type: "NewsletterText" })
                : babelHelpers.extends({}, s, { type: "NewsletterMedia" }),
            c = babelHelpers.extends(
              { isNewMsg: !1, isNewsletterStatus: !0 },
              o("WAWebNewsletterGatingUtils").isChannelDSA26ReceiverEnabled()
                ? {
                    hasPaidPartnershipLabel:
                      t.hasStatusPaidPartnershipContentMixin,
                  }
                : void 0,
            );
          o("WAWebNewsletterGatingUtils").isChannelSGIReceiverEnabled() &&
            (c.hasSelfDisclosedAiContent = t.hasStatusAIContentMetaMixin);
          var d = o("WAWebNewsletterMsgUtils").mapMsgStanzaToMsgData(
              { msg: u, msgContext: c },
              "relay",
            ),
            p = m((i = t.statusAdminProfileMetaMixin) == null ? void 0 : i.id);
          return p != null
            ? babelHelpers.extends({}, d, { newsletterAdminProfileId: p })
            : d;
        }
        default:
          return (
            a.name,
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[newsletter][status] Unhandled status content type: ",
                    "",
                  ])),
                a.name,
              )
              .sendLogs("newsletter-status-unhandled-type"),
            null
          );
      }
    }
    function m(e) {
      return e != null &&
        e !== "" &&
        e !== s &&
        o(
          "WAWebNewsletterGatingUtils",
        ).isNewsletterStatusAdminProfileReceiverEnabled()
        ? e
        : null;
    }
    function p(e) {
      if (e == null || e.length === 0) return null;
      var t = new Map();
      for (var n of e) {
        var r,
          a = o("WAWebEmoji").EmojiUtil.getNormalizedOrTofu(n.code);
        t.set(a, ((r = t.get(a)) != null ? r : 0) + n.count);
      }
      return t;
    }
    function _(e, t) {
      var n = e.isSender === "true",
        a = new (r("WAWebMsgKey"))({ remote: t, fromMe: n, id: e.id });
      return {
        ack: o("WAAckLevel").ACK.SENT,
        from: t,
        t: e.t,
        to: o("WAWebUserUtils").getMeUserOrThrow(),
        id: a,
        type: o("WAWebMsgType").MSG_TYPE.UNKNOWN,
        viewMode: o("WAWebViewMode.flow").ViewModeType.VISIBLE,
        count: null,
        invis: !1,
      };
    }
    ((l.mapStatusStanzaToMsgData = u),
      (l.mapStatusRevokeToMsgData = c),
      (l.mapStatusEntryToMsgData = d),
      (l.getNewsletterStatusAdminProfileId = m),
      (l.buildEmojiCountMap = p));
  },
  98,
);
