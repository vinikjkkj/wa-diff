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
      f = "lwi_copilot_audience",
      g = 3e3;
    function h(e, t) {
      return (
        e > 0 &&
        t.length === e &&
        t.every(function (e) {
          return e.isTaken && e.isClean;
        })
      );
    }
    function y(e) {
      var t,
        n,
        a,
        i,
        l,
        c,
        y,
        C,
        b,
        v,
        S = e.attributesJsons,
        R = o("MAIBAMessageContext").useMAIBAMessageContext(),
        L = R.externalConversationId,
        E = o("MAIBALWIFormProposalGroup").getLWIProposalReplyKey(R),
        k =
          R.isFromHistory === !0 ||
          r("getLWIMessageFinality")(R.streamingState) !== "pending",
        I =
          L == null || E === "" || !k
            ? null
            : o("MAIBALWIFormProposalGroup").getLWIProposalGroupKey(L, E),
        T = r("useMAIBASendMessageFromInsideChat")(),
        D = _(
          o("MAIBALWIFormProposalGroup").subscribeToLWIProposalGroups,
          function () {
            return I == null
              ? o("MAIBALWIFormProposalGroup").EMPTY_LWI_PROPOSAL_GROUP_STATE
              : o("MAIBALWIFormProposalGroup").readLWIProposalGroupState(I);
          },
        ),
        x = r("useJSON")(D),
        $ = p(!1),
        P = $[0],
        N = $[1],
        M = p(!1),
        w = M[0],
        A = M[1],
        F = p(null),
        O = F[0],
        B = F[1],
        W = m(null),
        q = d(
          function () {
            return S.map(function (e) {
              var t, n;
              return (t =
                (n = o("parseLWIFormProposal").parseLWIFormProposal(e)) == null
                  ? void 0
                  : n.field) != null
                ? t
                : "";
            });
          },
          [S],
        ),
        U = d(
          function () {
            var e;
            return (e = x == null ? void 0 : x.applied) != null ? e : [];
          },
          [x],
        ),
        V = d(
          function () {
            var e;
            return new Set(
              (e = x == null ? void 0 : x.deselected) != null ? e : [],
            );
          },
          [x],
        ),
        H = (t = x == null ? void 0 : x.attempts.length) != null ? t : 0,
        G = (n = x == null ? void 0 : x.pressDone) != null ? n : null,
        z = (a = x == null ? void 0 : x.pressCount) != null ? a : 0,
        j = (x == null ? void 0 : x.pressed) === !0,
        K = j || G != null,
        Q = K
          ? 0
          : (i = x == null ? void 0 : x.actionable.length) != null
            ? i
            : 0,
        X = P || w || (x == null ? void 0 : x.running) === !0,
        Y = z > 0 && K,
        J = (l = x == null ? void 0 : x.undoDone) != null ? l : null,
        Z = (c = x == null ? void 0 : x.undoCount) != null ? c : 0,
        ee = Z > 0,
        te = (y = x == null ? void 0 : x.pressOutcomes) != null ? y : [],
        ne = (C = x == null ? void 0 : x.undoOutcomes) != null ? C : [],
        re = h(z, te),
        oe = Y && G == null && re,
        ae = ee && J == null && re && h(Z, ne),
        ie = G == null && J == null && !(ee ? ae : oe),
        le =
          ie &&
          !ee &&
          te.some(function (e) {
            return e.isSavedAudienceSwitch === !0;
          }),
        se = _(
          o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm,
          function () {
            return U.some(function (e) {
              return o("MAIBALWIFormProposalForm").isLWIApplySnapshotDirty(e);
            });
          },
        ),
        ue = d(
          function () {
            return I == null
              ? null
              : { group_id: E, group_size: String(S.length) };
          },
          [S.length, I, E],
        ),
        ce = {
          "bot-response-id": (b = R.botResponseId) != null ? b : "",
          "external-conversation-id": L != null ? L : "",
          "log-source": f,
          "offline-threading-id": (v = R.offlineThreadingId) != null ? v : "",
          "option-count": String(S.length),
          "selection-mode": "multi",
        },
        de = function () {
          var e;
          I == null ||
            X ||
            H === 0 ||
            (N(!0),
            (e = W.current) == null || e.focus(),
            o("MAIBALWIFormProposalGroup")
              .pressLWIProposalGroup(
                I,
                babelHelpers.extends({}, ue, {
                  group_selected: String(H),
                  trigger: "group",
                }),
              )
              .then(function () {
                return N(!1);
              }));
        },
        me = function () {
          var e;
          I == null ||
            X ||
            (A(!0),
            (e = W.current) == null || e.focus(),
            o("MAIBALWIFormProposalGroup")
              .pressLWIProposalGroupUndo(
                I,
                babelHelpers.extends({}, ue, {
                  group_selected: String(U.length),
                  trigger: "group",
                }),
              )
              .then(function () {
                return A(!1);
              }));
        },
        pe = function () {
          I == null ||
            L == null ||
            o("MAIBALWIFormProposalGroup").dismissLWIProposalGroup(I) === 0 ||
            T({
              externalConversationId: L,
              isSentFromOutOfChat: !1,
              message: r("fbs")._(/*BTDS*/ "").toString(),
              originComponent: "MAIBALWIFormProposalGroupCard",
            });
        };
      return u.jsxs(r("AdsALSurface"), {
        metadata: ce,
        subsurface: o("AdsALSubsurface").getDynamicSubsurface(
          r("MAIBASubsurfaces").SELECTABLE_CARDS +
            ":" +
            f +
            ":" +
            (E === "" ? "unknown" : E),
        ),
        surface: r("AdsALSurfaceMAIBAPlugin"),
        uiEventMetadata: { click: babelHelpers.extends({}, ce) },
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
                S.map(function (e, t) {
                  return u.jsx(
                    r("AdsALSurface"),
                    {
                      subsurface: o("AdsALSubsurface").getDynamicSubsurface(
                        r("MAIBASubsurfaces").SELECTABLE_CARDS +
                          "_option_" +
                          q[t],
                      ),
                      surface: r("AdsALSurfaceMAIBAPlugin"),
                      uiEventMetadata: {
                        click: babelHelpers.extends({}, ce, { action: q[t] }),
                      },
                      children: u.jsx(r("MAIBALWIFormProposalCard"), {
                        attributesJson: e,
                        row: {
                          groupKey: I,
                          index: t,
                          isLast: t === S.length - 1 && Q === 0,
                          isLocked: K,
                          isRunning: X,
                          isSelected: !V.has(e),
                          logExtra: ue,
                          onToggle: function () {
                            I != null &&
                              !X &&
                              o(
                                "MAIBALWIFormProposalGroup",
                              ).toggleLWIProposalGroupRow(I, e);
                          },
                          receiptTarget: O,
                        },
                      }),
                    },
                    e,
                  );
                }),
                Q > 0
                  ? u.jsxs(
                      o("MAIBASelectableCardsLayout.react")
                        .MAIBASelectableCardsActions,
                      {
                        children: [
                          u.jsx(r("GeoButton.react"), {
                            "data-testid": void 0,
                            isDisabled: X || H === 0,
                            label:
                              H > 0
                                ? s._(/*BTDS*/ "", [s._plural(H, "number")])
                                : s._(/*BTDS*/ ""),
                            loggingName: "MAIBALWIFormProposalGroupApply",
                            onClick: de,
                            variant: "primary",
                          }),
                          u.jsx(r("GeoButton.react"), {
                            "data-testid": void 0,
                            isDisabled: X,
                            label: s._(/*BTDS*/ ""),
                            loggingName:
                              "MAIBALWIFormProposalGroupSeeOtherOptions",
                            onClick: pe,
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
            ref: W,
            tabIndex: -1,
            children: [
              u.jsxs("div", {
                "aria-atomic": !1,
                role: "status",
                children: [
                  Y
                    ? u.jsx("div", {
                        className: "xuk3077 x78zum5 xdt5ytf x14vqqas",
                        children: u.jsx(r("MAIBACollapsibleUserBubble.react"), {
                          messageContent: r("fbs")
                            ._(/*BTDS*/ "", [r("fbs")._plural(z, "number")])
                            .toString(),
                        }),
                      })
                    : null,
                  G != null
                    ? u.jsx("div", {
                        className: "x14vqqas",
                        children: u.jsx(r("MAIBAApplyProgressCard.react"), {
                          easeOverMs: g,
                          isDone: !1,
                          progress: 5,
                          startedAt: x == null ? void 0 : x.runStartedAt,
                          title: s._(/*BTDS*/ ""),
                        }),
                      })
                    : null,
                  oe
                    ? u.jsx("div", {
                        className: "x78zum5 xdt5ytf x14vqqas xp1r0qw",
                        children: u.jsx(r("GeoText.react"), {
                          children: s._(/*BTDS*/ ""),
                        }),
                      })
                    : null,
                  ee
                    ? u.jsx("div", {
                        className: "xuk3077 x78zum5 xdt5ytf x14vqqas",
                        children: u.jsx(r("MAIBACollapsibleUserBubble.react"), {
                          messageContent: r("fbs")._(/*BTDS*/ "").toString(),
                        }),
                      })
                    : null,
                  J != null
                    ? u.jsx("div", {
                        className: "x14vqqas",
                        children: u.jsx(r("MAIBAApplyProgressCard.react"), {
                          easeOverMs: g,
                          isDone: !1,
                          progress: 5,
                          startedAt: x == null ? void 0 : x.runStartedAt,
                          title: s._(/*BTDS*/ ""),
                        }),
                      })
                    : null,
                  ae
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
                            children: ne.map(function (e) {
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
                  u.jsx("div", { hidden: !ie, ref: B }),
                  le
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
              U.length > 0 && G == null && J == null
                ? u.jsx("div", {
                    className: "x78zum5 x14vqqas",
                    children: u.jsx(r("GeoButton.react"), {
                      "data-testid": void 0,
                      isDisabled: X || se,
                      label: s._(/*BTDS*/ ""),
                      loggingName: "MAIBALWIFormProposalGroupUndo",
                      onClick: me,
                      variant: "default",
                    }),
                  })
                : null,
            ],
          }),
        ],
      });
    }
    ((y.displayName = y.name + " [from " + i.id + "]"), (l.default = y));
  },
  226,
);
