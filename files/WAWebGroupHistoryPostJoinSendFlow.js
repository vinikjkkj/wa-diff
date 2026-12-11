__d(
  "WAWebGroupHistoryPostJoinSendFlow",
  [
    "fbt",
    "WALogger",
    "WAWebABProps",
    "WAWebChatCollection",
    "WAWebCmd",
    "WAWebConfirmPopup.react",
    "WAWebDetailImage.react",
    "WAWebErrorBoundary.react",
    "WAWebFlex.react",
    "WAWebFrontendContactGetters",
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
    "WAWebModalManager",
    "WAWebSendHistoryBundleAction",
    "WAWebToast.react",
    "WAWebToastManager",
    "WAWebWamEnumTsSurface",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "WDSTextualLink.react",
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
      f = _ || (_ = o("react")),
      g = 64,
      h = {
        titleHeader: { rowGap: "x8a3fw1", alignItems: "x1qjc9v5", $$css: !0 },
      };
    function y(e, t) {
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
    var C = {
        closeConfirm: o("WAWebModalManager").closeModalManager,
        closeCountModal: function () {
          (o("WAWebModalManager").ModalManager.closeSupportModal(),
            o("WAWebModalManager").ModalManager.close());
        },
        closeEvent: "close_modal",
        closeForParticipantList: o("WAWebModalManager").closeModalManager,
      },
      b = {
        closeConfirm: D,
        closeCountModal: D,
        closeEvent: "close_support",
        closeForParticipantList: function () {
          (D(), o("WAWebModalManager").closeModalManager());
        },
      };
    async function v(t, n, a, i, l, s, u) {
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
        var f = S(n),
          g = f.recipients,
          h = f.restrictedWids;
        if (g.length === 1) {
          await R(t, p, _, g[0], a, i, l, s, h, m);
          return;
        }
        await L(t, p, _, g, a, i, l, s, h, m);
      }
    }
    function S(e) {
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
    async function R(e, t, n, a, i, l, u, c, d, m) {
      var p,
        _ = (p = a.joinTime) != null ? p : i;
      if (_ != null) {
        var C;
        try {
          C = await o(
            "WAWebGroupHistoryPostJoinEligibilityFull",
          ).isEligibleForPostJoinHistoryFull({
            groupMetadata: n,
            groupWid: t,
            joinTimeFallback: i,
            participant: a,
          });
        } catch (e) {
          (x(e), P());
          return;
        }
        if (!C.eligible) {
          (l != null &&
            o(
              "WAWebGroupHistorySenderUserJourneyLogger",
            ).GroupHistorySenderUserJourneyLogger.sendIneligibleAtCtaClick({
              ineligibleReason: o(
                "WAWebGroupHistorySenderUserJourneyLogger",
              ).mapEligibilityResultToIneligibleReason(C.reason),
              uiSurface: u,
            }),
            P());
          return;
        }
        var b = o("WAWebFrontendContactGetters").getFormattedShortName(
            a.contact,
          ),
          v = T(m),
          S =
            l != null
              ? y(
                  { bundleSendSource: l, recipientCount: 1, uiSurface: u },
                  v.closeEvent,
                )
              : null,
          R = async function (s, m) {
            S == null || S.markConfirm();
            var r = o(
                "WAWebGroupHistoryPostJoinEligibility",
              ).getPostJoinHistoryWindowEnd(a.id, _),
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
              (m(), x(e), P());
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
                P());
              return;
            }
            await O({
              bundleSendSource: l,
              contactName: b,
              groupHistorySystemMessageType: c,
              groupWid: e,
              messageCount: s,
              receiverWid: a.contact.id,
              restrictedWids: d,
              uiSurface: u,
              windowEnd: r,
            });
          },
          L = C.messageCount;
        l != null &&
          o(
            "WAWebGroupHistorySenderUserJourneyLogger",
          ).GroupHistorySenderUserJourneyLogger.selectableMessagesLoaded({
            groupHistoryMessagesCount: L,
            uiSurface: u,
          });
        var D = function () {
          k({
            bundleSendSource: l,
            onDone: function (t) {
              R(t, v.closeCountModal);
            },
            totalMessages: L,
            uiSurface: u,
          });
        };
        (S == null || S.start(),
          $(
            f.jsx(r("WAWebGroupHistoryPostJoinConfirmPopup.react"), {
              title: f.jsxs(o("WAWebFlex.react").FlexColumn, {
                xstyle: h.titleHeader,
                children: [
                  f.jsx("div", {
                    className: "x78zum5 xl56j7k",
                    "data-testid": "group-history-post-join-modal-avatar",
                    children: f.jsx(o("WAWebDetailImage.react").DetailImage, {
                      id: a.contact.id,
                      size: g,
                      onClick: function () {
                        return I(t, v.closeForParticipantList);
                      },
                    }),
                  }),
                  s._(/*BTDS*/ "", [s._param("contactName", b)]),
                ],
              }),
              okText: s._(/*BTDS*/ ""),
              onCancel: function () {
                (S == null || S.markCancel(), v.closeConfirm());
              },
              onConfirm: function () {
                return R(null, v.closeConfirm);
              },
              children: s._(/*BTDS*/ "", [
                s._param("contactName", b),
                s._param("recentMessagesLink", E(D)),
              ]),
            }),
            t,
          ));
      }
    }
    async function L(e, t, n, a, i, l, u, c, d, m) {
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
        (x(e), P());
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
        N(p.ineligible);
        return;
      }
      var g = o("WAWebFrontendContactGetters").getFormattedShortName(
          a[0].contact,
        ),
        C = a.length - 1,
        b = T(m),
        v =
          l != null
            ? y(
                { bundleSendSource: l, recipientCount: a.length, uiSurface: u },
                b.closeEvent,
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
            (m(), x(e), P());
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
            N(r.ineligible);
            return;
          }
          (await B(e, r.eligible, i, s, l, u, c, d), M(r.ineligible));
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
        k({
          bundleSendSource: l,
          onDone: function (t) {
            S(t, b.closeCountModal);
          },
          totalMessages: R,
          uiSurface: u,
        });
      };
      (v == null || v.start(),
        $(
          f.jsx(r("WAWebGroupHistoryPostJoinConfirmPopup.react"), {
            title: f.jsxs(o("WAWebFlex.react").FlexColumn, {
              xstyle: h.titleHeader,
              children: [
                f.jsx(r("WAWebGroupHistoryParticipantAvatarRow.react"), {
                  participants: a,
                  onAvatarClick: function () {
                    return I(t, b.closeForParticipantList);
                  },
                }),
                s._(/*BTDS*/ "", [
                  s._plural(C, "number of other recipients"),
                  s._param("firstPersonName", g),
                ]),
              ],
            }),
            okText: s._(/*BTDS*/ ""),
            onCancel: function () {
              (v == null || v.markCancel(), b.closeConfirm());
            },
            onConfirm: function () {
              return S(null, b.closeConfirm);
            },
            children: s._(/*BTDS*/ "", [s._param("recentMessagesLink", E(L))]),
          }),
          t,
        ));
    }
    function E(e) {
      return f.jsx(r("WDSTextualLink.react"), {
        onClick: e,
        testid: "group-history-post-join-recent-messages-link",
        textConfig: "Body2",
        children: s._(/*BTDS*/ ""),
      });
    }
    E.displayName = E.name + " [from " + i.id + "]";
    function k(e) {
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
        f.jsx(r("WAWebGroupHistorySendMessagesModal.react"), {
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
    function I(e, t) {
      var n = o("WAWebChatCollection").ChatCollection.get(e);
      n != null &&
        (t(),
        o("WAWebCmd").Cmd.chatInfoDrawer(n, { scrollToParticipantList: !0 }));
    }
    function T(e) {
      var t = !1;
      return (
        e &&
          o("WAWebModalManager").ModalManager.exists(function (e) {
            t = e;
          }),
        t ? b : C
      );
    }
    function D() {
      o("WAWebModalManager").ModalManager.trigger("close_support");
    }
    function x(e) {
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
    function $(e, t) {
      try {
        o("WAWebModalManager").ModalManager.openSupportModal(
          f.jsx(o("WAWebErrorBoundary.react").ErrorBoundary, {
            name: "GroupHistoryPostJoinConfirmModal",
            onError: function (n) {
              o("WALogger")
                .ERROR(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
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
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[group-history] post-join: failed to open the send-history confirm modal for ",
                "",
              ])),
            t.toLogString(),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("group-history-post-join-modal-open-failed");
      }
    }
    function P() {
      o("WAWebToastManager").ToastManager.open(
        f.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
      );
    }
    function N(e) {
      var t = w(e);
      if (t.length > 0 && t.length === e.length) {
        A(t);
        return;
      }
      P();
    }
    function M(e) {
      var t = w(e);
      t.length > 0 && A(t);
    }
    function w(e) {
      return e
        .filter(function (e) {
          return e.reason === "already_received";
        })
        .map(function (e) {
          return e.participant;
        });
    }
    function A(e) {
      if (e.length !== 0) {
        var t = o("WAWebFrontendContactGetters").getFormattedShortName(
            e[0].contact,
          ),
          n = e.length - 1;
        o("WAWebModalManager").ModalManager.openSupportModal(
          f.jsx(o("WAWebConfirmPopup.react").ConfirmPopup, {
            tsNavigationData: {
              surface: "unknown",
              viewName: "group-history-post-join-ineligible",
            },
            onOK: function () {
              return o("WAWebModalManager").ModalManager.closeSupportOrModal();
            },
            okText: s._(/*BTDS*/ ""),
            children: F(t, n),
          }),
        );
      }
    }
    function F(e, t) {
      return t === 0
        ? s._(/*BTDS*/ "", [s._param("memberName", e)])
        : s._(/*BTDS*/ "", [
            s._plural(t, "number of other members"),
            s._param("firstMemberName", e),
          ]);
    }
    F.displayName = F.name + " [from " + i.id + "]";
    async function O(e) {
      var t = e.bundleSendSource,
        n = e.contactName,
        r = e.groupHistorySystemMessageType,
        a = e.groupWid,
        i = e.messageCount,
        l = e.receiverWid,
        u = e.restrictedWids,
        c = e.uiSurface,
        d = e.windowEnd,
        p = o("WAWebGroupHistoryRestrictionHelper").filterParticipants(
          [l].concat(u),
          function (e) {
            return (
              e !== l ||
              o(
                "WAWebGroupHistoryRestrictionHelper",
              ).isPostJoinHistoryRestrictedWid(e)
            );
          },
        ),
        _ = p.historyReceivers,
        g = p.nonHistoryReceivers;
      if (_.length !== 0) {
        var h = o("WAWebWidToJid").widToGroupJid(a),
          y = W(t, r, _, c);
        try {
          var C = await o(
              "WAWebSendHistoryBundleAction",
            ).sendHistoryBundleAction(h, _, g, i, d, y),
            b = C.bundleAcked,
            v = C.noticeAcked;
          if (
            (o(
              "WAWebGroupHistoryShareToggleDefaultAction",
            ).setGroupHistoryShareToggleDefault(a, !0),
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
            o("WAWebToastManager").ToastManager.open(
              f.jsx(o("WAWebToast.react").Toast, {
                msg: s._(/*BTDS*/ "", [s._param("contactName", n)]),
              }),
            ));
        } catch (e) {
          o("WALogger")
            .ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-history] failed to send post-join history bundle: ",
                  "",
                ])),
              e,
            )
            .sendLogs("group-history-post-join-send-failed");
        }
      }
    }
    async function B(e, t, n, r, a, i, l, u) {
      var c = n != null ? n : t[0].joinTime;
      if (c != null) {
        var d = o("WAWebGroupHistoryRestrictionHelper").filterParticipants(
            [].concat(
              t.map(function (e) {
                return e.contact.id;
              }),
              u,
            ),
          ),
          m = d.historyReceivers,
          _ = d.nonHistoryReceivers;
        if (m.length !== 0) {
          var g = o("WAWebFrontendContactGetters").getFormattedShortName(
              t[0].contact,
            ),
            h = t.length - 1,
            y = o("WAWebWidToJid").widToGroupJid(e),
            C = W(a, l, m, i);
          try {
            var b = await o(
                "WAWebSendHistoryBundleAction",
              ).sendHistoryBundleAction(y, m, _, r, c, C),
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
              o("WAWebToastManager").ToastManager.open(
                f.jsx(o("WAWebToast.react").Toast, {
                  msg: s._(/*BTDS*/ "", [
                    s._plural(h, "number of other recipients"),
                    s._param("firstPersonName", g),
                  ]),
                }),
              ));
          } catch (e) {
            o("WALogger")
              .ERROR(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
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
    function W(e, t, n, r) {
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
    l.startPostJoinSendFlow = v;
  },
  226,
);
