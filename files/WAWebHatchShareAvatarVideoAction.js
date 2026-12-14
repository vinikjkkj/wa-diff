__d(
  "WAWebHatchShareAvatarVideoAction",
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
      d,
      m = d || (d = o("react"));
    function p(e) {
      if (e == null) {
        f();
        return;
      }
      o("WAWebModalManager").ModalManager.openSupportModal(
        m.jsx(o("WAWebSelectModal.react").SelectModal, {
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
              _(e, t));
          },
          singleSelectionFooterType: o("WAWebSelectModalFooter.react")
            .FooterType.SEND,
          testid: "hatch-avatar-share-picker",
          title: s._(/*BTDS*/ ""),
        }),
        { transition: "modal-flow" },
      );
    }
    async function _(e, t) {
      var n = await Promise.all(
        t.map(function (n) {
          return g(e, n, t.length > 1);
        }),
      );
      n.includes(!1) && f();
    }
    function f() {
      o("WAWebToastManager").ToastManager.open(
        m.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
      );
    }
    async function g(t, n, a) {
      try {
        var i = o("WAWebPrepRawMedia").prepRawMedia(
            await r("WAWebMediaOpaqueData").createFromData(t, t.type),
            {},
          ),
          l = await i.waitForPrep();
        if (l.type !== o("WAWebMsgType").MSG_TYPE.VIDEO)
          return (
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[hatch-avatar-share] prepared as ",
                    "",
                  ])),
                String(l.type),
              )
              .sendLogs("hatch-avatar-share-not-video"),
            !1
          );
        var s = await i.sendToChat({ chat: n, options: { multicast: a } });
        if (
          s.messageSendResult === o("WAWebSendMsgResultAction").SendMsgResult.OK
        )
          return !0;
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[hatch-avatar-share] send failed: ",
                "",
              ])),
            s.messageSendResult,
          )
          .sendLogs("hatch-avatar-share-send-failed");
      } catch (e) {
        o("WALogger")
          .WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[hatch-avatar-share] send failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("hatch-avatar-share-send-failed");
      }
      return !1;
    }
    l.shareHatchAvatarVideo = p;
  },
  226,
);
