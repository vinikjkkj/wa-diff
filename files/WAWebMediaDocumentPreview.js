__d(
  "WAWebMediaDocumentPreview",
  [
    "fbt",
    "WAWebClickable.react",
    "WAWebDisplayType",
    "WAWebDocumentFileIcon",
    "WAWebDownloadChatThumbnailAction",
    "WAWebEmojiText.react",
    "WAWebFilenameManager",
    "WAWebFlex.react",
    "WAWebFlexItem.react",
    "WAWebFrontendMsgGetters",
    "WAWebL10N",
    "WAWebL10nFilesize",
    "WAWebMediaDataGetters",
    "WAWebMediaDocumentUtils",
    "WAWebMediaMessageGetValidatedProperties",
    "WAWebMediaThumbnail.react",
    "WAWebMediaTimeLeftEta.react",
    "WAWebMessageDeeperContainer.react",
    "WAWebMessageMeta.react",
    "WAWebMessageUiUtils",
    "WAWebMimeTypes",
    "WAWebMsgCasts",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WDSIconIcVideocamFilled.react",
    "WDSPaddings.stylex",
    "cr:37290",
    "react",
    "useWAWebCanFetchChatThumbnail",
    "useWAWebDocumentMediaType",
    "useWAWebIsMsgTrusted",
    "useWAWebMediaDataValues",
    "useWAWebMsgValues",
    "useWAWebStableCallback",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react")),
      d = u,
      m = d.useEffect,
      p = d.useRef,
      _ = (e = n("cr:37290")) != null ? e : S,
      f = {
        paddingBlock13: {
          paddingTop: "x1d0ri9u",
          paddingBottom: "x1ug4tga",
          $$css: !0,
        },
        marginInline10: {
          marginInlineStart: "x1hm9lzh",
          marginInlineEnd: "x1sa5p1d",
          marginLeft: null,
          marginRight: null,
          $$css: !0,
        },
      },
      g = {
        textContainerPadding: { paddingInlineEnd: "xl3akx1", $$css: !0 },
        container: {
          boxSizing: "x9f619",
          display: "x78zum5",
          flexDirection: "xdt5ytf",
          alignItems: "x1qjc9v5",
          width: "xh8yej3",
          overflowX: "x6ikm8r",
          overflowY: "x10wlt62",
          color: "x1heor9g",
          textAlign: "x16tdsg8",
          borderStartStartRadius: "x1i282gy",
          borderStartEndRadius: "xx9ypkp",
          $$css: !0,
        },
        fixedTextHeight: { height: "xdiz9cm", $$css: !0 },
        text: {
          position: "x1n2onr6",
          top: "x1qiirwl",
          marginTop: "xdj266r",
          marginBottom: "xat24cr",
          marginInlineEnd: "x1sa5p1d",
          marginInlineStart: "x1hm9lzh",
          $$css: !0,
        },
        textRTL: { textAlign: "x1hr2gdg", $$css: !0 },
        deepContainerContent: {
          paddingTop: "x1d0ri9u",
          paddingInlineEnd: "xl3akx1",
          paddingBottom: "x1ug4tga",
          paddingInlineStart: "x11ahuha",
          position: "x1n2onr6",
          $$css: !0,
        },
        embeddedContent: {
          paddingTop: "x1tiyuxx",
          paddingInlineEnd: "xyri2b",
          paddingBottom: "x1nbhmlj",
          paddingInlineStart: "xdx6fka",
          marginBottom: "xz62fqu",
          position: "x1n2onr6",
          $$css: !0,
        },
        metaValue: {
          display: "x1rg5ohu",
          overflowX: "x6ikm8r",
          overflowY: "x10wlt62",
          textOverflow: "xlyipyv",
          whiteSpace: "xuxw1ft",
          ":last-child_display": "xwcf1sq",
          $$css: !0,
        },
        deepContainer: { cursor: "xmper1u", $$css: !0 },
        mediaThumbVideoIcon: {
          position: "x10l6tqk",
          bottom: "xy1j3rs",
          insetInlineStart: "xrr41r3",
          left: null,
          right: null,
          color: "x17t9dm2",
          $$css: !0,
        },
        slotCard: {
          borderStartStartRadius: "x6nvzda",
          borderStartEndRadius: "x4i4b9w",
          borderEndEndRadius: "xhl9efl",
          borderEndStartRadius: "xj65ea0",
          $$css: !0,
        },
        slotDeepContainer: {
          cursor: "xmper1u",
          borderStartStartRadius: "x1bczwif",
          borderStartEndRadius: "x17un8ov",
          borderEndEndRadius: "x1e7945m",
          borderEndStartRadius: "x11o6v7j",
          $$css: !0,
        },
        slotContent: {
          paddingTop: "x16ovd2e",
          paddingInlineEnd: "x1nzty39",
          paddingBottom: "x12xbjc7",
          paddingInlineStart: "x12w63v0",
          $$css: !0,
        },
        slotContentBelowCover: {
          paddingTop: "x889kno",
          paddingBottom: "x1a8lsjc",
          paddingInlineStart: "x12w63v0",
          paddingInlineEnd: "x1nzty39",
          paddingLeft: null,
          paddingRight: null,
          $$css: !0,
        },
        slotTextAfterIcon: { marginInlineStart: "x150mmf0", $$css: !0 },
        slotTextBesideThumbnail: {
          paddingTop: "x14j8dk5",
          paddingBottom: "xzq4f4z",
          paddingInlineStart: "x12w63v0",
          paddingInlineEnd: "x1nzty39",
          paddingLeft: null,
          paddingRight: null,
          $$css: !0,
        },
        slotTextColumnBesideThumbnail: {
          marginInlineStart: "x1lziwak",
          $$css: !0,
        },
      };
    function h() {
      return c.jsx("span", {
        className:
          "x1rg5ohu x6ikm8r x10wlt62 xlyipyv xuxw1ft xwcf1sq xdj266r x7g7pl8 xat24cr x1wbi8v6",
        children: "\u2022",
      });
    }
    h.displayName = h.name + " [from " + i.id + "]";
    function y(e) {
      var t = e.size;
      if (t == null || t <= 0) return null;
      var n = o("WAWebL10nFilesize").getL10nFilesize(t);
      return c.jsxs(c.Fragment, {
        children: [
          c.jsx("span", {
            className: "x1rg5ohu x6ikm8r x10wlt62 xlyipyv xuxw1ft xwcf1sq",
            title: n,
            children: n,
          }),
          c.jsx(h, {}),
        ],
      });
    }
    y.displayName = y.name + " [from " + i.id + "]";
    function C(e) {
      var t = e.count;
      if (t == null || t <= 0) return null;
      var n = s._(/*BTDS*/ "", [s._plural(t, "count")]);
      return c.jsxs(c.Fragment, {
        children: [
          c.jsx("span", {
            className: "x1rg5ohu x6ikm8r x10wlt62 xlyipyv xuxw1ft xwcf1sq",
            title: String(n),
            children: n,
          }),
          c.jsx(h, {}),
        ],
      });
    }
    C.displayName = C.name + " [from " + i.id + "]";
    function b(e) {
      var t = e.ext;
      if (t == null) return null;
      var n = t.toUpperCase();
      return c.jsxs(c.Fragment, {
        children: [
          c.jsx("span", {
            "data-meta-key": "type",
            "data-testid": "type",
            className: "x1rg5ohu x6ikm8r x10wlt62 xlyipyv xuxw1ft xwcf1sq",
            title: n,
            children: n,
          }),
          c.jsx(h, {}),
        ],
      });
    }
    b.displayName = b.name + " [from " + i.id + "]";
    function v(e) {
      var t,
        n,
        a = e.displayType,
        i = e.embedded,
        l = i === void 0 ? !1 : i,
        u = e.msgKey,
        d = e.ref,
        v = e.showMessageMeta,
        S = v === void 0 ? !1 : v,
        R = r("useWAWebIsMsgTrusted")(u),
        L = _(!1, !l),
        E = p(null),
        k = o("useWAWebMsgValues").useMsgValues(
          u,
          o("WAWebMsgCasts").castToDocumentOrInteractiveMsg,
          [
            o("WAWebMsgGetters").getAck,
            o("WAWebMsgGetters").getCaption,
            o("WAWebFrontendMsgGetters").getDir,
            o("WAWebMsgGetters").getIsFromTemplate,
            o("WAWebMsgGetters").getIsSentByMe,
            o("WAWebFrontendMsgGetters").getRtl,
            o("WAWebMsgGetters").getSubtype,
            o("WAWebMsgGetters").getType,
            o("WAWebMsgGetters").getIsDynamicReplyButtonsMsg,
            o("WAWebMsgGetters").getMimetype,
            o("WAWebFrontendMsgGetters").getSenderObj,
            o("WAWebFrontendMsgGetters").getMediaData,
            o("WAWebMsgGetters").getT,
          ],
        ),
        I = k[0],
        T = k[1],
        D = k[2],
        x = k[3],
        $ = k[4],
        P = k[5],
        N = k[6],
        M = k[7],
        w = k[8],
        A = k[9],
        F = k[10],
        O = k[11],
        B = k[12],
        W = o("useWAWebMediaDataValues").useMediaDataValues(O, [
          o("WAWebMediaDataGetters").getMediaStage,
          o("WAWebMediaDataGetters").getFilename,
          o("WAWebMediaDataGetters").getPageCount,
          o("WAWebMediaDataGetters").getSize,
          o("WAWebMediaDataGetters").getMimetype,
          o("WAWebMediaDataGetters").getPreview,
          o("WAWebMediaDataGetters").getFullPreviewData,
          o("WAWebMediaDataGetters").getLoadedSize,
          o("WAWebMediaDataGetters").getFilehash,
        ]),
        q = W[0],
        U = W[1],
        V = W[2],
        H = W[3],
        G = W[4],
        z = W[5],
        j = W[6],
        K = W[7],
        Q = W[8],
        X =
          M === o("WAWebMsgType").MSG_TYPE.DOCUMENT
            ? o("WAWebFilenameManager").getDefaultName({
                t: B,
                type: M,
                mimetype: A,
                filename: U,
                caption: T,
                vcardList: null,
                isVcardOverMmsDocument: !1,
              })
            : U,
        Y = r("useWAWebDocumentMediaType")({ mimetype: G, filename: X }),
        J =
          Y.mime != null &&
          o("WAWebMediaMessageGetValidatedProperties").isMediaMimeType(Y.mime),
        Z =
          Y.mime != null &&
          (J || o("WAWebMimeTypes").previewType(Y.mime) != null),
        ee = !!((x || w) && T),
        te = ee
          ? null
          : c.jsxs("div", {
              className:
                "xx3o462 x1ncwhqj xyqdw3p xyri2b xg8j3zb x1c1uobl x152skdk x1bvqhpb xt1z7ec x1yp9nv9 x186kree x1y04bub x1duis28",
              children: [
                o("WAWebMessageUiUtils").ETA_SUPPORTED_STATES.has(q)
                  ? c.jsx(r("WAWebMediaTimeLeftEta.react"), {
                      size: H,
                      loadedSize: K,
                      sampling: 3,
                      xstyle: g.metaValue,
                      children: c.jsx(h, {}),
                    })
                  : c.jsxs(c.Fragment, {
                      children: [
                        c.jsx(C, { count: Z ? V : null }),
                        c.jsx(b, { ext: Y.ext }),
                      ],
                    }),
                c.jsx(y, { size: H }),
              ],
            }),
        ne = r("useWAWebStableCallback")(function () {
          var e;
          if (!(!Z || j)) {
            var t =
              (e = o("WAWebMsgCollection").MsgCollection.get(u)) == null
                ? void 0
                : e.safe();
            if (
              !(
                t == null ||
                (t.type !== o("WAWebMsgType").MSG_TYPE.DOCUMENT &&
                  t.type !== o("WAWebMsgType").MSG_TYPE.INTERACTIVE)
              )
            ) {
              var n = o("WAWebFrontendMsgGetters").getChat(t.unsafe());
              o("WAWebDownloadChatThumbnailAction").downloadChatThumbnail({
                msg: t,
                isPreload: !1,
                chat: n,
              });
            }
          }
        }),
        re = r("useWAWebCanFetchChatThumbnail")(u);
      m(
        function () {
          re && ne();
        },
        [ne, re],
      );
      var oe = "xiy17q3 x1tbiz1a x1gnnpzl x23j0i4",
        ae = X || s._(/*BTDS*/ ""),
        ie = o("WAWebMediaDocumentUtils").useMediaAction(u, {
          getZoomNode: function () {
            return E.current;
          },
        }),
        le = ie[0],
        se = ie[1],
        ue = babelHelpers.extends({}, le);
      a === o("WAWebDisplayType").DISPLAY_TYPE.EDITING && (ue.onClick = null);
      var ce = Z && (z != null ? z : j) != null,
        de = c.jsx("div", {
          className:
            "x6ikm8r x10wlt62 xlyipyv x1yn0g08 x104kibb x1h7i4cw x1ua5tub",
          children: c.jsx(o("WAWebEmojiText.react").EmojiText, {
            text: ae,
            dirMismatch: P !== r("WAWebL10N").isRTL(),
            direction: "auto",
            breakWord: !0,
          }),
        }),
        me = J && R && ce,
        pe = R && Z && !me,
        _e =
          S &&
          c.jsx("div", {
            className: "x10l6tqk xxx7yvo xbfrwjf",
            children: c.jsx(o("WAWebMessageMeta.react").Meta, { msgKey: u }),
          }),
        fe = c.jsxs(o("WAWebFlex.react").FlexRow, {
          xstyle: [
            l ? g.embeddedContent : g.deepContainerContent,
            o("WDSPaddings.stylex").wdsPaddings.padding0,
          ],
          children: [
            c.jsx(r("WAWebFlexItem.react"), {
              shrink: 0,
              grow: 0,
              children: c.jsxs("div", {
                className: "x1n2onr6",
                children: [
                  c.jsx(r("WAWebMediaThumbnail.react"), {
                    msgKey: u,
                    containerClassName: "xcbkimw x1n2onr6 xjzcg3w",
                    childClassName:
                      "x1agz8ms xiy17q3 x18d0r48 x5yr21d x10l6tqk xh8yej3",
                  }),
                  A != null &&
                    A !== "" &&
                    o(
                      "WAWebMediaMessageGetValidatedProperties",
                    ).isVideoMimeType(A) &&
                    c.jsx(r("WDSIconIcVideocamFilled.react"), {
                      xstyle: g.mediaThumbVideoIcon,
                      height: 14,
                      width: 14,
                      testid: "msg-video",
                    }),
                ],
              }),
            }),
            c.jsxs(o("WAWebFlex.react").FlexRow, {
              align: "start",
              xstyle: L
                ? g.slotTextBesideThumbnail
                : [g.textContainerPadding, f.paddingBlock13],
              grow: 1,
              children: [
                c.jsxs(o("WAWebFlex.react").FlexColumn, {
                  grow: 1,
                  justify: "center",
                  xstyle: [
                    g.text,
                    r("WAWebL10N").isRTL() && g.textRTL,
                    f.marginInline10,
                    g.fixedTextHeight,
                    L && g.slotTextColumnBesideThumbnail,
                  ],
                  children: [
                    c.jsx(r("WAWebFlexItem.react"), { children: de }),
                    c.jsx(r("WAWebFlexItem.react"), { children: te }),
                  ],
                }),
                c.jsx(r("WAWebFlexItem.react"), {
                  grow: 0,
                  shrink: 0,
                  children: se,
                }),
              ],
            }),
          ],
        }),
        ge = c.jsxs(o("WAWebFlex.react").FlexRow, {
          xstyle: [
            l ? g.embeddedContent : g.deepContainerContent,
            L && (pe ? g.slotContentBelowCover : g.slotContent),
          ],
          align: "start",
          children: [
            c.jsx(r("WAWebFlexItem.react"), {
              shrink: 0,
              children: c.jsx("div", {
                className: oe,
                children: c.jsx(r("WAWebDocumentFileIcon"), {
                  width: 26,
                  mimeType: (t = Y.mime) != null ? t : "",
                  ext: (n = Y.ext) != null ? n : "",
                }),
              }),
            }),
            c.jsxs(r("WAWebFlexItem.react"), {
              xstyle: [
                g.text,
                r("WAWebL10N").isRTL() && g.textRTL,
                L && g.slotTextAfterIcon,
              ],
              grow: 1,
              children: [de, te],
            }),
            c.jsx(r("WAWebFlexItem.react"), {
              grow: 0,
              shrink: 0,
              children: se,
            }),
            _e,
          ],
        }),
        he = me ? fe : ge;
      return c.jsxs(
        o("WAWebClickable.react").Clickable,
        babelHelpers.extends(
          {
            ref: d,
            xstyle: [g.container, L && g.slotCard],
            dataTestId: "document-thumb",
          },
          ue,
          {
            children: [
              pe
                ? c.jsx(r("WAWebMediaThumbnail.react"), {
                    msgKey: u,
                    containerClassName: "xpyat2d x1n2onr6 xh8yej3",
                    childClassName:
                      "x1agz8ms xiy17q3 x18d0r48 x5yr21d x10l6tqk xh8yej3",
                    thumbnailRef: E,
                  })
                : null,
              l
                ? he
                : c.jsx(r("WAWebMessageDeeperContainer.react"), {
                    xstyle: L ? g.slotDeepContainer : g.deepContainer,
                    outgoingMsg: $,
                    position: ce ? "bottom" : void 0,
                    testid: "document-thumb-details",
                    children: he,
                  }),
            ],
          },
        ),
      );
    }
    v.displayName = v.name + " [from " + i.id + "]";
    function S(e, t) {
      return e;
    }
    l.default = v;
  },
  226,
);
