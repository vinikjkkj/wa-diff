__d(
  "WAWebStatusReportingTokenDrop",
  [
    "WALogger",
    "WAWebAck",
    "WAWebBackendApi",
    "WAWebBackendEventBus",
    "WAWebCheckChatExistsOrCreate",
    "WAWebCommonMsgSubtypeTypes",
    "WAWebCommonMsgUtils",
    "WAWebDBMessageSerialization",
    "WAWebDBMsgUtils",
    "WAWebLidMigrationUtils",
    "WAWebMessageProcessUtils",
    "WAWebMessageProcessorCache",
    "WAWebMessagingGatingUtils",
    "WAWebMsgGetters",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebSchemaMessage",
    "WAWebViewMode.flow",
    "WAWebWamEnumReportingTokenValidationFailureReason",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = "-STATUSRTDROP";
    async function d(t) {
      try {
        if (await m(t)) return;
        var n = o("WAWebLidMigrationUtils").getAlternateMsgKey(t);
        n != null && (await m(n));
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "removeDecryptionFailurePlaceholder failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .tags("messaging", "report-token")
          .sendLogs("status-rt-drop-placeholder-removal-failed");
      }
    }
    async function m(e) {
      var t = e.toString(),
        n = await o("WAWebSchemaMessage").getMessageTable().get(t);
      if (n == null) return !1;
      var r = o("WAWebDBMessageSerialization").messageFromDbRow(n);
      return r.type !== o("WAWebMsgType").MSG_TYPE.CIPHERTEXT &&
        !o("WAWebCommonMsgUtils").isFutureproofMsg(r.type)
        ? !1
        : (await o("WAWebSchemaMessage").getMessageTable().bulkRemove([t]),
          o("WAWebBackendApi").frontendFireAndForget("removePlaceholder", {
            msg: r,
          }),
          o("WALogger")
            .LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "removeDecryptionFailurePlaceholder: removed for ",
                  "",
                ])),
              e.id,
            )
            .tags("messaging", "report-token"),
          !0);
    }
    async function p(e) {
      var t = e.failureReason,
        n = e.msg;
      if (_(n))
        try {
          var a = await f(n);
          if (a == null) return;
          var i = await o("WAWebDBMsgUtils").getMsgsExistByMsgKey([
              a.toString(),
            ]),
            l = i[0];
          if (l) return;
          var s = g(a, n, t);
          (await o(
            "WAWebMessageProcessorCache",
          ).messageProcessorCache.addMessages([{ msg: s }], !0),
            o("WAWebBackendEventBus").BackendEventBus.isMainStreamReadyMd &&
              (await o("WAWebBackendApi").frontendSendAndReceive(
                "updateMessageUI",
                { chatId: a.remote, msg: s },
              )));
        } catch (e) {
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "maybeInsertStatusDropPlaceholder failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("messaging", "report-token")
            .sendLogs("status-rt-drop-debug-placeholder-insert-failed");
        }
    }
    function _(e) {
      return (
        !e.id.fromMe &&
        !o("WAWebMsgGetters").getIsNewsletterStatus(e) &&
        o(
          "WAWebMessagingGatingUtils",
        ).isReportingTokenValidationFailureDebugPlaceholderEnabled() &&
        o("WAWebMessagingGatingUtils").isMessageDropPlaceholderEnabled()
      );
    }
    async function f(e) {
      var t,
        n = (t = e.author) != null ? t : e.id.participant;
      if (n == null) return null;
      var a = o("WAWebMsgGetters").getIsGroupStatus(e),
        i = a ? e.id.remote : await h(o("WAWebWidFactory").asUserWidOrThrow(n));
      return i == null
        ? null
        : new (r("WAWebMsgKey"))({
            fromMe: !1,
            id: "" + e.id.id + c,
            participant: a ? n : void 0,
            remote: i,
          });
    }
    function g(e, t, n) {
      var r;
      return {
        id: e,
        from: e.remote,
        to: t.to,
        author: e.participant,
        t: t.t,
        ack: o("WAWebAck").ACK.SENT,
        invis: !1,
        notifyName: (r = t.notifyName) != null ? r : "",
        viewMode: o("WAWebViewMode.flow").ViewModeType.VISIBLE,
        type: o("WAWebMsgType").MSG_TYPE.DEBUG_PLACEHOLDER,
        kind: o("WAWebMsgType").MsgKind.DebugPlaceholder,
        subtype: o("WAWebCommonMsgSubtypeTypes").MsgSubtype
          .StatusReportingTokenDrop,
        body: y(t, n),
      };
    }
    async function h(e) {
      var t = o("WAWebLidMigrationUtils").toUserLid(e);
      if (t == null) return null;
      var n = await o("WAWebMessageProcessUtils").selectChatForOneOnOneMessage({
        lid: t,
      });
      return !(await o("WAWebCheckChatExistsOrCreate").doesChatExist(
        n.chatId,
      )) &&
        (await o("WAWebCheckChatExistsOrCreate").checkChatExistsOrCreate({
          destinationChat: n,
          msgMeta: null,
          options: {},
          chatOriginType: "createChatOnNewMsg",
        }),
        !(await o("WAWebCheckChatExistsOrCreate").doesChatExist(n.chatId)))
        ? null
        : n.chatId;
    }
    function y(e, t) {
      var n,
        r,
        a,
        i = o("WAWebMsgGetters").getIsEdited(e)
          ? "status caption edit"
          : "status",
        l =
          (n =
            (r = Object.keys(
              o("WAWebWamEnumReportingTokenValidationFailureReason")
                .REPORTING_TOKEN_VALIDATION_FAILURE_REASON,
            ).find(function (e) {
              return (
                o("WAWebWamEnumReportingTokenValidationFailureReason")
                  .REPORTING_TOKEN_VALIDATION_FAILURE_REASON[e] === t
              );
            })) == null
              ? void 0
              : r.toLowerCase()) != null
            ? n
            : String(t),
        s = (a = e.reportingTokenInfo) == null ? void 0 : a.version;
      return (
        i +
        " " +
        e.id.id +
        " (" +
        l +
        ", reporting token " +
        (s != null ? "v" + s : "missing") +
        ")"
      );
    }
    ((l.removeDecryptionFailurePlaceholder = d),
      (l.maybeInsertStatusDropPlaceholder = p));
  },
  98,
);
