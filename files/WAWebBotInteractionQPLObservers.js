__d(
  "WAWebBotInteractionQPLObservers",
  [
    "WALogger",
    "WAWebBotInteractionQPLEvents",
    "WAWebBotRequestMetadataSources",
    "WAWebFrontendMsgGetters",
    "WAWebHatchInteractionQPLEvents",
    "WAWebMediaUploadEvents",
    "WAWebMessageEditEvents",
    "WAWebMsgCollection",
    "WAWebSendMsgEvents",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = { prep: "media_prep_failed", upload: "media_upload_failed" };
    function u() {
      var e, t;
      return (
        (e = o("WAWebMediaUploadEvents")).MediaUploadEvents.on(
          "upload_start",
          c,
        ),
        e.MediaUploadEvents.on(
          "upload_end",
          o("WAWebBotInteractionQPLEvents").markBotInteractionUploadEnd,
        ),
        e.MediaUploadEvents.on("upload_failed", d),
        e.MediaUploadEvents.on("upload_cancelled", m),
        e.MediaUploadEvents.on("post_upload_failed", p),
        (t = o("WAWebSendMsgEvents")).SendMsgEvents.on("send_start", _),
        t.SendMsgEvents.on("send_dispatch", f),
        t.SendMsgEvents.on("send_ack", g),
        t.SendMsgEvents.on("send_failed", h),
        o("WAWebMsgCollection").MsgCollection.on("add", b),
        o("WAWebMessageEditEvents").MessageEditEvents.on("edit_applied", v),
        document.addEventListener("visibilitychange", S),
        function () {
          var e, t;
          ((e = o("WAWebMediaUploadEvents")).MediaUploadEvents.off(
            "upload_start",
            c,
          ),
            e.MediaUploadEvents.off(
              "upload_end",
              o("WAWebBotInteractionQPLEvents").markBotInteractionUploadEnd,
            ),
            e.MediaUploadEvents.off("upload_failed", d),
            e.MediaUploadEvents.off("upload_cancelled", m),
            e.MediaUploadEvents.off("post_upload_failed", p),
            (t = o("WAWebSendMsgEvents")).SendMsgEvents.off("send_start", _),
            t.SendMsgEvents.off("send_dispatch", f),
            t.SendMsgEvents.off("send_ack", g),
            t.SendMsgEvents.off("send_failed", h),
            o("WAWebMsgCollection").MsgCollection.off("add", b),
            o("WAWebMessageEditEvents").MessageEditEvents.off(
              "edit_applied",
              v,
            ),
            document.removeEventListener("visibilitychange", S));
        }
      );
    }
    function c(e) {
      (C(function () {
        var t = o("WAWebMsgCollection").MsgCollection.get(e.id);
        t != null && y(t);
      }),
        o("WAWebBotInteractionQPLEvents").markBotInteractionUploadStart(e));
    }
    function d(e, t) {
      o("WAWebBotInteractionQPLEvents").failBotInteractionUpload(e, s[t]);
    }
    function m(e) {
      o("WAWebBotInteractionQPLEvents").cancelBotInteractionUpload(
        e,
        "media_upload_cancelled",
      );
    }
    function p(e) {
      o("WAWebBotInteractionQPLEvents").failBotInteractionRequest(
        e,
        "media_post_upload_failed",
      );
    }
    function _(e) {
      (C(function () {
        return y(e);
      }),
        C(function () {
          return o("WAWebBotInteractionQPLEvents").maybeStartBotInteractionQpl(
            e.unsafe(),
          );
        }),
        C(function () {
          return o("WAWebHatchInteractionQPLEvents").markHatchInteractionSend(
            e.unsafe(),
          );
        }));
    }
    function f(e) {
      C(function () {
        return o("WAWebBotInteractionQPLEvents").markBotInteractionRequestSent(
          e.unsafe(),
        );
      });
    }
    function g(e, t) {
      (C(function () {
        return o("WAWebBotInteractionQPLEvents").markBotInteractionRequestAck(
          e.unsafe(),
          t,
        );
      }),
        C(function () {
          return o(
            "WAWebHatchInteractionQPLEvents",
          ).markHatchInteractionSendAck(e.unsafe(), {
            isAccepted: t.isAccepted,
          });
        }));
    }
    function h(e, t) {
      (C(function () {
        return o("WAWebBotInteractionQPLEvents").failBotInteractionRequest(
          e.unsafe(),
          t,
        );
      }),
        C(function () {
          return o("WAWebHatchInteractionQPLEvents").failHatchInteractionSend(
            e.unsafe(),
          );
        }));
    }
    function y(e) {
      var t;
      o("WAWebBotRequestMetadataSources").recordBotRequestMetadataSources(e, {
        isManualRetry:
          ((t = e.wamMessageSendReporter) == null
            ? void 0
            : t.isManualRetry()) === !0,
      });
    }
    function C(t) {
      try {
        t();
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[bot-interaction-qpl] failed to observe a message event",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("bot-interaction-qpl-observe-failed", { sampling: 0.01 });
      }
    }
    function b(e) {
      (C(function () {
        e.recvFresh === !0 &&
          o("WAWebHatchInteractionQPLEvents").recordHatchInteractionReply(
            e.unsafe(),
            { clientReceivedTsMillis: e.clientReceivedTsMillis },
          );
      }),
        C(function () {
          if (!(e.recvFresh !== !0 || e.botResponseTargetId == null)) {
            var t = e.clientReceivedTsMillis;
            R(e)
              ? o("WAWebBotInteractionQPLEvents").recordBotInteractionResponse(
                  e.unsafe(),
                  { clientReceivedTsMillis: t },
                )
              : o(
                  "WAWebBotInteractionQPLEvents",
                ).recordUnrenderedBotInteractionResponse(e.unsafe(), {
                  clientReceivedTsMillis: t,
                });
          }
        }));
    }
    function v(e) {
      var t = e.applyBeganTsMillis,
        n = e.messageEdit,
        r = n.clientReceivedTsMillis,
        a = n.editedMsgData,
        i = n.editReadyTsMillis,
        l = n.parentMsg,
        s = e.modelUpdatedTsMillis,
        u = e.msg;
      (C(function () {
        var e, t;
        return o("WAWebHatchInteractionQPLEvents").recordHatchInteractionReply(
          (e = u == null ? void 0 : u.unsafe()) != null ? e : l,
          {
            botEditType: (t = a.botEditType) != null ? t : null,
            clientReceivedTsMillis: r,
          },
        );
      }),
        C(function () {
          u != null && R(u)
            ? o("WAWebBotInteractionQPLEvents").recordBotInteractionResponse(
                u.unsafe(),
                {
                  clientReceivedTsMillis: r,
                  editProcessingTsMillis: {
                    applyBeganTsMillis: t,
                    editReadyTsMillis: i,
                    modelUpdatedTsMillis: s,
                  },
                },
              )
            : o(
                "WAWebBotInteractionQPLEvents",
              ).recordUnrenderedBotInteractionResponse(l, {
                clientReceivedTsMillis: r,
                content: a,
              });
        }));
    }
    function S() {
      document.visibilityState === "hidden" &&
        (C(
          o("WAWebBotInteractionQPLEvents")
            .cancelOpenBotInteractionsForHiddenPage,
        ),
        C(
          o("WAWebHatchInteractionQPLEvents")
            .cancelHatchInteractionsForHiddenPage,
        ));
    }
    function R(e) {
      var t;
      return (
        ((t = o("WAWebFrontendMsgGetters").getMaybeChat(e)) == null
          ? void 0
          : t.active) === !0
      );
    }
    l.startBotInteractionQplObservers = u;
  },
  98,
);
