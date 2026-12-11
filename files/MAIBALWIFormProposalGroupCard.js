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
    function C(e) {
      var t,
        n,
        a,
        i,
        l,
        c,
        C,
        b,
        v,
        S,
        R = e.attributesJsons,
        L = o("MAIBAMessageContext").useMAIBAMessageContext(),
        E = L.externalConversationId,
        k = o("MAIBALWIFormProposalGroup").getLWIProposalReplyKey(L),
        I =
          L.isFromHistory === !0 ||
          r("getLWIMessageFinality")(L.streamingState) !== "pending",
        T =
          E == null || k === "" || !I
            ? null
            : o("MAIBALWIFormProposalGroup").getLWIProposalGroupKey(E, k),
        D = r("useMAIBASendMessageFromInsideChat")(),
        x = _(
          o("MAIBALWIFormProposalGroup").subscribeToLWIProposalGroups,
          function () {
            return T == null
              ? o("MAIBALWIFormProposalGroup").EMPTY_LWI_PROPOSAL_GROUP_STATE
              : o("MAIBALWIFormProposalGroup").readLWIProposalGroupState(T);
          },
        ),
        $ = r("useJSON")(x),
        P = p(!1),
        N = P[0],
        M = P[1],
        w = p(!1),
        A = w[0],
        F = w[1],
        O = p(null),
        B = O[0],
        W = O[1],
        q = m(null),
        U = d(
          function () {
            return R.map(function (e) {
              var t, n;
              return (t =
                (n = o("parseLWIFormProposal").parseLWIFormProposal(e)) == null
                  ? void 0
                  : n.field) != null
                ? t
                : "";
            });
          },
          [R],
        ),
        V = d(
          function () {
            var e;
            return (e = $ == null ? void 0 : $.applied) != null ? e : [];
          },
          [$],
        ),
        H = d(
          function () {
            var e;
            return new Set(
              (e = $ == null ? void 0 : $.deselected) != null ? e : [],
            );
          },
          [$],
        ),
        G = (t = $ == null ? void 0 : $.attempts.length) != null ? t : 0,
        z = (n = $ == null ? void 0 : $.pressDone) != null ? n : null,
        j = r("useLWIFormProposalShimmerHold")(z != null, U),
        K = (a = $ == null ? void 0 : $.pressCount) != null ? a : 0,
        Q = ($ == null ? void 0 : $.pressed) === !0,
        X = Q || j,
        Y = X
          ? 0
          : (i = $ == null ? void 0 : $.actionable.length) != null
            ? i
            : 0,
        J = N || A || ($ == null ? void 0 : $.running) === !0,
        Z = K > 0 && X,
        ee = (l = $ == null ? void 0 : $.undoDone) != null ? l : null,
        te = r("useLWIFormProposalShimmerHold")(ee != null, U),
        ne = (c = $ == null ? void 0 : $.undoCount) != null ? c : 0,
        re = ne > 0,
        oe = (C = $ == null ? void 0 : $.pressOutcomes) != null ? C : [],
        ae = (b = $ == null ? void 0 : $.undoOutcomes) != null ? b : [],
        ie = h(K, oe),
        le = Z && !j && ie,
        se = re && !te && ie && h(ne, ae),
        ue = !j && !te && !(re ? se : le),
        ce = V.length > 0 && !j && !te,
        de = y(oe),
        me = [];
      if (ue) {
        var pe = re
            ? o("MAIBALWIFormProposalResult").describeLWIAudienceSwitch(
                y(ae),
                "undo",
              )
            : o("MAIBALWIFormProposalResult").describeLWIAudienceSwitch(
                de,
                "apply",
              ),
          _e = ce
            ? o("MAIBALWIFormProposalResult").describeLWIAudienceSwitch(
                de,
                "undoOffer",
              )
            : null;
        for (var fe of [pe, _e]) fe != null && me.push(fe);
      }
      var ge = _(
          o("MAIBALWIFormProposalForm").subscribeToLWIFormProposalForm,
          function () {
            return V.some(function (e) {
              return o("MAIBALWIFormProposalForm").isLWIApplySnapshotDirty(e);
            });
          },
        ),
        he = d(
          function () {
            return T == null
              ? null
              : { group_id: k, group_size: String(R.length) };
          },
          [R.length, T, k],
        ),
        ye = {
          "bot-response-id": (v = L.botResponseId) != null ? v : "",
          "external-conversation-id": E != null ? E : "",
          "log-source": f,
          "offline-threading-id": (S = L.offlineThreadingId) != null ? S : "",
          "option-count": String(R.length),
          "selection-mode": "multi",
        },
        Ce = function () {
          var e;
          T == null ||
            J ||
            G === 0 ||
            (M(!0),
            (e = q.current) == null || e.focus(),
            o("MAIBALWIFormProposalGroup")
              .pressLWIProposalGroup(
                T,
                babelHelpers.extends({}, he, {
                  group_selected: String(G),
                  trigger: "group",
                }),
              )
              .then(function () {
                return M(!1);
              }));
        },
        be = function () {
          var e;
          T == null ||
            J ||
            (F(!0),
            (e = q.current) == null || e.focus(),
            o("MAIBALWIFormProposalGroup")
              .pressLWIProposalGroupUndo(
                T,
                babelHelpers.extends({}, he, {
                  group_selected: String(V.length),
                  trigger: "group",
                }),
              )
              .then(function () {
                return F(!1);
              }));
        },
        ve = function () {
          T == null ||
            E == null ||
            o("MAIBALWIFormProposalGroup").dismissLWIProposalGroup(T) === 0 ||
            D({
              externalConversationId: E,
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
            (k === "" ? "unknown" : k),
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
                R.map(function (e, t) {
                  return u.jsx(
                    r("AdsALSurface"),
                    {
                      subsurface: o("AdsALSubsurface").getDynamicSubsurface(
                        r("MAIBASubsurfaces").SELECTABLE_CARDS +
                          "_option_" +
                          U[t],
                      ),
                      surface: r("AdsALSurfaceMAIBAPlugin"),
                      uiEventMetadata: {
                        click: babelHelpers.extends({}, ye, { action: U[t] }),
                      },
                      children: u.jsx(r("MAIBALWIFormProposalCard"), {
                        attributesJson: e,
                        row: {
                          groupKey: T,
                          index: t,
                          isLast: t === R.length - 1 && Y === 0,
                          isLocked: X,
                          isRunning: J,
                          isSelected: !H.has(e),
                          logExtra: he,
                          onToggle: function () {
                            T != null &&
                              !J &&
                              o(
                                "MAIBALWIFormProposalGroup",
                              ).toggleLWIProposalGroupRow(T, e);
                          },
                          receiptTarget: B,
                        },
                      }),
                    },
                    e,
                  );
                }),
                Y > 0
                  ? u.jsxs(
                      o("MAIBASelectableCardsLayout.react")
                        .MAIBASelectableCardsActions,
                      {
                        children: [
                          u.jsx(r("GeoButton.react"), {
                            "data-testid": void 0,
                            isDisabled: J || G === 0,
                            label:
                              G > 0
                                ? s._(/*BTDS*/ "", [s._plural(G, "number")])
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
              ],
            },
          ),
          u.jsxs(r("MAIBALWIFormProposalPressTimeline"), {
            actions: ce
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
              Z
                ? {
                    label: r("fbs")
                      ._(/*BTDS*/ "", [r("fbs")._plural(K, "number")])
                      .toString(),
                    progress: j
                      ? {
                          easeOverMs: g,
                          startedAt: $ == null ? void 0 : $.runStartedAt,
                          title: s._(/*BTDS*/ ""),
                        }
                      : null,
                    result: le
                      ? u.jsx("div", {
                          className: "x78zum5 xdt5ytf x14vqqas xp1r0qw",
                          children: u.jsx(r("GeoText.react"), {
                            children: s._(/*BTDS*/ ""),
                          }),
                        })
                      : null,
                  }
                : null,
              re
                ? {
                    label: r("fbs")._(/*BTDS*/ "").toString(),
                    progress: te
                      ? {
                          easeOverMs: g,
                          startedAt: $ == null ? void 0 : $.runStartedAt,
                          title: s._(/*BTDS*/ ""),
                        }
                      : null,
                    result: se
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
                              children: ae.map(function (e) {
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
                  }
                : null,
            ],
            ref: q,
            children: [
              u.jsx(
                "div",
                babelHelpers.extends(
                  { hidden: !ue, ref: W },
                  { 0: {}, 1: { className: "xg87l8a" } }[!!(Z || re) << 0],
                ),
              ),
              me.length > 0
                ? u.jsx("div", {
                    className: "x78zum5 xdt5ytf x14vqqas xp1r0qw",
                    children: me.map(function (e, t) {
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
    ((C.displayName = C.name + " [from " + i.id + "]"), (l.default = C));
  },
  226,
);
