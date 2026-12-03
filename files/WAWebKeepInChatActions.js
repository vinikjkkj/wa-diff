__d(
  "WAWebKeepInChatActions",
  [
    "$InternalEnum",
    "WACustomError",
    "WALogger",
    "WAWebChatGetters",
    "WAWebCmd",
    "WAWebEphemeralKeepInChatWamUtils",
    "WAWebFrontendMsgGetters",
    "WAWebKeepInChatMsgAction",
    "WAWebKeepInChatMsgUtils",
    "WAWebKeepInChatWarningCannotKeepSenderSuperpower",
    "WAWebKeepInChatWarningDialog.react",
    "WAWebKeepInChatWarningKeepExpiredModal",
    "WAWebKeepInChatWarningKeepOfflineModal",
    "WAWebKeepInChatWarningKicExitedModal",
    "WAWebKeepInChatWarningUnkeepExpiredModal",
    "WAWebKeepInChatWarningUnkeepLimitExpiredModal",
    "WAWebKeepInChatWarningUnkeepOwnMsgModal",
    "WAWebKicNux.react",
    "WAWebMsgGetters",
    "WAWebMsgModelPropUtils",
    "WAWebNetworkStatus",
    "WAWebProtobufsE2E.pb",
    "WAWebWamEnumKicErrorCodeType",
    "WAWebWamEnumTriggerType",
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = d || (d = o("react")),
      p = n("$InternalEnum")({
        EXPIRED: "msg_is_expired",
        CANCELLED: "user_cancelled_operation",
        EMPTY: "no_applicable_messages",
        EXITED_SENDER: "exited_sender",
        EXITED_ME_USER: "exited_me_user",
        SENDER_SUPERPOWER: "sender_superpower",
      }),
      _ = (function (e) {
        function t(t) {
          var n;
          return (
            (n = e.call(this, t) || this),
            (n.name = "KeepProcessError"),
            (n.reason = t),
            n
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WACustomError").CustomError);
    function f(e, t, n) {
      return y([e], t, n);
    }
    function g(e, t, n) {
      return b([e], t, n);
    }
    async function h(t, n, a) {
      var i = t.find(function (e) {
        return (
          o("WAWebChatGetters").getIsGroup(
            o("WAWebFrontendMsgGetters").getChat(e),
          ) && !o("WAWebMsgModelPropUtils").iAmGroupParticipant(e)
        );
      });
      if (i != null)
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[KIC] User exited group before keeping message",
                ])),
            )
            .sendLogs("user-exited-keep"),
          Promise.reject(new _(p.EXITED_ME_USER))
        );
      var l = await v(t);
      if (l != null)
        return (
          o("WAWebKeepInChatWarningDialog.react").openKeepInChatWarningDialog(
            function (e) {
              return m.jsx(
                o("WAWebKeepInChatWarningKicExitedModal")
                  .WarningKICSenderExitedModal,
                { action: "keep", dialog: e, message: l },
              );
            },
            { openAsSupport: a, viewName: "kic-exited-warning" },
          ),
          Promise.reject(new _(p.EXITED_SENDER))
        );
      var s = t.find(function (e) {
        return o("WAWebKeepInChatMsgUtils").isExpired(e);
      });
      if (s)
        return (
          o("WAWebKeepInChatWarningDialog.react").openKeepInChatWarningDialog(
            function (e) {
              return m.jsx(r("WAWebKeepInChatWarningKeepExpiredModal"), {
                dialog: e,
                expiredMessage: s,
              });
            },
            { openAsSupport: a, viewName: "kic-keep-expired" },
          ),
          Promise.reject(new _(p.EXPIRED))
        );
      var u = t.map(function (e) {
          return o("WAWebKeepInChatMsgUtils").keepIsLockedForMeSenderSuperpower(
            e,
          );
        }),
        c = u.some(function (e) {
          return e;
        });
      if (c) {
        var d = u.findIndex(function (e) {
          return e;
        });
        return (
          o("WAWebKeepInChatWarningDialog.react").openKeepInChatWarningDialog(
            function (e) {
              return m.jsx(
                r("WAWebKeepInChatWarningCannotKeepSenderSuperpower"),
                { dialog: e, message: t[d] },
              );
            },
            { openAsSupport: a, viewName: "kic-cannot-keep-sender" },
          ),
          Promise.reject(new _(p.SENDER_SUPERPOWER))
        );
      }
      await Promise.all(
        t.map(function (e) {
          return o("WAWebKeepInChatMsgAction").keepMessage(e, n);
        }),
      );
    }
    async function y(e, t, n) {
      var a = o("WAWebFrontendMsgGetters").getChat(e[0]);
      if (
        (o("WAWebKicNux.react").shouldShowKicNux(a) &&
          (await o("WAWebKicNux.react").openKicNuxAndWaitForClose(
            a,
            o("WAWebWamEnumTriggerType").TRIGGER_TYPE.KEEP_MESSAGE_FIRST_TIME,
            n,
          )),
        !r("WAWebNetworkStatus").online)
      ) {
        (S(e[0], o("WAWebProtobufsE2E.pb").KeepType.KEEP_FOR_ALL),
          o("WAWebKeepInChatWarningDialog.react").openKeepInChatWarningDialog(
            function (e) {
              return m.jsx(
                o("WAWebKeepInChatWarningKeepOfflineModal")
                  .WarningKeepOfflineModal,
                { dialog: e },
              );
            },
            { openAsSupport: n, viewName: "kic-keep-offline" },
          ));
        return;
      }
      var i = e.filter(function (e) {
        return (
          !o("WAWebMsgGetters").getIsKept(e) &&
          o("WAWebKeepInChatMsgUtils").canShowKeepOption(e)
        );
      });
      if (!i.length) throw new _(p.EMPTY);
      await h(i, t, n);
    }
    async function C(e, t, n) {
      await Promise.all(
        e.map(function (e) {
          return o("WAWebKeepInChatMsgAction").undoKeepMessage(e, t, n);
        }),
      );
    }
    async function b(e, t, n) {
      var a = o("WAWebFrontendMsgGetters").getChat(e[0]);
      if (
        (o("WAWebKicNux.react").shouldShowKicNux(a) &&
          (await o("WAWebKicNux.react").openKicNuxAndWaitForClose(
            a,
            o("WAWebWamEnumTriggerType").TRIGGER_TYPE.KEEP_MESSAGE_FIRST_TIME,
            n,
          )),
        !r("WAWebNetworkStatus").online)
      ) {
        (S(e[0], o("WAWebProtobufsE2E.pb").KeepType.UNDO_KEEP_FOR_ALL),
          o("WAWebKeepInChatWarningDialog.react").openKeepInChatWarningDialog(
            function (e) {
              return m.jsx(
                o("WAWebKeepInChatWarningKeepOfflineModal")
                  .WarningKeepOfflineModal,
                { dialog: e },
              );
            },
            { openAsSupport: n, viewName: "kic-keep-offline" },
          ));
        return;
      }
      var i = e.find(function (e) {
          return o("WAWebKeepInChatMsgUtils").isExpired(e);
        }),
        l = e.some(function (e) {
          return o("WAWebMsgGetters").getIsSentByMe(e);
        }),
        d = e.some(function (e) {
          return o("WAWebKeepInChatMsgUtils").isPastUnkeepExpirationLimit(e);
        }),
        f = e.find(function (e) {
          return (
            o("WAWebChatGetters").getIsGroup(
              o("WAWebFrontendMsgGetters").getChat(e),
            ) && !o("WAWebMsgModelPropUtils").iAmGroupParticipant(e)
          );
        }),
        g = await v(e);
      return new Promise(function (a, h) {
        var y = function () {
            a(C(e, { deleteExpired: !0 }, t));
          },
          b = function () {
            var t = e[0];
            if (!t) {
              o("WALogger")
                .ERROR(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "Attempting to DFM an empty array of messages",
                    ])),
                )
                .sendLogs("unkeep-DFM-empty-array");
              return;
            }
            var n = e.every(function (e) {
              return (
                o("WAWebFrontendMsgGetters").getChat(e) ===
                o("WAWebFrontendMsgGetters").getChat(t)
              );
            });
            if (!n) {
              o("WALogger")
                .ERROR(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "Attempting to DFM an array of messages with mismatched chats",
                    ])),
                )
                .sendLogs("unkeep-DFM-chat-mismatch");
              return;
            }
            o("WAWebCmd").Cmd.sendDeleteMsgs(
              o("WAWebFrontendMsgGetters").getChat(t),
              { type: "message", list: e },
              !1,
              null,
              null,
            );
          };
        if (f != null) {
          (o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[KIC] User exited group before unkeeping message",
                ])),
            )
            .sendLogs("user-exited-unkeep"),
            h(new _(p.EXITED_ME_USER)));
          return;
        } else if (g != null) {
          var v = function () {
            return h(new _(p.EXITED_SENDER));
          };
          o("WAWebKeepInChatWarningDialog.react").openKeepInChatWarningDialog(
            function (e) {
              return m.jsx(
                o("WAWebKeepInChatWarningKicExitedModal")
                  .WarningKICSenderExitedModal,
                { action: "unkeep", dialog: e, onClose: v, message: g },
              );
            },
            { onDismiss: v, openAsSupport: n, viewName: "kic-exited-warning" },
          );
        } else if (i)
          if (d) {
            var S = function () {
              return h(new _(p.EXPIRED));
            };
            o("WAWebKeepInChatWarningDialog.react").openKeepInChatWarningDialog(
              function (e) {
                return m.jsx(
                  r("WAWebKeepInChatWarningUnkeepLimitExpiredModal"),
                  {
                    dialog: e,
                    onConfirm: S,
                    onDeleteForMe: function () {
                      (b(), S());
                    },
                    expiredMessage: i,
                  },
                );
              },
              {
                onDismiss: S,
                openAsSupport: n,
                viewName: "kic-unkeep-limit-expired",
              },
            );
          } else {
            var R = function () {
              return h(new _(p.CANCELLED));
            };
            o("WAWebKeepInChatWarningDialog.react").openKeepInChatWarningDialog(
              function (e) {
                return m.jsx(r("WAWebKeepInChatWarningUnkeepExpiredModal"), {
                  dialog: e,
                  onCancel: R,
                  onConfirm: y,
                  expiredMessage: i,
                });
              },
              {
                onDismiss: R,
                openAsSupport: n,
                viewName: "kic-unkeep-expired",
              },
            );
          }
        else if (l)
          o("WDSDialogBridge").openWDSDialog(
            m.jsx(r("WAWebKeepInChatWarningUnkeepOwnMsgModal"), {
              onConfirm: y,
              onCancel: function () {
                return h(new _(p.CANCELLED));
              },
            }),
          );
        else return y();
      });
    }
    async function v(e) {
      var t = await Promise.all(
        e.map(async function (e) {
          if (
            !o("WAWebChatGetters").getIsGroup(
              o("WAWebFrontendMsgGetters").getChat(e),
            )
          )
            return null;
          var t = await o("WAWebKeepInChatMsgUtils").senderIsGroupParticipant(
            e,
          );
          return t ? null : e;
        }),
      );
      return t.find(function (e) {
        return e != null;
      });
    }
    function S(e, t) {
      var n = o("WAWebEphemeralKeepInChatWamUtils").getBaseErrorLog(e, t);
      (n.set({
        kicErrorCode: o("WAWebWamEnumKicErrorCodeType").KIC_ERROR_CODE_TYPE
          .OFFLINE,
      }),
        n.commit());
    }
    ((l.KeepProcessErrorReason = p),
      (l.runKeepInChatUX = f),
      (l.runUndoKeepInChatUX = g),
      (l.runBulkKeepInChatUX = y),
      (l.runBulkUndoKeepInChatUX = b));
  },
  98,
);
