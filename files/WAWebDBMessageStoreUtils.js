__d(
  "WAWebDBMessageStoreUtils",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebAck",
    "WAWebAddonGatingUtils",
    "WAWebApiMessageInfoStore",
    "WAWebBotBaseGating",
    "WAWebChatConstants",
    "WAWebDBAddOnProviders",
    "WAWebDBMessageRangeBounds",
    "WAWebDBMessageSerialization",
    "WAWebDBMessageUtils",
    "WAWebFutureproofReparseMsgsAction",
    "WAWebGroupMetadataCollection",
    "WAWebGroupMetadataGetters",
    "WAWebGroupUtils",
    "WAWebMsgGetters",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebSchemaMessage",
    "WAWebViewMode.flow",
    "WAWebViewModeUtils",
    "WAWebWid",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = 10,
      m = 50,
      p = 128,
      _ = 1e9;
    async function f(e, t, n) {
      var r = await o("WAWebSchemaMessage")
          .getMessageTable()
          .between(["internalId"], e, t, n),
        a = r.filter(function (e) {
          return b(e);
        });
      return (await v(a), a);
    }
    async function g() {
      var e = await o("WAWebSchemaMessage")
        .getMessageTable()
        .startsWithAnyOf(
          ["internalId"],
          [o("WAWebDBMessageUtils").InternalIdPrefix.GroupStatus],
        );
      return e;
    }
    async function h() {
      var e = await o("WAWebSchemaMessage")
        .getMessageTable()
        .startsWithAnyOf(
          ["internalId"],
          [o("WAWebDBMessageUtils").InternalIdPrefix.NewsletterStatus],
        );
      return e;
    }
    function y(e) {
      if (
        !o("WAWebGroupUtils").INVALID_CAG_NON_ADMIN_SYSTEM_MSG_SUBTYPES.has(
          e.subtype,
        ) ||
        !r("WAWebWid").isGroup(e.from)
      )
        return !1;
      var t = r("WAWebGroupMetadataCollection").get(e.from);
      if (t == null || !o("WAWebGroupMetadataGetters").getIsCag(t)) return !1;
      var n = t.participants.iAmAdmin();
      return !n;
    }
    function C(e) {
      return e.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN;
    }
    function b(e, t) {
      t === void 0 && (t = []);
      var n = o("WAWebDBMessageSerialization").messageFromDbRow(e),
        r = T(e),
        a = o("WAWebDBAddOnProviders").getAddOnProviderForFutureproofMsg(n);
      return !(
        r ||
        (C(e) && e.futureproofReparsed === !0) ||
        (a && a.canRenderInUi(n) && !t.includes(e.id.toString())) ||
        e.type === o("WAWebMsgType").MSG_TYPE.DEBUG ||
        (!o("WAWebBotBaseGating").isBizBot1pEnabled() &&
          e.type === o("WAWebMsgType").MSG_TYPE.NOTIFICATION_TEMPLATE &&
          e.subtype === "biz_bot_1p_disclosure")
      );
    }
    async function v(t) {
      var n = S(t);
      if (n.length !== 0) {
        var a = await o("WAWebApiMessageInfoStore").getHighestMsgAcks(
            n.map(function (e) {
              return r("WAWebMsgKey").from(e.id);
            }),
          ),
          i = [];
        (n.forEach(function (e) {
          var t = e.ack,
            n = e.id,
            r = a.get(n);
          r != null && r > t && (i.push({ id: n, ack: r }), (e.ack = r));
        }),
          i.length > 0 &&
            (o("WALogger")
              .LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "maybeUpdateMsgAck: storing ack updates ",
                    "",
                  ])),
                JSON.stringify(i),
              )
              .tags("message-store"),
            o("WAWebSchemaMessage").getMessageTable().bulkCreateOrMerge(i)));
      }
    }
    function S(e) {
      var t = [],
        n = e.filter(function (e) {
          if (
            !o("WAWebMsgGetters").getIsUnreadType(e) ||
            e.type === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT ||
            e.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN ||
            e.ack <= o("WAWebAck").ACK.CLOCK
          )
            return !1;
          var n = r("WAWebMsgKey").fromString(e.id);
          if (!n.fromMe) return !1;
          if (
            n.remote.isGroup() &&
            ((e.rowId != null && e.rowId < _) || e.count == null)
          )
            return (t.length < 3 && t.push(e.id), !1);
          if (R(e, n)) {
            if (e.ack === o("WAWebAck").ACK.PLAYED) return !1;
          } else if (e.ack === o("WAWebAck").ACK.READ) return !1;
          return !0;
        });
      return (
        t.length > 0 &&
          o("WALogger")
            .LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "getMsgMayNeedAckUpdate: skipped ",
                  " history group messages => ",
                  "",
                ])),
              t.length,
              t,
            )
            .tags("message-store"),
        n
      );
    }
    function R(e, t) {
      var n =
        r("WAWebWid").isNewsletter(e.from) ||
        t.remote.isNewsletter() ||
        e.forwardedNewsletterMessageInfo != null;
      return o("WAWebMsgGetters").isAckPlayableType(e.type, n);
    }
    function L(e) {
      return (
        o(
          "WAWebChatConstants",
        ).ConversationEndOfHistoryTransferModelPropType.cast(
          e.endOfHistoryTransferType,
        ) ===
          o("WAWebChatConstants").ConversationEndOfHistoryTransferModelPropType
            .NOT_INCLUDED_IN_HIST_SYNC &&
        o("WAWebWidFactory").createWid(e.id).isGroup()
      );
    }
    function E(e) {
      return e.createdLocally === !0 || L(e);
    }
    function k(e, t) {
      var n;
      return (
        t &&
        (e.unreadCount > 0 || ((n = e.unreadDividerOffset) != null ? n : 0) > 0)
      );
    }
    function I(e, t, n) {
      var r,
        a = self.performance.now(),
        i = o("WAWebABProps").getABPropConfigValue(
          "web_init_chat_max_unread_message_count",
        ),
        l = L(e),
        s = e.createdLocally === !0 || l,
        _ = s && !k(e, t),
        f = _ ? m : d,
        g,
        h = e.unreadCount,
        b = (r = e.unreadDividerOffset) != null ? r : 0,
        v = void 0,
        S = void 0,
        R = void 0,
        E = 0,
        I = [],
        D = 0,
        x = function (a) {
          if (y(a)) return !1;
          if (
            a.viewMode ===
              o("WAWebViewMode.flow").ViewModeType.CALL_LOG_OUT_OF_ORDER ||
            (s &&
              a.viewMode ===
                o("WAWebViewMode.flow").ViewModeType.HISTORY_SYNCED_CALL_LOG)
          )
            return (R != null || (R = a.id), !1);
          if (
            (E++,
            a.type === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
              a.subtype !== "ephemeral_setting")
          )
            return !1;
          var r = o("WAWebDBMessageSerialization").messageFromDbRow(a),
            c = T(a);
          if (c) return !1;
          if (C(a)) {
            var d = o(
              "WAWebDBAddOnProviders",
            ).getAddOnProviderForFutureproofMsg(r);
            if (a.futureproofReparsed === !0) return !1;
            if (!t) I.push(a);
            else if (d != null && d.canRenderInUi(r))
              return i !== 0 && D >= i
                ? (R == null && (R = a.id),
                  S ||
                    (o("WALogger").WARN(
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
                          "[init-from-storage] getKeyMsgsFromChatHistory: non-fp limit ",
                          "",
                        ])),
                      i,
                    ),
                    (S = a)),
                  !0)
                : (D++, !1);
          }
          if (
            (R == null && (R = a.id),
            S || (S = a),
            !v &&
              !c &&
              a.botPluginReferenceIndex == null &&
              o("WAWebViewModeUtils").isViewModeVisibleInSurface(
                o("WAWebViewMode.flow").ViewModeSurface.CHAT_LIST,
                a.viewMode,
              ) &&
              (!s ||
                (l && n != null
                  ? n(r)
                  : o("WAWebMsgGetters").isLocalChatListActivity(r))) &&
              ![
                o("WAWebMsgType").MSG_TYPE.E2E_NOTIFICATION,
                o("WAWebMsgType").MSG_TYPE.PROTOCOL,
                o("WAWebMsgType").MSG_TYPE.DEBUG,
              ].includes(a.type) &&
              (v = a),
            (!t || _) && (v != null || E > f))
          )
            return !0;
          if (h === 0 && b > 0)
            if (a.type === o("WAWebMsgType").MSG_TYPE.REVOKED) {
              if (((b -= 1), b === 0)) return ((g = a.id.toString()), !0);
            } else return !0;
          return !!(
            (((h === 0 && b === 0) || (i !== 0 && e.unreadCount >= i)) && v) ||
            (h > 0 &&
              o("WAWebMsgGetters").countsTowardChatUnread(a) &&
              ((h -= 1), h === 0 && ((g = a.id.toString()), b === 0)))
          );
        };
      return o("WAWebSchemaMessage")
        .getMessageTable()
        .between(
          ["internalId"],
          e.id + "_/",
          e.id + "_g",
          { reverse: !0, limit: _ ? p : void 0 },
          x,
        )
        .then(function () {
          return (
            I.length &&
              o("WAWebFutureproofReparseMsgsAction")
                .processFutureproof(I)
                .catch(function (e) {
                  o("WALogger").WARN(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "[init-from-storage] getKeyMsgsFromChatHistory: processFutureproof failed: ",
                        "",
                      ])),
                    String(e),
                  );
                }),
            { anchor: g, previewMsg: v || S, lastReceivedKey: R }
          );
        });
    }
    function T(e) {
      if (e.type === o("WAWebMsgType").MSG_TYPE.KEEP_IN_CHAT) return !0;
      var t = e.futureproofType;
      return t != null
        ? o("WAWebAddonGatingUtils").isUnifiedInfraEnabledForType(t)
        : o("WAWebAddonGatingUtils").isUnifiedInfraEnabledForType(e.type);
    }
    var D = new Map([
      [
        o("WAWebMsgType").MSG_TYPE.GP2,
        ["remove", "add", "ephemeral", "invite", "leave"],
      ],
      [
        o("WAWebMsgType").MSG_TYPE.E2E_NOTIFICATION,
        [
          "encrypt",
          "encrypt_now",
          "e2e_identity_unavailable",
          "identity",
          "device",
          "chat_psa",
        ],
      ],
      [
        o("WAWebMsgType").MSG_TYPE.NOTIFICATION_TEMPLATE,
        [
          "change_number",
          "masked_thread_created",
          "cag_masked_thread_created",
          "verified_initial_unknown",
          "verified_initial_low",
          "verified_initial_high",
          "verified_transition_any_to_none",
          "verified_transition_any_to_high",
          "verified_transition_high_to_low",
          "verified_transition_high_to_unknown",
          "verified_transition_unknown_to_low",
          "verified_transition_low_to_unknown",
          "verified_transition_none_to_low",
          "verified_transition_none_to_unknown",
          "payment_transaction_status_update_failed",
          "payment_transaction_status_update_refunded",
          "payment_transaction_status_update_refund_failed",
          "payment_transaction_status_receiver_pending_setup",
          "payment_transaction_status_receiver_success_after_hiccup",
          "payment_transaction_request_cancelled",
          "payment_action_account_setup_reminder",
          "payment_action_send_payment_reminder",
          "payment_action_send_payment_invitation",
          "payment_action_request_declined",
          "payment_action_request_expired",
          "biz_bot_1p_disclosure",
          "biz_bot_3p_disclosure",
          "bot_init",
        ],
      ],
    ]);
    function x(e) {
      var t;
      return (
        ((t = D.get(e.type)) == null ? void 0 : t.includes(e.subtype)) || !1
      );
    }
    function $(e, t) {
      return o("WAWebSchemaMessage")
        .getMessageTable()
        .between(["internalId"], e + "_/", e + "_g", { reverse: !0 }, t);
    }
    var P = [
      "biz_privacy_mode_init_fb",
      "biz_me_account_type_is_hosted",
      "biz_me_account_type_is_hosted_transition",
      "biz_account_type_is_hosted",
      "biz_account_type_changed_to_hosted",
      "chat_privacy_non_e2ee",
      "chat_privacy_non_e2ee_init",
    ];
    function N(e) {
      return (
        (e.type === o("WAWebMsgType").MSG_TYPE.E2E_NOTIFICATION &&
          e.subtype === "encrypt") ||
        (e.type === o("WAWebMsgType").MSG_TYPE.NOTIFICATION_TEMPLATE &&
          P.includes(e.subtype))
      );
    }
    function M(e) {
      return (
        e.type === o("WAWebMsgType").MSG_TYPE.NOTIFICATION_TEMPLATE &&
        (e.subtype === "bot_init" ||
          e.subtype === "biz_bot_1p_disclosure" ||
          e.subtype === "biz_bot_3p_disclosure" ||
          e.subtype === "bot_session_transparency_notice")
      );
    }
    ((l.beginningOfMessageRange = o(
      "WAWebDBMessageRangeBounds",
    ).beginningOfMessageRange),
      (l.endOfMessageRange = o("WAWebDBMessageRangeBounds").endOfMessageRange),
      (l.extractC2STimestampFromMessageRangeIndex = o(
        "WAWebDBMessageRangeBounds",
      ).extractC2STimestampFromMessageRangeIndex),
      (l.MAX_LOCAL_CHAT_PREVIEW_ROWS = p),
      (l.queryChatMessageHelper = f),
      (l.queryGroupStatusMsgsHelper = g),
      (l.queryNewsletterStatusMsgsHelper = h),
      (l.isInvalidCAGSystemMessage = y),
      (l.isFutureproof = C),
      (l.shouldRenderInUI = b),
      (l.maybeUpdateMsgAck = v),
      (l.shouldRestoreListEligiblePreview = E),
      (l.needsUnreadAnchor = k),
      (l.getKeyMsgsFromChatHistory = I),
      (l.isSecuritySensitiveMessage = x),
      (l.getMessagesBefore = $),
      (l.isInitialEncryptionMessage = N),
      (l.isBotSystemMessageToPreserveOnClear = M));
  },
  98,
);
