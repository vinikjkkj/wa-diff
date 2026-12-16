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
    "WAWebNoop",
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
    "WAWebTimeSpentLoggingNavigation",
    "WAWebToast.react",
    "WAWebToastManager",
    "WDSConfirmDialog.react",
    "WDSDialogBridge",
    "WDSDialogDismissRegistry",
    "WDSEntityDialog.react",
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
        k = t.isEntityDialog,
        I = k === void 0 ? !1 : k,
        T = t.onSend,
        D = t.pollType,
        x = h(function () {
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
        $ = x[0],
        P = h($),
        N = P[0],
        M = P[1],
        w = h(!1),
        A = w[0],
        F = w[1],
        O = h(l),
        B = O[0],
        W = O[1],
        q = h(!1),
        U = q[0],
        V = q[1],
        H = h(null),
        G = H[0],
        z = H[1],
        j = h(!1),
        K = j[0],
        Q = j[1],
        X = r("useWAWebQuizShuffleSenderMode")(a.id, D, C),
        Y = h(R === !0),
        J = Y[0],
        Z = Y[1],
        ee = g(),
        te = h(void 0),
        ne = te[0],
        re = te[1],
        oe = h(!1),
        ae = oe[0],
        ie = oe[1],
        le = h(!1),
        se = le[0],
        ue = le[1],
        ce = h(null),
        de = ce[0],
        me = ce[1],
        pe =
          (n = o("useWAWebChatValues").useOptionalChatValues(a.id, [
            o("WAWebChatGetters").getIsNewsletter,
            o("WAWebFrontendChatGetters").getNewsletterMetadata,
          ])) != null
            ? n
            : [!1, null],
        _e = pe[0],
        fe = pe[1],
        ge = f(
          function () {
            var e = o(
              "WAWebChatEphemerality",
            ).calculateEphemeralDurationForChat(a);
            return e == null ? null : e * 1e3;
          },
          [a],
        ),
        he = o("WAWebPollsGatingUtils").getMaxPollOptionCount(),
        ye = h(function () {
          return o("WAWebPollOptionsRenderUtils").formatOptions(
            u != null ? u : [],
            { maxOptionsCount: he },
          );
        }),
        Ce = ye[0],
        be = ye[1],
        ve = g(new Map()),
        Se = g(null),
        Re = g(),
        Le = r("useWAWebUIM")(),
        Ee = m(
          function (e, t) {
            be(
              o("WAWebPollOptionsRenderUtils").formatOptions(e, {
                maxOptionsCount: he,
                focusedKey: t,
              }),
            );
          },
          [he],
        ),
        ke = r("useWAWebStableCallback")(function () {
          o("WAWebPollsActionsMetricUtils").commitPollOpenCreationModal(a);
        });
      p(
        function () {
          return ke();
        },
        [ke],
      );
      var Ie = g(),
        Te = g(Ce.length);
      _(
        function () {
          var e = Se.current,
            t = Te.current,
            n = Ce.findIndex(function (e) {
              return e.key === Ie.current;
            });
          (e != null &&
            t < Ce.length &&
            n === Ce.length - 2 &&
            Ce[Ce.length - 1].name === "" &&
            e.scroll({ top: e.scrollHeight, behavior: "smooth" }),
            (Te.current = Ce.length));
        },
        [Ce],
      );
      var De = function (t) {
          var e = t.text;
          M(e);
        },
        xe = Ce.some(function (e) {
          return e.image != null;
        }),
        $e = f(
          function () {
            return o("WAWebPollOptionsRenderUtils").validateOptions(Ce);
          },
          [Ce],
        );
      (p(
        function () {
          a.set(
            "isComposingPoll",
            N.length > 0 ||
              Ce.some(function (e) {
                return e.name.length > 0;
              }),
          );
        },
        [a, N, Ce],
      ),
        r("useWAWebOnUnmount")(function () {
          a.set("isComposingPoll", !1);
        }));
      var Pe = Ce[he - 2],
        Ne = Ce[he - 1],
        Me =
          Ce.length === he &&
          !o("WAWebPollOptionsRenderUtils").isEmptyAfterTrimming(Pe) &&
          o("WAWebPollOptionsRenderUtils").isEmptyAfterTrimming(Ne),
        we = g(),
        Ae = function (t) {
          (t === void 0 && (t = !1),
            I
              ? o("WDSDialogBridge").closeWDSDialog()
              : o("WAWebModalManager").ModalManager.close(),
            t &&
              o(
                "WAWebAttachmentMenuLogger",
              ).AttachmentMenuLogger.logAttachmentCancel(
                a,
                o("WAWebAttachmentMenuLogger").AttachmentMenuTarget.POLL,
              ));
        },
        Fe = h(o("WDSDialogBridge").getWDSDialogOpenCount),
        Oe = Fe[0],
        Be = m(
          function (e) {
            o("WDSDialogBridge").closeWDSDialogThen(Oe, function () {
              o("WAWebModalManager").ModalManager.openMedia(e, {
                transition: "menu",
              });
            });
          },
          [Oe],
        ),
        We =
          N !== "" ||
          Ce.some(function (e) {
            return e.name !== "" || e.image;
          }),
        qe = X === o("WAWebQuizShuffleSenderMode").QuizShuffleSenderMode.Notice,
        Ue = function () {
          We ? ie(!0) : Ae(!0);
        },
        Ve = function () {
          We ? ae || ie(!0) : Ae(!0);
        },
        He = async function (t) {
          var e;
          (ue(!0),
            Ae(!1),
            await o("WAWebBizBotTosUtils").maybeShowBizBot1pTos(a));
          var n = Ce.filter(function (e) {
              return !o("WAWebPollOptionsRenderUtils").isEmptyAfterTrimming(e);
            }),
            r = b({
              correctOptionKey: B,
              filteredOptions: n,
              isPhotoPoll: xe,
              isSingleOption: A,
              pollEndTime: U ? G : null,
              pollType: D,
              question: N,
              hideVoterNames: K,
              shuffleOptions: o("WAWebQuizShuffleSenderMode").shuffleOptionsFor(
                X,
                J,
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
        Ge = function () {
          if (
            _e &&
            o("WAWebNewsletterWamoSubUtils").newsletterSupportsSubscriptions(
              fe,
            ) &&
            Re.current &&
            o(
              "WAWebNewsletterGatingUtils",
            ).isWamoSubCreatorExperienceSupported()
          ) {
            var e = function (t) {
              He(t);
            };
            me({ popupAnchorEl: Re.current, handleSelect: e });
          } else He();
          T == null || T();
        },
        ze = function () {
          var e = o("WAWebPollOptionsRenderUtils").validatePoll({
            question: N,
            options: Ce,
            isPhotoPoll: xe,
            pollType: D,
            correctOptionKey: B,
            pollEndTimeEnabled: U,
            pollEndTime: G,
          });
          if (e != null) {
            o("WAWebToastManager").ToastManager.open(
              c.jsx(o("WAWebToast.react").Toast, { msg: e }),
            );
            return;
          }
          Ge();
        },
        je = f(
          function () {
            return { chat: a, getComposeBoxEditorRef: i, options: Ce };
          },
          [a, i, Ce],
        ),
        Ke = m(
          function (e, t) {
            var n = [].concat(Ce);
            ((n[e] = babelHelpers.extends({}, Ce[e], { image: void 0 })),
              Ee(n, t));
          },
          [Ce, Ee],
        ),
        Qe = m(
          function (e) {
            var t = Ce[e],
              n = babelHelpers.extends(
                { question: N, allowMultipleMedia: !1, activeOptionIndex: e },
                je,
                {
                  pollType: D,
                  correctOptionKey: B,
                  quizShuffleSenderMode: X,
                  quizShuffleToggleOn: J,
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
                I || Le == null || Le.requestDismiss());
              var s = c.jsx(
                r("WAWebPollAttachMediaViewLoadable.react"),
                babelHelpers.extends({ mediaCollection: l }, n),
              );
              if (I) {
                Be(s);
                return;
              }
              o("WAWebModalManager").ModalManager.openMedia(s, {
                transition: "menu",
              });
            } else {
              var u;
              (re(e), (u = ee.current) == null || u.open());
            }
          },
          [a, B, je, I, J, Be, Ce, D, N, X, Le],
        ),
        Xe =
          D === o("WAWebPollCreationUtils").PollType.QUIZ
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ ""),
        Ye = s._(/*BTDS*/ ""),
        Je = $e.size !== 0 || se || (U && G == null),
        Ze =
          D === o("WAWebPollCreationUtils").PollType.QUIZ
            ? s._(/*BTDS*/ "")
            : s._(/*BTDS*/ ""),
        et = s._(/*BTDS*/ ""),
        tt = s._(/*BTDS*/ ""),
        nt = s._(/*BTDS*/ ""),
        rt = c.jsxs(c.Fragment, {
          children: [
            c.jsx("span", {
              className: "xlm9qay xk50ysn",
              children: s._(/*BTDS*/ ""),
            }),
            c.jsx(o("WAWebRichTextField.react").RichTextField, {
              ref: we,
              testid: "poll-question-input",
              focusOnMount: !0,
              hideFloatingLabel: !0,
              showRemaining: !0,
              emojiBtnPosition: "side",
              spoilerEnabled: o("WAWebSpoilerGating").isSpoilerSenderEnabled(),
              textFormatEnabled: !0,
              value: d != null ? d : $,
              maxLength: o("WAWebPollsGatingUtils").getMaxPollNameLength(),
              maxVisibleLines: 5,
              maxCodeUnits: o("WAWebPollsGatingUtils")
                .MAX_POLL_NAME_LENGTH_FOR_INCOMING_MESSAGES,
              onChange: De,
              placeholder: s._(/*BTDS*/ ""),
            }),
            c.jsx("span", {
              className: "xlm9qay xk50ysn x1e1m7ul",
              children: s._(/*BTDS*/ ""),
            }),
            c.jsxs(
              "div",
              babelHelpers.extends(
                { ref: Se },
                (e || (e = r("stylex"))).props(
                  v.optionsContainer,
                  o("WDSMargins.stylex").wdsMargins.marginTop2,
                  y.marginBottom10,
                ),
                {
                  children: [
                    c.jsx(r("WAWebPollsOrderableList"), {
                      items: Ce,
                      onReordered: Ee,
                      renderItem: function (t) {
                        var e = t.index,
                          n = t.item,
                          o = t.startDrag;
                        return c.jsx(r("WAWebPollsOptionInput"), {
                          chat: a,
                          onPhotoThumbnailClick: function () {
                            Qe(e);
                          },
                          onPhotoIconClick: function () {
                            var e;
                            return (e = ee.current) == null ? void 0 : e.open();
                          },
                          initialText: n.name,
                          error: $e.get(n.key),
                          testid: "poll-option-input-" + e,
                          onTextInputRef: function (t) {
                            t
                              ? ve.current.set(n.key, t)
                              : ve.current.delete(n.key);
                          },
                          pollType: D,
                          isPhotoPoll: xe,
                          onChange: function (r) {
                            var t = [].concat(Ce);
                            ((t[e] = babelHelpers.extends({}, n, { name: r })),
                              Ee(t, n.key));
                          },
                          onDeletePhoto: function () {
                            Ke(e, n.key);
                          },
                          onDragThumbMouseDown: function (t) {
                            t.button === 0 && o(n.key, t);
                          },
                          onInputFocus: function () {
                            Ie.current = n.key;
                          },
                          onInputBlur: function () {
                            Ie.current = null;
                          },
                          image: n.image,
                          handleCheckBoxClick: function () {
                            return n.key === B ? W(null) : W(n.key);
                          },
                          checked: n.key === B,
                        });
                      },
                    }),
                    D === o("WAWebPollCreationUtils").PollType.QUIZ &&
                      !qe &&
                      !We &&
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
            qe && c.jsx(E, { isFormDirty: We }),
            c.jsx(
              "h3",
              babelHelpers.extends(
                { "data-testid": "poll-creation-one-more-option-hint" },
                {
                  0: { className: "x1nxh6w3" },
                  1: { className: "x1nxh6w3 xlshs6z" },
                }[!Me << 0],
                { children: s._(/*BTDS*/ "") },
              ),
            ),
            c.jsx(r("WAWebPollsSettingsSection"), {
              chatId: a.id,
              hideVoterNames: K,
              isNewsletter: _e,
              isSingleOption: A,
              onEndTimeChange: z,
              onEndTimeToggle: V,
              onHideVoterNamesChange: Q,
              onQuizShuffleOptionsChange: Z,
              onSingleOptionChange: F,
              pollEndTime: G,
              pollEndTimeEnabled: U,
              pollEndTimeMaxDurationMs: ge,
              pollType: D,
              quizShuffleOptions: J,
              showQuizShuffleOptionsToggle:
                X ===
                o("WAWebQuizShuffleSenderMode").QuizShuffleSenderMode.Toggle,
            }),
          ],
        }),
        ot = c.jsx(r("WAWebPollAttachMediaPicker.react"), {
          mediaPickerRef: ee,
          chat: a,
          options: Ce,
          getComposeBoxEditorRef: i,
          question: N,
          allowMultipleMedia: !xe,
          activeOptionIndex: ne != null ? ne : void 0,
          pollType: D,
          correctOptionKey: B,
          quizShuffleSenderMode: X,
          quizShuffleToggleOn: J,
          onFileChooserClose: I ? r("WAWebNoop") : void 0,
          openMediaView: I ? Be : void 0,
        });
      if (I) {
        var at = function () {
          o("WDSDialogBridge").openWDSChildDialog(
            c.jsx(r("WDSConfirmDialog.react"), {
              cancelLabel: et,
              confirmLabel: tt,
              description: nt,
              destructive: !0,
              onConfirm: function () {
                return Ae(!0);
              },
              onDismiss: o("WDSDialogBridge").closeWDSChildDialog,
              open: !0,
              title: Ze,
            }),
          );
        };
        return c.jsx(L, {
          content: c.jsx("div", { className: "x78zum5 xdt5ytf", children: rt }),
          isFormDirty: We,
          isSendDisabled: Je,
          onAskToLeave: at,
          onCancel: Ue,
          onSend: ze,
          sendLabel: Ye,
          title: Xe,
          children: ot,
        });
      }
      return c.jsxs(o("WAWebKeyboardHotKeys.react").HotKeys, {
        handlers: {
          esc: function (t) {
            (t.stopPropagation(), Ue());
          },
        },
        children: [
          c.jsx(o("WAWebModal.react").Modal, {
            type: o("WAWebModal.react").ModalTheme.Tower,
            testid: "poll-creation-modal",
            onOverlayClick: Ve,
            tsNavigationData: S,
            children: c.jsxs(r("WAWebDrawer.react"), {
              xstyle: v.drawer,
              disableNavigationLogging: !0,
              children: [
                c.jsx(o("WAWebDrawerHeader.react").DrawerHeader, {
                  title: Xe,
                  type: o("WAWebDrawerHeader.react").DRAWER_HEADER_TYPE.POPUP,
                  onCancel: Ue,
                }),
                c.jsx(r("WAWebDrawerBody.react"), {
                  children: c.jsx(
                    "div",
                    babelHelpers.extends(
                      {},
                      e.props(
                        v.bodyContainer,
                        o("WDSPaddings.stylex").wdsPaddings.paddingTop32,
                      ),
                      { children: rt },
                    ),
                  ),
                }),
                c.jsx("div", {
                  className:
                    "xh8yej3 x78zum5 x13a6bvl xwvwv9b x1jn9dgz x11fxgd9",
                  children: c.jsxs(o("WAWebRound.react").Round, {
                    ref: Re,
                    xstyle: [v.sendButton, v.sendButtonRefreshed],
                    theme: o("WAWebRound.react").RoundTheme.DrawerFooter,
                    large: !0,
                    onClick: ze,
                    disabled: Je,
                    label: Ye,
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
                de != null &&
                  c.jsx(r("WAWebNewsletterWamoSubMessageTypePopup.react"), {
                    handleSelect: de.handleSelect,
                    popupAnchorEl: de.popupAnchorEl,
                    onDismiss: function () {
                      return me(null);
                    },
                  }),
              ],
            }),
          }),
          ae &&
            c.jsx(o("WAWebConfirmPopup.react").ConfirmPopup, {
              title: Ze,
              okText: et,
              onOK: function () {
                var e;
                (ie(!1), (e = we.current) == null || e.restoreFocus());
              },
              cancelText: tt,
              onCancel: function () {
                Ae(!0);
              },
              onOverlayClick: Ve,
              children: nt,
            }),
          ot,
        ],
      });
    }
    R.displayName = R.name + " [from " + i.id + "]";
    function L(e) {
      var t = e.children,
        n = e.content,
        a = e.isFormDirty,
        i = e.isSendDisabled,
        l = e.onAskToLeave,
        s = e.onCancel,
        u = e.onSend,
        d = e.sendLabel,
        m = e.title;
      return (
        o("WAWebTimeSpentLoggingNavigation").useTsNavigation(S),
        o("WDSDialogDismissRegistry").useWDSDialogDismissBlocker(
          function () {
            return a;
          },
          { onBlockedDismiss: l },
        ),
        c.jsxs(c.Fragment, {
          children: [
            c.jsx(r("WDSEntityDialog.react"), {
              content: n,
              entityState: "new",
              onDismiss: s,
              onPrimary: u,
              open: !0,
              primaryDisabled: i,
              primaryLabel: d,
              size: "lg",
              testid: "poll-creation-modal",
              title: m,
            }),
            t,
          ],
        })
      );
    }
    L.displayName = L.name + " [from " + i.id + "]";
    function E(e) {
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
    ((E.displayName = E.name + " [from " + i.id + "]"),
      (l.CreatePollModal = R));
  },
  226,
);
