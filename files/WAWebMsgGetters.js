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
      H = f("viewed"),
      G = f("originalSelfAuthor"),
      z = f("kicState"),
      j = f("kicTimestampMs"),
      K = f("list"),
      Q = f("latestEditMsgKey"),
      X = f("ephemeralDuration"),
      Y = f("afterReadDuration"),
      J = f("expiredTimestamp"),
      Z = f("ephemeralSettingUser"),
      ee = f("t", { default: 0 }),
      te = f("clientReceivedTsMillis"),
      ne = f("backgroundColor"),
      re = f("headerType"),
      oe = f("interactiveHeader"),
      ae = f("interactiveType"),
      ie = f("bloksWidget"),
      le = f("footer"),
      se = f("mentionedJidList"),
      ue = f("groupMentions", {
        getDefault: function () {
          return [];
        },
      }),
      ce = f("quotedMsg"),
      de = f("quotedRemoteJid"),
      me = f("quotedParticipant"),
      pe = f("rcat"),
      _e = f("isViewOnce", { default: !1 }),
      fe = f("isGif", { default: !1 }),
      ge = f("gifAttribution", {
        default: o("WAWebProtobufsE2E.pb").Message$VideoMessage$Attribution
          .NONE,
      }),
      he = f("ctwaContext"),
      ye = f("threadIds"),
      Ce = f("mimetype"),
      be = f("filehash"),
      ve = f("deprecatedMms3Url"),
      Se = f("waveform"),
      Re = f("disappearingModeInitiator"),
      Le = f("disappearingModeTrigger"),
      Ee = f("disappearingModeInitiatedByMe"),
      ke = f("activeBotMsgStreamingInProgress"),
      Ie = f("bizBotType"),
      Te = f("botTargetSenderJid"),
      De = f("isSupportAIMessage"),
      xe = f("lastBotEditBodyLength"),
      $e = f("botEditType"),
      Pe = f("forwardedNewsletterMessageInfo"),
      Ne = f("forwardedAiBotMessageInfo"),
      Me = f("newsletterAdminInviteInfo"),
      we = f("newsletterFollowerInviteInfo"),
      Ae = f("isGroupStatus"),
      Fe = _(
        function (e) {
          var t = e[0];
          return t === !0;
        },
        [Ae],
      ),
      Oe = f("isNewsletterStatus", { default: !1 }),
      Be = f("statusAttributions");
    function We(e) {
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
    var qe = _(
        function (e) {
          var t = e[0];
          return We(t);
        },
        [Be],
      ),
      Ue = _(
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
        [Be],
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
                    ((t = e.statusReshare) == null ? void 0 : t.source) !==
                      o("WAWebProtobufsStatusAttributions.pb")
                        .StatusAttribution$StatusReshare$Source.CHANNEL_RESHARE
                  );
                })) === !0
          );
        },
        [Be],
      ),
      He = _(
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
        [Be],
      ),
      Ge = f("bizSource");
    function ze(e) {
      return e === "smb_promo";
    }
    var je = _(
        function (e) {
          var t = e[0];
          return ze(t);
        },
        [Ge],
      ),
      Ke = _(
        function (e) {
          var t = e[0];
          return t != null;
        },
        [ce],
      ),
      Qe = _(
        function (e) {
          var t = e[0];
          return o("WAWebMimeTypes").isOpus(t);
        },
        [Ce],
      ),
      Xe = _(
        function (e) {
          var t = e[0];
          return t == null ? null : o("WABase64").encodeB64UrlSafe(t, !0);
        },
        [pe],
      ),
      Ye = _(
        function (e) {
          var t = e[0];
          return t == null
            ? !1
            : t.some(function (e) {
                return o("WAWebUserUtils").isMeAccount(S(e));
              });
        },
        [se],
      ),
      Je = f("local", { default: !1 }),
      Ze = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t && n ? o("WAWebUserUtils").isMeAccount(S(n)) : !1;
        },
        [ce, me],
      ),
      et = f("nonJidMentions"),
      tt = _(
        function (e) {
          var t = e[0];
          return o("WAWebNonJidMentionUtils").hasMentionAll(t);
        },
        [et],
      ),
      nt = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return t || n || r;
        },
        [Ye, Ze, tt],
      ),
      rt = f("botPluginReferenceIndex"),
      ot = _(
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
      at = _(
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
        [R, rt, w, L, ot],
      );
    function it(e) {
      return at(e) && !k(e).fromMe && e.read !== !0;
    }
    var lt = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t.isRegularUser() && n.isRegularUser();
        },
        [D, T],
      ),
      st = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return r("WAWebWid").isGroup(t) || r("WAWebWid").isGroup(n);
        },
        [D, T],
      ),
      ut = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return r("WAWebNewsletterIsNewsletterMsg")({ from: t, to: n });
        },
        [D, T],
      ),
      ct = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t || n != null;
        },
        [ut, Pe],
      ),
      dt = _(
        function (e) {
          var t = e[0],
            n = e[1],
            o = e[2];
          return r("WAWebWid").isStatus(t.remote) || n || o;
        },
        [k, Fe, Oe],
      ),
      mt = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return o("WAWebCommonMsgUtils").isNotificationType(t, n);
        },
        [R, L],
      ),
      pt = _(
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
        [k, D, mt, R, L],
      ),
      _t = _(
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
        [k, pt, st, dt, Fe, Oe, ut, D, A],
      ),
      ft = _(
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
        [G, _t, R],
      ),
      gt = _(
        function (e) {
          var t = e[0];
          return (
            t === o("WAWebMsgType").MSG_TYPE.REACTION ||
            t === o("WAWebMsgType").MSG_TYPE.REACTION_ENC
          );
        },
        [R],
      ),
      ht = _(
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
      yt = _(
        function (e) {
          var t = e[0];
          return t === o("WAWebMsgType").MSG_TYPE.STICKER;
        },
        [R],
      ),
      Ct = f("isAiSticker"),
      bt = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t && n === !0;
        },
        [yt, Ct],
      ),
      vt = f("isCarouselCard", { default: !1 }),
      St = _(
        function (e) {
          var t = e[0];
          return t === o("WAWebMsgType").MSG_TYPE.DOCUMENT;
        },
        [R],
      ),
      Rt = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return !t && !n && !r;
        },
        [_e, yt, St],
      ),
      Lt = _(
        function (e) {
          var t = e[0];
          return t === o("WAWebEphemeralConstants").KeepInChatState.KEPT;
        },
        [z],
      ),
      Et = _(
        function (e) {
          var t = e[0];
          return t === o("WAWebEphemeralConstants").KeepInChatState.UNKEPT;
        },
        [z],
      ),
      kt = _(
        function (e) {
          var t = e[0];
          return r("WAWebWid").isPSA(t.remote);
        },
        [k],
      ),
      It = _(
        function (e) {
          var t = e[0];
          return r("WAWebWid").isIAS(t.remote);
        },
        [k],
      ),
      Tt = _(
        function (e) {
          var t = e[0];
          return r("WAWebWid").isAiHub(t.remote);
        },
        [k],
      ),
      Dt = _(
        function (e) {
          var t = e[0];
          return r("WAWebWid").isCAPISupportAccount(t.remote);
        },
        [k],
      ),
      xt = _(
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
        [R, K],
      ),
      $t = f("title"),
      Pt = f("body", { default: "" }),
      Nt = f("caption"),
      Mt = f("comment"),
      wt = f("pollName", { default: "" }),
      At = f("pollOptions"),
      Ft = _(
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
        [At],
      ),
      Ot = f("pollSelectableOptionsCount", { default: 0 }),
      Bt = f("pollInvalidated", { default: !1 }),
      Wt = f("pollType", {
        default: o("WAWebPollCreationUtils").PollType.POLL,
      }),
      qt = f("correctOptionIndex"),
      Ut = f("pollEndTime"),
      Vt = f("pollHideVoterNames"),
      Ht = f("pollVotesSnapshot"),
      Gt = f("quarantineExtractedText"),
      zt = f("eventName", { default: "" }),
      jt = f("eventDescription"),
      Kt = f("eventStartTime", { default: 0 }),
      Qt = f("eventEndTime"),
      Xt = f("eventJoinLink"),
      Yt = f("eventLocation"),
      Jt = f("isEventCanceled", { default: !1 }),
      Zt = f("eventInvalidated", { default: !1 }),
      en = f("eventIsScheduledCall", { default: !1 }),
      tn = f("nativeFlowName"),
      nn = f("nativeFlowButtons"),
      rn = f("interactivePayload"),
      on = f("galaxyFlowDisabled", { default: !1 }),
      an = f("signupCtaTapped", { default: !1 }),
      ln = f("paymentCurrency", { default: "" }),
      sn = f("paymentAmount1000", { default: 0 }),
      un = f("paymentMessageReceiverJid"),
      cn = f("paymentStatus"),
      dn = f("paymentTxnStatus"),
      mn = f("paymentNoteMsg"),
      pn = f("paymentExpiryTimestamp"),
      _n = f("paymentInviteServiceType"),
      fn = f("isFromTemplate", { default: !1 }),
      gn = f("isLive", { default: !1 }),
      hn = f("isDynamicReplyButtonsMsg", { default: !1 }),
      yn = f("dynamicReplyButtons"),
      Cn = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return t === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
            n === "ephemeral_setting"
            ? !1
            : r != null && r !== 0;
        },
        [R, L, X],
      ),
      bn = _(
        function (e) {
          var t = e[0];
          return t != null;
        },
        [Q],
      ),
      vn = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return (
            t === o("WAWebMsgType").MSG_TYPE.PROTOCOL && n === "message_edit"
          );
        },
        [R, L],
      ),
      Sn = _(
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
        [dt, ne],
      ),
      Rn = _(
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
      Ln = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return t.fromMe && n && r;
        },
        [k, Je, Rn],
      ),
      En = f("revokeSender"),
      kn = _(
        function (e) {
          var t = e[0];
          return t != null && o("WAWebUserUtils").isMeAccount(t);
        },
        [En],
      ),
      In = _(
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
      Tn = _(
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
      Dn = _(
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
        [R, oe],
      ),
      xn = f("isForwarded", { default: !1 }),
      $n = f("forwardingScore"),
      Pn = f("forwardReachScore"),
      Nn = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return n == null ? (t ? 1 : 0) : n || 0;
        },
        [xn, $n],
      ),
      Mn = 127,
      wn = _(
        function (e) {
          var t = e[0];
          return t >= Mn;
        },
        [Nn],
      ),
      An = f("isQuestion", { default: !1 }),
      Fn = f("isSpoiler", { default: !1 }),
      On = f("questionResponsesCount"),
      Bn = f("myQuestionResponsesCount", { default: 0 }),
      Wn = f("readQuestionResponsesCount"),
      qn = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t - n;
        },
        [On, Wn],
      ),
      Un = f("questionReplyQuotedMessage"),
      Vn = _(
        function (e) {
          var t = e[0];
          return t != null;
        },
        [Un],
      ),
      Hn = f("newsletterAdminProfile"),
      Gn = f("newsletterAdminProfileId"),
      zn = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t != null || n != null;
        },
        [Hn, Gn],
      ),
      jn = _(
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
        [k, se],
      ),
      Kn = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2],
            o = e[3];
          return t || n || o || !r;
        },
        [xn, ct, pt, jn],
      ),
      Qn = f("invis", { default: !1 }),
      Xn = f("isNewMsg", { default: !1 }),
      Yn = f("isSendFailure", { default: !1 }),
      Jn = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return (t && n != null && n < o("WAWebAck").ACK.CLOCK) || r;
        },
        [pt, W, Yn],
      ),
      Zn = _(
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
        [R, Pt],
      ),
      er = f("description"),
      tr = f("matchedText", { default: "" }),
      nr = f("thumbnail"),
      rr = f("thumbnailHQ"),
      or = f("musicArtwork"),
      ar = f("musicData"),
      ir = f("richPreviewType", {
        default: o("WAWebProtobufsE2E.pb")
          .Message$ExtendedTextMessage$PreviewType.NONE,
      }),
      lr = f("paymentLinkMetadata", { default: null }),
      sr = f("faviconMMSMetadata", { default: null }),
      ur = _(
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
        [lr],
      ),
      cr = _(
        function (e) {
          var t = e[0];
          return (
            (t == null ? void 0 : t.isBusinessVerified) === !0 &&
            (t == null ? void 0 : t.providerName) != null
          );
        },
        [ur],
      ),
      dr = _(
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
        [Pt, $t, er, tr],
      ),
      mr = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t || n;
        },
        [hn, fn],
      ),
      pr = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return (
            n ||
            t === o("WAWebMsgType").MSG_TYPE.LIST ||
            t === o("WAWebMsgType").MSG_TYPE.INTERACTIVE
          );
        },
        [R, hn],
      ),
      _r = 768,
      fr = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = 308;
          return n != null && n.isBot() ? 1 / 0 : t ? r : _r;
        },
        [wn, _t],
      ),
      gr = _(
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
      hr = _(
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
      yr = f("kicKey"),
      Cr = _(
        function (e) {
          var t = e[0],
            n = e[1];
          if (t != null) {
            if (t.fromMe) return o("WAWebUserPrefsMeUser").getMaybeMePnUser();
            if (n && t.participant != null)
              return o("WAWebWidFactory").asUserWidOrThrow(t.participant);
            if (!n) return o("WAWebWidFactory").asUserWidOrThrow(t.remote);
          }
        },
        [yr, st],
      ),
      br = _(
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
        [X, ee, L, J],
      ),
      vr = _(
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
      Sr = f("revokeDuration"),
      Rr = _(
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
        [R, L, vr, bn],
      ),
      Lr = _(
        function (e) {
          var t = e[0];
          if (t != null)
            return o("WAWebEphemeralityWAMUtils").getWamDisappearingModeTrigger(
              t,
            );
        },
        [Le],
      ),
      Er = _(
        function (e) {
          var t = e[0];
          if (t != null)
            return o(
              "WAWebEphemeralityWAMUtils",
            ).getWamDisappearingModeInitiatedByMe(t);
        },
        [Ee],
      ),
      kr = _(
        function (e) {
          var t = e[0];
          if (t != null)
            return o(
              "WAWebEphemeralityWAMUtils",
            ).getWamDisappearingModeInitiator(t);
        },
        [Re],
      ),
      Ir = f("inviteCode", { default: "" }),
      Tr = f("inviteCodeExp", { default: "" }),
      Dr = f("inviteGrp", { default: "" }),
      xr = f("inviteGrpName"),
      $r = f("inviteGrpJpegThum"),
      Pr = f("inviteGrpType"),
      Nr = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          if (t !== o("WAWebMsgType").MSG_TYPE.GROUPS_V4_INVITE) return !1;
          if (!n) return !0;
          var a = Date.now() / 1e3;
          return parseInt(String(a), 10) >= parseInt(r, 10);
        },
        [R, Ir, Tr],
      ),
      Mr = _(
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
        [R, Me],
      ),
      wr = f("productHeaderImageRejected", { default: !1 }),
      Ar = _(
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
        [wr, K],
      ),
      Fr = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return Or(t, n);
        },
        [R, ct],
      );
    function Or(e, t) {
      return (
        e === o("WAWebMsgType").MSG_TYPE.PTT ||
        e === o("WAWebMsgType").MSG_TYPE.PTV ||
        o("WAWebInstantMsgTypes").isInstantMsgType(e) ||
        (t && e === o("WAWebMsgType").MSG_TYPE.AUDIO)
      );
    }
    var Br = f("hasReaction", { default: !1 }),
      Wr = f("templateParams", {
        getDefault: function () {
          return [];
        },
      }),
      qr = f("clientUrl", { default: "" }),
      Ur = f("loc", { default: "" }),
      Vr = f("lat"),
      Hr = f("lng"),
      Gr = f("shareDuration"),
      zr = f("finalLat"),
      jr = f("finalLng"),
      Kr = f("star", { default: !1 }),
      Qr = f("currencyCode"),
      Xr = f("priceAmount1000"),
      Yr = f("salePriceAmount1000"),
      Jr = f("isVcardOverMmsDocument", { default: !1 }),
      Zr = f("interactiveAnnotations"),
      eo = _(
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
        [Zr],
      ),
      to = _(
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
        [Zr],
      ),
      no = _(
        function (e) {
          var t = e[0];
          return t == null ? null : t[0];
        },
        [eo],
      ),
      ro = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t && n != null && n.length > 0;
        },
        [dt, eo],
      ),
      oo = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t && n != null;
        },
        [ut, no],
      ),
      ao = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t && n;
        },
        [dt, to],
      ),
      io = _(
        function (e) {
          var t,
            n = e[0];
          if (n == null) return null;
          var r = (t = n.embeddedContent) == null ? void 0 : t.embeddedMusic;
          return r == null
            ? null
            : o("WAWebMusicParsingUtils").toMusicMetadata(r);
        },
        [no],
      ),
      lo = f("messageSecret"),
      so = f("broadcast", { default: !1 }),
      uo = f("vcardList", {
        getDefault: function () {
          return [];
        },
      }),
      co = f("vcardFormattedName"),
      mo = f("labels", {
        getDefault: function () {
          return [];
        },
      }),
      po = f("agentId"),
      _o = f("url"),
      fo = f("retailerId"),
      go = f("businessOwnerJid"),
      ho = f("productId"),
      yo = f("productImageCount"),
      Co = f("isMdHistoryMsg", { default: !1 }),
      bo = f("campaignId"),
      vo = f("pmCampaignId"),
      So = f("filename"),
      Ro = f("smbClientCampaignId"),
      Lo = f("businessInteractionPills"),
      Eo = f("isCaptionByUser", { default: !1 }),
      ko = f("doNotPlayInline"),
      Io = f("thumbnailDirectPath"),
      To = f("thumbnailHeight"),
      Do = f("thumbnailWidth"),
      xo = f("orderTitle"),
      $o = f("itemCount"),
      Po = f("totalAmount1000"),
      No = f("totalCurrencyCode"),
      Mo = f("futureproofType"),
      wo = f("futureproofSubtype"),
      Ao = f("ephemeralOutOfSync"),
      Fo = f("isAvatar"),
      Oo = f("bizPrivacyStatus"),
      Bo = f("verifiedBizName"),
      Wo = f("mediaKey"),
      qo = f("message", { default: "" }),
      Uo = f("size", { default: 0 }),
      Vo = f("mediaPngThumbnail"),
      Ho = f("hostedBizEncStateMismatch"),
      Go = f("aeaAutoUpgrade"),
      zo = f("instantPlayedSelf"),
      jo = _(
        function (e) {
          var t = e[0];
          return t === "bot_unavailable_fanout";
        },
        [L],
      ),
      Ko = _(
        function (e) {
          var t = e[0];
          return t === "view_once_unavailable_fanout";
        },
        [L],
      ),
      Qo = _(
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
        [k, se],
      ),
      Xo = _(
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
      Yo = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return !n && t === o("WAWebBotTypes").BizBotType.BIZ_1P;
        },
        [Ie, Xo],
      ),
      Jo = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return !t.fromMe && n;
        },
        [k, Yo],
      ),
      Zo = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return !r && !t.fromMe && n === o("WAWebBotTypes").BizBotType.BIZ_3P;
        },
        [k, Ie, Xo],
      ),
      ea = f("botPluginSearchProvider"),
      ta = f("botPluginSearchUrl"),
      na = f("botResponseTargetId"),
      ra = f("botPluginSearchQuery"),
      oa = f("botPluginType"),
      aa = f("botMessageDisclaimerText"),
      ia = f("richResponse"),
      la = f("unifiedResponse"),
      sa = f("unifiedResponseMutationMediaList"),
      ua = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return t != null && n != null && r != null;
        },
        [ea, ta, ra],
      ),
      ca = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return !n && (t == null ? void 0 : t.isBot()) === !0;
        },
        [_t, Xo],
      ),
      da = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return !!(t && o("WAWebUserUtils").isMeAccount(n));
        },
        [ca, Te],
      ),
      ma = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return n && !t.remote.isBot();
        },
        [k, ca],
      ),
      pa = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return t || n || r;
        },
        [ca, Jo, Zo],
      ),
      _a = _(
        function (e) {
          var t = e[0];
          return !t.fromMe && t.remote.isAiHub();
        },
        [k],
      ),
      fa = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return t || n || r;
        },
        [ca, Zo, _a],
      ),
      ga = _(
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
        [bn, Ft, fa, Yo, $e],
      ),
      ha = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return (
            t === o("WAWebMsgType").MSG_TYPE.PROTOCOL && n === "bot_feedback"
          );
        },
        [R, L],
      ),
      ya = f("hsmTag"),
      Ca = _(
        function (e) {
          var t = e[0];
          return t === o("WAWebBusinessHSMTypes").HSM_TAG_TYPE.AUTHENTICATION;
        },
        [ya],
      ),
      ba = _(
        function (e) {
          var t = e[0];
          return t === o("WAWebBusinessHSMTypes").HSM_TAG_TYPE.MARKETING;
        },
        [ya],
      ),
      va = f("botRespOrInvocationRevokeBotWid"),
      Sa = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return !!(t != null && t.isBot() && n);
        },
        [va, vr],
      ),
      Ra = _(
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
        [oa, ca],
      ),
      La = f("botPluginMaybeParent"),
      Ea = f("botReelPluginThumbnailCdnUrl"),
      ka = _(
        function (e) {
          var t = e[0];
          return t === o("WAWebMsgType").MSG_TYPE.BIZ_CONTENT_PLACEHOLDER;
        },
        [R],
      ),
      Ia = f("statusMentioned"),
      Ta = f("isWamoSub"),
      Da = f("hasPaidPartnershipLabel"),
      xa = f("aiProvenance"),
      $a = _(
        function (e) {
          var t = e[0];
          return o("WAWebMsgAIProvenance").hasAIProvenanceSignal(t);
        },
        [xa],
      ),
      Pa = f("isVideoCall"),
      Na = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return (
            t === o("WAWebMsgType").MSG_TYPE.CALL_LOG &&
            (n === "miss_video" || n === "miss_group_video" || r === !0)
          );
        },
        [R, L, Pa],
      ),
      Ma = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t === o("WAWebMsgType").MSG_TYPE.CALL_LOG ? n.id : null;
        },
        [R, k],
      ),
      wa = f("callOutcome"),
      Aa = f("callSilenceReason"),
      Fa = _(
        function (e) {
          var t = e[0],
            n = e[1],
            r = e[2];
          return (
            t === o("WAWebMsgType").MSG_TYPE.CALL_LOG &&
            (n === "silence" || r != null)
          );
        },
        [R, L, Aa],
      ),
      Oa = _(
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
        [R, L, wa, _t],
      ),
      Ba = f("callDuration"),
      Wa = _(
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
        [R, w, Ba],
      ),
      qa = f("bytesSent"),
      Ua = f("bytesReceived"),
      Va = f("callParticipants"),
      Ha = _(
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
        [Va],
      ),
      Ga = f("isCallLink"),
      za = f("callLinkToken"),
      ja = f("selfOtherDeviceConnected"),
      Ka = f("isVoiceChat"),
      Qa = f("screenedElsewhere"),
      Xa = _(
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
        [st, Ha, za],
      ),
      Ya = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t || n;
        },
        [st, Xa],
      ),
      Ja = f("finalCallOutcome"),
      Za = f("groupHistoryBundleMessageKey"),
      ei = f("groupHistoryLastCountedMessageTimestamp", { default: null }),
      ti = f("groupHistoryBundleMetadata"),
      ni = f("groupHistoryIndividualMessageInfo"),
      ri = _(
        function (e) {
          var t,
            n = e[0],
            r = e[1];
          return (t = n == null ? void 0 : n.bundleMessageKey) != null ? t : r;
        },
        [ni, Za],
      ),
      oi = _(
        function (e) {
          var t = e[0];
          return t == null ? void 0 : t.isEditedAfterReceivedAsHistory;
        },
        [ni],
      ),
      ai = _(
        function (e) {
          var t = e[0];
          return t == null ? void 0 : t.bundleSender;
        },
        [ni],
      ),
      ii = _(
        function (e) {
          var t = e[0],
            n = e[1];
          return t != null && r("WAWebWid").equals(t.remote, n);
        },
        [ri, M],
      );
    function li(e) {
      return (
        Wa(e) ||
        (si(e) &&
          L(e) !== o("WAWebCommonMsgSubtypeTypes").MsgSubtype.ContactInfoCard)
      );
    }
    function si(e) {
      var t =
        R(e) === o("WAWebMsgType").MSG_TYPE.GROUPS_V4_INVITE &&
        o("WAWebUserUtils").isMeAccount(D(e));
      return (
        !t &&
        !gr(e) &&
        R(e) !== o("WAWebMsgType").MSG_TYPE.CALL_LOG &&
        !Tn(e) &&
        ![
          "change_number",
          "change_username",
          "chat_privacy_non_e2ee",
          "masked_thread_created",
        ].includes(L(e)) &&
        !hr(e)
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
      (l.getViewed = H),
      (l.getOriginalSelfAuthor = G),
      (l.getKicTimestampMs = j),
      (l.getList = K),
      (l.getLatestEditMsgKey = Q),
      (l.getEphemeralDuration = X),
      (l.getAfterReadDuration = Y),
      (l.getEphemeralSettingUser = Z),
      (l.getT = ee),
      (l.getClientReceivedTsMillis = te),
      (l.getBackgroundColor = ne),
      (l.getHeaderType = re),
      (l.getInteractiveHeader = oe),
      (l.getInteractiveType = ae),
      (l.getBloksWidget = ie),
      (l.getFooter = le),
      (l.getMentionedJidList = se),
      (l.getGroupMentions = ue),
      (l.getQuotedMsg = ce),
      (l.getQuotedRemoteJid = de),
      (l.getRcat = pe),
      (l.getIsViewOnce = _e),
      (l.getIsGif = fe),
      (l.getGifAttribution = ge),
      (l.getCtwaContext = he),
      (l.getThreadIds = ye),
      (l.getMimetype = Ce),
      (l.getFilehash = be),
      (l.getDeprecatedMms3Url = ve),
      (l.getWaveform = Se),
      (l.getDisappearingModeInitiator = Re),
      (l.getDisappearingModeInitiatedByMe = Ee),
      (l.getActiveBotMsgStreamingInProgress = ke),
      (l.getBizBotType = Ie),
      (l.getBotTargetSenderJid = Te),
      (l.getIsSupportAIMessage = De),
      (l.getLastBotEditBodyLength = xe),
      (l.getBotEditType = $e),
      (l.getForwardedNewsletterMessageInfo = Pe),
      (l.getForwardedAiBotMessageInfo = Ne),
      (l.getNewsletterAdminInviteInfo = Me),
      (l.getNewsletterFollowerInviteInfo = we),
      (l.getIsGroupStatus = Fe),
      (l.getIsNewsletterStatus = Oe),
      (l.hasReshareAttribution = We),
      (l.getHasReshareAttribution = qe),
      (l.getIsNewsletterStatusReshare = Ue),
      (l.getHasNonChannelReshareAttribution = Ve),
      (l.getChannelReshareNewsletterId = He),
      (l.getBizSource = Ge),
      (l.isBizSourceFromMarketingMessage = ze),
      (l.getIsMarketingMessage = je),
      (l.getIsReply = Ke),
      (l.getIsOpus = Qe),
      (l.getRcatString = Xe),
      (l.getHasMentionOfMe = Ye),
      (l.getLocal = Je),
      (l.getHasMentionAll = tt),
      (l.getIsImportantMessage = nt),
      (l.getBotPluginReferenceIndex = rt),
      (l.getIsMeAddedToCommunityByOther = ot),
      (l.getIsUnreadType = at),
      (l.countsTowardChatUnread = it),
      (l.getIs1to1Msg = lt),
      (l.getIsGroupMsg = st),
      (l.getIsNewsletterMsg = ut),
      (l.getHasOriginatedFromNewsletter = ct),
      (l.getIsStatus = dt),
      (l.getIsNotification = mt),
      (l.getIsSentByMe = pt),
      (l.getSender = _t),
      (l.getOriginalSender = ft),
      (l.getIsReaction = gt),
      (l.getIsFutureproof = ht),
      (l.getIsStickerMsg = yt),
      (l.getIsAiSticker = bt),
      (l.getIsCarouselCard = vt),
      (l.getHasThumbList = Rt),
      (l.getIsKept = Lt),
      (l.getIsUnkept = Et),
      (l.getIsPSA = kt),
      (l.getIsIAS = It),
      (l.getIsAiHub = Tt),
      (l.getIsCAPISupport = Dt),
      (l.getIsProductListMessage = xt),
      (l.getTitle = $t),
      (l.getBody = Pt),
      (l.getCaption = Nt),
      (l.getComment = Mt),
      (l.getPollName = wt),
      (l.getPollOptions = At),
      (l.getHasContributedPollOptions = Ft),
      (l.getPollSelectableOptionsCount = Ot),
      (l.getPollInvalidated = Bt),
      (l.getPollType = Wt),
      (l.getPollCorrectOptionIndex = qt),
      (l.getPollEndTime = Ut),
      (l.getPollHideVoterNames = Vt),
      (l.getPollVotesSnapshot = Ht),
      (l.getQuarantineExtractedText = Gt),
      (l.getEventName = zt),
      (l.getEventDescription = jt),
      (l.getEventStartTime = Kt),
      (l.getEventEndTime = Qt),
      (l.getEventJoinLink = Xt),
      (l.getEventLocation = Yt),
      (l.getIsEventCanceled = Jt),
      (l.getEventInvalidated = Zt),
      (l.getEventIsScheduledCall = en),
      (l.getNativeFlowName = tn),
      (l.getNativeFlowButtons = nn),
      (l.getInteractivePayload = rn),
      (l.getGalaxyFlowDisabled = on),
      (l.getSignupCtaTapped = an),
      (l.getPaymentCurrency = ln),
      (l.getPaymentAmount1000 = sn),
      (l.getPaymentMessageReceiverJid = un),
      (l.getPaymentStatus = cn),
      (l.getPaymentTxnStatus = dn),
      (l.getPaymentNoteMsg = mn),
      (l.getPaymentExpiryTimestamp = pn),
      (l.getPaymentInviteServiceType = _n),
      (l.getIsFromTemplate = fn),
      (l.getIsLive = gn),
      (l.getIsDynamicReplyButtonsMsg = hn),
      (l.getDynamicReplyButtons = yn),
      (l.getIsEphemeral = Cn),
      (l.getIsEdited = bn),
      (l.getIsEditProtocolMsg = vn),
      (l.getStatusCanvasColor = Sn),
      (l.getIsUserCreatedType = Rn),
      (l.getIsSentByMeFromWeb = Ln),
      (l.getRevokeSender = En),
      (l.getIsRevokedByMe = kn),
      (l.getIsInternational = In),
      (l.getIsBizNotification = Tn),
      (l.getIsMedia = Dn),
      (l.getIsForwarded = xn),
      (l.getForwardingScore = $n),
      (l.getForwardReachScore = Pn),
      (l.getNumTimesForwarded = Nn),
      (l.FREQUENTLY_FORWARDED_SENTINEL = Mn),
      (l.getIsFrequentlyForwarded = wn),
      (l.getIsQuestion = An),
      (l.getIsSpoiler = Fn),
      (l.getMyQuestionResponsesCount = Bn),
      (l.getUnreadQuestionResponsesCount = qn),
      (l.getQuestionReplyQuotedMessage = Un),
      (l.getIsQuestionReply = Vn),
      (l.getNewsletterAdminProfile = Hn),
      (l.getNewsletterAdminProfileId = Gn),
      (l.getHasNewsletterAdminProfile = zn),
      (l.getShouldDisplayAsForwarded = Kn),
      (l.getInvis = Qn),
      (l.getIsNewMsg = Xn),
      (l.getIsSendFailure = Yn),
      (l.getIsFailed = Jn),
      (l.getVcard = Zn),
      (l.getDescription = er),
      (l.getMatchedText = tr),
      (l.getThumbnail = nr),
      (l.getThumbnailHQ = rr),
      (l.getMusicArtwork = or),
      (l.getMusicData = ar),
      (l.getRichPreviewType = ir),
      (l.getPaymentLinkMetadata = lr),
      (l.getFaviconMMSMetadata = sr),
      (l.getPaymentLinkPreviewMetaTags = ur),
      (l.getHasPaymentLinkTrustSignals = cr),
      (l.getLinkPreview = dr),
      (l.getSupportsMessageFooter = mr),
      (l.getSupportsMessageFooterLinks = pr),
      (l.INITIAL_PAGE_SIZE = _r),
      (l.getInitialPageSize = fr),
      (l.getIsInitialE2ENotification = gr),
      (l.getIsDisappearingModeSystemMessage = hr),
      (l.getKicSender = Cr),
      (l.getEphemeralExpirationTimestamp = br),
      (l.getIsRevoke = vr),
      (l.getRevokeDuration = Sr),
      (l.getWamEditType = Rr),
      (l.getWamDisappearingModeTrigger = Lr),
      (l.getWamDisappearingModeInitiatedByMe = Er),
      (l.getWamDisappearingModeInitiator = kr),
      (l.getInviteCode = Ir),
      (l.getInviteCodeExp = Tr),
      (l.getInviteGrp = Dr),
      (l.getInviteGrpName = xr),
      (l.getInviteGrpJpegThum = $r),
      (l.getInviteGrpType = Pr),
      (l.getIsGroupsV4InviteExpired = Nr),
      (l.getIsNewsletterAdminInviteExpired = Mr),
      (l.getProductListHeaderImage = Ar),
      (l.getIsAckPlayable = Fr),
      (l.isAckPlayableType = Or),
      (l.getHasReaction = Br),
      (l.getTemplateParams = Wr),
      (l.getClientUrl = qr),
      (l.getLoc = Ur),
      (l.getLat = Vr),
      (l.getLng = Hr),
      (l.getShareDuration = Gr),
      (l.getFinalLat = zr),
      (l.getFinalLng = jr),
      (l.getStar = Kr),
      (l.getCurrencyCode = Qr),
      (l.getPriceAmount1000 = Xr),
      (l.getSalePriceAmount1000 = Yr),
      (l.getIsVcardOverMmsDocument = Jr),
      (l.getInteractiveAnnotations = Zr),
      (l.getFirstMusicAnnotation = no),
      (l.isStatusWithMusic = ro),
      (l.isNewsletterMsgWithMusic = oo),
      (l.isStatusWithEmbeddedMessages = ao),
      (l.getFirstMusicAnnotationEmbeddedContent = io),
      (l.getMessageSecret = lo),
      (l.getBroadcast = so),
      (l.getVcardList = uo),
      (l.getVcardFormattedName = co),
      (l.getLabels = mo),
      (l.getAgentId = po),
      (l.getUrl = _o),
      (l.getRetailerId = fo),
      (l.getBusinessOwnerJid = go),
      (l.getProductId = ho),
      (l.getProductImageCount = yo),
      (l.getIsMdHistoryMsg = Co),
      (l.getCampaignId = bo),
      (l.getPmCampaignId = vo),
      (l.getFilename = So),
      (l.getSmbClientCampaignId = Ro),
      (l.getBusinessInteractionPills = Lo),
      (l.getIsCaptionByUser = Eo),
      (l.getDoNotPlayInline = ko),
      (l.getThumbnailDirectPath = Io),
      (l.getThumbnailHeight = To),
      (l.getThumbnailWidth = Do),
      (l.getOrderTitle = xo),
      (l.getItemCount = $o),
      (l.getTotalAmount1000 = Po),
      (l.getTotalCurrencyCode = No),
      (l.getFutureproofType = Mo),
      (l.getFutureproofSubtype = wo),
      (l.getEphemeralOutOfSync = Ao),
      (l.getIsAvatar = Fo),
      (l.getBizPrivacyStatus = Oo),
      (l.getVerifiedBizName = Bo),
      (l.getMediaKey = Wo),
      (l.getMessage = qo),
      (l.getSize = Uo),
      (l.getMediaPngThumbnail = Vo),
      (l.getHostedBizEncStateMismatch = Ho),
      (l.getAeaAutoUpgrade = Go),
      (l.getInstantPlayedSelf = zo),
      (l.getIsBotFutureproofPlaceholder = jo),
      (l.getIsViewOncePlaceholder = Ko),
      (l.getIsBotQuery = Qo),
      (l.getIsCoexV2Relay = Xo),
      (l.getIsBizBot1pMessage = Yo),
      (l.getIsBizBot1pResponse = Jo),
      (l.getBotPluginSearchProvider = ea),
      (l.getBotPluginSearchUrl = ta),
      (l.getBotResponseTargetId = na),
      (l.getBotPluginSearchQuery = ra),
      (l.getBotPluginType = oa),
      (l.getBotMessageDisclaimerText = aa),
      (l.getRichResponse = ia),
      (l.getUnifiedResponse = la),
      (l.getUnifiedResponseMutationMediaList = sa),
      (l.getIsBotSearchResponse = ua),
      (l.getIsMetaBotResponse = ca),
      (l.isMetaBotResponseToMyInvoke = da),
      (l.getIsMetaBotInvokeResponse = ma),
      (l.getIsBotResponse = pa),
      (l.getShouldShowEditedIndicator = ga),
      (l.getIsBotFeedbackMessage = ha),
      (l.getHsmTag = ya),
      (l.getIsAuthenticationMessage = Ca),
      (l.getIsMarketingTemplateTag = ba),
      (l.getIsRevokeForMsgFromOrDeliveredToBot = Sa),
      (l.getIsBotPluginCarouselMsg = Ra),
      (l.getBotPluginMaybeParent = La),
      (l.getBotReelPluginThumbnailCdnUrl = Ea),
      (l.getIsBizContentPlaceholder = ka),
      (l.getStatusMentioned = Ia),
      (l.getIsWamoSub = Ta),
      (l.getHasPaidPartnershipLabel = Da),
      (l.getAiProvenance = xa),
      (l.getIsAiContent = $a),
      (l.getIsVideoCall = Na),
      (l.getCallId = Ma),
      (l.getCallOutcome = wa),
      (l.getCallSilenceReason = Aa),
      (l.getIsCallSilenced = Fa),
      (l.getIsMissedCall = Oa),
      (l.getCallDuration = Ba),
      (l.getIsVisibleCallLog = Wa),
      (l.getBytesSent = qa),
      (l.getBytesReceived = Ua),
      (l.getCallParticipants = Ha),
      (l.getIsCallLink = Ga),
      (l.getCallLinkToken = za),
      (l.getSelfOtherDeviceConnected = ja),
      (l.getIsVoiceChat = Ka),
      (l.getScreenedElsewhere = Qa),
      (l.getIsAdHocGroupCall = Xa),
      (l.getIsGroupCall = Ya),
      (l.getFinalCallOutcome = Ja),
      (l.getGroupHistoryLastCountedMessageTimestamp = ei),
      (l.getGroupHistoryBundleMetadata = ti),
      (l.getGroupHistoryIndividualMessageInfo = ni),
      (l.getGroupHistoryBundleMessageKey = ri),
      (l.getIsEditedAfterReceivedAsHistory = oi),
      (l.getGroupHistoryBundleSender = ai),
      (l.getIsGroupHistoryMessageInOwnChat = ii),
      (l.isLocalChatListActivity = li),
      (l.isRealMessage = si));
  },
  98,
);
