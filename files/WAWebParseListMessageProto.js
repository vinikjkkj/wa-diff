__d(
  "WAWebParseListMessageProto",
  [
    "WAWebInlineThumbnailValidation",
    "WAWebMsgType",
    "WAWebProtobufsE2E.pb",
    "sumBy",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.baseMessage,
        n = e.messageProtobuf,
        a = n.listMessage;
      if (a != null) {
        var i,
          l = a.listType;
        if (
          l ===
            o("WAWebProtobufsE2E.pb").Message$ListMessage$ListType
              .SINGLE_SELECT ||
          l ===
            o("WAWebProtobufsE2E.pb").Message$ListMessage$ListType.PRODUCT_LIST
        ) {
          var u = t.businessOwnerJid,
            c = t.productListItemCount;
          if (
            a.listType ===
            o("WAWebProtobufsE2E.pb").Message$ListMessage$ListType.PRODUCT_LIST
          ) {
            var d;
            ((u =
              (d = a.productListInfo) == null ? void 0 : d.businessOwnerJid),
              (c =
                a.productListInfo != null
                  ? r("sumBy")(a.productListInfo.productSections, function (e) {
                      return e.products.length;
                    })
                  : void 0));
          }
          i = babelHelpers.extends({}, t, {
            businessOwnerJid: u,
            productListItemCount: c,
            type: o("WAWebMsgType").MSG_TYPE.LIST,
            kind: o("WAWebMsgType").MsgKind.List,
            list: s(a),
            footer: a.footerText,
          });
        } else
          i = babelHelpers.extends({}, t, {
            type: o("WAWebMsgType").MSG_TYPE.UNKNOWN,
            kind: o("WAWebMsgType").MsgKind.Unknown,
          });
        return { msgData: i, contextInfo: a.contextInfo };
      }
    }
    function s(e) {
      var t = e.productListInfo,
        n = t == null ? void 0 : t.headerImage,
        r = n == null ? void 0 : n.jpegThumbnail;
      return t == null ||
        n == null ||
        r == null ||
        o("WAWebInlineThumbnailValidation").screenInlineThumbnail(r) != null
        ? e
        : babelHelpers.extends({}, e, {
            productListInfo: babelHelpers.extends({}, t, {
              headerImage: babelHelpers.extends({}, n, {
                jpegThumbnail: void 0,
              }),
            }),
          });
    }
    l.default = e;
  },
  98,
);
