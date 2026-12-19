__d(
  "WAWebMessageBizContentPlaceholder",
  [
    "WAWebBizContentPlaceholderMsgData.flow",
    "WAWebBizContentPlaceholderTreatment",
    "WAWebExternalLink.react",
    "WAWebFbtCommon",
    "WAWebFormatMsgText",
    "WAWebMessagePlaceholder.react",
    "WAWebMessageTextBubble.react",
    "WAWebUnsupportedMessage",
    "WDSIconIcKey.react",
    "WDSTextualLink.react",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u() {
      o("WAWebExternalLink.react").openExternalLink(
        "https://faq.whatsapp.com/372839278914311",
      );
    }
    var c = s.jsx(r("WDSTextualLink.react"), {
      testid: "biz-content-placeholder-learn-more",
      onClick: u,
      children: r("WAWebFbtCommon")("Learn more"),
    });
    function d(e) {
      var t = e.displayAuthor,
        n = e.msg,
        a = s.jsx(r("WAWebUnsupportedMessage"), {
          msg: n,
          displayAuthor: t,
          hideUpdateButton: !0,
        }),
        i = n.unsafe(),
        l = i.bizContentPlaceholderType,
        u = i.hsmTag;
      if (l == null) return a;
      if (
        l !==
        o("WAWebBizContentPlaceholderMsgData.flow").BizContentPlaceholderType
          .MASK_LINKED_DEVICES
      )
        return null;
      var d = !o(
        "WAWebBizContentPlaceholderTreatment",
      ).shouldShowUtilityPlaceholder(l, u);
      return s.jsx(r("WAWebMessageTextBubble.react"), {
        msgKey: n.id,
        displayAuthor: t,
        children: s.jsxs(r("WAWebMessagePlaceholder.react"), {
          Icon: d ? s.jsx(r("WDSIconIcKey.react"), {}) : null,
          msgKey: n.id,
          children: [
            r("WAWebFormatMsgText")({ msg: i }),
            d ? s.jsxs(s.Fragment, { children: [" ", c] }) : null,
          ],
        }),
      });
    }
    ((d.displayName = d.name + " [from " + i.id + "]"), (l.default = d));
  },
  98,
);
