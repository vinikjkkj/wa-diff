__d(
  "WAWebGroupHistoryPostJoinSendFlow",
  [
    "fbt",
    "JSResourceForInteraction",
    "WALogger",
    "WAWebABProps",
    "WAWebChatCollection",
    "WAWebCmd",
    "WAWebConfirmPopup.react",
    "WAWebDetailImage.react",
    "WAWebErrorBoundary.react",
    "WAWebFlex.react",
    "WAWebFrontendContactGetters",
    "WAWebGroupAgentProfileRouting",
    "WAWebGroupHistoryGating",
    "WAWebGroupHistoryParticipantAvatarRow.react",
    "WAWebGroupHistoryPostJoinConfirmPopup.react",
    "WAWebGroupHistoryPostJoinEligibility",
    "WAWebGroupHistoryPostJoinEligibilityFull",
    "WAWebGroupHistoryRestrictionHelper",
    "WAWebGroupHistorySendMessagesModal.react",
    "WAWebGroupHistorySenderUserJourneyLogger",
    "WAWebGroupHistorySentOnceAction",
    "WAWebGroupHistoryShareToggleDefaultAction",
    "WAWebGroupMetadataCollection",
    "WAWebLazyLoadedRetriable",
    "WAWebModalManager",
    "WAWebSendHistoryBundleAction",
    "WAWebToast.react",
    "WAWebToastManager",
    "WAWebWamEnumTsSurface",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "WDSIconIcHistory.react",
    "WDSTextualLink.react",
    "WDSToastImperativeHost",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g = f || (f = o("react")),
      h = 64,
      y = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")("WAWebGroupHistoryMuseNotice")
          .__setRef("WAWebGroupHistoryPostJoinSendFlow")
          .load();
      }, "GroupHistoryMuseNotice"),
      C = {
        titleHeader: { rowGap: "x8a3fw1", alignItems: "x1qjc9v5", $$css: !0 },
      };
    function b(e, t) {
      var n = !1,
        r = function () {
          (o("WAWebModalManager").ModalManager.off(t, r),
            n ||
              o(
                "WAWebGroupHistorySenderUserJourneyLogger",
              ).GroupHistorySenderUserJourneyLogger.bottomsheetDismissed(e));
        };
      return {
        start: function () {
          (o(
            "WAWebGroupHistorySenderUserJourneyLogger",
          ).GroupHistorySenderUserJourneyLogger.bottomsheetDisplayed(e),
            o("WAWebModalManager").ModalManager.off(t, r),
            o("WAWebModalManager").ModalManager.on(t, r));
        },
        markConfirm: function () {
          n ||
            ((n = !0),
            o(
              "WAWebGroupHistorySenderUserJourneyLogger",
            ).GroupHistorySenderUserJourneyLogger.bottomsheetConfirmButtonClicked(
              e,
            ));
        },
        markCancel: function () {
          n ||
            ((n = !0),
            o(
              "WAWebGroupHistorySenderUserJourneyLogger",
            ).GroupHistorySenderUserJourneyLogger.bottomsheetCancelButtonClicked(
              e,
            ));
        },
      };
    }
    var v = {
        closeConfirm: o("WAWebModalManager").closeModalManager,
        closeCountModal: function () {
          (o("WAWebModalManager").ModalManager.closeSupportModal(),
            o("WAWebModalManager").ModalManager.close());
        },
        closeEvent: "close_modal",
        closeForParticipantList: o("WAWebModalManager").closeModalManager,
      },
      S = {
        closeConfirm: $,
        closeCountModal: $,
        closeEvent: "close_support",
        closeForParticipantList: function () {
          ($(), o("WAWebModalManager").closeModalManager());
        },
      };
    async function R(t, n, a, i, l, s, u) {
      l === void 0 && (l = o("WAWebWamEnumTsSurface").TS_SURFACE.GROUP_CHAT);
      var c = u === void 0 ? {} : u,
        d = c.keepsUnderlyingModalOpen,
        m = d === void 0 ? !1 : d;
      if (n.length !== 0) {
        var p = o("WAWebWidFactory").asGroupWidOrThrow(t),
          _ = r("WAWebGroupMetadataCollection").get(p);
        if (_ == null) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-history] post-join: missing groupMetadata ",
                  "",
                ])),
              p.toString(),
            )
            .sendLogs("group-history-post-join-missing-group");
          return;
        }
        var f = L(n),
          g = f.recipients,
          h = f.restrictedWids;
        if (g.length === 1) {
          await E(t, p, _, g[0], a, i, l, s, h, m);
          return;
        }
        await k(t, p, _, g, a, i, l, s, h, m);
      }
    }
    function L(e) {
      var t =
          e.length === 1
            ? o("WAWebGroupHistoryRestrictionHelper")
                .isPostJoinHistoryRestrictedWid
            : o("WAWebGroupHistoryRestrictionHelper").isHistoryRestrictedWid,
        n = e.filter(function (e) {
          return !t(e.id);
        });
      return n.length === 0
        ? { recipients: e, restrictedWids: [] }
        : {
            recipients: n,
            restrictedWids: e
              .filter(function (e) {
                return t(e.id);
              })
              .map(function (e) {
                return e.contact.id;
              }),
          };
    }
    async function E(e, t, n, a, i, l, u, c, d, m) {
      var p,
        _ = w(),
        f = (p = a.joinTime) != null ? p : i;
      if (f != null) {
        var y;
        try {
          y = await o(
            "WAWebGroupHistoryPostJoinEligibilityFull",
          ).isEligibleForPostJoinHistoryFull({
            groupMetadata: n,
            groupWid: t,
            joinTimeFallback: i,
            participant: a,
          });
        } catch (e) {
          (P(e), F());
          return;
        }
        if (!y.eligible) {
          (l != null &&
            o(
              "WAWebGroupHistorySenderUserJourneyLogger",
            ).GroupHistorySenderUserJourneyLogger.sendIneligibleAtCtaClick({
              ineligibleReason: o(
                "WAWebGroupHistorySenderUserJourneyLogger",
              ).mapEligibilityResultToIneligibleReason(y.reason),
              uiSurface: u,
            }),
            F());
          return;
        }
        var v = await N(a.contact.id, _),
          S = o("WAWebFrontendContactGetters").getFormattedShortName(a.contact),
          R = x(m),
          L =
            l != null
              ? b(
                  { bundleSendSource: l, recipientCount: 1, uiSurface: u },
                  R.closeEvent,
                )
              : null,
          E = async function (s, m) {
            L == null || L.markConfirm();
            var r = o(
                "WAWebGroupHistoryPostJoinEligibility",
              ).getPostJoinHistoryWindowEnd(a.id, f),
              p;
            try {
              p = await o(
                "WAWebGroupHistoryPostJoinEligibilityFull",
              ).isEligibleForPostJoinHistoryFull({
                groupMetadata: n,
                groupWid: t,
                joinTimeFallback: i,
                participant: a,
                windowEnd: r,
              });
            } catch (e) {
              (m(), P(e), F());
              return;
            }
            if ((m(), !p.eligible)) {
              (l != null &&
                o(
                  "WAWebGroupHistorySenderUserJourneyLogger",
                ).GroupHistorySenderUserJourneyLogger.sendIneligibleAtSendClick(
                  {
                    ineligibleReason: o(
                      "WAWebGroupHistorySenderUserJourneyLogger",
                    ).mapEligibilityResultToIneligibleReason(p.reason),
                    uiSurface: u,
                  },
                ),
                F());
              return;
            }
            await V({
              bundleSendSource: l,
              contactName: S,
              groupHistorySystemMessageType: c,
              groupWid: e,
              messageCount: s,
              receiverWid: a.contact.id,
              restrictedWids: d,
              uiSurface: u,
              windowEnd: r,
            });
          },
          k = null,
          $ = function (t, n) {
            return W.sendUnlessNoticeOpens(function () {
              return E(t, n);
            });
          },
          M = y.messageCount;
        l != null &&
          o(
            "WAWebGroupHistorySenderUserJourneyLogger",
          ).GroupHistorySenderUserJourneyLogger.selectableMessagesLoaded({
            groupHistoryMessagesCount: M,
            uiSurface: u,
          });
        var O = function () {
            T({
              bundleSendSource: l,
              onDone: function (t) {
                ((k = t), $(t, R.closeCountModal));
              },
              totalMessages: M,
              uiSurface: u,
            });
          },
          B = g.jsx(r("WAWebGroupHistoryPostJoinConfirmPopup.react"), {
            title: g.jsxs(o("WAWebFlex.react").FlexColumn, {
              xstyle: C.titleHeader,
              children: [
                g.jsx("div", {
                  className: "x78zum5 xl56j7k",
                  "data-testid": "group-history-post-join-modal-avatar",
                  children: g.jsx(o("WAWebDetailImage.react").DetailImage, {
                    id: a.contact.id,
                    size: h,
                    onClick: function () {
                      return D(t, R.closeForParticipantList);
                    },
                  }),
                }),
                s._(/*BTDS*/ "", [s._param("contactName", S)]),
              ],
            }),
            okText: s._(/*BTDS*/ ""),
            onCancel: function () {
              (L == null || L.markCancel(), R.closeConfirm());
            },
            onConfirm: function () {
              return $(k, R.closeConfirm);
            },
            children: s._(/*BTDS*/ "", [
              s._param("contactName", S),
              s._param("recentMessagesLink", I(O)),
            ]),
          }),
          W = v(function () {
            (L == null || L.start(), A(B, t));
          });
      }
    }
    async function k(e, t, n, a, i, l, u, c, d, m) {
      var p;
      try {
        p = await o(
          "WAWebGroupHistoryPostJoinEligibilityFull",
        ).isEligibleForPostJoinHistoryFullMulti({
          groupMetadata: n,
          groupWid: t,
          joinTimeFallback: i,
          participants: a,
        });
      } catch (e) {
        (P(e), F());
        return;
      }
      if (p.eligible.length === 0) {
        if (l != null) {
          var _;
          o(
            "WAWebGroupHistorySenderUserJourneyLogger",
          ).GroupHistorySenderUserJourneyLogger.sendIneligibleAtCtaClick({
            ineligibleReason: o(
              "WAWebGroupHistorySenderUserJourneyLogger",
            ).mapEligibilityResultToIneligibleReason(
              (_ = p.ineligible[0]) == null ? void 0 : _.reason,
            ),
            uiSurface: u,
          });
        }
        O(p.ineligible);
        return;
      }
      var f = o("WAWebFrontendContactGetters").getFormattedShortName(
          a[0].contact,
        ),
        h = a.length - 1,
        y = x(m),
        v =
          l != null
            ? b(
                { bundleSendSource: l, recipientCount: a.length, uiSurface: u },
                y.closeEvent,
              )
            : null,
        S = async function (s, m) {
          v == null || v.markConfirm();
          var r;
          try {
            r = await o(
              "WAWebGroupHistoryPostJoinEligibilityFull",
            ).isEligibleForPostJoinHistoryFullMulti({
              groupMetadata: n,
              groupWid: t,
              joinTimeFallback: i,
              participants: a,
            });
          } catch (e) {
            (m(), P(e), F());
            return;
          }
          if ((m(), r.eligible.length === 0)) {
            if (l != null) {
              var p;
              o(
                "WAWebGroupHistorySenderUserJourneyLogger",
              ).GroupHistorySenderUserJourneyLogger.sendIneligibleAtSendClick({
                ineligibleReason: o(
                  "WAWebGroupHistorySenderUserJourneyLogger",
                ).mapEligibilityResultToIneligibleReason(
                  (p = r.ineligible[0]) == null ? void 0 : p.reason,
                ),
                uiSurface: u,
              });
            }
            O(r.ineligible);
            return;
          }
          (await H(e, r.eligible, i, s, l, u, c, d), B(r.ineligible));
        },
        R = p.messageCount;
      l != null &&
        o(
          "WAWebGroupHistorySenderUserJourneyLogger",
        ).GroupHistorySenderUserJourneyLogger.selectableMessagesLoaded({
          groupHistoryMessagesCount: R,
          uiSurface: u,
        });
      var L = function () {
        T({
          bundleSendSource: l,
          onDone: function (t) {
            S(t, y.closeCountModal);
          },
          totalMessages: R,
          uiSurface: u,
        });
      };
      (v == null || v.start(),
        A(
          g.jsx(r("WAWebGroupHistoryPostJoinConfirmPopup.react"), {
            title: g.jsxs(o("WAWebFlex.react").FlexColumn, {
              xstyle: C.titleHeader,
              children: [
                g.jsx(r("WAWebGroupHistoryParticipantAvatarRow.react"), {
                  participants: a,
                  onAvatarClick: function () {
                    return D(t, y.closeForParticipantList);
                  },
                }),
                s._(/*BTDS*/ "", [
                  s._plural(h, "number of other recipients"),
                  s._param("firstPersonName", f),
                ]),
              ],
            }),
            okText: s._(/*BTDS*/ ""),
            onCancel: function () {
              (v == null || v.markCancel(), y.closeConfirm());
            },
            onConfirm: function () {
              return S(null, y.closeConfirm);
            },
            children: s._(/*BTDS*/ "", [s._param("recentMessagesLink", I(L))]),
          }),
          t,
        ));
    }
    function I(e) {
      return g.jsx(r("WDSTextualLink.react"), {
        onClick: e,
        testid: "group-history-post-join-recent-messages-link",
        textConfig: "Body2",
        children: s._(/*BTDS*/ ""),
      });
    }
    I.displayName = I.name + " [from " + i.id + "]";
    function T(e) {
      var t = e.bundleSendSource,
        n = e.onDone,
        a = e.totalMessages,
        i = e.uiSurface;
      t != null &&
        o(
          "WAWebGroupHistorySenderUserJourneyLogger",
        ).GroupHistorySenderUserJourneyLogger.countChangeEntryPointClicked({
          groupHistoryMessagesCount: a,
          uiSurface: i,
        });
      var l = Math.min(
        o("WAWebABProps").getABPropConfigValue(
          "group_history_message_count_limit",
        ),
        a,
      );
      o("WAWebModalManager").ModalManager.openSupportModal(
        g.jsx(r("WAWebGroupHistorySendMessagesModal.react"), {
          currentMessageCount: a,
          selectedMessageCount: l,
          primaryButtonLabel: s._(/*BTDS*/ ""),
          onDone: n,
          onCountChanged: function (n) {
            t != null &&
              o(
                "WAWebGroupHistorySenderUserJourneyLogger",
              ).GroupHistorySenderUserJourneyLogger.countChanged({
                groupHistoryMessagesCount: n,
                uiSurface: i,
              });
          },
          onCancel: function () {
            return o("WAWebModalManager").ModalManager.closeSupportModal();
          },
        }),
      );
    }
    function D(e, t) {
      var n = o("WAWebChatCollection").ChatCollection.get(e);
      n != null &&
        (t(),
        o("WAWebCmd").Cmd.chatInfoDrawer(n, { scrollToParticipantList: !0 }));
    }
    function x(e) {
      var t = !1;
      return (
        e &&
          o("WAWebModalManager").ModalManager.exists(function (e) {
            t = e;
          }),
        t ? S : v
      );
    }
    function $() {
      o("WAWebModalManager").ModalManager.trigger("close_support");
    }
    function P(e) {
      o("WALogger")
        .ERROR(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[group-history] post-join eligibility probe failed",
            ])),
        )
        .catching(r("getErrorSafe")(e))
        .sendLogs("group-history-post-join-eligibility-failed");
    }
    async function N(e, t) {
      if (!o("WAWebGroupAgentProfileRouting").isViewerOwnLiveMuseAgent(e))
        return M;
      try {
        var n = await y(),
          a = n.openHistoryPopupWithMuseNotice;
        return function (n) {
          return a(e, n, t);
        };
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-history] post-join: failed to load WAWebGroupHistoryMuseNotice",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("group-history-post-join-muse-notice-load-failed"),
          function () {
            return (
              F(),
              {
                sendUnlessNoticeOpens: function () {
                  return Promise.resolve(!0);
                },
              }
            );
          }
        );
      }
    }
    function M(e) {
      return (
        e(),
        {
          sendUnlessNoticeOpens: async function (t) {
            return (await t(), !1);
          },
        }
      );
    }
    function w() {
      var e = !1;
      o("WAWebModalManager").ModalManager.exists(function (t) {
        e = t;
      });
      var t = !1,
        n = function () {
          ((t = !0),
            o("WAWebModalManager").ModalManager.off("close_modal", n),
            o("WAWebModalManager").ModalManager.off("open_modal", n));
        };
      return (
        o("WAWebModalManager").ModalManager.on("close_modal", n),
        o("WAWebModalManager").ModalManager.on("open_modal", n),
        {
          chat: o("WAWebChatCollection").ChatCollection.getActive(),
          hasModalChanged: function () {
            return t;
          },
          isOverModal: e,
        }
      );
    }
    function A(e, t) {
      try {
        o("WAWebModalManager").ModalManager.openSupportModal(
          g.jsx(o("WAWebErrorBoundary.react").ErrorBoundary, {
            name: "GroupHistoryPostJoinConfirmModal",
            onError: function (n) {
              o("WALogger")
                .ERROR(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "[group-history] post-join: confirm modal crashed while rendering for ",
                      "",
                    ])),
                  t.toLogString(),
                )
                .catching(r("getErrorSafe")(n))
                .sendLogs("group-history-post-join-modal-render-failed");
            },
            children: e,
          }),
        );
      } catch (e) {
        o("WALogger")
          .ERROR(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[group-history] post-join: failed to open the send-history confirm modal for ",
                "",
              ])),
            t.toLogString(),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("group-history-post-join-modal-open-failed");
      }
    }
    function F() {
      o("WAWebToastManager").ToastManager.open(
        g.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
      );
    }
    function O(e) {
      var t = W(e);
      if (t.length > 0 && t.length === e.length) {
        q(t);
        return;
      }
      F();
    }
    function B(e) {
      var t = W(e);
      t.length > 0 && q(t);
    }
    function W(e) {
      return e
        .filter(function (e) {
          return e.reason === "already_received";
        })
        .map(function (e) {
          return e.participant;
        });
    }
    function q(e) {
      if (e.length !== 0) {
        var t = o("WAWebFrontendContactGetters").getFormattedShortName(
            e[0].contact,
          ),
          n = e.length - 1;
        o("WAWebModalManager").ModalManager.openSupportModal(
          g.jsx(o("WAWebConfirmPopup.react").ConfirmPopup, {
            tsNavigationData: {
              surface: "unknown",
              viewName: "group-history-post-join-ineligible",
            },
            onOK: function () {
              return o("WAWebModalManager").ModalManager.closeSupportOrModal();
            },
            okText: s._(/*BTDS*/ ""),
            children: U(t, n),
          }),
        );
      }
    }
    function U(e, t) {
      return t === 0
        ? s._(/*BTDS*/ "", [s._param("memberName", e)])
        : s._(/*BTDS*/ "", [
            s._plural(t, "number of other members"),
            s._param("firstMemberName", e),
          ]);
    }
    U.displayName = U.name + " [from " + i.id + "]";
    async function V(e) {
      var t = e.bundleSendSource,
        n = e.contactName,
        a = e.groupHistorySystemMessageType,
        i = e.groupWid,
        l = e.messageCount,
        u = e.receiverWid,
        c = e.restrictedWids,
        d = e.uiSurface,
        m = e.windowEnd,
        _ = o("WAWebGroupHistoryRestrictionHelper").filterParticipants(
          [u].concat(c),
          function (e) {
            return (
              e !== u ||
              o(
                "WAWebGroupHistoryRestrictionHelper",
              ).isPostJoinHistoryRestrictedWid(e)
            );
          },
        ),
        f = _.historyReceivers,
        g = _.nonHistoryReceivers;
      if (f.length !== 0) {
        var h = o("WAWebWidToJid").widToGroupJid(i),
          y = G(t, a, f, d);
        try {
          var C = await o(
              "WAWebSendHistoryBundleAction",
            ).sendHistoryBundleAction(h, f, g, l, m, y),
            b = C.bundleAcked,
            v = C.noticeAcked;
          if (
            (o(
              "WAWebGroupHistoryShareToggleDefaultAction",
            ).setGroupHistoryShareToggleDefault(i, !0),
            o(
              "WAWebGroupHistoryGating",
            ).isGroupHistorySendOnceDefaultOnEnabled() &&
              o("WAWebGroupHistorySentOnceAction").markGroupHistorySentOnce(),
            !b)
          )
            return;
          (y != null &&
            o(
              "WAWebGroupHistorySenderUserJourneyLogger",
            ).GroupHistorySenderUserJourneyLogger.sendAcked(y, {
              bundleAcked: b,
              noticeAcked: v,
            }),
            o("WDSToastImperativeHost").showWDSToast({
              testid: "toast-body",
              align: "start",
              type: "default",
              Icon: r("WDSIconIcHistory.react"),
              message: s._(/*BTDS*/ "", [s._param("contactName", n)]),
            }));
        } catch (e) {
          o("WALogger")
            .ERROR(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-history] failed to send post-join history bundle: ",
                  "",
                ])),
              e,
            )
            .sendLogs("group-history-post-join-send-failed");
        }
      }
    }
    async function H(e, t, n, a, i, l, u, c) {
      var d = n != null ? n : t[0].joinTime;
      if (d != null) {
        var m = o("WAWebGroupHistoryRestrictionHelper").filterParticipants(
            [].concat(
              t.map(function (e) {
                return e.contact.id;
              }),
              c,
            ),
          ),
          p = m.historyReceivers,
          f = m.nonHistoryReceivers;
        if (p.length !== 0) {
          var g = o("WAWebFrontendContactGetters").getFormattedShortName(
              t[0].contact,
            ),
            h = t.length - 1,
            y = o("WAWebWidToJid").widToGroupJid(e),
            C = G(i, u, p, l);
          try {
            var b = await o(
                "WAWebSendHistoryBundleAction",
              ).sendHistoryBundleAction(y, p, f, a, d, C),
              v = b.bundleAcked,
              S = b.noticeAcked;
            if (
              (o(
                "WAWebGroupHistoryShareToggleDefaultAction",
              ).setGroupHistoryShareToggleDefault(e, !0),
              o(
                "WAWebGroupHistoryGating",
              ).isGroupHistorySendOnceDefaultOnEnabled() &&
                o("WAWebGroupHistorySentOnceAction").markGroupHistorySentOnce(),
              !v)
            )
              return;
            (C != null &&
              o(
                "WAWebGroupHistorySenderUserJourneyLogger",
              ).GroupHistorySenderUserJourneyLogger.sendAcked(C, {
                bundleAcked: v,
                noticeAcked: S,
              }),
              o("WDSToastImperativeHost").showWDSToast({
                testid: "toast-body",
                align: "start",
                type: "default",
                Icon: r("WDSIconIcHistory.react"),
                message: s._(/*BTDS*/ "", [
                  s._plural(h, "number of other recipients"),
                  s._param("firstPersonName", g),
                ]),
              }));
          } catch (e) {
            o("WALogger")
              .ERROR(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "[group-history] post-join multi send failed: ",
                    "",
                  ])),
                e,
              )
              .sendLogs("group-history-post-join-send-multi-failed");
          }
        }
      }
    }
    function G(e, t, n, r) {
      return e == null
        ? null
        : {
            bundleRecipientType: o(
              "WAWebGroupHistorySenderUserJourneyLogger",
            ).getBundleRecipientType(n),
            bundleSendSource: e,
            groupHistorySystemMessageType: t,
            recipientCount: n.length,
            uiSurface: r,
          };
    }
    l.startPostJoinSendFlow = R;
  },
  226,
);
