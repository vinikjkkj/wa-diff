__d(
  "WAWebPollsCreatePollModal",
  [
    "fbt",
    "WAWebAttachMediaCollection",
    "WAWebAttachmentMenuLogger",
    "WAWebBizBotTosUtils",
    "WAWebChatEphemerality",
    "WAWebChatGetters",
    "WAWebConfirmPopup.react",
    "WAWebDrawer.react",
    "WAWebDrawerBody.react",
    "WAWebDrawerHeader.react",
    "WAWebFrontendChatGetters",
    "WAWebKeyboardHotKeys.react",
    "WAWebModal.react",
    "WAWebModalManager",
    "WAWebNewsletterGatingUtils",
    "WAWebNewsletterWamoSubMessageType",
    "WAWebNewsletterWamoSubMessageTypePopup.react",
    "WAWebNewsletterWamoSubUtils",
    "WAWebPollAttachMediaPicker.react",
    "WAWebPollAttachMediaViewLoadable.react",
    "WAWebPollCreationUtils",
    "WAWebPollOptionsRenderUtils",
    "WAWebPollsActionsMetricUtils",
    "WAWebPollsGatingUtils",
    "WAWebPollsOptionInput",
    "WAWebPollsOrderableList",
    "WAWebPollsSendPollCreationMsgAction",
    "WAWebPollsSettingsSection",
    "WAWebQuizShuffleSenderMode",
    "WAWebRichTextField.react",
    "WAWebRound.react",
    "WAWebSpoilerGating",
    "WAWebToast.react",
    "WAWebToastManager",
    "WDSIconIcSendFilled.react",
    "WDSMargins.stylex",
    "WDSPaddings.stylex",
    "WDSText.react",
    "nullthrows",
    "react",
    "stylex",
    "useWAWebChatValues",
    "useWAWebOnUnmount",
    "useWAWebQuizShuffleSenderMode",
    "useWAWebStableCallback",
    "useWAWebUIM",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react")),
      d = u,
      m = d.useCallback,
      p = d.useEffect,
      _ = d.useLayoutEffect,
      f = d.useMemo,
      g = d.useRef,
      h = d.useState,
      y = { marginBottom10: { marginBottom: "xyorhqc", $$css: !0 } },
      C = 25;
    function b(e) {
      var t = e.correctOptionKey,
        n = e.filteredOptions,
        a = e.hideVoterNames,
        i = e.isPhotoPoll,
        l = e.isSingleOption,
        s = e.pollEndTime,
        u = e.pollType,
        c = e.question,
        d = e.shuffleOptions,
        m = babelHelpers.extends(
          {
            name: c,
            selectableOptionsCount:
              l || u === o("WAWebPollCreationUtils").PollType.QUIZ ? 1 : 0,
            correctOptionIndex:
              u === o("WAWebPollCreationUtils").PollType.QUIZ
                ? n.findIndex(function (e) {
                    return e.key === t;
                  })
                : void 0,
            endTime: s,
            hideVoterNames: a ? !0 : void 0,
          },
          d == null ? null : { shuffleOptions: d },
        );
      return i
        ? babelHelpers.extends({}, m, {
            contentType: "IMAGE",
            options: n.map(function (e) {
              var t = e.image,
                n = e.name;
              return { name: n, image: r("nullthrows")(t) };
            }),
            pollType: u,
          })
        : babelHelpers.extends({}, m, {
            contentType: "TEXT",
            options: n.map(function (e) {
              var t = e.name;
              return { name: t };
            }),
            pollType: u,
          });
    }
    var v = {
        bodyContainer: {
          boxSizing: "x9f619",
          width: "x1esq4s8",
          paddingInlineStart: "xvahy20",
          paddingInlineEnd: "x1a4sjiy",
          display: "x78zum5",
          flexDirection: "xdt5ytf",
          overflowX: "x6ikm8r",
          overflowY: "x10wlt62",
          $$css: !0,
        },
        optionsContainer: { overflowY: "x1odjw0f", $$css: !0 },
        drawer: {
          backgroundColor: "x1280gxy",
          marginInlineStart: "x137kccz",
          width: "x14n2pz4",
          $$css: !0,
        },
        sendButton: {
          transform: "x1cb1t30",
          marginInlineEnd: "x1wcu8vx",
          transitionProperty: "xs2xxs2",
          transitionDuration: "x1d8287x",
          $$css: !0,
        },
        sendButtonRefreshed: {
          color: "x1pse0pq",
          backgroundColor: "xfn3atn",
          $$css: !0,
        },
      },
      S = { surface: "unknown", viewName: "polls-create" };
    function R(t) {
      var n,
        a = t.chat,
        i = t.getComposeBoxEditorRef,
        l = t.initialCheckedKey,
        u = t.initialOptions,
        d = t.initialQuestion,
        C = t.initialQuizShuffleSenderMode,
        R = t.initialQuizShuffleToggleOn,
        E = t.onSend,
        k = t.pollType,
        I = h(function () {
          var e, t;
          return (e =
            (t = i()) == null || (t = t.getTextContent()) == null
              ? void 0
              : t.substring(
                  0,
                  o("WAWebPollsGatingUtils").getMaxPollNameLength(),
                )) != null
            ? e
            : "";
        }),
        T = I[0],
        D = h(T),
        x = D[0],
        $ = D[1],
        P = h(!1),
        N = P[0],
        M = P[1],
        w = h(l),
        A = w[0],
        F = w[1],
        O = h(!1),
        B = O[0],
        W = O[1],
        q = h(null),
        U = q[0],
        V = q[1],
        H = h(!1),
        G = H[0],
        z = H[1],
        j = r("useWAWebQuizShuffleSenderMode")(a.id, k, C),
        K = h(R === !0),
        Q = K[0],
        X = K[1],
        Y = g(),
        J = h(void 0),
        Z = J[0],
        ee = J[1],
        te = h(!1),
        ne = te[0],
        re = te[1],
        oe = h(!1),
        ae = oe[0],
        ie = oe[1],
        le = h(null),
        se = le[0],
        ue = le[1],
        ce =
          (n = o("useWAWebChatValues").useOptionalChatValues(a.id, [
            o("WAWebChatGetters").getIsNewsletter,
            o("WAWebFrontendChatGetters").getNewsletterMetadata,
          ])) != null
            ? n
            : [!1, null],
        de = ce[0],
        me = ce[1],
        pe = f(
          function () {
            var e = o(
              "WAWebChatEphemerality",
            ).calculateEphemeralDurationForChat(a);
            return e == null ? null : e * 1e3;
          },
          [a],
        ),
        _e = o("WAWebPollsGatingUtils").getMaxPollOptionCount(),
        fe = h(function () {
          return o("WAWebPollOptionsRenderUtils").formatOptions(
            u != null ? u : [],
            { maxOptionsCount: _e },
          );
        }),
        ge = fe[0],
        he = fe[1],
        ye = g(new Map()),
        Ce = g(null),
        be = g(),
        ve = r("useWAWebUIM")(),
        Se = m(
          function (e, t) {
            he(
              o("WAWebPollOptionsRenderUtils").formatOptions(e, {
                maxOptionsCount: _e,
                focusedKey: t,
              }),
            );
          },
          [_e],
        ),
        Re = r("useWAWebStableCallback")(function () {
          o("WAWebPollsActionsMetricUtils").commitPollOpenCreationModal(a);
        });
      p(
        function () {
          return Re();
        },
        [Re],
      );
      var Le = g(),
        Ee = g(ge.length);
      _(
        function () {
          var e = Ce.current,
            t = Ee.current,
            n = ge.findIndex(function (e) {
              return e.key === Le.current;
            });
          (e != null &&
            t < ge.length &&
            n === ge.length - 2 &&
            ge[ge.length - 1].name === "" &&
            e.scroll({ top: e.scrollHeight, behavior: "smooth" }),
            (Ee.current = ge.length));
        },
        [ge],
      );
      var ke = function (t) {
          var e = t.text;
          $(e);
        },
        Ie = ge.some(function (e) {
          return e.image != null;
        }),
        Te = f(
          function () {
            return o("WAWebPollOptionsRenderUtils").validateOptions(ge);
          },
          [ge],
        );
      (p(
        function () {
          a.set(
            "isComposingPoll",
            x.length > 0 ||
              ge.some(function (e) {
                return e.name.length > 0;
              }),
          );
        },
        [a, x, ge],
      ),
        r("useWAWebOnUnmount")(function () {
          a.set("isComposingPoll", !1);
        }));
      var De = ge[_e - 2],
        xe = ge[_e - 1],
        $e =
          ge.length === _e &&
          !o("WAWebPollOptionsRenderUtils").isEmptyAfterTrimming(De) &&
          o("WAWebPollOptionsRenderUtils").isEmptyAfterTrimming(xe),
        Pe = g(),
        Ne = function (t) {
          (t === void 0 && (t = !1),
            o("WAWebModalManager").ModalManager.close(),
            t &&
              o(
                "WAWebAttachmentMenuLogger",
              ).AttachmentMenuLogger.logAttachmentCancel(
                a,
                o("WAWebAttachmentMenuLogger").AttachmentMenuTarget.POLL,
              ));
        },
        Me =
          x !== "" ||
          ge.some(function (e) {
            return e.name !== "" || e.image;
          }),
        we = j === o("WAWebQuizShuffleSenderMode").QuizShuffleSenderMode.Notice,
        Ae = function () {
          Me ? re(!0) : Ne(!0);
        },
        Fe = function () {
          Me ? ne || re(!0) : Ne(!0);
        },
        Oe = async function (t) {
          var e;
          (ie(!0),
            Ne(!1),
            await o("WAWebBizBotTosUtils").maybeShowBizBot1pTos(a));
          var n = ge.filter(function (e) {
              return !o("WAWebPollOptionsRenderUtils").isEmptyAfterTrimming(e);
            }),
            r = b({
              correctOptionKey: A,
              filteredOptions: n,
              isPhotoPoll: Ie,
              isSingleOption: N,
              pollEndTime: B ? U : null,
              pollType: k,
              question: x,
              hideVoterNames: G,
              shuffleOptions: o("WAWebQuizShuffleSenderMode").shuffleOptionsFor(
                j,
                Q,
              ),
            });
          (o("WAWebPollsSendPollCreationMsgAction").sendPollCreation({
            poll: r,
            chat: a,
            quotedMsg: a.composeQuotedMsg,
            isWamoSub:
              t ===
              o("WAWebNewsletterWamoSubMessageType")
                .NewsletterWamoSubMessageType.WamoSub,
          }),
            a.set("composeQuotedMsg", null),
            a.setComposeContents({}),
            (e = i()) == null || e.reset(),
            o(
              "WAWebAttachmentMenuLogger",
            ).AttachmentMenuLogger.logAttachmentSend(
              a,
              o("WAWebAttachmentMenuLogger").AttachmentMenuTarget.POLL,
            ));
        },
        Be = function () {
          if (
            de &&
            o("WAWebNewsletterWamoSubUtils").newsletterSupportsSubscriptions(
              me,
            ) &&
            be.current &&
            o(
              "WAWebNewsletterGatingUtils",
            ).isWamoSubCreatorExperienceSupported()
          ) {
            var e = function (t) {
              Oe(t);
            };
            ue({ popupAnchorEl: be.current, handleSelect: e });
          } else Oe();
          E == null || E();
        },
        We = function () {
          var e = o("WAWebPollOptionsRenderUtils").validatePoll({
            question: x,
            options: ge,
            isPhotoPoll: Ie,
            pollType: k,
            correctOptionKey: A,
            pollEndTimeEnabled: B,
            pollEndTime: U,
          });
          if (e != null) {
            o("WAWebToastManager").ToastManager.open(
              c.jsx(o("WAWebToast.react").Toast, { msg: e }),
            );
            return;
          }
          Be();
        },
        qe = f(
          function () {
            return { chat: a, getComposeBoxEditorRef: i, options: ge };
          },
          [a, i, ge],
        ),
        Ue = m(
          function (e, t) {
            var n = [].concat(ge);
            ((n[e] = babelHelpers.extends({}, ge[e], { image: void 0 })),
              Se(n, t));
          },
          [ge, Se],
        ),
        Ve = m(
          function (e) {
            var t = ge[e],
              n = babelHelpers.extends(
                { question: x, allowMultipleMedia: !1, activeOptionIndex: e },
                qe,
                {
                  pollType: k,
                  correctOptionKey: A,
                  quizShuffleSenderMode: j,
                  quizShuffleToggleOn: Q,
                },
              );
            if (t.image) {
              var i = t.image,
                l = new (r("WAWebAttachMediaCollection"))({
                  chatParticipantCount: a.getParticipantCount(),
                });
              (l.add(i),
                l.forEach(function (e) {
                  e.updateCaption(t.name);
                }),
                l.setActive(i),
                ve == null || ve.requestDismiss());
              var s = c.jsx(
                r("WAWebPollAttachMediaViewLoadable.react"),
                babelHelpers.extends({ mediaCollection: l }, n),
              );
              o("WAWebModalManager").ModalManager.openMedia(s, {
                transition: "menu",
              });
            } else {
              var u;
              (ee(e), (u = Y.current) == null || u.open());
            }
          },
          [a, A, qe, Q, ge, k, x, j, ve],
        );
      return c.jsxs(o("WAWebKeyboardHotKeys.react").HotKeys, {
        handlers: {
          esc: function (t) {
            (t.stopPropagation(), Ae());
          },
        },
        children: [
          c.jsx(o("WAWebModal.react").Modal, {
            type: o("WAWebModal.react").ModalTheme.Tower,
            testid: "poll-creation-modal",
            onOverlayClick: Fe,
            tsNavigationData: S,
            children: c.jsxs(r("WAWebDrawer.react"), {
              xstyle: v.drawer,
              disableNavigationLogging: !0,
              children: [
                c.jsx(o("WAWebDrawerHeader.react").DrawerHeader, {
                  title:
                    k === o("WAWebPollCreationUtils").PollType.QUIZ
                      ? s._(/*BTDS*/ "")
                      : s._(/*BTDS*/ ""),
                  type: o("WAWebDrawerHeader.react").DRAWER_HEADER_TYPE.POPUP,
                  onCancel: Ae,
                }),
                c.jsx(r("WAWebDrawerBody.react"), {
                  children: c.jsxs(
                    "div",
                    babelHelpers.extends(
                      {},
                      (e || (e = r("stylex"))).props(
                        v.bodyContainer,
                        o("WDSPaddings.stylex").wdsPaddings.paddingTop32,
                      ),
                      {
                        children: [
                          c.jsx("span", {
                            className: "xlm9qay xk50ysn",
                            children: s._(/*BTDS*/ ""),
                          }),
                          c.jsx(o("WAWebRichTextField.react").RichTextField, {
                            ref: Pe,
                            testid: "poll-question-input",
                            focusOnMount: !0,
                            hideFloatingLabel: !0,
                            showRemaining: !0,
                            emojiBtnPosition: "side",
                            spoilerEnabled:
                              o("WAWebSpoilerGating").isSpoilerSenderEnabled(),
                            textFormatEnabled: !0,
                            value: d != null ? d : T,
                            maxLength: o(
                              "WAWebPollsGatingUtils",
                            ).getMaxPollNameLength(),
                            maxVisibleLines: 5,
                            maxCodeUnits: o("WAWebPollsGatingUtils")
                              .MAX_POLL_NAME_LENGTH_FOR_INCOMING_MESSAGES,
                            onChange: ke,
                            placeholder: s._(/*BTDS*/ ""),
                          }),
                          c.jsx("span", {
                            className: "xlm9qay xk50ysn x1e1m7ul",
                            children: s._(/*BTDS*/ ""),
                          }),
                          c.jsxs(
                            "div",
                            babelHelpers.extends(
                              { ref: Ce },
                              e.props(
                                v.optionsContainer,
                                o("WDSMargins.stylex").wdsMargins.marginTop2,
                                y.marginBottom10,
                              ),
                              {
                                children: [
                                  c.jsx(r("WAWebPollsOrderableList"), {
                                    items: ge,
                                    onReordered: Se,
                                    renderItem: function (t) {
                                      var e = t.index,
                                        n = t.item,
                                        o = t.startDrag;
                                      return c.jsx(r("WAWebPollsOptionInput"), {
                                        chat: a,
                                        onPhotoThumbnailClick: function () {
                                          Ve(e);
                                        },
                                        onPhotoIconClick: function () {
                                          var e;
                                          return (e = Y.current) == null
                                            ? void 0
                                            : e.open();
                                        },
                                        initialText: n.name,
                                        error: Te.get(n.key),
                                        testid: "poll-option-input-" + e,
                                        onTextInputRef: function (t) {
                                          t
                                            ? ye.current.set(n.key, t)
                                            : ye.current.delete(n.key);
                                        },
                                        pollType: k,
                                        isPhotoPoll: Ie,
                                        onChange: function (r) {
                                          var t = [].concat(ge);
                                          ((t[e] = babelHelpers.extends({}, n, {
                                            name: r,
                                          })),
                                            Se(t, n.key));
                                        },
                                        onDeletePhoto: function () {
                                          Ue(e, n.key);
                                        },
                                        onDragThumbMouseDown: function (t) {
                                          t.button === 0 && o(n.key, t);
                                        },
                                        onInputFocus: function () {
                                          Le.current = n.key;
                                        },
                                        onInputBlur: function () {
                                          Le.current = null;
                                        },
                                        image: n.image,
                                        handleCheckBoxClick: function () {
                                          return n.key === A
                                            ? F(null)
                                            : F(n.key);
                                        },
                                        checked: n.key === A,
                                      });
                                    },
                                  }),
                                  k ===
                                    o("WAWebPollCreationUtils").PollType.QUIZ &&
                                    !we &&
                                    !Me &&
                                    c.jsx("div", {
                                      "data-testid": "quiz-correct-answer-hint",
                                      className: "x889kno",
                                      children: c.jsx(r("WDSText.react"), {
                                        type: "Body2",
                                        colorName: "contentDeemphasized",
                                        children: s._(/*BTDS*/ ""),
                                      }),
                                    }),
                                ],
                              },
                            ),
                          ),
                          we && c.jsx(L, { isFormDirty: Me }),
                          c.jsx(
                            "h3",
                            babelHelpers.extends(
                              {
                                "data-testid":
                                  "poll-creation-one-more-option-hint",
                              },
                              {
                                0: { className: "x1nxh6w3" },
                                1: { className: "x1nxh6w3 xlshs6z" },
                              }[!$e << 0],
                              { children: s._(/*BTDS*/ "") },
                            ),
                          ),
                          c.jsx(r("WAWebPollsSettingsSection"), {
                            chatId: a.id,
                            hideVoterNames: G,
                            isNewsletter: de,
                            isSingleOption: N,
                            onEndTimeChange: V,
                            onEndTimeToggle: W,
                            onHideVoterNamesChange: z,
                            onQuizShuffleOptionsChange: X,
                            onSingleOptionChange: M,
                            pollEndTime: U,
                            pollEndTimeEnabled: B,
                            pollEndTimeMaxDurationMs: pe,
                            pollType: k,
                            quizShuffleOptions: Q,
                            showQuizShuffleOptionsToggle:
                              j ===
                              o("WAWebQuizShuffleSenderMode")
                                .QuizShuffleSenderMode.Toggle,
                          }),
                        ],
                      },
                    ),
                  ),
                }),
                c.jsx("div", {
                  className:
                    "xh8yej3 x78zum5 x13a6bvl xwvwv9b x1jn9dgz x11fxgd9",
                  children: c.jsxs(o("WAWebRound.react").Round, {
                    ref: be,
                    xstyle: [v.sendButton, v.sendButtonRefreshed],
                    theme: o("WAWebRound.react").RoundTheme.DrawerFooter,
                    large: !0,
                    onClick: We,
                    disabled: Te.size !== 0 || ae || (B && U == null),
                    label: s._(/*BTDS*/ ""),
                    testid: "poll-send-button",
                    children: [
                      c.jsx(r("WDSIconIcSendFilled.react"), {
                        testid: "wds-ic-send-filled",
                        width: 28,
                        height: 28,
                        directional: !0,
                      }),
                      " ",
                    ],
                  }),
                }),
                se != null &&
                  c.jsx(r("WAWebNewsletterWamoSubMessageTypePopup.react"), {
                    handleSelect: se.handleSelect,
                    popupAnchorEl: se.popupAnchorEl,
                    onDismiss: function () {
                      return ue(null);
                    },
                  }),
              ],
            }),
          }),
          ne &&
            c.jsx(o("WAWebConfirmPopup.react").ConfirmPopup, {
              title:
                k === o("WAWebPollCreationUtils").PollType.QUIZ
                  ? s._(/*BTDS*/ "")
                  : s._(/*BTDS*/ ""),
              okText: s._(/*BTDS*/ ""),
              onOK: function () {
                var e;
                (re(!1), (e = Pe.current) == null || e.restoreFocus());
              },
              cancelText: s._(/*BTDS*/ ""),
              onCancel: function () {
                Ne(!0);
              },
              onOverlayClick: Fe,
              children: s._(/*BTDS*/ ""),
            }),
          c.jsx(r("WAWebPollAttachMediaPicker.react"), {
            mediaPickerRef: Y,
            chat: a,
            options: ge,
            getComposeBoxEditorRef: i,
            question: x,
            allowMultipleMedia: !Ie,
            activeOptionIndex: Z != null ? Z : void 0,
            pollType: k,
            correctOptionKey: A,
            quizShuffleSenderMode: j,
            quizShuffleToggleOn: Q,
          }),
        ],
      });
    }
    R.displayName = R.name + " [from " + i.id + "]";
    function L(e) {
      var t = e.isFormDirty;
      return c.jsx("div", {
        "data-testid": "quiz-option-order-notice",
        children: c.jsx(r("WDSText.react"), {
          type: "Body3",
          colorName: "contentDefault",
          children: t ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
        }),
      });
    }
    ((L.displayName = L.name + " [from " + i.id + "]"),
      (l.CreatePollModal = R));
  },
  226,
);
