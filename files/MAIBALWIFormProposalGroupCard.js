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
    "MAIBALWIFormProposalCard",
    "MAIBALWIFormProposalForm",
    "MAIBALWIFormProposalGroup",
    "MAIBALWIFormProposalPressTimeline",
    "MAIBALWIFormProposalResult",
    "MAIBALatestTurnBoundary",
    "MAIBAMessageContext",
    "MAIBASelectableCardsLayout.react",
    "MAIBASubsurfaces",
    "fbs",
    "getLWIMessageFinality",
    "parseLWIFormProposal",
    "react",
    "useJSON",
    "useLWIFormProposalShimmerHold",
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
      var t;
      return (t = e.find(function (e) {
        return e.audienceSwitch != null;
      })) == null
        ? void 0
        : t.audienceSwitch;
    }
    function C(e, t, n, r, a) {
      var i = [];
      if (n) {
        var l = r
            ? o("MAIBALWIFormProposalResult").describeLWIAudienceSwitch(
                y(t),
                "undo",
              )
            : o("MAIBALWIFormProposalResult").describeLWIAudienceSwitch(
                e,
                "apply",
              ),
          s = a
            ? o("MAIBALWIFormProposalResult").describeLWIAudienceSwitch(
                e,
                "undoOffer",
              )
            : null;
        for (var u of [l, s]) u != null && i.push(u);
      }
      return i;
    }
    function b(e) {
      var t,
        n,
        a,
        i,
        l,
        c,
        b,
        v,
        S,
        R,
        L = e.attributesJsons,
        E = o("MAIBAMessageContext").useMAIBAMessageContext(),
        k = E.externalConversationId,
        I = o("MAIBALWIFormProposalGroup").getLWIProposalReplyKey(E),
        T =
          E.isFromHistory === !0 ||
          r("getLWIMessageFinality")(E.streamingState) !== "pending",
        D =
          k == null || I === "" || !T
            ? null
            : o("MAIBALWIFormProposalGroup").getLWIProposalGroupKey(k, I),
        x = r("useMAIBASendMessageFromInsideChat")(),
        $ = _(
          o("MAIBALWIFormProposalGroup").subscribeToLWIProposalGroups,
          function () {
            return D == null
              ? o("MAIBALWIFormProposalGroup").EMPTY_LWI_PROPOSAL_GROUP_STATE
              : o("MAIBALWIFormProposalGroup").readLWIProposalGroupState(D);
          },
        ),
        P = r("useJSON")($),
        N = p(!1),
        M = N[0],
        w = N[1],
        A = p(!1),
        F = A[0],
        O = A[1],
        B = p(null),
        W = B[0],
        q = B[1],
        U = m(null),
        V = d(
          function () {
            return L.map(function (e) {
              var t, n;
              return (t =
                (n = o("parseLWIFormProposal").parseLWIFormProposal(e)) == null
                  ? void 0
                  : n.field) != null
                ? t
                : "";
            });
          },
          [L],
        ),
        H = d(
          function () {
            var e;
            return (e = P == null ? void 0 : P.applied) != null ? e : [];
          },
          [P],
        ),
        G = d(
          function () {
            var e;
            return new Set(
              (e = P == null ? void 0 : P.deselected) != null ? e : [],
            );
          },
          [P],
        ),
        z = (t = P == null ? void 0 : P.attempts.length) != null ? t : 0,
        j = (n = P == null ? void 0 : P.pressDone) != null ? n : null,
        K = r("useLWIFormProposalShimmerHold")(j != null, V),
        Q = (a = P == null ? void 0 : P.pressCount) != null ? a : 0,
        X = (P == null ? void 0 : P.pressed) === !0,
        Y = X || K,
        J = M || F || (P == null ? void 0 : P.running) === !0,
        Z = o("MAIBALatestTurnBoundary").useIsInLatestTurn(),
        ee = !Z && !Y && !J && H.length === 0,
        te =
          Y || ee
            ? 0
            : (i = P == null ? void 0 : P.actionable.length) != null
              ? i
              : 0,
        ne = Q > 0 && Y,
        re = (l = P == null ? void 0 : P.undoDone) != null ? l : null,
        oe = r("useLWIFormProposalShimmerHold")(re != null, V),
        ae = (c = P == null ? void 0 : P.undoCount) != null ? c : 0,
        ie = ae > 0,
        le = (b = P == null ? void 0 : P.pressOutcomes) != null ? b : [],
        se = (v = P == null ? void 0 : P.undoOutcomes) != null ? v : [],
        ue = h(Q, le),
        ce = ne && !K && ue,
        de = ie && !oe && ue && h(ae, se),
        me = !K && !oe && !(ie ? de : ce),
        pe = H.length > 0 && !K && !oe,
        _e = y(le),
        fe = C(_e, se, me, ie, pe),
        ge = _(
          o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm,
          function () {
            return H.some(function (e) {
              return o("MAIBALWIFormProposalForm").isLWIApplySnapshotDirty(e);
            });
          },
        ),
        he = d(
          function () {
            return D == null
              ? null
              : { group_id: I, group_size: String(L.length) };
          },
          [L.length, D, I],
        ),
        ye = {
          "bot-response-id": (S = E.botResponseId) != null ? S : "",
          "external-conversation-id": k != null ? k : "",
          "log-source": f,
          "offline-threading-id": (R = E.offlineThreadingId) != null ? R : "",
          "option-count": String(L.length),
          "selection-mode": "multi",
        },
        Ce = function () {
          var e;
          D == null ||
            J ||
            z === 0 ||
            (w(!0),
            (e = U.current) == null || e.focus(),
            o("MAIBALWIFormProposalGroup")
              .pressLWIProposalGroup(
                D,
                babelHelpers.extends({}, he, {
                  group_selected: String(z),
                  trigger: "group",
                }),
              )
              .then(function () {
                return w(!1);
              }));
        },
        be = function () {
          var e;
          D == null ||
            J ||
            (O(!0),
            (e = U.current) == null || e.focus(),
            o("MAIBALWIFormProposalGroup")
              .pressLWIProposalGroupUndo(
                D,
                babelHelpers.extends({}, he, {
                  group_selected: String(H.length),
                  trigger: "group",
                }),
              )
              .then(function () {
                return O(!1);
              }));
        },
        ve = function () {
          D == null ||
            k == null ||
            o("MAIBALWIFormProposalGroup").dismissLWIProposalGroup(D) === 0 ||
            x({
              externalConversationId: k,
              isSentFromOutOfChat: !1,
              message: r("fbs")._(/*BTDS*/ "").toString(),
              originComponent: "MAIBALWIFormProposalGroupCard",
            });
        };
      return u.jsxs(r("AdsALSurface"), {
        metadata: ye,
        subsurface: o("AdsALSubsurface").getDynamicSubsurface(
          r("MAIBASubsurfaces").SELECTABLE_CARDS +
            ":" +
            f +
            ":" +
            (I === "" ? "unknown" : I),
        ),
        surface: r("AdsALSurfaceMAIBAPlugin"),
        uiEventMetadata: { click: babelHelpers.extends({}, ye) },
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
                L.map(function (e, t) {
                  return u.jsx(
                    r("AdsALSurface"),
                    {
                      subsurface: o("AdsALSubsurface").getDynamicSubsurface(
                        r("MAIBASubsurfaces").SELECTABLE_CARDS +
                          "_option_" +
                          V[t],
                      ),
                      surface: r("AdsALSurfaceMAIBAPlugin"),
                      uiEventMetadata: {
                        click: babelHelpers.extends({}, ye, { action: V[t] }),
                      },
                      children: u.jsx(r("MAIBALWIFormProposalCard"), {
                        attributesJson: e,
                        row: {
                          groupKey: D,
                          index: t,
                          isLast: t === L.length - 1 && te === 0,
                          isLocked: Y,
                          isRunning: J,
                          isSelected: !G.has(e),
                          logExtra: he,
                          onToggle: function () {
                            D != null &&
                              !J &&
                              o(
                                "MAIBALWIFormProposalGroup",
                              ).toggleLWIProposalGroupRow(D, e);
                          },
                          receiptTarget: W,
                        },
                      }),
                    },
                    e,
                  );
                }),
                te > 0
                  ? u.jsxs(
                      o("MAIBASelectableCardsLayout.react")
                        .MAIBASelectableCardsActions,
                      {
                        children: [
                          u.jsx(r("GeoButton.react"), {
                            "data-testid": void 0,
                            isDisabled: J || z === 0,
                            label:
                              z > 0
                                ? s._(/*BTDS*/ "", [s._plural(z, "number")])
                                : s._(/*BTDS*/ ""),
                            loggingName: "MAIBALWIFormProposalGroupApply",
                            onClick: Ce,
                            variant: "primary",
                          }),
                          u.jsx(r("GeoButton.react"), {
                            "data-testid": void 0,
                            isDisabled: J,
                            label: s._(/*BTDS*/ ""),
                            loggingName:
                              "MAIBALWIFormProposalGroupSeeOtherOptions",
                            onClick: ve,
                            variant: "default",
                          }),
                        ],
                      },
                    )
                  : null,
                ee
                  ? u.jsx(
                      o("MAIBASelectableCardsLayout.react")
                        .MAIBASelectableCardsActions,
                      {
                        children: u.jsx("div", {
                          "data-testid": void 0,
                          role: "status",
                          children: u.jsx(r("GeoText.react"), {
                            children: o(
                              "MAIBALWIFormProposalResult",
                            ).describeLWIProposalSuperseded(),
                          }),
                        }),
                      },
                    )
                  : null,
              ],
            },
          ),
          u.jsxs(r("MAIBALWIFormProposalPressTimeline"), {
            actions: pe
              ? u.jsx(r("GeoButton.react"), {
                  "data-testid": void 0,
                  isDisabled: J || ge,
                  label: s._(/*BTDS*/ ""),
                  loggingName: "MAIBALWIFormProposalGroupUndo",
                  onClick: be,
                  variant: "default",
                })
              : null,
            presses: [
              ne
                ? {
                    label: r("fbs")
                      ._(/*BTDS*/ "", [r("fbs")._plural(Q, "number")])
                      .toString(),
                    progress: K
                      ? {
                          easeOverMs: g,
                          startedAt: P == null ? void 0 : P.runStartedAt,
                          title: s._(/*BTDS*/ ""),
                        }
                      : null,
                    result: ce
                      ? u.jsx("div", {
                          className: "x78zum5 xdt5ytf x14vqqas xp1r0qw",
                          children: u.jsx(r("GeoText.react"), {
                            children: s._(/*BTDS*/ ""),
                          }),
                        })
                      : null,
                  }
                : null,
              ie
                ? {
                    label: r("fbs")._(/*BTDS*/ "").toString(),
                    progress: oe
                      ? {
                          easeOverMs: g,
                          startedAt: P == null ? void 0 : P.runStartedAt,
                          title: s._(/*BTDS*/ ""),
                        }
                      : null,
                    result: de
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
                              children: se.map(function (e) {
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
                                            ).getLWIProposalSettingName(
                                              e.field,
                                            ),
                                          ),
                                        ]),
                                      }),
                                      " ",
                                      u.jsx(r("GeoText.react"), {
                                        children:
                                          e.value == null
                                            ? ""
                                            : o(
                                                "MAIBALWIFormProposalResult",
                                              ).describeLWIAudienceRowValue(
                                                e.field,
                                                e.value,
                                              ),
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
                  }
                : null,
            ],
            ref: U,
            children: [
              u.jsx(
                "div",
                babelHelpers.extends(
                  { hidden: !me, ref: q },
                  { 0: {}, 1: { className: "xg87l8a" } }[!!(ne || ie) << 0],
                ),
              ),
              fe.length > 0
                ? u.jsx("div", {
                    className: "x78zum5 xdt5ytf x14vqqas xp1r0qw",
                    children: fe.map(function (e, t) {
                      return u.jsxs(
                        u.Fragment,
                        {
                          children: [
                            t > 0 ? " " : null,
                            u.jsx(r("GeoText.react"), { children: e }),
                          ],
                        },
                        t,
                      );
                    }),
                  })
                : null,
            ],
          }),
        ],
      });
    }
    ((b.displayName = b.name + " [from " + i.id + "]"), (l.default = b));
  },
  226,
);
