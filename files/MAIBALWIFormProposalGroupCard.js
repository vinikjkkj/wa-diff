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
        J = Y
          ? 0
          : (i = P == null ? void 0 : P.actionable.length) != null
            ? i
            : 0,
        Z = M || F || (P == null ? void 0 : P.running) === !0,
        ee = Q > 0 && Y,
        te = (l = P == null ? void 0 : P.undoDone) != null ? l : null,
        ne = r("useLWIFormProposalShimmerHold")(te != null, V),
        re = (c = P == null ? void 0 : P.undoCount) != null ? c : 0,
        oe = re > 0,
        ae = (b = P == null ? void 0 : P.pressOutcomes) != null ? b : [],
        ie = (v = P == null ? void 0 : P.undoOutcomes) != null ? v : [],
        le = h(Q, ae),
        se = ee && !K && le,
        ue = oe && !ne && le && h(re, ie),
        ce = !K && !ne && !(oe ? ue : se),
        de = H.length > 0 && !K && !ne,
        me = y(ae),
        pe = C(me, ie, ce, oe, de),
        _e = _(
          o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm,
          function () {
            return H.some(function (e) {
              return o("MAIBALWIFormProposalForm").isLWIApplySnapshotDirty(e);
            });
          },
        ),
        fe = d(
          function () {
            return D == null
              ? null
              : { group_id: I, group_size: String(L.length) };
          },
          [L.length, D, I],
        ),
        ge = {
          "bot-response-id": (S = E.botResponseId) != null ? S : "",
          "external-conversation-id": k != null ? k : "",
          "log-source": f,
          "offline-threading-id": (R = E.offlineThreadingId) != null ? R : "",
          "option-count": String(L.length),
          "selection-mode": "multi",
        },
        he = function () {
          var e;
          D == null ||
            Z ||
            z === 0 ||
            (w(!0),
            (e = U.current) == null || e.focus(),
            o("MAIBALWIFormProposalGroup")
              .pressLWIProposalGroup(
                D,
                babelHelpers.extends({}, fe, {
                  group_selected: String(z),
                  trigger: "group",
                }),
              )
              .then(function () {
                return w(!1);
              }));
        },
        ye = function () {
          var e;
          D == null ||
            Z ||
            (O(!0),
            (e = U.current) == null || e.focus(),
            o("MAIBALWIFormProposalGroup")
              .pressLWIProposalGroupUndo(
                D,
                babelHelpers.extends({}, fe, {
                  group_selected: String(H.length),
                  trigger: "group",
                }),
              )
              .then(function () {
                return O(!1);
              }));
        },
        Ce = function () {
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
        metadata: ge,
        subsurface: o("AdsALSubsurface").getDynamicSubsurface(
          r("MAIBASubsurfaces").SELECTABLE_CARDS +
            ":" +
            f +
            ":" +
            (I === "" ? "unknown" : I),
        ),
        surface: r("AdsALSurfaceMAIBAPlugin"),
        uiEventMetadata: { click: babelHelpers.extends({}, ge) },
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
                        click: babelHelpers.extends({}, ge, { action: V[t] }),
                      },
                      children: u.jsx(r("MAIBALWIFormProposalCard"), {
                        attributesJson: e,
                        row: {
                          groupKey: D,
                          index: t,
                          isLast: t === L.length - 1 && J === 0,
                          isLocked: Y,
                          isRunning: Z,
                          isSelected: !G.has(e),
                          logExtra: fe,
                          onToggle: function () {
                            D != null &&
                              !Z &&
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
                J > 0
                  ? u.jsxs(
                      o("MAIBASelectableCardsLayout.react")
                        .MAIBASelectableCardsActions,
                      {
                        children: [
                          u.jsx(r("GeoButton.react"), {
                            "data-testid": void 0,
                            isDisabled: Z || z === 0,
                            label:
                              z > 0
                                ? s._(/*BTDS*/ "", [s._plural(z, "number")])
                                : s._(/*BTDS*/ ""),
                            loggingName: "MAIBALWIFormProposalGroupApply",
                            onClick: he,
                            variant: "primary",
                          }),
                          u.jsx(r("GeoButton.react"), {
                            "data-testid": void 0,
                            isDisabled: Z,
                            label: s._(/*BTDS*/ ""),
                            loggingName:
                              "MAIBALWIFormProposalGroupSeeOtherOptions",
                            onClick: Ce,
                            variant: "default",
                          }),
                        ],
                      },
                    )
                  : null,
              ],
            },
          ),
          u.jsxs(r("MAIBALWIFormProposalPressTimeline"), {
            actions: de
              ? u.jsx(r("GeoButton.react"), {
                  "data-testid": void 0,
                  isDisabled: Z || _e,
                  label: s._(/*BTDS*/ ""),
                  loggingName: "MAIBALWIFormProposalGroupUndo",
                  onClick: ye,
                  variant: "default",
                })
              : null,
            presses: [
              ee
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
                    result: se
                      ? u.jsx("div", {
                          className: "x78zum5 xdt5ytf x14vqqas xp1r0qw",
                          children: u.jsx(r("GeoText.react"), {
                            children: s._(/*BTDS*/ ""),
                          }),
                        })
                      : null,
                  }
                : null,
              oe
                ? {
                    label: r("fbs")._(/*BTDS*/ "").toString(),
                    progress: ne
                      ? {
                          easeOverMs: g,
                          startedAt: P == null ? void 0 : P.runStartedAt,
                          title: s._(/*BTDS*/ ""),
                        }
                      : null,
                    result: ue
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
                              children: ie.map(function (e) {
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
                  { hidden: !ce, ref: q },
                  { 0: {}, 1: { className: "xg87l8a" } }[!!(ee || oe) << 0],
                ),
              ),
              pe.length > 0
                ? u.jsx("div", {
                    className: "x78zum5 xdt5ytf x14vqqas xp1r0qw",
                    children: pe.map(function (e, t) {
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
