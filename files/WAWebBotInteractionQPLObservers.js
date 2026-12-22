__d(
  "WAWebBotInteractionQPLObservers",
  [
    "WALogger",
    "WAWebBotInteractionQPLEvents",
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
          o("WAWebBotInteractionQPLEvents").markBotInteractionUploadStart,
        ),
        e.MediaUploadEvents.on(
          "upload_end",
          o("WAWebBotInteractionQPLEvents").markBotInteractionUploadEnd,
        ),
        e.MediaUploadEvents.on("upload_failed", c),
        e.MediaUploadEvents.on("upload_cancelled", d),
        e.MediaUploadEvents.on("post_upload_failed", m),
        (t = o("WAWebSendMsgEvents")).SendMsgEvents.on("send_start", p),
        t.SendMsgEvents.on("send_dispatch", _),
        t.SendMsgEvents.on("send_ack", f),
        t.SendMsgEvents.on("send_failed", g),
        o("WAWebMsgCollection").MsgCollection.on("add", y),
        o("WAWebMessageEditEvents").MessageEditEvents.on("edit_applied", C),
        document.addEventListener("visibilitychange", b),
        function () {
          var e, t;
          ((e = o("WAWebMediaUploadEvents")).MediaUploadEvents.off(
            "upload_start",
            o("WAWebBotInteractionQPLEvents").markBotInteractionUploadStart,
          ),
            e.MediaUploadEvents.off(
              "upload_end",
              o("WAWebBotInteractionQPLEvents").markBotInteractionUploadEnd,
            ),
            e.MediaUploadEvents.off("upload_failed", c),
            e.MediaUploadEvents.off("upload_cancelled", d),
            e.MediaUploadEvents.off("post_upload_failed", m),
            (t = o("WAWebSendMsgEvents")).SendMsgEvents.off("send_start", p),
            t.SendMsgEvents.off("send_dispatch", _),
            t.SendMsgEvents.off("send_ack", f),
            t.SendMsgEvents.off("send_failed", g),
            o("WAWebMsgCollection").MsgCollection.off("add", y),
            o("WAWebMessageEditEvents").MessageEditEvents.off(
              "edit_applied",
              C,
            ),
            document.removeEventListener("visibilitychange", b));
        }
      );
    }
    function c(e, t) {
      o("WAWebBotInteractionQPLEvents").failBotInteractionUpload(e, s[t]);
    }
    function d(e) {
      o("WAWebBotInteractionQPLEvents").cancelBotInteractionUpload(
        e,
        "media_upload_cancelled",
      );
    }
    function m(e) {
      o("WAWebBotInteractionQPLEvents").failBotInteractionRequest(
        e,
        "media_post_upload_failed",
      );
    }
    function p(e) {
      (h(function () {
        return o("WAWebBotInteractionQPLEvents").maybeStartBotInteractionQpl(
          e.unsafe(),
        );
      }),
        h(function () {
          return o("WAWebHatchInteractionQPLEvents").markHatchInteractionSend(
            e.unsafe(),
          );
        }));
    }
    function _(e) {
      h(function () {
        return o("WAWebBotInteractionQPLEvents").markBotInteractionRequestSent(
          e.unsafe(),
        );
      });
    }
    function f(e, t) {
      var n = t.isAccepted;
      (h(function () {
        return o("WAWebBotInteractionQPLEvents").markBotInteractionRequestAck(
          e.unsafe(),
          { isAccepted: n },
        );
      }),
        h(function () {
          return o(
            "WAWebHatchInteractionQPLEvents",
          ).markHatchInteractionSendAck(e.unsafe(), { isAccepted: n });
        }));
    }
    function g(e, t) {
      (h(function () {
        return o("WAWebBotInteractionQPLEvents").failBotInteractionRequest(
          e.unsafe(),
          t,
        );
      }),
        h(function () {
          return o("WAWebHatchInteractionQPLEvents").failHatchInteractionSend(
            e.unsafe(),
          );
        }));
    }
    function h(t) {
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
    function y(e) {
      (h(function () {
        e.recvFresh === !0 &&
          o("WAWebHatchInteractionQPLEvents").recordHatchInteractionReply(
            e.unsafe(),
            { clientReceivedTsMillis: e.clientReceivedTsMillis },
          );
      }),
        h(function () {
          if (!(e.recvFresh !== !0 || e.botResponseTargetId == null)) {
            var t = e.clientReceivedTsMillis;
            v(e)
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
    function C(e) {
      var t = e.messageEdit,
        n = t.clientReceivedTsMillis,
        r = t.editedMsgData,
        a = t.parentMsg,
        i = e.msg;
      (h(function () {
        var e, t;
        return o("WAWebHatchInteractionQPLEvents").recordHatchInteractionReply(
          (e = i == null ? void 0 : i.unsafe()) != null ? e : a,
          {
            botEditType: (t = r.botEditType) != null ? t : null,
            clientReceivedTsMillis: n,
          },
        );
      }),
        h(function () {
          i != null && v(i)
            ? o("WAWebBotInteractionQPLEvents").recordBotInteractionResponse(
                i.unsafe(),
                { clientReceivedTsMillis: n },
              )
            : o(
                "WAWebBotInteractionQPLEvents",
              ).recordUnrenderedBotInteractionResponse(a, {
                clientReceivedTsMillis: n,
                content: r,
              });
        }));
    }
    function b() {
      document.visibilityState === "hidden" &&
        (h(
          o("WAWebBotInteractionQPLEvents")
            .cancelOpenBotInteractionsForHiddenPage,
        ),
        h(
          o("WAWebHatchInteractionQPLEvents")
            .cancelHatchInteractionsForHiddenPage,
        ));
    }
    function v(e) {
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
