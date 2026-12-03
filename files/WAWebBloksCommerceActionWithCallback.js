__d(
  "WAWebBloksCommerceActionWithCallback",
  [
    "WALogger",
    "WAWebBloksA2uiOpenLocationAction",
    "WAWebBloksA2uiReplyMessageUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = "success",
      m = "error",
      p = new Map([
        ["a2ui_reply_action", g],
        ["a2ui_open_location", h],
      ]);
    function _(e, t, n, r) {
      e.executeCatch(r, [f(t, n), {}]);
    }
    function f(t, n) {
      var r = p.get(t);
      return r == null
        ? (o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "WAWebBloksCommerceActionWithCallback: unhandled action",
              ])),
          ),
          m)
        : r(n);
    }
    function g(e) {
      var t = o("WAWebBloksA2uiReplyMessageUtils").resolveA2uiReply(e);
      return (
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "A2uiReplyAction: resolved to ",
              "",
            ])),
          t.kind,
        ),
        t.kind === "error"
          ? (o("WALogger").WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "A2uiReplyAction: missing context (chatJid/body). Not processing.",
                ])),
            ),
            m)
          : (o("WAWebBloksA2uiReplyMessageUtils")
              .sendA2uiReplyMessage({
                body: t.body,
                chatJid: t.chatJid,
                messageRowId: t.messageRowId,
                paramsJson: t.paramsJson,
              })
              .catch(function (e) {
                o("WALogger")
                  .ERROR(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "A2uiReplyAction: failed to send reply",
                      ])),
                  )
                  .sendLogs("a2ui-reply-action-send-failed");
              }),
            d)
      );
    }
    function h(e) {
      return r("WAWebBloksA2uiOpenLocationAction")(e) ? d : m;
    }
    l.default = _;
  },
  98,
);
