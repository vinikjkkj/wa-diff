__d(
  "WAWebPtvMessageComponent",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebAddOnBubbleRenderUtils",
    "WAWebAddOnBubbleType",
    "WAWebAddOnBubblesContainer.react",
    "WAWebClock",
    "WAWebCmd",
    "WAWebDisplayType",
    "WAWebDomElementIsTextField",
    "WAWebDownloadVideoThumbnail",
    "WAWebFlex.react",
    "WAWebFrontendMsgGetters",
    "WAWebMarkPlayedMsgAction",
    "WAWebMediaDataGetters",
    "WAWebMediaOpaqueData",
    "WAWebMediaTypes",
    "WAWebMessageAuthor.react",
    "WAWebMessageMeta.react",
    "WAWebMessagePosition",
    "WAWebMsgCasts",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebPttFindSequentialMsg",
    "WAWebPtvDownloadState.react",
    "WAWebSpinner.react",
    "WAWebStateUtils",
    "WAWebUnstyledButton.react",
    "WAWebVideo.react",
    "WDSIconIcVolumeOff.react",
    "WDSMargins.stylex",
    "WDSPaddings.stylex",
    "bx",
    "react",
    "stylex",
    "useWAWebAnimationFrames",
    "useWAWebDebouncedChanges",
    "useWAWebIntersection",
    "useWAWebListener",
    "useWAWebMediaDataValues",
    "useWAWebMsgDownloadMedia",
    "useWAWebMsgValues",
    "useWAWebSendViewCount",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = u || (u = o("react")),
      d = u,
      m = d.useCallback,
      p = d.useEffect,
      _ = d.useRef,
      f = d.useState,
      g = {
        paddingInlineStart9: { paddingInlineStart: "x7coems", $$css: !0 },
        paddingBottom3: { paddingBottom: "xg8j3zb", $$css: !0 },
      },
      h = 200,
      y = 4,
      C = h + y * 2,
      b = 320,
      v = b + y * 2,
      S = 300,
      R = S + y * 2,
      L = 10,
      E = 300,
      k = { objectFit: "cover" },
      I = function () {
        return k;
      },
      T = r("bx").getURL(r("bx")("10047")),
      D = {
        ptvOuterContainer: {
          transform: "x3oybdh",
          transitionDuration: "x1d8287x",
          transitionProperty: "x11xpdln",
          $$css: !0,
        },
        depressed: {
          transform: "x1jec706",
          transitionDuration: "x1pv9i8n",
          $$css: !0,
        },
        ptvContainer: {
          width: "x143tcsw",
          height: "x12bdpze",
          borderStartStartRadius: "xvs2etk",
          borderStartEndRadius: "xg3wpu6",
          borderEndEndRadius: "x1jwbhkm",
          borderEndStartRadius: "xgg4q86",
          overflowX: "x6ikm8r",
          overflowY: "x10wlt62",
          backgroundColor: "xjbqb8w",
          $$css: !0,
        },
        activePtvContainer: { width: "xi55695", height: "x1lgcfn3", $$css: !0 },
        activePtvContainerInMsgInfo: {
          width: "xdrqleo",
          height: "xb7tys7",
          $$css: !0,
        },
        videoContainer: {
          zIndex: "xhtitgo",
          width: "x1oysuqx",
          height: "x1m3v4wt",
          position: "x1n2onr6",
          borderStartStartRadius: "xvs2etk",
          borderStartEndRadius: "xg3wpu6",
          borderEndEndRadius: "x1jwbhkm",
          borderEndStartRadius: "xgg4q86",
          overflowX: "x6ikm8r",
          overflowY: "x10wlt62",
          $$css: !0,
        },
        activeVideoContainer: {
          width: "x1m258z3",
          height: "xu3xrit",
          $$css: !0,
        },
        activeVideoContainerInMsgInfo: {
          width: "xdzyupr",
          height: "x1vd4hg5",
          $$css: !0,
        },
        animateDimensions: {
          transitionProperty: "x1rn7vjc",
          transitionTimingFunction: "xb51amx",
          transitionDuration: "x1d8287x",
          $$css: !0,
        },
        video: {
          objectFit: "xl1xv1r",
          zIndex: "xhtitgo",
          position: "x10l6tqk",
          top: "x13vifvy",
          insetInlineStart: "x1o0tod",
          left: null,
          right: null,
          transitionProperty: "x1xkhett",
          transitionDuration: "x1g2r6go",
          transform: "x3oybdh",
          $$css: !0,
        },
        depressedVideo: { filter: "x1kp5ph", transform: "x1jec706", $$css: !0 },
        borderRadius: {
          borderStartStartRadius: "x1liijdw",
          borderStartEndRadius: "xu342n7",
          borderEndEndRadius: "xelbjmh",
          borderEndStartRadius: "x16pgt24",
          $$css: !0,
        },
        boxShadow: { boxShadow: "x1lpesih", $$css: !0 },
        authorIsMe: { backgroundColor: "x1g5lz36", $$css: !0 },
        authorIsNotMe: { backgroundColor: "x1ew7x2d", $$css: !0 },
        isFirst: { borderStartStartRadius: "x1bczwif", $$css: !0 },
        videoTimestamp: {
          position: "x10l6tqk",
          bottom: "x1wa3icf",
          width: "xh8yej3",
          color: "x1awj2ng",
          fontSize: "x1pg5gke",
          fontWeight: "x1xlr1w8",
          zIndex: "xhtitgo",
          $$css: !0,
        },
        muteIcon: {
          transitionProperty: "x1oc9h5i",
          transitionTimingFunction: "xz4gly6",
          transitionDuration: "x1d8287x",
          width: "x1fsd2vl",
          $$css: !0,
        },
        muteIconHidden: {
          opacity: "xg01cxk",
          visibility: "xlshs6z",
          width: "xnalus7",
          transform: "x11e568v",
          $$css: !0,
        },
        fitContent: { width: "xeq5yr9", $$css: !0 },
        quotedMsgContainer: {
          width: "xqyf9gi",
          borderStartStartRadius: "xlr9sxt",
          borderStartEndRadius: "xvvg52n",
          borderEndEndRadius: "xwd4zgb",
          borderEndStartRadius: "xq8v1ta",
          $$css: !0,
        },
        quotedMsgContainerSender: { backgroundColor: "x1g5lz36", $$css: !0 },
        quotedMsgContainerReceiver: { backgroundColor: "x1ew7x2d", $$css: !0 },
        groupHistoryMessage: { backgroundColor: "x1fast2d", $$css: !0 },
      };
    function x(e) {
      var t,
        n,
        a = e.displayAuthor,
        i = e.displayType,
        l = e.mediaData,
        u = e.msgKey,
        d = e.position,
        h = e.quotedMsg,
        y = o("WAWebABProps").getABPropConfigValue("ptv_max_duration_seconds"),
        C = _(null),
        b = f(0),
        v = b[0],
        S = b[1],
        R = f(!1),
        L = R[0],
        E = R[1],
        k = f(null),
        T = k[0],
        x = k[1],
        A = _(null),
        F = o("useWAWebMsgValues").useMsgValues(
          u,
          o("WAWebMsgCasts").castToPtvMsg,
          [
            (t = o("WAWebMsgGetters")).getId,
            t.getIsSentByMe,
            t.getHasReaction,
            t.getIsGroupHistoryMessageInOwnChat,
            t.getIsNewsletterMsg,
            o("WAWebFrontendMsgGetters").getSenderObj,
            o("WAWebFrontendMsgGetters").getIsTransparentMsg,
          ],
        ),
        O = F[0],
        B = F[1],
        W = F[2],
        q = F[3],
        U = F[4],
        V = F[5],
        H = F[6],
        G = o("useWAWebMediaDataValues").useMediaDataValues(l, [
          (n = o("WAWebMediaDataGetters")).getMediaStage,
          n.getRenderableUrl,
          n.getSize,
          n.getPreview,
          n.getFullPreviewData,
        ]),
        z = G[0],
        j = G[1],
        K = G[2],
        Q = G[3],
        X = G[4],
        Y = v,
        J = T != null ? Math.min(T, y) : null,
        Z = o("useWAWebSendViewCount").useSendViewCount(u, {
          mediaData: l,
          displayType: i,
        });
      (o("useWAWebMsgDownloadMedia").useMsgDownloadMedia(u),
        p(
          function () {
            var e,
              t =
                (e = o("WAWebMsgCollection").MsgCollection.get(u)) == null
                  ? void 0
                  : e.safe();
            t == null ||
              t.type !== o("WAWebMsgType").MSG_TYPE.PTV ||
              o("WAWebDownloadVideoThumbnail").downloadVideoThumbnail({
                msg: o("WAWebStateUtils").unproxy(t),
                chat: o("WAWebFrontendMsgGetters").getChat(t.unsafe()),
              });
          },
          [u],
        ));
      var ee = f(!1),
        te = ee[0],
        ne = ee[1],
        re = _(null),
        oe = _(null),
        ae = f(!1),
        ie = ae[0],
        le = ae[1],
        se = m(
          function (e, t) {
            (ne(e), P(e, t));
          },
          [ne],
        );
      o("useWAWebListener").useListener(document.body, ["click"], function (e) {
        e.defaultPrevented ||
          !te ||
          !oe.current ||
          (e.target instanceof Node && oe.current.contains(e.target)) ||
          $(e.target) ||
          se(!1, "click-listener");
      });
      var ue = m(
          function () {
            var e = C.current;
            if (e) {
              if (te) {
                e.getPaused() ? e.play() : e.pause();
                return;
              }
              se(!0, "ptv-click");
            }
          },
          [te, se],
        ),
        ce = m(
          function (e) {
            e.button !== 0 || te || le(!0);
          },
          [te, le],
        );
      (o("useWAWebListener").useListener(
        ie ? document.body : null,
        "mouseup",
        function () {
          le(!1);
        },
      ),
        o("useWAWebListener").useListener(
          o("WAWebCmd").Cmd,
          "sequential_ptv_playback",
          function (e) {
            !C.current || !u.equals(e) || se(!0, "sequential-ptv-playback");
          },
        ));
      var de = _(0),
        me = function () {
          var e = C.current;
          if (e) {
            if (!te) {
              ((de.current += 1), e.seek(0), de.current < w() && e.play());
              return;
            }
            (e.seek(0), e.play(), se(!1, "loop"));
            var t = o("WAWebPttFindSequentialMsg").findSequentialPtv(u, U);
            t && o("WAWebCmd").Cmd.playNextPtv(t.id);
          }
        },
        pe = r("useWAWebIntersection")({ root: null, threshold: 0 }),
        _e = pe[0],
        fe = pe[1].isIntersecting,
        ge = _(null);
      (p(
        function () {
          var e = ge.current;
          if (((ge.current = fe), !fe && e === !0)) {
            var t = self.setTimeout(function () {
              var e;
              (e = C.current) == null || e.pause("product_initiated");
            }, 100);
            return (
              (de.current = 0),
              function () {
                self.clearTimeout(t);
              }
            );
          }
        },
        [fe],
      ),
        p(
          function () {
            var e = re.current;
            if (((re.current = te), te && e === !1)) {
              var t = C.current;
              if (t) {
                (t.seek(0), t.play());
                var n = o("WAWebMsgCollection").MsgCollection.get(u);
                n != null &&
                  o("WAWebMarkPlayedMsgAction").canMarkPlayed(n) &&
                  o("WAWebMarkPlayedMsgAction").markPlayed(n);
              }
              de.current = 0;
            }
          },
          [te, u],
        ));
      var he = L,
        ye = o("useWAWebDebouncedChanges").useDebouncedChanges({
          value: he,
          debounceMs: 100,
          shouldDebounce: !he,
        }),
        Ce = ie && !te,
        be = o("WAWebMsgCollection").MsgCollection.get(O),
        ve = c.jsx(o("WAWebMessageMeta.react").MetaWrapper, {
          isSentByMe: B,
          isTransparent: H,
          displayType: i,
          xstyle: q && D.groupHistoryMessage,
          children: c.jsx(o("WAWebMessageMeta.react").Meta, { msgKey: u }),
        }),
        Se = c.jsx(c.Fragment, {
          children:
            i != null &&
            [
              o("WAWebDisplayType").DISPLAY_TYPE.CONVERSATION,
              o("WAWebDisplayType").DISPLAY_TYPE.ANNOUNCEMENT,
              o("WAWebDisplayType").DISPLAY_TYPE.NEWSLETTER,
            ].includes(i) &&
            be != null &&
            c.jsx(
              "div",
              babelHelpers.extends(
                {},
                (s || (s = r("stylex"))).props(
                  o("WDSMargins.stylex").wdsMargins.marginStartAuto,
                ),
                {
                  children: c.jsx(r("WAWebAddOnBubblesContainer.react"), {
                    isOutgoingMsg: B,
                    displayType: i,
                    bubbleType: o("WAWebAddOnBubbleType").AddOnBubbleType
                      .STICKER_LIKE_MSG,
                    parentIds: [be.id.toString()],
                    hasReaction: W,
                  }),
                },
              ),
            ),
        });
      return c.jsxs("div", {
        ref: oe,
        children: [
          a &&
            c.jsx(
              "div",
              babelHelpers.extends(
                { ref: A },
                (s || (s = r("stylex"))).props(
                  D.borderRadius,
                  D.boxShadow,
                  o("WDSPaddings.stylex").wdsPaddings.paddingTop4,
                  g.paddingInlineStart9,
                  o("WDSPaddings.stylex").wdsPaddings.paddingEnd8,
                  g.paddingBottom3,
                  !o("WAWebDisplayType").isWideDisplay(i) && D.fitContent,
                  B ? D.authorIsMe : D.authorIsNotMe,
                  (d === o("WAWebMessagePosition").MsgPosition.FRONT ||
                    d === o("WAWebMessagePosition").MsgPosition.SINGLE) &&
                    D.isFirst,
                  q && D.groupHistoryMessage,
                ),
                {
                  children: c.jsx(r("WAWebMessageAuthor.react"), {
                    msgKey: u,
                    contactId: V.id,
                    displayType: i,
                  }),
                },
              ),
            ),
          h &&
            c.jsx(
              "div",
              babelHelpers.extends(
                {},
                (s || (s = r("stylex"))).props(
                  H ? D.quotedMsgContainer : null,
                  B ? D.quotedMsgContainerSender : D.quotedMsgContainerReceiver,
                  o("WDSMargins.stylex").wdsMargins.marginTop12,
                  o("WDSPaddings.stylex").wdsPaddings.padding4,
                ),
                { children: h },
              ),
            ),
          c.jsx(o("WAWebFlex.react").FlexRow, {
            ref: _e,
            justify: o("WAWebDisplayType").isWideDisplay(i)
              ? "center"
              : "start",
            xstyle: [D.ptvOuterContainer, Ce && D.depressed],
            children: c.jsxs(o("WAWebFlex.react").FlexRow, {
              justify: "center",
              align: "center",
              xstyle: [
                D.ptvContainer,
                D.animateDimensions,
                o("WDSMargins.stylex").wdsMargins.marginTop12,
                o("WDSMargins.stylex").wdsMargins.marginBottom4,
                te && i === "MSG_INFO" && D.activePtvContainerInMsgInfo,
                te && i !== "MSG_INFO" && D.activePtvContainer,
              ],
              children: [
                c.jsx("div", {
                  className: "x10l6tqk x78zum5 x1rn7vjc xb51amx x1d8287x",
                  children: c.jsx(M, {
                    isActive: te,
                    getCurrentTime: function () {
                      var e, t;
                      return (e =
                        (t = C.current) == null
                          ? void 0
                          : t.getCurrentTime()) != null
                        ? e
                        : 0;
                    },
                    isPlaying: he,
                    duration: J,
                    isSentByMe: B,
                    displayType: i,
                  }),
                }),
                c.jsxs(r("WAWebUnstyledButton.react"), {
                  xstyle: [
                    D.videoContainer,
                    D.animateDimensions,
                    te && i === "MSG_INFO" && D.activeVideoContainerInMsgInfo,
                    te && i !== "MSG_INFO" && D.activeVideoContainer,
                  ],
                  onMouseDown: te ? void 0 : ce,
                  onClick: ue,
                  children: [
                    c.jsx(N, { mediaData: l }),
                    c.jsx(r("WAWebPtvDownloadState.react"), {
                      mediaDataFileSize: K,
                      mediaStage: z,
                      isPlaying: ye,
                      onDownloadClick: function () {
                        var e;
                        (e = o("WAWebMsgCollection").MsgCollection.get(u)) ==
                          null || e.forceDownloadMediaEvenIfExpensive();
                      },
                    }),
                    z === o("WAWebMediaTypes").MediaDataStage.RESOLVED &&
                      c.jsx("div", {
                        ref: Z,
                        children: c.jsx(r("WAWebVideo.react"), {
                          ref: function (t) {
                            C.current = t != null ? t : null;
                          },
                          src: j,
                          xstyle: [D.video, Ce && D.depressedVideo],
                          renderVideoPixelsFit: I,
                          muted: !te,
                          autoPlay: !1,
                          disableAutoplayManagement: !0,
                          onAudioChannelRelease: function () {
                            se(!1, "audio-channel-release");
                          },
                          onLoadedData: function () {
                            var e, t;
                            x(
                              (e =
                                (t = C.current) == null
                                  ? void 0
                                  : t.getDuration()) != null
                                ? e
                                : null,
                            );
                          },
                          onEnded: me,
                          onStoppedPlaying: function () {
                            E(!1);
                          },
                          onPlaying: function () {
                            return E(!0);
                          },
                          onTimeUpdate: function (t) {
                            (S(t), t >= y && me());
                          },
                        }),
                      }),
                    J != null &&
                      c.jsxs(c.Fragment, {
                        children: [
                          c.jsx("div", {
                            className:
                              "xh8yej3 x1jjfqgs x10l6tqk x1ey2m1c x2iuv4i xuzhngd xhtitgo",
                          }),
                          c.jsxs(o("WAWebFlex.react").FlexRow, {
                            justify: "center",
                            align: "center",
                            xstyle: D.videoTimestamp,
                            children: [
                              c.jsx(r("WDSIconIcVolumeOff.react"), {
                                height: 10,
                                testid: "muted",
                                width: 10,
                                xstyle: [
                                  D.muteIcon,
                                  te || !ye
                                    ? [
                                        D.muteIconHidden,
                                        o("WDSMargins.stylex").wdsMargins
                                          .marginEnd0,
                                      ]
                                    : o("WDSMargins.stylex").wdsMargins
                                        .marginEnd4,
                                ],
                              }),
                              c.jsx("span", {
                                children: o("WAWebClock").Clock.durationStr(
                                  te ? Y : J,
                                ),
                              }),
                            ],
                          }),
                        ],
                      }),
                  ],
                }),
              ],
            }),
          }),
          o("WAWebAddOnBubbleRenderUtils").isAddOnBubbleCentered(i)
            ? c.jsxs(o("WAWebFlex.react").FlexRow, {
                justifySelf: "center",
                columnGap: 2,
                children: [Se, ve],
              })
            : c.jsxs(o("WAWebFlex.react").FlexColumn, { children: [ve, Se] }),
        ],
      });
    }
    x.displayName = x.name + " [from " + i.id + "]";
    function $(e) {
      for (var t = e instanceof Element ? e : null; t != null; ) {
        if (o("WAWebDomElementIsTextField").isTextField(t)) return !0;
        t = t.parentElement;
      }
      return !1;
    }
    function P(t, n) {
      o("WALogger").LOG(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "PtvMessageComponent: setIsActive: ",
            " from ",
            "",
          ])),
        t,
        n,
      );
    }
    function N(e) {
      var t = e.mediaData,
        n = o("useWAWebMediaDataValues").useMediaDataValues(t, [
          o("WAWebMediaDataGetters").getPreview,
          o("WAWebMediaDataGetters").getFullPreviewData,
        ]),
        a = n[0],
        i = n[1],
        l,
        s = !0;
      return (
        i
          ? ((l = i instanceof r("WAWebMediaOpaqueData") ? i.url() : i),
            (s = !1))
          : a != null
            ? (l = a instanceof r("WAWebMediaOpaqueData") ? a.url() : a)
            : (l = T),
        c.jsx("div", {
          className: {
            0: "x10l6tqk x13vifvy x1o0tod xh8yej3 x5yr21d x1xsqp64 x18d0r48 x1vjfegm",
            1: "x10l6tqk x13vifvy x1o0tod xh8yej3 x5yr21d x1xsqp64 x18d0r48 x1vjfegm x1df5jli",
          }[!!s << 0],
          style: { backgroundImage: "url(" + l + ")" },
        })
      );
    }
    N.displayName = N.name + " [from " + i.id + "]";
    function M(e) {
      var t = e.displayType,
        n = e.duration,
        a = e.getCurrentTime,
        i = e.isActive,
        l = e.isPlaying,
        s = e.isSentByMe,
        u = f(function () {
          return a();
        }),
        d = u[0],
        m = u[1],
        p = n == null ? 0 : d / n;
      r("useWAWebAnimationFrames")(
        function () {
          var e = a();
          d !== e && m(e);
        },
        { active: i && l },
      );
      var _ = C;
      return (
        i && (_ = t === "MSG_INFO" ? R : v),
        c.jsx(o("WAWebSpinner.react").Spinner, {
          size: _,
          value: i ? p : 0,
          max: 1,
          color: "highlight",
          progressContainerColor: s ? "outgoing" : "incoming",
          strokeLinecap: "butt",
          xstyle: D.animateDimensions,
        })
      );
    }
    M.displayName = M.name + " [from " + i.id + "]";
    function w() {
      var e = o("WAWebABProps").getABPropConfigValue("ptv_autoplay_loop_limit");
      return e === 0 ? 1 / 0 : e;
    }
    l.default = x;
  },
  98,
);
