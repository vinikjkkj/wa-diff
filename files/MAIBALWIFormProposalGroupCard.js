__d(
  "MAIBALWIFormProposalGroupCard",
  [
    "fbt",
    "AdsALSubsurface",
    "AdsALSurface",
    "AdsALSurfaceMAIBAPlugin",
    "GeoBaseText.react",
    "GeoButton.react",
    "GeoStatusIcon.react",
    "GeoText.react",
    "MAIBAApplyProgressCard.react",
    "MAIBACollapsibleUserBubble.react",
    "MAIBALWIFormProposalCard",
    "MAIBALWIFormProposalForm",
    "MAIBALWIFormProposalGroup",
    "MAIBALWIFormProposalResult",
    "MAIBAMessageContext",
    "MAIBASelectableCardsLayout.react",
    "MAIBASubsurfaces",
    "fbs",
    "getLWIMessageFinality",
    "parseLWIFormProposal",
    "react",
    "useJSON",
    "useMAIBASendMessageFromInsideChat",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = e,
      d = c.useMemo,
      m = c.useRef,
      p = c.useState,
      _ = c.useSyncExternalStore,
      f = "lwi_copilot_audience";
    function g(e, t) {
      return (
        e > 0 &&
        t.length === e &&
        t.every(function (e) {
          return e.isTaken && e.isClean;
        })
      );
    }
    function h(e) {
      var t,
        n,
        a,
        i,
        l,
        c,
        h,
        y,
        C,
        b,
        v = e.attributesJsons,
        S = o("MAIBAMessageContext").useMAIBAMessageContext(),
        R = S.externalConversationId,
        L = o("MAIBALWIFormProposalGroup").getLWIProposalReplyKey(S),
        E =
          S.isFromHistory === !0 ||
          r("getLWIMessageFinality")(S.streamingState) !== "pending",
        k =
          R == null || L === "" || !E
            ? null
            : o("MAIBALWIFormProposalGroup").getLWIProposalGroupKey(R, L),
        I = r("useMAIBASendMessageFromInsideChat")(),
        T = _(
          o("MAIBALWIFormProposalGroup").subscribeToLWIProposalGroups,
          function () {
            return k == null
              ? o("MAIBALWIFormProposalGroup").EMPTY_LWI_PROPOSAL_GROUP_STATE
              : o("MAIBALWIFormProposalGroup").readLWIProposalGroupState(k);
          },
        ),
        D = r("useJSON")(T),
        x = p(!1),
        $ = x[0],
        P = x[1],
        N = p(!1),
        M = N[0],
        w = N[1],
        A = p(null),
        F = A[0],
        O = A[1],
        B = m(null),
        W = d(
          function () {
            return v.map(function (e) {
              var t, n;
              return (t =
                (n = o("parseLWIFormProposal").parseLWIFormProposal(e)) == null
                  ? void 0
                  : n.field) != null
                ? t
                : "";
            });
          },
          [v],
        ),
        q = d(
          function () {
            var e;
            return (e = D == null ? void 0 : D.applied) != null ? e : [];
          },
          [D],
        ),
        U = d(
          function () {
            var e;
            return new Set(
              (e = D == null ? void 0 : D.deselected) != null ? e : [],
            );
          },
          [D],
        ),
        V = (t = D == null ? void 0 : D.attempts.length) != null ? t : 0,
        H = (n = D == null ? void 0 : D.pressDone) != null ? n : null,
        G = (a = D == null ? void 0 : D.pressCount) != null ? a : 0,
        z = (D == null ? void 0 : D.pressed) === !0,
        j = z || H != null,
        K = j
          ? 0
          : (i = D == null ? void 0 : D.actionable.length) != null
            ? i
            : 0,
        Q = $ || M || (D == null ? void 0 : D.running) === !0,
        X = G > 0 && j,
        Y = (l = D == null ? void 0 : D.undoDone) != null ? l : null,
        J = (c = D == null ? void 0 : D.undoCount) != null ? c : 0,
        Z = J > 0,
        ee = (h = D == null ? void 0 : D.pressOutcomes) != null ? h : [],
        te = (y = D == null ? void 0 : D.undoOutcomes) != null ? y : [],
        ne = g(G, ee),
        re = X && H == null && ne,
        oe = Z && Y == null && ne && g(J, te),
        ae = H == null && Y == null && !(Z ? oe : re),
        ie =
          ae &&
          !Z &&
          ee.some(function (e) {
            return e.isSavedAudienceSwitch === !0;
          }),
        le = _(
          o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm,
          function () {
            return q.some(function (e) {
              return o("MAIBALWIFormProposalForm").isLWIApplySnapshotDirty(e);
            });
          },
        ),
        se = d(
          function () {
            return k == null
              ? null
              : { group_id: L, group_size: String(v.length) };
          },
          [v.length, k, L],
        ),
        ue = {
          "bot-response-id": (C = S.botResponseId) != null ? C : "",
          "external-conversation-id": R != null ? R : "",
          "log-source": f,
          "offline-threading-id": (b = S.offlineThreadingId) != null ? b : "",
          "option-count": String(v.length),
          "selection-mode": "multi",
        },
        ce = function () {
          var e;
          k == null ||
            Q ||
            V === 0 ||
            (P(!0),
            (e = B.current) == null || e.focus(),
            o("MAIBALWIFormProposalGroup")
              .pressLWIProposalGroup(
                k,
                babelHelpers.extends({}, se, {
                  group_selected: String(V),
                  trigger: "group",
                }),
              )
              .then(function () {
                return P(!1);
              }));
        },
        de = function () {
          var e;
          k == null ||
            Q ||
            (w(!0),
            (e = B.current) == null || e.focus(),
            o("MAIBALWIFormProposalGroup")
              .pressLWIProposalGroupUndo(
                k,
                babelHelpers.extends({}, se, {
                  group_selected: String(q.length),
                  trigger: "group",
                }),
              )
              .then(function () {
                return w(!1);
              }));
        },
        me = function () {
          k == null ||
            R == null ||
            o("MAIBALWIFormProposalGroup").dismissLWIProposalGroup(k) === 0 ||
            I({
              externalConversationId: R,
              isSentFromOutOfChat: !1,
              message: r("fbs")._(/*BTDS*/ "").toString(),
              originComponent: "MAIBALWIFormProposalGroupCard",
            });
        };
      return u.jsxs(r("AdsALSurface"), {
        metadata: ue,
        subsurface: o("AdsALSubsurface").getDynamicSubsurface(
          r("MAIBASubsurfaces").SELECTABLE_CARDS +
            ":" +
            f +
            ":" +
            (L === "" ? "unknown" : L),
        ),
        surface: r("AdsALSurfaceMAIBAPlugin"),
        uiEventMetadata: { click: babelHelpers.extends({}, ue) },
        children: [
          u.jsxs(
            o("MAIBASelectableCardsLayout.react").MAIBASelectableCardsCard,
            {
              testid: void 0,
              children: [
                u.jsx(
                  o("MAIBASelectableCardsLayout.react")
                    .MAIBASelectableCardsHeader,
                  { heading: s._(/*BTDS*/ "") },
                ),
                v.map(function (e, t) {
                  return u.jsx(
                    r("AdsALSurface"),
                    {
                      subsurface: o("AdsALSubsurface").getDynamicSubsurface(
                        r("MAIBASubsurfaces").SELECTABLE_CARDS +
                          "_option_" +
                          W[t],
                      ),
                      surface: r("AdsALSurfaceMAIBAPlugin"),
                      uiEventMetadata: {
                        click: babelHelpers.extends({}, ue, { action: W[t] }),
                      },
                      children: u.jsx(r("MAIBALWIFormProposalCard"), {
                        attributesJson: e,
                        row: {
                          groupKey: k,
                          index: t,
                          isLast: t === v.length - 1 && K === 0,
                          isLocked: j,
                          isRunning: Q,
                          isSelected: !U.has(e),
                          logExtra: se,
                          onToggle: function () {
                            k != null &&
                              !Q &&
                              o(
                                "MAIBALWIFormProposalGroup",
                              ).toggleLWIProposalGroupRow(k, e);
                          },
                          receiptTarget: F,
                        },
                      }),
                    },
                    e,
                  );
                }),
                K > 0
                  ? u.jsxs(
                      o("MAIBASelectableCardsLayout.react")
                        .MAIBASelectableCardsActions,
                      {
                        children: [
                          u.jsx(r("GeoButton.react"), {
                            "data-testid": void 0,
                            isDisabled: Q || V === 0,
                            label:
                              V > 0
                                ? s._(/*BTDS*/ "", [s._plural(V, "number")])
                                : s._(/*BTDS*/ ""),
                            loggingName: "MAIBALWIFormProposalGroupApply",
                            onClick: ce,
                            variant: "primary",
                          }),
                          u.jsx(r("GeoButton.react"), {
                            "data-testid": void 0,
                            isDisabled: Q,
                            label: s._(/*BTDS*/ ""),
                            loggingName:
                              "MAIBALWIFormProposalGroupSeeOtherOptions",
                            onClick: me,
                            variant: "default",
                          }),
                        ],
                      },
                    )
                  : null,
              ],
            },
          ),
          u.jsxs("div", {
            ref: B,
            tabIndex: -1,
            children: [
              u.jsxs("div", {
                "aria-atomic": !1,
                role: "status",
                children: [
                  X
                    ? u.jsx("div", {
                        className: "xuk3077 x78zum5 xdt5ytf x14vqqas",
                        children: u.jsx(r("MAIBACollapsibleUserBubble.react"), {
                          messageContent: r("fbs")
                            ._(/*BTDS*/ "", [r("fbs")._plural(G, "number")])
                            .toString(),
                        }),
                      })
                    : null,
                  H != null
                    ? u.jsx("div", {
                        className: "x14vqqas",
                        children: u.jsx(r("MAIBAApplyProgressCard.react"), {
                          isDone: !1,
                          progress: Math.max(5, Math.round((100 * H) / G)),
                          title: s._(/*BTDS*/ ""),
                        }),
                      })
                    : null,
                  re
                    ? u.jsx("div", {
                        className: "x78zum5 xdt5ytf x14vqqas xp1r0qw",
                        children: u.jsx(r("GeoText.react"), {
                          children: s._(/*BTDS*/ ""),
                        }),
                      })
                    : null,
                  Z
                    ? u.jsx("div", {
                        className: "xuk3077 x78zum5 xdt5ytf x14vqqas",
                        children: u.jsx(r("MAIBACollapsibleUserBubble.react"), {
                          messageContent: r("fbs")._(/*BTDS*/ "").toString(),
                        }),
                      })
                    : null,
                  Y != null
                    ? u.jsx("div", {
                        className: "x14vqqas",
                        children: u.jsx(r("MAIBAApplyProgressCard.react"), {
                          isDone: !1,
                          progress: Math.max(5, Math.round((100 * Y) / J)),
                          title: s._(/*BTDS*/ ""),
                        }),
                      })
                    : null,
                  oe
                    ? u.jsxs("div", {
                        "data-testid": void 0,
                        className: "x78zum5 xdt5ytf x14vqqas xp1r0qw",
                        children: [
                          u.jsxs("div", {
                            className: "x6s0dn4 xfex06f x78zum5",
                            children: [
                              u.jsx(r("GeoStatusIcon.react"), {
                                size: 20,
                                status: "success",
                              }),
                              u.jsx(r("GeoBaseText.react"), {
                                color: "value",
                                size: "value",
                                weight: "bold",
                                children: s._(/*BTDS*/ ""),
                              }),
                            ],
                          }),
                          u.jsx(r("GeoText.react"), {
                            children: s._(/*BTDS*/ ""),
                          }),
                          u.jsx("ul", {
                            className:
                              "x78zum5 xdt5ytf xtaz4m5 xat24cr xdj266r x106a9eq x1r0jzty",
                            children: te.map(function (e) {
                              return u.jsxs(
                                "li",
                                {
                                  children: [
                                    u.jsx(r("GeoBaseText.react"), {
                                      color: "value",
                                      size: "value",
                                      weight: "bold",
                                      children: s._(/*BTDS*/ "", [
                                        s._param(
                                          "field",
                                          o(
                                            "MAIBALWIFormProposalResult",
                                          ).getLWIProposalFieldTitle(e.field),
                                        ),
                                      ]),
                                    }),
                                    " ",
                                    u.jsx(r("GeoText.react"), {
                                      children:
                                        e.value == null
                                          ? ""
                                          : e.field === "audience_location"
                                            ? o(
                                                "MAIBALWIFormProposalResult",
                                              ).formatLWIAudienceLocationList(
                                                e.value,
                                              )
                                            : e.value,
                                    }),
                                  ],
                                },
                                e.index,
                              );
                            }),
                          }),
                        ],
                      })
                    : null,
                  u.jsx("div", { hidden: !ae, ref: O }),
                  ie
                    ? u.jsx("div", {
                        className: "x78zum5 xdt5ytf x14vqqas xp1r0qw",
                        children: u.jsx(r("GeoText.react"), {
                          children: o(
                            "MAIBALWIFormProposalResult",
                          ).describeLWIAudienceSwitch(),
                        }),
                      })
                    : null,
                ],
              }),
              q.length > 0 && H == null && Y == null
                ? u.jsx("div", {
                    className: "x78zum5 x14vqqas",
                    children: u.jsx(r("GeoButton.react"), {
                      "data-testid": void 0,
                      isDisabled: Q || le,
                      label: s._(/*BTDS*/ ""),
                      loggingName: "MAIBALWIFormProposalGroupUndo",
                      onClick: de,
                      variant: "default",
                    }),
                  })
                : null,
            ],
          }),
        ],
      });
    }
    ((h.displayName = h.name + " [from " + i.id + "]"), (l.default = h));
  },
  226,
);
