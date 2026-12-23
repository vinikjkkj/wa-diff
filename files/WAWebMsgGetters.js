__d(
  "WAWebMsgGetters",
  [
    "WABase64",
    "WAJids",
    "WALogger",
    "WAPhoneFindCC",
    "WATimeUtils",
    "WATypeUtils",
    "WAWebAck",
    "WAWebBizSystemMsgSubtypes",
    "WAWebBotTypes",
    "WAWebBotUtils",
    "WAWebBusinessHSMTypes",
    "WAWebCallLogMsgData.flow",
    "WAWebCoexV2BotWid",
    "WAWebCoexV2GatingUtils",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebCommonMsgUtils",
    "WAWebEphemeralConstants",
    "WAWebEphemeralityWAMUtils",
    "WAWebGetters",
    "WAWebGettersCaches",
    "WAWebInstantMsgTypes",
    "WAWebInteractiveMessageHeaderMediaType",
    "WAWebMimeTypes",
    "WAWebMsgAIProvenance",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebMusicParsingUtils",
    "WAWebNewsletterIsNewsletterMsg",
    "WAWebNonJidMentionUtils",
    "WAWebPollCreationUtils",
    "WAWebProtobufsAICommon.pb",
    "WAWebProtobufsE2E.pb",
    "WAWebProtobufsStatusAttributions.pb",
    "WAWebUserPrefsMeUser",
    "WAWebUserUtils",
    "WAWebVcardParsingUtils",
    "WAWebViewMode.flow",
    "WAWebViewModeUtils",
    "WAWebWamEnumEditType",
    "WAWebWid",
    "WAWebWidFactory",
    "countWhere",
    "gkx",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = o("WAWebGetters").createGetterFactories({
        createCache: o("WAWebGettersCaches").createMessagesCache,
      }),
      p = m.clearCacheFor,
      _ = m.computed,
      f = m.field,
      g = m.unsafeIdentityGetter,
      h = p,
      y = g,
      C = [
        o("WAWebCallLogMsgData.flow").CallOutcome.Completed,
        o("WAWebCallLogMsgData.flow").CallOutcome.Ongoing,
        o("WAWebCallLogMsgData.flow").CallOutcome.AcceptedElsewhere,
      ],
      b = "upi://pay",
      v = new Set([
        (d = o("WAWebCommonMsgSubtypeTypes")).MsgSubtype.AutoAdd,
        d.MsgSubtype.CommunityParticipantAddRich,
        d.MsgSubtype.DefaultSubGroupAdminAdd,
        d.MsgSubtype.SubGroupParticipantAddRich,
        d.MsgSubtype.SubgroupAdminTriggeredAutoAdd,
      ]);
    function S(e) {
      return e instanceof r("WAWebWid")
        ? e
        : e.user != null
          ? o("WAWebWidFactory").createUserWidOrThrow(e.user, e.server)
          : e;
    }
    var R = f("type"),
      L = f("subtype"),
      E = f("id"),
      k = _(
        function (e) {
          var t = e[0];
          return r("WAWebMsgKey").from(t);
        },
        [E],
      ),
      I = f("serverId"),
      T = f("to"),
      D = f("from"),
      x = f("notifyName"),
      $ = f("broadcastId"),
      P = f("qrUrl"),
      N = _(
        function (e) {
          var t = e[0];
          return t != null && t.startsWith(b);
        },
        [P],
      ),
      M = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return n != null ? n : t.remote;
        },
        [k, $],
      ),
      w = f("viewMode"),
      A = f("author"),
      F = f("recipients", {
        getDefault: function () {
          return [];
        },
      }),
      O = f("metaFrom"),
      B = f("senderWithDevice"),
      W = f("ack"),
      q = f("isScheduledMsg"),
      U = f("viewCount"),
      V = f("forwardsCount"),
      H = f("starsCount"),
      G = f("viewed"),
      z = f("originalSelfAuthor"),
      j = f("kicState"),
      K = f("kicTimestampMs"),
      Q = f("list"),
      X = f("latestEditMsgKey"),
      Y = f("ephemeralDuration"),
      J = f("afterReadDuration"),
      Z = f("expiredTimestamp"),
      ee = f("ephemeralSettingUser"),
      te = f("t", { default: 0 }),
      ne = f("clientReceivedTsMillis"),
      re = f("backgroundColor"),
      oe = f("headerType"),
      ae = f("interactiveHeader"),
      ie = f("interactiveType"),
      le = f("bloksWidget"),
      se = f("footer"),
      ue = f("mentionedJidList"),
      ce = f("groupMentions", {
        getDefault: function () {
          return [];
        },
      }),
      de = f("quotedMsg"),
      me = f("quotedRemoteJid"),
      pe = f("quotedParticipant"),
      _e = f("rcat"),
      fe = f("isViewOnce", { default: !1 }),
      ge = f("isGif", { default: !1 }),
      he = f("gifAttribution", {
        default: o("WAWebProtobufsE2E.pb").Message$VideoMessage$Attribution
          .NONE,
      }),
      ye = f("ctwaContext"),
      Ce = f("threadIds"),
      be = f("mimetype"),
      ve = f("filehash"),
      Se = f("deprecatedMms3Url"),
      Re = f("waveform"),
      Le = f("disappearingModeInitiator"),
      Ee = f("disappearingModeTrigger"),
      ke = f("disappearingModeInitiatedByMe"),
      Ie = f("activeBotMsgStreamingInProgress"),
      Te = f("bizBotType"),
      De = f("botTargetSenderJid"),
      xe = f("isSupportAIMessage"),
      $e = f("lastBotEditBodyLength"),
      Pe = f("botEditType"),
      Ne = f("forwardedNewsletterMessageInfo"),
      Me = f("forwardedAiBotMessageInfo"),
      we = f("newsletterAdminInviteInfo"),
      Ae = f("newsletterFollowerInviteInfo"),
      Fe = f("isGroupStatus"),
      Oe = _(
        function (e) {
          var t = e[0];
          return t === !0;
        },
        [Fe],
      ),
      Be = f("isNewsletterStatus", { default: !1 }),
      We = f("statusAttributions");
    function qe(e) {
      return (
        (e == null
          ? void 0
          : e.some(function (e) {
              return (
                e.type ===
                o("WAWebProtobufsStatusAttributions.pb").StatusAttribution$Type
                  .RESHARE
              );
            })) === !0
      );
    }
    var Ue = _(
        function (e) {
          var t = e[0];
          return qe(t);
        },
        [We],
      ),
      Ve = _(
        function (e) {
          var t = e[0];
          return (
            (t == null
              ? void 0
              : t.some(function (e) {
                  var t;
                  return (
                    e.type ===
                      o("WAWebProtobufsStatusAttributions.pb")
                        .StatusAttribution$Type.RESHARE &&
                    ((t = e.statusReshare) == null ? void 0 : t.source) ===
                      o("WAWebProtobufsStatusAttributions.pb")
                        .StatusAttribution$StatusReshare$Source.CHANNEL_RESHARE
                  );
                })) === !0
          );
        },
        [We],
      ),
      He = _(
        function (e) {
          var t = e[0];
          return (
            (t == null
              ? void 0
              : t.some(function (e) {
                  var t;
                  return (
                    e.type ===
                      o("WAWebProtobufsStatusAttributions.pb")
                        .StatusAttribution$Type.RESHARE &&
                    ((t = e.statusReshare) == null ? void 0 : t.source) !==
                      o("WAWebProtobufsStatusAttributions.pb")
                        .StatusAttribution$StatusReshare$Source.CHANNEL_RESHARE
                  );
                })) === !0
          );
        },
        [We],
      ),
      Ge = _(
        function (e) {
          var t,
            n = e[0],
            r =
              n == null ||
              (t = n.find(function (e) {
                var t;
                return (
                  e.type ===
                    o("WAWebProtobufsStatusAttributions.pb")
                      .StatusAttribution$Type.RESHARE &&
                  ((t = e.statusReshare) == null ? void 0 : t.source) ===
                    o("WAWebProtobufsStatusAttributions.pb")
                      .StatusAttribution$StatusReshare$Source.CHANNEL_RESHARE
                );
              })) == null ||
              (t = t.statusReshare) == null ||
              (t = t.metadata) == null
                ? void 0
                : t.channelJid,
            a = r != null ? o("WAJids").validateNewsletterJid(r) : null;
          return a != null
            ? o("WAWebWidFactory").asNewsletterWidOrThrow(
                o("WAWebWidFactory").createWid(a),
              )
            : null;
        },
        [We],
      ),
      ze = f("bizSource");
    function je(e) {
      return e === "smb_promo";
    }
    var Ke = _(
        function (e) {
          var t = e[0];
          return je(t);
        },
        [ze],
      ),
      Qe = _(
        function (e) {
          var t = e[0];
          return t != null;
        },
        [de],
      ),
      Xe = _(
        function (e) {
          var t = e[0];
          return o("WAWebMimeTypes").isOpus(t);
        },
        [be],
      ),
      Ye = _(
        function (e) {
          var t = e[0];
          return t == null ? null : o("WABase64").encodeB64UrlSafe(t, !0);
        },
        [_e],
      ),
      Je = _(
        function (e) {
          var t = e[0];
          return t == null
            ? !1
            : t.some(function (e) {
                return o("WAWebUserUtils").isMeAccount(S(e));
              });
        },
        [ue],
      ),
      Ze = f("local", { default: !1 }),
      et = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t && n ? o("WAWebUserUtils").isMeAccount(S(n)) : !1;
        },
        [de, pe],
      ),
      tt = f("nonJidMentions"),
      nt = _(
        function (e) {
          var t = e[0];
          return o("WAWebNonJidMentionUtils").hasMentionAll(t);
        },
        [tt],
      ),
      rt = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return t || n || r;
        },
        [Je, et, nt],
      ),
      ot = f("botPluginReferenceIndex"),
      at = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2],
            a = e[3];
          return (
            t === o("WAWebMsgType").MSG_TYPE.GP2 &&
            n != null &&
            v.has(n) &&
            (r == null || !o("WAWebUserUtils").isMeAccount(S(r))) &&
            a.some(function (e) {
              return o("WAWebUserUtils").isMePrimary(S(e));
            })
          );
        },
        [R, L, A, F],
      ),
      it = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2],
            a = e[3],
            i = e[4];
          if (n != null) return !1;
          if (
            t === "call_log" &&
            o("WAWebViewModeUtils").isOfflineResumeCallLogPlaceholderViewMode(r)
          )
            return !0;
          if (
            !o("WAWebViewModeUtils").isViewModeVisibleInSurface(
              o("WAWebViewMode.flow").ViewModeSurface.CHAT,
              r,
            )
          )
            return !1;
          if (
            i ||
            (t === "protocol" &&
              (a === "status_mention_message" ||
                a === "status_group_mention_message"))
          )
            return !0;
          switch (t) {
            case "interactive":
            case "chat":
            case "image":
            case "instant_image":
            case "instant_video":
            case "video":
            case "ptv":
            case "audio":
            case "ptt":
            case "document":
            case "vcard":
            case "location":
            case "ciphertext":
            case "oversized":
            case "multi_vcard":
            case "sticker":
            case "status":
            case "product":
            case "groups_v4_invite":
            case "poll_creation":
            case "poll_result_snapshot":
            case "list":
            case "newsletter_admin_invite":
            case "newsletter_follower_invite":
            case "event_creation":
            case "sharable_event_invite":
            case "sticker-pack":
            case "album":
            case "music":
            case "rich_response":
            case "automated_greeting_message":
            case "quarantined":
              return !0;
            default:
              return !1;
          }
        },
        [R, ot, w, L, at],
      );
    function lt(e) {
      return it(e) && !k(e).fromMe && e.read !== !0;
    }
    var st = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t.isRegularUser() && n.isRegularUser();
        },
        [D, T],
      ),
      ut = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return r("WAWebWid").isGroup(t) || r("WAWebWid").isGroup(n);
        },
        [D, T],
      ),
      ct = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return r("WAWebNewsletterIsNewsletterMsg")({ from: t, to: n });
        },
        [D, T],
      ),
      dt = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t || n != null;
        },
        [ct, Ne],
      ),
      mt = _(
        function (e) {
          var t = e[0],
            n = e[1],
            o = e[2];
          return r("WAWebWid").isStatus(t.remote) || n || o;
        },
        [k, Oe, Be],
      ),
      pt = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return o("WAWebCommonMsgUtils").isNotificationType(t, n);
        },
        [R, L],
      ),
      _t = _(
        function (t) {
          var n = t[0],
            r = t[1],
            a = t[2],
            i = t[3],
            l = t[4];
          return n.self === "in" || a
            ? (!a &&
                n.fromMe &&
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "id.self='in' non-notif msg type=",
                        " sub=",
                        " id=",
                        " from=",
                        "",
                      ])),
                    i,
                    l,
                    n.toString(),
                    r,
                  )
                  .sendLogs("self-in-not-notification"),
              !1)
            : i === "revoked"
              ? o("WAWebUserUtils").isMeAccount(r)
              : n.fromMe;
        },
        [k, D, pt, R, L],
      ),
      ft = _(
        function (e) {
          var t = e[0],
            n = e[1],
            a = e[2],
            i = e[3],
            l = e[4],
            s = e[5],
            u = e[6],
            c = e[7],
            d = e[8];
          if (l || s) return t.remote;
          if (n)
            return u
              ? o("WAWebUserUtils").getMeUserOrThrow()
              : c instanceof r("WAWebWid")
                ? c
                : null;
          var m = a || i || (d instanceof r("WAWebWid") && d.isBot()) ? d : c;
          return m instanceof r("WAWebWid") ? m : null;
        },
        [k, _t, ut, mt, Oe, Be, ct, D, A],
      ),
      gt = _(
        function (e) {
          var t = e[0],
            n = e[1],
            a = e[2],
            i = t || n;
          return (
            i != null &&
              i.isUser == null &&
              (r("gkx")("26258")
                ? o("WALogger")
                    .ERROR(
                      s ||
                        (s = babelHelpers.taggedTemplateLiteralLoose([
                          "non-wid originalSelfAuthorOrSender typeof=",
                          " type=",
                          "",
                        ])),
                      typeof i,
                      a,
                    )
                    .sendLogs("non-wid-originalselfauthororsender")
                : o("WALogger")
                    .ERROR(
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
                          "non-wid originalSelfAuthorOrSender val=",
                          " typeof=",
                          " type=",
                          "",
                        ])),
                      String(i),
                      typeof i,
                      a,
                    )
                    .sendLogs("non-wid-originalselfauthororsender")),
            i != null && i.isUser != null && i.isUser()
              ? o("WAWebWidFactory").asUserWidOrThrow(i)
              : null
          );
        },
        [z, ft, R],
      ),
      ht = _(
        function (e) {
          var t = e[0];
          return (
            t === o("WAWebMsgType").MSG_TYPE.REACTION ||
            t === o("WAWebMsgType").MSG_TYPE.REACTION_ENC
          );
        },
        [R],
      ),
      yt = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return (
            t === o("WAWebMsgType").MSG_TYPE.UNKNOWN ||
            (t === o("WAWebMsgType").MSG_TYPE.PAYMENT && n === "futureproof")
          );
        },
        [R, L],
      ),
      Ct = _(
        function (e) {
          var t = e[0];
          return t === o("WAWebMsgType").MSG_TYPE.STICKER;
        },
        [R],
      ),
      bt = f("isAiSticker"),
      vt = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t && n === !0;
        },
        [Ct, bt],
      ),
      St = f("isCarouselCard", { default: !1 }),
      Rt = _(
        function (e) {
          var t = e[0];
          return t === o("WAWebMsgType").MSG_TYPE.DOCUMENT;
        },
        [R],
      ),
      Lt = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return !t && !n && !r;
        },
        [fe, Ct, Rt],
      ),
      Et = _(
        function (e) {
          var t = e[0];
          return t === o("WAWebEphemeralConstants").KeepInChatState.KEPT;
        },
        [j],
      ),
      kt = _(
        function (e) {
          var t = e[0];
          return t === o("WAWebEphemeralConstants").KeepInChatState.UNKEPT;
        },
        [j],
      ),
      It = _(
        function (e) {
          var t = e[0];
          return r("WAWebWid").isPSA(t.remote);
        },
        [k],
      ),
      Tt = _(
        function (e) {
          var t = e[0];
          return r("WAWebWid").isIAS(t.remote);
        },
        [k],
      ),
      Dt = _(
        function (e) {
          var t = e[0];
          return r("WAWebWid").isAiHub(t.remote);
        },
        [k],
      ),
      xt = _(
        function (e) {
          var t = e[0];
          return r("WAWebWid").isCAPISupportAccount(t.remote);
        },
        [k],
      ),
      $t = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return (
            t === o("WAWebMsgType").MSG_TYPE.LIST &&
            (n == null ? void 0 : n.listType) ===
              o("WAWebProtobufsE2E.pb").Message$ListMessage$ListType
                .PRODUCT_LIST
          );
        },
        [R, Q],
      ),
      Pt = f("title"),
      Nt = f("body", { default: "" }),
      Mt = f("caption"),
      wt = f("comment"),
      At = f("pollName", { default: "" }),
      Ft = f("pollOptions"),
      Ot = _(
        function (e) {
          var t = e[0];
          return (
            (t == null
              ? void 0
              : t.some(function (e) {
                  return e.addOptionMsgKey != null;
                })) === !0
          );
        },
        [Ft],
      ),
      Bt = f("pollSelectableOptionsCount", { default: 0 }),
      Wt = f("pollInvalidated", { default: !1 }),
      qt = f("pollType", {
        default: o("WAWebPollCreationUtils").PollType.POLL,
      }),
      Ut = f("correctOptionIndex"),
      Vt = f("pollEndTime"),
      Ht = f("pollHideVoterNames"),
      Gt = f("pollVotesSnapshot"),
      zt = f("quarantineExtractedText"),
      jt = f("eventName", { default: "" }),
      Kt = f("eventDescription"),
      Qt = f("eventStartTime", { default: 0 }),
      Xt = f("eventEndTime"),
      Yt = f("eventJoinLink"),
      Jt = f("eventLocation"),
      Zt = f("isEventCanceled", { default: !1 }),
      en = f("eventInvalidated", { default: !1 }),
      tn = f("eventIsScheduledCall", { default: !1 }),
      nn = f("nativeFlowName"),
      rn = f("nativeFlowButtons"),
      on = f("interactivePayload"),
      an = f("galaxyFlowDisabled", { default: !1 }),
      ln = f("signupCtaTapped", { default: !1 }),
      sn = f("paymentCurrency", { default: "" }),
      un = f("paymentAmount1000", { default: 0 }),
      cn = f("paymentMessageReceiverJid"),
      dn = f("paymentStatus"),
      mn = f("paymentTxnStatus"),
      pn = f("paymentNoteMsg"),
      _n = f("paymentExpiryTimestamp"),
      fn = f("paymentInviteServiceType"),
      gn = f("isFromTemplate", { default: !1 }),
      hn = f("isLive", { default: !1 }),
      yn = f("isDynamicReplyButtonsMsg", { default: !1 }),
      Cn = f("dynamicReplyButtons"),
      bn = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return t === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
            n === "ephemeral_setting"
            ? !1
            : r != null && r !== 0;
        },
        [R, L, Y],
      ),
      vn = _(
        function (e) {
          var t = e[0];
          return t != null;
        },
        [X],
      ),
      Sn = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return (
            t === o("WAWebMsgType").MSG_TYPE.PROTOCOL && n === "message_edit"
          );
        },
        [R, L],
      ),
      Rn = _(
        function (e) {
          var t = e[0],
            n = e[1];
          if (!t) return null;
          var r = "rgba(86, 150, 255, 255)",
            o = n;
          if (o == null || o === 0) return r;
          var a = (o >> 24) & 255,
            i = (o >> 16) & 255,
            l = (o >> 8) & 255,
            s = o & 255;
          return "rgba(" + i + ", " + l + ", " + s + ", " + a + ")";
        },
        [mt, re],
      ),
      Ln = _(
        function (e) {
          var t = e[0];
          switch (t) {
            case "protocol":
            case "chat":
            case "location":
            case "vcard":
            case "multi_vcard":
            case "image":
            case "video":
            case "ptv":
            case "audio":
            case "ptt":
            case "document":
            case "sticker":
            case "status":
            case "product":
            case "groups_v4_invite":
            case "order":
            case "poll_creation":
            case "poll_result_snapshot":
            case "newsletter_admin_invite":
            case "newsletter_follower_invite":
            case "comment":
            case "event_creation":
            case "sharable_event_invite":
            case "sticker-pack":
            case "album":
            case "music":
            case "rich_response":
            case "newsletter_question_response":
            case "quarantined":
            case "poll_add_option_decrypted":
              return !0;
            default:
              return !1;
          }
        },
        [R],
      ),
      En = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return t.fromMe && n && r;
        },
        [k, Ze, Ln],
      ),
      kn = f("revokeSender"),
      In = _(
        function (e) {
          var t = e[0];
          return t != null && o("WAWebUserUtils").isMeAccount(t);
        },
        [kn],
      ),
      Tn = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2],
            a = t.fromMe,
            i = a
              ? n == null
                ? void 0
                : n.toString({ legacy: !0 })
              : r == null
                ? void 0
                : r.toString({ legacy: !0 }),
            l = o("WAWebUserPrefsMeUser").getMaybeMePnUser(),
            s = l == null ? void 0 : l.toString({ legacy: !0 });
          if (i && s != null) {
            var u = o("WAJids").interpretAndValidateJid(i),
              d = o("WAJids").interpretAndValidateJid(s);
            return (
              u.jidType === "phoneUser" &&
              d.jidType === "phoneUser" &&
              o("WAPhoneFindCC").phoneCC(u.userJid) !==
                o("WAPhoneFindCC").phoneCC(d.userJid)
            );
          }
          return (
            o("WALogger").WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "Msg: isInternational derivation failed, missing data",
                ])),
            ),
            !1
          );
        },
        [k, T, D],
      ),
      Dn = _(
        function (e) {
          var t = e[0],
            n = e[1];
          if (t === o("WAWebMsgType").MSG_TYPE.NOTIFICATION_TEMPLATE) {
            if (
              o("WAWebBizSystemMsgSubtypes").BIZ_SYSTEM_MSG_SUBTYPES.includes(
                n,
              ) ||
              o(
                "WAWebBizSystemMsgSubtypes",
              ).BIZ_SYSTEM_MSG_SUBTYPES_V2.includes(n)
            )
              return !0;
            switch (n) {
              case "verified_initial_unknown":
              case "verified_initial_low":
              case "verified_initial_high":
              case "verified_transition_any_to_none":
              case "verified_transition_any_to_high":
              case "verified_transition_high_to_low":
              case "verified_transition_high_to_unknown":
              case "verified_transition_unknown_to_low":
              case "verified_transition_low_to_unknown":
              case "verified_transition_none_to_low":
              case "verified_transition_none_to_unknown":
              case "biz_verified_transition_top_to_bottom":
              case "biz_verified_transition_bottom_to_top":
              case "biz_intro_top":
              case "biz_intro_bottom":
              case "biz_name_change":
              case "biz_move_to_consumer_app":
              case "biz_two_tier_migration_top":
              case "biz_two_tier_migration_bottom":
                return !0;
              default:
                return !1;
            }
          }
          return !1;
        },
        [R, L],
      ),
      xn = _(
        function (e) {
          var t = e[0],
            n = e[1];
          switch (t) {
            case "image":
            case "video":
            case "audio":
            case "sticker-pack":
              return !0;
            case "interactive":
              return n == null
                ? !1
                : n.mediaType ===
                    o("WAWebInteractiveMessageHeaderMediaType")
                      .InteractiveMessageHeaderMediaType.IMAGE ||
                    n.mediaType ===
                      o("WAWebInteractiveMessageHeaderMediaType")
                        .InteractiveMessageHeaderMediaType.VIDEO;
            default:
              return !1;
          }
        },
        [R, ae],
      ),
      $n = f("isForwarded", { default: !1 }),
      Pn = f("forwardingScore"),
      Nn = f("forwardReachScore"),
      Mn = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return n == null ? (t ? 1 : 0) : n || 0;
        },
        [$n, Pn],
      ),
      wn = 127,
      An = _(
        function (e) {
          var t = e[0];
          return t >= wn;
        },
        [Mn],
      ),
      Fn = f("isQuestion", { default: !1 }),
      On = f("isSpoiler", { default: !1 }),
      Bn = f("questionResponsesCount"),
      Wn = f("myQuestionResponsesCount", { default: 0 }),
      qn = f("readQuestionResponsesCount"),
      Un = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t - n;
        },
        [Bn, qn],
      ),
      Vn = f("questionReplyQuotedMessage"),
      Hn = _(
        function (e) {
          var t = e[0];
          return t != null;
        },
        [Vn],
      ),
      Gn = f("newsletterAdminProfile"),
      zn = f("newsletterAdminProfileId"),
      jn = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t != null || n != null;
        },
        [Gn, zn],
      ),
      Kn = f("resolvedNewsletterAdminProfile"),
      Qn = f("newsletterAdminProfileReplacement"),
      Xn = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2],
            o = e[3],
            a = t != null ? t.id : n;
          return a != null && o != null && o.id === a
            ? o
            : t != null
              ? t
              : n != null && (r == null ? void 0 : r.id) === n
                ? r
                : null;
        },
        [Gn, zn, Kn, Qn],
      ),
      Yn = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return (
            t.fromMe &&
            n != null &&
            n.some(function (e) {
              return e.isBot();
            })
          );
        },
        [k, ue],
      ),
      Jn = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2],
            o = e[3];
          return t || n || o || !r;
        },
        [$n, dt, _t, Yn],
      ),
      Zn = f("invis", { default: !1 }),
      er = f("isNewMsg", { default: !1 }),
      tr = f("isSendFailure", { default: !1 }),
      nr = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return (t && n != null && n < o("WAWebAck").ACK.CLOCK) || r;
        },
        [_t, W, tr],
      ),
      rr = _(
        function (e) {
          var t = e[0],
            n = e[1];
          if (t === o("WAWebMsgType").MSG_TYPE.VCARD)
            try {
              return o("WAWebVcardParsingUtils").parseVcard(n);
            } catch (e) {
              return;
            }
        },
        [R, Nt],
      ),
      or = f("description"),
      ar = f("matchedText", { default: "" }),
      ir = f("thumbnail"),
      lr = f("thumbnailHQ"),
      sr = f("musicArtwork"),
      ur = f("musicData"),
      cr = f("richPreviewType", {
        default: o("WAWebProtobufsE2E.pb")
          .Message$ExtendedTextMessage$PreviewType.NONE,
      }),
      dr = f("paymentLinkMetadata", { default: null }),
      mr = f("faviconMMSMetadata", { default: null }),
      pr = _(
        function (e) {
          var t,
            n = e[0],
            r = n == null || (t = n.provider) == null ? void 0 : t.paramsJson;
          if (r == null) return null;
          try {
            var o,
              a,
              i,
              l,
              s,
              u = null,
              c = JSON.parse(r);
            if (
              (c == null || (o = c.meta_tags) == null
                ? void 0
                : o.is_business_verified) != null
            ) {
              var d;
              u = babelHelpers.extends({}, u, {
                isBusinessVerified:
                  c == null || (d = c.meta_tags) == null
                    ? void 0
                    : d.is_business_verified,
              });
            }
            var m =
              c == null ||
              (a = c.meta_tags) == null ||
              (a = a.provider_name) == null
                ? void 0
                : a.trim();
            return (
              m != null &&
                m.length > 0 &&
                (u = babelHelpers.extends({}, u, { providerName: m })),
              (c == null || (i = c.meta_tags) == null ? void 0 : i.amount) !=
                null &&
                (c == null || (l = c.meta_tags) == null ? void 0 : l.offset) !=
                  null &&
                (c == null || (s = c.meta_tags) == null
                  ? void 0
                  : s.currency) != null &&
                (u = babelHelpers.extends({}, u, {
                  amount: c.meta_tags.amount,
                  offset: c.meta_tags.offset,
                  currency: c.meta_tags.currency,
                })),
              u
            );
          } catch (e) {
            return null;
          }
        },
        [dr],
      ),
      _r = _(
        function (e) {
          var t = e[0];
          return (
            (t == null ? void 0 : t.isBusinessVerified) === !0 &&
            (t == null ? void 0 : t.providerName) != null
          );
        },
        [pr],
      ),
      fr = _(
        function (e) {
          var t = e[0],
            n = e[1],
            a = e[2],
            i = e[3];
          return (
            o("WATypeUtils").isString(i) &&
            (!r("isStringNullOrEmpty")(n) || !r("isStringNullOrEmpty")(a)) &&
            t != null &&
            t.includes(i)
          );
        },
        [Nt, Pt, or, ar],
      ),
      gr = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t || n;
        },
        [yn, gn],
      ),
      hr = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return (
            n ||
            t === o("WAWebMsgType").MSG_TYPE.LIST ||
            t === o("WAWebMsgType").MSG_TYPE.INTERACTIVE
          );
        },
        [R, yn],
      ),
      yr = 768,
      Cr = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = 308;
          return n != null && n.isBot() ? 1 / 0 : t ? r : yr;
        },
        [An, ft],
      ),
      br = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return (
            (t === o("WAWebMsgType").MSG_TYPE.E2E_NOTIFICATION &&
              n === "encrypt") ||
            o(
              "WAWebBizSystemMsgSubtypes",
            ).BIZ_SYSTEM_MSG_SUBTYPES_V2_INIT.includes(n) ||
            n === "chat_privacy_non_e2ee_init"
          );
        },
        [R, L],
      ),
      vr = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return (
            t === o("WAWebMsgType").MSG_TYPE.NOTIFICATION_TEMPLATE &&
            n === "disappearing_mode"
          );
        },
        [R, L],
      ),
      Sr = f("kicKey"),
      Rr = _(
        function (e) {
          var t = e[0],
            n = e[1];
          if (t != null) {
            if (t.fromMe) return o("WAWebUserUtils").getMeUserOrThrow();
            if (n && t.participant != null)
              return o("WAWebWidFactory").asUserWidOrThrow(t.participant);
            if (!n) return o("WAWebWidFactory").asUserWidOrThrow(t.remote);
          }
        },
        [Sr, ut],
      ),
      Lr = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2],
            o = e[3];
          return r === "ephemeral_setting"
            ? null
            : o != null && o > 0
              ? o
              : t == null || t === 0
                ? null
                : n + t;
        },
        [Y, te, L, Z],
      ),
      Er = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return (
            (t === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
              (n === "sender_revoke" || n === "admin_revoke")) ||
            (t === o("WAWebMsgType").MSG_TYPE.REVOKED &&
              (n === "sender" || n === "admin"))
          );
        },
        [R, L],
      ),
      kr = f("revokeDuration"),
      Ir = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2],
            a = e[3];
          if (r)
            return n === "admin_revoke" || n === "admin"
              ? o("WAWebWamEnumEditType").EDIT_TYPE.ADMIN_REVOKE
              : o("WAWebWamEnumEditType").EDIT_TYPE.SENDER_REVOKE;
          var i =
            t === o("WAWebMsgType").MSG_TYPE.POLL_EDIT_ENCRYPTED ||
            (t === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
              n === "poll_edit_decrypted");
          return a || i
            ? o("WAWebWamEnumEditType").EDIT_TYPE.EDITED
            : o("WAWebWamEnumEditType").EDIT_TYPE.NOT_EDITED;
        },
        [R, L, Er, vn],
      ),
      Tr = _(
        function (e) {
          var t = e[0];
          if (t != null)
            return o("WAWebEphemeralityWAMUtils").getWamDisappearingModeTrigger(
              t,
            );
        },
        [Ee],
      ),
      Dr = _(
        function (e) {
          var t = e[0];
          if (t != null)
            return o(
              "WAWebEphemeralityWAMUtils",
            ).getWamDisappearingModeInitiatedByMe(t);
        },
        [ke],
      ),
      xr = _(
        function (e) {
          var t = e[0];
          if (t != null)
            return o(
              "WAWebEphemeralityWAMUtils",
            ).getWamDisappearingModeInitiator(t);
        },
        [Le],
      ),
      $r = f("inviteCode", { default: "" }),
      Pr = f("inviteCodeExp", { default: "" }),
      Nr = f("inviteGrp", { default: "" }),
      Mr = f("inviteGrpName"),
      wr = f("inviteGrpJpegThum"),
      Ar = f("inviteGrpType"),
      Fr = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          if (t !== o("WAWebMsgType").MSG_TYPE.GROUPS_V4_INVITE) return !1;
          if (!n) return !0;
          var a = Date.now() / 1e3;
          return parseInt(String(a), 10) >= parseInt(r, 10);
        },
        [R, $r, Pr],
      ),
      Or = _(
        function (e) {
          var t = e[0],
            n = e[1];
          if (t !== o("WAWebMsgType").MSG_TYPE.NEWSLETTER_ADMIN_INVITE)
            return !1;
          if (n == null) return !0;
          var r = n.inviteExpiration,
            a = o("WATimeUtils").unixTime();
          return a >= r;
        },
        [R, we],
      ),
      Br = f("productHeaderImageRejected", { default: !1 }),
      Wr = _(
        function (e) {
          var t,
            n,
            r = e[0],
            o = e[1];
          return r === !0
            ? null
            : (t =
                  o == null ||
                  (n = o.productListInfo) == null ||
                  (n = n.headerImage) == null
                    ? void 0
                    : n.jpegThumbnail) != null
              ? t
              : null;
        },
        [Br, Q],
      ),
      qr = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return Ur(t, n);
        },
        [R, dt],
      );
    function Ur(e, t) {
      return (
        e === o("WAWebMsgType").MSG_TYPE.PTT ||
        e === o("WAWebMsgType").MSG_TYPE.PTV ||
        o("WAWebInstantMsgTypes").isInstantMsgType(e) ||
        (t && e === o("WAWebMsgType").MSG_TYPE.AUDIO)
      );
    }
    var Vr = f("hasReaction", { default: !1 }),
      Hr = f("templateParams", {
        getDefault: function () {
          return [];
        },
      }),
      Gr = f("clientUrl", { default: "" }),
      zr = f("loc", { default: "" }),
      jr = f("lat"),
      Kr = f("lng"),
      Qr = f("shareDuration"),
      Xr = f("finalLat"),
      Yr = f("finalLng"),
      Jr = f("star", { default: !1 }),
      Zr = f("currencyCode"),
      eo = f("priceAmount1000"),
      to = f("salePriceAmount1000"),
      no = f("isVcardOverMmsDocument", { default: !1 }),
      ro = f("interactiveAnnotations"),
      oo = _(
        function (e) {
          var t = e[0];
          return t == null
            ? null
            : t.filter(function (e) {
                var t;
                return (
                  ((t = e.embeddedContent) == null
                    ? void 0
                    : t.embeddedMusic) != null
                );
              });
        },
        [ro],
      ),
      ao = _(
        function (e) {
          var t = e[0];
          return t == null
            ? !1
            : t.some(function (e) {
                var t;
                return (
                  ((t = e.embeddedContent) == null
                    ? void 0
                    : t.embeddedMessage) != null
                );
              });
        },
        [ro],
      ),
      io = _(
        function (e) {
          var t = e[0];
          return t == null ? null : t[0];
        },
        [oo],
      ),
      lo = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t && n != null && n.length > 0;
        },
        [mt, oo],
      ),
      so = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t && n != null;
        },
        [ct, io],
      ),
      uo = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t && n;
        },
        [mt, ao],
      ),
      co = _(
        function (e) {
          var t,
            n = e[0];
          if (n == null) return null;
          var r = (t = n.embeddedContent) == null ? void 0 : t.embeddedMusic;
          return r == null
            ? null
            : o("WAWebMusicParsingUtils").toMusicMetadata(r);
        },
        [io],
      ),
      mo = f("messageSecret"),
      po = f("broadcast", { default: !1 }),
      _o = f("vcardList", {
        getDefault: function () {
          return [];
        },
      }),
      fo = f("vcardFormattedName"),
      go = f("labels", {
        getDefault: function () {
          return [];
        },
      }),
      ho = f("agentId"),
      yo = f("url"),
      Co = f("retailerId"),
      bo = f("businessOwnerJid"),
      vo = f("productId"),
      So = f("productImageCount"),
      Ro = f("isMdHistoryMsg", { default: !1 }),
      Lo = f("campaignId"),
      Eo = f("pmCampaignId"),
      ko = f("filename"),
      Io = f("smbClientCampaignId"),
      To = f("businessInteractionPills"),
      Do = f("isCaptionByUser", { default: !1 }),
      xo = f("doNotPlayInline"),
      $o = f("thumbnailDirectPath"),
      Po = f("thumbnailHeight"),
      No = f("thumbnailWidth"),
      Mo = f("orderTitle"),
      wo = f("itemCount"),
      Ao = f("totalAmount1000"),
      Fo = f("totalCurrencyCode"),
      Oo = f("futureproofType"),
      Bo = f("futureproofSubtype"),
      Wo = f("ephemeralOutOfSync"),
      qo = f("isAvatar"),
      Uo = f("bizPrivacyStatus"),
      Vo = f("verifiedBizName"),
      Ho = f("mediaKey"),
      Go = f("message", { default: "" }),
      zo = f("size", { default: 0 }),
      jo = f("mediaPngThumbnail"),
      Ko = f("hostedBizEncStateMismatch"),
      Qo = f("aeaAutoUpgrade"),
      Xo = f("instantPlayedSelf"),
      Yo = _(
        function (e) {
          var t = e[0];
          return t === "bot_unavailable_fanout";
        },
        [L],
      ),
      Jo = _(
        function (e) {
          var t = e[0];
          return t === "view_once_unavailable_fanout";
        },
        [L],
      ),
      Zo = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t.remote.isBot()
            ? t.fromMe
            : n != null &&
                n.some(function (e) {
                  return e.isBot();
                });
        },
        [k, ue],
      ),
      ea = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return (
            t != null &&
            t.equals(o("WAWebCoexV2BotWid").COEX_V2_BOT_FBID_WID) &&
            n != null &&
            o("WAWebCoexV2GatingUtils").isCoexV2RecvEnabled()
          );
        },
        [B, O],
      ),
      ta = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return !n && t === o("WAWebBotTypes").BizBotType.BIZ_1P;
        },
        [Te, ea],
      ),
      na = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return !t.fromMe && n;
        },
        [k, ta],
      ),
      ra = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return !r && !t.fromMe && n === o("WAWebBotTypes").BizBotType.BIZ_3P;
        },
        [k, Te, ea],
      ),
      oa = f("botPluginSearchProvider"),
      aa = f("botPluginSearchUrl"),
      ia = f("botResponseTargetId"),
      la = f("botPluginSearchQuery"),
      sa = f("botPluginType"),
      ua = f("botMessageDisclaimerText"),
      ca = f("botMessageOrigins"),
      da = _(
        function (e) {
          var t = e[0];
          return (t == null ? void 0 : t.includes("ai_initiated")) === !0;
        },
        [ca],
      ),
      ma = f("richResponse"),
      pa = f("unifiedResponse"),
      _a = f("unifiedResponseMutationMediaList"),
      fa = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return t != null && n != null && r != null;
        },
        [oa, aa, la],
      ),
      ga = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return !n && (t == null ? void 0 : t.isBot()) === !0;
        },
        [ft, ea],
      ),
      ha = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return !n && t != null && o("WAWebBotUtils").isHatchBot(t);
        },
        [ft, ea],
      ),
      ya = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return !!(t && o("WAWebUserUtils").isMeAccount(n));
        },
        [ga, De],
      ),
      Ca = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return n && !t.remote.isBot();
        },
        [k, ga],
      ),
      ba = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return t || n || r;
        },
        [ga, na, ra],
      ),
      va = _(
        function (e) {
          var t = e[0];
          return !t.fromMe && t.remote.isAiHub();
        },
        [k],
      ),
      Sa = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return t || n || r;
        },
        [ga, ra, va],
      ),
      Ra = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2],
            a = e[3],
            i = e[4];
          return (
            (t || n) &&
            !r &&
            !(
              a &&
              (i === o("WAWebBotTypes").BotMsgEditType.INNER ||
                i === o("WAWebBotTypes").BotMsgEditType.LAST)
            )
          );
        },
        [vn, Ot, Sa, ta, Pe],
      ),
      La = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return (
            t === o("WAWebMsgType").MSG_TYPE.PROTOCOL && n === "bot_feedback"
          );
        },
        [R, L],
      ),
      Ea = f("hsmTag"),
      ka = _(
        function (e) {
          var t = e[0];
          return t === o("WAWebBusinessHSMTypes").HSM_TAG_TYPE.AUTHENTICATION;
        },
        [Ea],
      ),
      Ia = _(
        function (e) {
          var t = e[0];
          return t === o("WAWebBusinessHSMTypes").HSM_TAG_TYPE.MARKETING;
        },
        [Ea],
      ),
      Ta = f("botRespOrInvocationRevokeBotWid"),
      Da = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return !!(t != null && t.isBot() && n);
        },
        [Ta, Er],
      ),
      xa = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return (
            n &&
            (t ===
              o("WAWebProtobufsAICommon.pb").BotPluginMetadata$PluginType
                .SEARCH ||
              t ===
                o("WAWebProtobufsAICommon.pb").BotPluginMetadata$PluginType
                  .REELS)
          );
        },
        [sa, ga],
      ),
      $a = f("botPluginMaybeParent"),
      Pa = f("botReelPluginThumbnailCdnUrl"),
      Na = _(
        function (e) {
          var t = e[0];
          return t === o("WAWebMsgType").MSG_TYPE.BIZ_CONTENT_PLACEHOLDER;
        },
        [R],
      ),
      Ma = f("statusMentioned"),
      wa = f("isWamoSub"),
      Aa = f("hasPaidPartnershipLabel"),
      Fa = f("aiProvenance"),
      Oa = _(
        function (e) {
          var t = e[0];
          return o("WAWebMsgAIProvenance").hasAIProvenanceSignal(t);
        },
        [Fa],
      ),
      Ba = f("isVideoCall"),
      Wa = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return (
            t === o("WAWebMsgType").MSG_TYPE.CALL_LOG &&
            (n === "miss_video" || n === "miss_group_video" || r === !0)
          );
        },
        [R, L, Ba],
      ),
      qa = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t === o("WAWebMsgType").MSG_TYPE.CALL_LOG ? n.id : null;
        },
        [R, k],
      ),
      Ua = f("callOutcome"),
      Va = f("callSilenceReason"),
      Ha = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return (
            t === o("WAWebMsgType").MSG_TYPE.CALL_LOG &&
            (n === "silence" || r != null)
          );
        },
        [R, L, Va],
      ),
      Ga = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2],
            a = e[3];
          return (
            t === o("WAWebMsgType").MSG_TYPE.CALL_LOG &&
            !o("WAWebUserUtils").isMeAccount(a) &&
            (n === "miss_video" ||
              n === "miss_group_video" ||
              n === "miss" ||
              n === "miss_group" ||
              r == null ||
              !C.includes(r))
          );
        },
        [R, L, Ua, ft],
      ),
      za = f("callDuration"),
      ja = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return (
            t === o("WAWebMsgType").MSG_TYPE.CALL_LOG &&
            o("WAWebViewModeUtils").isViewModeVisibleInSurface(
              o("WAWebViewMode.flow").ViewModeSurface.CHAT_LIST,
              n,
            ) &&
            !o("WAWebViewModeUtils").isOfflineResumeCallLogPlaceholderViewMode(
              n,
            ) &&
            r != null &&
            r > 0
          );
        },
        [R, w, za],
      ),
      Ka = f("bytesSent"),
      Qa = f("bytesReceived"),
      Xa = f("callParticipants"),
      Ya = _(
        function (e) {
          var t = e[0];
          if (t == null) return t;
          var n = t.map(function (e) {
              return {
                outcome: e.outcome,
                participant: e.participant.isUser()
                  ? o("WAWebWidFactory").asUserWidOrThrow(e.participant)
                  : e.participant,
              };
            }),
            r = new Set();
          return n.filter(function (e) {
            var t = e.participant.toString();
            return r.has(t) ? !1 : (r.add(t), !0);
          });
        },
        [Xa],
      ),
      Ja = f("isCallLink"),
      Za = f("callLinkToken"),
      ei = f("selfOtherDeviceConnected"),
      ti = f("isVoiceChat"),
      ni = f("screenedElsewhere"),
      ri = _(
        function (e) {
          var t = e[0],
            n = e[1],
            a = e[2];
          return (
            !t &&
            (!r("isStringNullOrEmpty")(a) ||
              (n != null &&
                r("countWhere")(n, function (e) {
                  return !o("WAWebUserUtils").isMeAccount(e.participant);
                }) > 1))
          );
        },
        [ut, Ya, Za],
      ),
      oi = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t || n;
        },
        [ut, ri],
      ),
      ai = f("finalCallOutcome"),
      ii = f("groupHistoryBundleMessageKey"),
      li = f("groupHistoryLastCountedMessageTimestamp", { default: null }),
      si = f("groupHistoryBundleMetadata"),
      ui = f("groupHistoryIndividualMessageInfo"),
      ci = _(
        function (e) {
          var t,
            n = e[0],
            r = e[1];
          return (t = n == null ? void 0 : n.bundleMessageKey) != null ? t : r;
        },
        [ui, ii],
      ),
      di = _(
        function (e) {
          var t = e[0];
          return t == null ? void 0 : t.isEditedAfterReceivedAsHistory;
        },
        [ui],
      ),
      mi = _(
        function (e) {
          var t = e[0];
          return t == null ? void 0 : t.bundleSender;
        },
        [ui],
      ),
      pi = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t != null && r("WAWebWid").equals(t.remote, n);
        },
        [ci, M],
      );
    function _i(e) {
      return (
        ja(e) ||
        (fi(e) &&
          L(e) !== o("WAWebCommonMsgSubtypeTypes").MsgSubtype.ContactInfoCard)
      );
    }
    function fi(e) {
      var t =
        R(e) === o("WAWebMsgType").MSG_TYPE.GROUPS_V4_INVITE &&
        o("WAWebUserUtils").isMeAccount(D(e));
      return (
        !t &&
        !br(e) &&
        R(e) !== o("WAWebMsgType").MSG_TYPE.CALL_LOG &&
        !Dn(e) &&
        ![
          "change_number",
          "change_username",
          "chat_privacy_non_e2ee",
          "masked_thread_created",
        ].includes(L(e)) &&
        !vr(e)
      );
    }
    ((l.clearMsgGetterCacheFor = h),
      (l.getMsgUnsafe = y),
      (l.getType = R),
      (l.getSubtype = L),
      (l.getId = k),
      (l.getServerId = I),
      (l.getTo = T),
      (l.getFrom = D),
      (l.getNotifyName = x),
      (l.getBroadcastId = $),
      (l.getHasPaymentQr = N),
      (l.getRemote = M),
      (l.getAuthor = A),
      (l.getRecipients = F),
      (l.getMetaFrom = O),
      (l.getSenderWithDevice = B),
      (l.getAck = W),
      (l.getIsScheduledMsg = q),
      (l.getViewCount = U),
      (l.getForwardsCount = V),
      (l.getStarsCount = H),
      (l.getViewed = G),
      (l.getOriginalSelfAuthor = z),
      (l.getKicTimestampMs = K),
      (l.getList = Q),
      (l.getLatestEditMsgKey = X),
      (l.getEphemeralDuration = Y),
      (l.getAfterReadDuration = J),
      (l.getEphemeralSettingUser = ee),
      (l.getT = te),
      (l.getClientReceivedTsMillis = ne),
      (l.getBackgroundColor = re),
      (l.getHeaderType = oe),
      (l.getInteractiveHeader = ae),
      (l.getInteractiveType = ie),
      (l.getBloksWidget = le),
      (l.getFooter = se),
      (l.getMentionedJidList = ue),
      (l.getGroupMentions = ce),
      (l.getQuotedMsg = de),
      (l.getQuotedRemoteJid = me),
      (l.getRcat = _e),
      (l.getIsViewOnce = fe),
      (l.getIsGif = ge),
      (l.getGifAttribution = he),
      (l.getCtwaContext = ye),
      (l.getThreadIds = Ce),
      (l.getMimetype = be),
      (l.getFilehash = ve),
      (l.getDeprecatedMms3Url = Se),
      (l.getWaveform = Re),
      (l.getDisappearingModeInitiator = Le),
      (l.getDisappearingModeInitiatedByMe = ke),
      (l.getActiveBotMsgStreamingInProgress = Ie),
      (l.getBizBotType = Te),
      (l.getBotTargetSenderJid = De),
      (l.getIsSupportAIMessage = xe),
      (l.getLastBotEditBodyLength = $e),
      (l.getBotEditType = Pe),
      (l.getForwardedNewsletterMessageInfo = Ne),
      (l.getForwardedAiBotMessageInfo = Me),
      (l.getNewsletterAdminInviteInfo = we),
      (l.getNewsletterFollowerInviteInfo = Ae),
      (l.getIsGroupStatus = Oe),
      (l.getIsNewsletterStatus = Be),
      (l.hasReshareAttribution = qe),
      (l.getHasReshareAttribution = Ue),
      (l.getIsNewsletterStatusReshare = Ve),
      (l.getHasNonChannelReshareAttribution = He),
      (l.getChannelReshareNewsletterId = Ge),
      (l.getBizSource = ze),
      (l.isBizSourceFromMarketingMessage = je),
      (l.getIsMarketingMessage = Ke),
      (l.getIsReply = Qe),
      (l.getIsOpus = Xe),
      (l.getRcatString = Ye),
      (l.getHasMentionOfMe = Je),
      (l.getLocal = Ze),
      (l.getRepliedToMyMessage = et),
      (l.getHasMentionAll = nt),
      (l.getIsImportantMessage = rt),
      (l.getBotPluginReferenceIndex = ot),
      (l.getIsMeAddedToCommunityByOther = at),
      (l.getIsUnreadType = it),
      (l.countsTowardChatUnread = lt),
      (l.getIs1to1Msg = st),
      (l.getIsGroupMsg = ut),
      (l.getIsNewsletterMsg = ct),
      (l.getHasOriginatedFromNewsletter = dt),
      (l.getIsStatus = mt),
      (l.getIsNotification = pt),
      (l.getIsSentByMe = _t),
      (l.getSender = ft),
      (l.getOriginalSender = gt),
      (l.getIsReaction = ht),
      (l.getIsFutureproof = yt),
      (l.getIsStickerMsg = Ct),
      (l.getIsAiSticker = vt),
      (l.getIsCarouselCard = St),
      (l.getHasThumbList = Lt),
      (l.getIsKept = Et),
      (l.getIsUnkept = kt),
      (l.getIsPSA = It),
      (l.getIsIAS = Tt),
      (l.getIsAiHub = Dt),
      (l.getIsCAPISupport = xt),
      (l.getIsProductListMessage = $t),
      (l.getTitle = Pt),
      (l.getBody = Nt),
      (l.getCaption = Mt),
      (l.getComment = wt),
      (l.getPollName = At),
      (l.getPollOptions = Ft),
      (l.getHasContributedPollOptions = Ot),
      (l.getPollSelectableOptionsCount = Bt),
      (l.getPollInvalidated = Wt),
      (l.getPollType = qt),
      (l.getPollCorrectOptionIndex = Ut),
      (l.getPollEndTime = Vt),
      (l.getPollHideVoterNames = Ht),
      (l.getPollVotesSnapshot = Gt),
      (l.getQuarantineExtractedText = zt),
      (l.getEventName = jt),
      (l.getEventDescription = Kt),
      (l.getEventStartTime = Qt),
      (l.getEventEndTime = Xt),
      (l.getEventJoinLink = Yt),
      (l.getEventLocation = Jt),
      (l.getIsEventCanceled = Zt),
      (l.getEventInvalidated = en),
      (l.getEventIsScheduledCall = tn),
      (l.getNativeFlowName = nn),
      (l.getNativeFlowButtons = rn),
      (l.getInteractivePayload = on),
      (l.getGalaxyFlowDisabled = an),
      (l.getSignupCtaTapped = ln),
      (l.getPaymentCurrency = sn),
      (l.getPaymentAmount1000 = un),
      (l.getPaymentMessageReceiverJid = cn),
      (l.getPaymentStatus = dn),
      (l.getPaymentTxnStatus = mn),
      (l.getPaymentNoteMsg = pn),
      (l.getPaymentExpiryTimestamp = _n),
      (l.getPaymentInviteServiceType = fn),
      (l.getIsFromTemplate = gn),
      (l.getIsLive = hn),
      (l.getIsDynamicReplyButtonsMsg = yn),
      (l.getDynamicReplyButtons = Cn),
      (l.getIsEphemeral = bn),
      (l.getIsEdited = vn),
      (l.getIsEditProtocolMsg = Sn),
      (l.getStatusCanvasColor = Rn),
      (l.getIsUserCreatedType = Ln),
      (l.getIsSentByMeFromWeb = En),
      (l.getRevokeSender = kn),
      (l.getIsRevokedByMe = In),
      (l.getIsInternational = Tn),
      (l.getIsBizNotification = Dn),
      (l.getIsMedia = xn),
      (l.getIsForwarded = $n),
      (l.getForwardingScore = Pn),
      (l.getForwardReachScore = Nn),
      (l.getNumTimesForwarded = Mn),
      (l.FREQUENTLY_FORWARDED_SENTINEL = wn),
      (l.getIsFrequentlyForwarded = An),
      (l.getIsQuestion = Fn),
      (l.getIsSpoiler = On),
      (l.getMyQuestionResponsesCount = Wn),
      (l.getUnreadQuestionResponsesCount = Un),
      (l.getQuestionReplyQuotedMessage = Vn),
      (l.getIsQuestionReply = Hn),
      (l.getNewsletterAdminProfile = Gn),
      (l.getNewsletterAdminProfileId = zn),
      (l.getHasNewsletterAdminProfile = jn),
      (l.getDisplayedNewsletterAdminProfile = Xn),
      (l.getShouldDisplayAsForwarded = Jn),
      (l.getInvis = Zn),
      (l.getIsNewMsg = er),
      (l.getIsSendFailure = tr),
      (l.getIsFailed = nr),
      (l.getVcard = rr),
      (l.getDescription = or),
      (l.getMatchedText = ar),
      (l.getThumbnail = ir),
      (l.getThumbnailHQ = lr),
      (l.getMusicArtwork = sr),
      (l.getMusicData = ur),
      (l.getRichPreviewType = cr),
      (l.getPaymentLinkMetadata = dr),
      (l.getFaviconMMSMetadata = mr),
      (l.getPaymentLinkPreviewMetaTags = pr),
      (l.getHasPaymentLinkTrustSignals = _r),
      (l.getLinkPreview = fr),
      (l.getSupportsMessageFooter = gr),
      (l.getSupportsMessageFooterLinks = hr),
      (l.INITIAL_PAGE_SIZE = yr),
      (l.getInitialPageSize = Cr),
      (l.getIsInitialE2ENotification = br),
      (l.getIsDisappearingModeSystemMessage = vr),
      (l.getKicSender = Rr),
      (l.getEphemeralExpirationTimestamp = Lr),
      (l.getIsRevoke = Er),
      (l.getRevokeDuration = kr),
      (l.getWamEditType = Ir),
      (l.getWamDisappearingModeTrigger = Tr),
      (l.getWamDisappearingModeInitiatedByMe = Dr),
      (l.getWamDisappearingModeInitiator = xr),
      (l.getInviteCode = $r),
      (l.getInviteCodeExp = Pr),
      (l.getInviteGrp = Nr),
      (l.getInviteGrpName = Mr),
      (l.getInviteGrpJpegThum = wr),
      (l.getInviteGrpType = Ar),
      (l.getIsGroupsV4InviteExpired = Fr),
      (l.getIsNewsletterAdminInviteExpired = Or),
      (l.getProductListHeaderImage = Wr),
      (l.getIsAckPlayable = qr),
      (l.isAckPlayableType = Ur),
      (l.getHasReaction = Vr),
      (l.getTemplateParams = Hr),
      (l.getClientUrl = Gr),
      (l.getLoc = zr),
      (l.getLat = jr),
      (l.getLng = Kr),
      (l.getShareDuration = Qr),
      (l.getFinalLat = Xr),
      (l.getFinalLng = Yr),
      (l.getStar = Jr),
      (l.getCurrencyCode = Zr),
      (l.getPriceAmount1000 = eo),
      (l.getSalePriceAmount1000 = to),
      (l.getIsVcardOverMmsDocument = no),
      (l.getInteractiveAnnotations = ro),
      (l.getFirstMusicAnnotation = io),
      (l.isStatusWithMusic = lo),
      (l.isNewsletterMsgWithMusic = so),
      (l.isStatusWithEmbeddedMessages = uo),
      (l.getFirstMusicAnnotationEmbeddedContent = co),
      (l.getMessageSecret = mo),
      (l.getBroadcast = po),
      (l.getVcardList = _o),
      (l.getVcardFormattedName = fo),
      (l.getLabels = go),
      (l.getAgentId = ho),
      (l.getUrl = yo),
      (l.getRetailerId = Co),
      (l.getBusinessOwnerJid = bo),
      (l.getProductId = vo),
      (l.getProductImageCount = So),
      (l.getIsMdHistoryMsg = Ro),
      (l.getCampaignId = Lo),
      (l.getPmCampaignId = Eo),
      (l.getFilename = ko),
      (l.getSmbClientCampaignId = Io),
      (l.getBusinessInteractionPills = To),
      (l.getIsCaptionByUser = Do),
      (l.getDoNotPlayInline = xo),
      (l.getThumbnailDirectPath = $o),
      (l.getThumbnailHeight = Po),
      (l.getThumbnailWidth = No),
      (l.getOrderTitle = Mo),
      (l.getItemCount = wo),
      (l.getTotalAmount1000 = Ao),
      (l.getTotalCurrencyCode = Fo),
      (l.getFutureproofType = Oo),
      (l.getFutureproofSubtype = Bo),
      (l.getEphemeralOutOfSync = Wo),
      (l.getIsAvatar = qo),
      (l.getBizPrivacyStatus = Uo),
      (l.getVerifiedBizName = Vo),
      (l.getMediaKey = Ho),
      (l.getMessage = Go),
      (l.getSize = zo),
      (l.getMediaPngThumbnail = jo),
      (l.getHostedBizEncStateMismatch = Ko),
      (l.getAeaAutoUpgrade = Qo),
      (l.getInstantPlayedSelf = Xo),
      (l.getIsBotFutureproofPlaceholder = Yo),
      (l.getIsViewOncePlaceholder = Jo),
      (l.getIsBotQuery = Zo),
      (l.getIsCoexV2Relay = ea),
      (l.getIsBizBot1pMessage = ta),
      (l.getIsBizBot1pResponse = na),
      (l.getBotPluginSearchProvider = oa),
      (l.getBotPluginSearchUrl = aa),
      (l.getBotResponseTargetId = ia),
      (l.getBotPluginSearchQuery = la),
      (l.getBotPluginType = sa),
      (l.getBotMessageDisclaimerText = ua),
      (l.getBotMessageOrigins = ca),
      (l.getIsBotProactiveMessage = da),
      (l.getRichResponse = ma),
      (l.getUnifiedResponse = pa),
      (l.getUnifiedResponseMutationMediaList = _a),
      (l.getIsBotSearchResponse = fa),
      (l.getIsMetaBotResponse = ga),
      (l.getIsHatchBotResponse = ha),
      (l.isMetaBotResponseToMyInvoke = ya),
      (l.getIsMetaBotInvokeResponse = Ca),
      (l.getIsBotResponse = ba),
      (l.getShouldShowEditedIndicator = Ra),
      (l.getIsBotFeedbackMessage = La),
      (l.getHsmTag = Ea),
      (l.getIsAuthenticationMessage = ka),
      (l.getIsMarketingTemplateTag = Ia),
      (l.getIsRevokeForMsgFromOrDeliveredToBot = Da),
      (l.getIsBotPluginCarouselMsg = xa),
      (l.getBotPluginMaybeParent = $a),
      (l.getBotReelPluginThumbnailCdnUrl = Pa),
      (l.getIsBizContentPlaceholder = Na),
      (l.getStatusMentioned = Ma),
      (l.getIsWamoSub = wa),
      (l.getHasPaidPartnershipLabel = Aa),
      (l.getAiProvenance = Fa),
      (l.getIsAiContent = Oa),
      (l.getIsVideoCall = Wa),
      (l.getCallId = qa),
      (l.getCallOutcome = Ua),
      (l.getCallSilenceReason = Va),
      (l.getIsCallSilenced = Ha),
      (l.getIsMissedCall = Ga),
      (l.getCallDuration = za),
      (l.getIsVisibleCallLog = ja),
      (l.getBytesSent = Ka),
      (l.getBytesReceived = Qa),
      (l.getCallParticipants = Ya),
      (l.getIsCallLink = Ja),
      (l.getCallLinkToken = Za),
      (l.getSelfOtherDeviceConnected = ei),
      (l.getIsVoiceChat = ti),
      (l.getScreenedElsewhere = ni),
      (l.getIsAdHocGroupCall = ri),
      (l.getIsGroupCall = oi),
      (l.getFinalCallOutcome = ai),
      (l.getGroupHistoryLastCountedMessageTimestamp = li),
      (l.getGroupHistoryBundleMetadata = si),
      (l.getGroupHistoryIndividualMessageInfo = ui),
      (l.getGroupHistoryBundleMessageKey = ci),
      (l.getIsEditedAfterReceivedAsHistory = di),
      (l.getGroupHistoryBundleSender = mi),
      (l.getIsGroupHistoryMessageInOwnChat = pi),
      (l.isLocalChatListActivity = _i),
      (l.isRealMessage = fi));
  },
  98,
);
