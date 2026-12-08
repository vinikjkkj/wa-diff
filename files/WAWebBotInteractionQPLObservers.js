__d(
  "WAWebBotInteractionQPLObservers",
  [
    "WALogger",
    "WAWebBotInteractionQPLEvents",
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
            ));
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
      h(function () {
        return o("WAWebBotInteractionQPLEvents").maybeStartBotInteractionQpl(
          e.unsafe(),
        );
      });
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
      h(function () {
        return o("WAWebBotInteractionQPLEvents").markBotInteractionRequestAck(
          e.unsafe(),
          { isAccepted: n },
        );
      });
    }
    function g(e, t) {
      h(function () {
        return o("WAWebBotInteractionQPLEvents").failBotInteractionRequest(
          e.unsafe(),
          t,
        );
      });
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
      h(function () {
        e.recvFresh === !0 &&
          o("WAWebBotInteractionQPLEvents").recordBotInteractionResponse(
            e.unsafe(),
          );
      });
    }
    function C(e) {
      var t = e.messageEdit,
        n = t.editedMsgData,
        r = t.parentMsg,
        a = e.msg;
      h(function () {
        a != null
          ? o("WAWebBotInteractionQPLEvents").recordBotInteractionResponse(
              a.unsafe(),
            )
          : o(
              "WAWebBotInteractionQPLEvents",
            ).recordUnrenderedBotInteractionResponse(r, { content: n });
      });
    }
    l.startBotInteractionQplObservers = u;
  },
  98,
);
