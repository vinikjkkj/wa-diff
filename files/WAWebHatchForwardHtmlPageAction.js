__d(
  "WAWebHatchForwardHtmlPageAction",
  [
    "fbt",
    "WALogger",
    "WAWebMediaOpaqueData",
    "WAWebModalManager",
    "WAWebMsgType",
    "WAWebPrepRawMedia",
    "WAWebSelectModal.react",
    "WAWebSelectModalFooter.react",
    "WAWebSendMsgResultAction",
    "WAWebServerPropConstants",
    "WAWebToast.react",
    "WAWebToastManager",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d = c || (c = o("react")),
      m = "text/html",
      p = /\.html?$/i,
      _ = 1;
    function f(e) {
      o("WAWebModalManager").ModalManager.openSupportModal(
        d.jsx(o("WAWebSelectModal.react").SelectModal, {
          excludeAcp2RestrictedChats: !0,
          listType: o("WAWebSelectModal.react").ListType.ChatSelectModal,
          maxItems: o("WAWebServerPropConstants").MULTICAST_LIMIT_GLOBAL,
          multipleSelectionFooterType: o("WAWebSelectModalFooter.react")
            .FooterType.SEND,
          networks: "all",
          onCancel: function () {
            return o("WAWebModalManager").ModalManager.closeSupportOrModal();
          },
          onConfirm: function (n) {
            var t = n.selectedItems;
            (o("WAWebModalManager").ModalManager.closeSupportOrModal(),
              h(g(e), t));
          },
          singleSelectionFooterType: o("WAWebSelectModalFooter.react")
            .FooterType.SEND,
          testid: "hatch-html-forward-picker",
          title: s._(/*BTDS*/ ""),
        }),
        { transition: "modal-flow" },
      );
    }
    function g(e) {
      return p.test(e.name) ? e : new File([e], e.name + ".html", { type: m });
    }
    async function h(e, t) {
      var n = await Promise.all(
        t.map(function (n) {
          return y(e, n, t.length > 1);
        }),
      );
      n.includes(!1) &&
        o("WAWebToastManager").ToastManager.open(
          d.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
        );
    }
    async function y(t, n, a) {
      try {
        var i = o("WAWebPrepRawMedia").prepRawMedia(
            await r("WAWebMediaOpaqueData").createFromData(t, m),
            { asDocument: !0, filename: t.name },
          ),
          l = await i.sendToChat({
            chat: n,
            options: {
              forwardedFromWeb: !0,
              forwardingScore: _,
              isForwarded: !0,
              multicast: a,
              type: o("WAWebMsgType").MSG_TYPE.DOCUMENT,
            },
          });
        if (
          l.messageSendResult === o("WAWebSendMsgResultAction").SendMsgResult.OK
        )
          return !0;
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[hatch-html-forward] send failed: ",
                "",
              ])),
            l.messageSendResult,
          )
          .sendLogs("hatch-html-forward-send-failed");
      } catch (e) {
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[hatch-html-forward] send failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("hatch-html-forward-send-failed");
      }
      return !1;
    }
    l.forwardHatchHtmlPage = f;
  },
  226,
);
