__d(
  "MAIBALWIFormProposalCardView",
  [
    "fbt",
    "AdsCurrencyFormatter",
    "GeoBaseText.react",
    "GeoButton.react",
    "GeoFlexbox.react",
    "GeoHStack.react",
    "GeoText.react",
    "GeoVStack.react",
    "MAIBALWIDurationFieldCopy",
    "MAIBALWIFieldCopy",
    "MAIBALWIFormProposalResult",
    "MAIBALWIStartDateFieldCopy",
    "MAIBASelectableCardsLayout.react",
    "ReactDOM",
    "fbs",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    (o("MAIBALWIFieldCopy").registerLWIFieldCopy(
      "daily_budget",
      o("MAIBALWIFormProposalResult").budgetFieldCopy,
    ),
      o("MAIBALWIFieldCopy").registerLWIFieldCopy(
        "duration_days",
        o("MAIBALWIDurationFieldCopy").durationFieldCopy,
      ),
      o("MAIBALWIFieldCopy").registerLWIFieldCopy(
        "start_date",
        o("MAIBALWIStartDateFieldCopy").startDateFieldCopy,
      ),
      o("MAIBALWIFieldCopy").registerLWIFieldCopy(
        "goal",
        o("MAIBALWIFormProposalResult").goalFieldCopy,
      ),
      o("MAIBALWIFieldCopy").registerLWIFieldCopy(
        "cta",
        o("MAIBALWIFormProposalResult").ctaFieldCopy,
      ),
      o("MAIBALWIFieldCopy").registerLWIFieldCopy(
        "audience_age",
        o("MAIBALWIFormProposalResult").audienceAgeFieldCopy,
      ),
      o("MAIBALWIFieldCopy").registerLWIFieldCopy(
        "audience_custom",
        o("MAIBALWIFormProposalResult").audienceCustomFieldCopy,
      ),
      o("MAIBALWIFieldCopy").registerLWIFieldCopy(
        "audience_gender",
        o("MAIBALWIFormProposalResult").audienceGenderFieldCopy,
      ),
      o("MAIBALWIFieldCopy").registerLWIFieldCopy(
        "audience_interests",
        o("MAIBALWIFormProposalResult").audienceInterestsFieldCopy,
      ),
      o("MAIBALWIFieldCopy").registerLWIFieldCopy(
        "audience_location",
        o("MAIBALWIFormProposalResult").audienceLocationFieldCopy,
      ));
    var c = "\xA0";
    function d(e) {
      return e === "goal"
        ? s._(/*BTDS*/ "")
        : e === "cta"
          ? s._(/*BTDS*/ "")
          : e === "duration_days"
            ? s._(/*BTDS*/ "")
            : e === "start_date"
              ? s._(/*BTDS*/ "")
              : e === "audience_age"
                ? s._(/*BTDS*/ "")
                : e === "audience_custom"
                  ? s._(/*BTDS*/ "")
                  : e === "audience_gender"
                    ? s._(/*BTDS*/ "")
                    : e === "audience_interests"
                      ? s._(/*BTDS*/ "")
                      : e === "audience_location"
                        ? s._(/*BTDS*/ "")
                        : s._(/*BTDS*/ "");
    }
    function m(e) {
      return (e == null ? void 0 : e.status) === "ok" &&
        (e.field === "audience_age" ||
          e.field === "audience_custom" ||
          e.field === "audience_gender" ||
          e.field === "audience_interests" ||
          e.field === "audience_location") &&
        e.regulated != null
        ? o("MAIBALWIFormProposalResult").describeLWIAudienceRegulated(
            e.regulated,
          )
        : null;
    }
    function p(e) {
      var t = e == null ? void 0 : e.receipt;
      return (e == null ? void 0 : e.action) === "apply" &&
        t != null &&
        (t.status === "applied" ||
          t.status === "adjusted" ||
          t.status === "committed_unsettled") &&
        (t.field === "audience_age" ||
          t.field === "audience_gender" ||
          t.field === "audience_interests" ||
          t.field === "audience_location") &&
        t.audienceSwitch != null
        ? o("MAIBALWIFormProposalResult").describeLWIAudienceSwitch()
        : null;
    }
    function _(e, t, n, r) {
      var o,
        a,
        i,
        l,
        s =
          (e == null ? void 0 : e.status) === "ok" &&
          e.field === "daily_budget" &&
          e.to !== e.requested
            ? r(e.to)
            : null,
        u = null;
      (((e == null ? void 0 : e.status) === "ok" &&
        e.field === (t == null ? void 0 : t.field) &&
        e.field !== "duration_days" &&
        e.field !== "start_date") ||
        ((e == null ? void 0 : e.status) === "refused" && e.display != null)) &&
        (u = e.display);
      var c =
          (t == null ? void 0 : t.field) === "daily_budget"
            ? r(t.fromMinor)
            : (o = (a = u) == null ? void 0 : a.from) != null
              ? o
              : n.from,
        d =
          (t == null ? void 0 : t.field) === "daily_budget"
            ? r(t.toMinor)
            : (i = (l = u) == null ? void 0 : l.requested) != null
              ? i
              : n.to;
      return { from: c, titles: u, to: d, willSet: s };
    }
    function f(e, t, n, r, a, i) {
      return e
        ? s._(/*BTDS*/ "")
        : t
          ? s._(/*BTDS*/ "")
          : n
            ? s._(/*BTDS*/ "")
            : a != null
              ? o("MAIBALWIFieldCopy").describeLWIFieldResult(r, a, i)
              : null;
    }
    function g(e, t, n, r, a, i) {
      var l;
      return t != null
        ? o("MAIBALWIFieldCopy").describeLWIFieldRefusal(e, t, "preview")
        : n
          ? s._(/*BTDS*/ "", [s._param("amount", r != null ? r : a)])
          : r != null
            ? s._(/*BTDS*/ "", [s._param("amount", r)])
            : (l = i == null ? void 0 : i.note) != null
              ? l
              : null;
    }
    function h(e, t, n, o) {
      return u.jsxs(r("GeoFlexbox.react"), {
        direction: "row",
        gap: 8,
        wrap: "wrap",
        children: [
          e.map(function (e, o) {
            var a = e.onApply,
              i = e.toMinor;
            if (a == null || i == null) return null;
            var l = n(i);
            return u.jsx(
              r("GeoButton.react"),
              {
                ariaLabel: s._(/*BTDS*/ "", [
                  s._param("field", t),
                  s._param("amount", l),
                ]),
                label: s._(/*BTDS*/ "", [s._param("amount", l)]),
                loggingName: "MAIBALWIFormProposalApplyChoice",
                onClick: a,
                variant: o === 0 ? "primary" : "default",
              },
              o,
            );
          }),
          e.some(function (e) {
            return e.onApply != null;
          })
            ? o
            : null,
        ],
      });
    }
    h.displayName = h.name + " [from " + i.id + "]";
    function y(e) {
      var t,
        n,
        a,
        i = e.choices,
        l = i === void 0 ? null : i,
        y = e.command,
        C = e.isDismissed,
        b = e.isDowngraded,
        v = b === void 0 ? !1 : b,
        S = e.isHandledEarlier,
        R = e.isPending,
        L = R === void 0 ? !1 : R,
        E = e.isPressed,
        k = e.isUndoDisabled,
        I = k === void 0 ? !1 : k,
        T = e.onApply,
        D = e.onSeeOtherOptions,
        x = e.onShow,
        $ = e.onUndo,
        P = e.preview,
        N = e.proposal,
        M = e.refused,
        w = e.result,
        A = e.retry,
        F = e.row,
        O = F === void 0 ? null : F,
        B = e.textRef,
        W = w == null ? void 0 : w.receipt,
        q =
          W != null && W.status !== "refused" && W.field === "goal"
            ? (t = W.budgetSideEffect) == null
              ? void 0
              : t.currency
            : null,
        U = function (t) {
          return o("AdsCurrencyFormatter").formatCurrencyFullFormat(
            q != null ? q : N.currency,
            t,
            !1,
            !0,
          );
        },
        V =
          N.field === "duration_days"
            ? o("MAIBALWIDurationFieldCopy").getLWIDurationCardCopy(
                N,
                P,
                E ? null : w,
              )
            : N.field === "start_date"
              ? o("MAIBALWIStartDateFieldCopy").getLWIStartDateCardCopy(N, P)
              : null,
        H = _(P, y, N, U),
        G = H.from,
        z = H.titles,
        j = H.to,
        K = H.willSet,
        Q =
          W != null &&
          W.status !== "refused" &&
          W.field !== "daily_budget" &&
          W.field !== "duration_days" &&
          W.field !== "start_date"
            ? W.display.from
            : G,
        X = d(N.field),
        Y = m(P),
        J = O == null ? p(w) : null,
        Z =
          ($ != null || (O == null ? void 0 : O.isUndoOffered) === !0) &&
          w != null
            ? o("MAIBALWIFieldCopy").describeLWIFieldUndoDisclosure(
                N.field,
                w.receipt,
              )
            : null,
        ee = f(C, E, S, N.field, w, U),
        te = g(N.field, M, v, K, j, V),
        ne =
          (N.field !== "goal" && N.field !== "cta") || M == null || z != null,
        re = u.jsx(r("GeoButton.react"), {
          ariaLabel: s._(/*BTDS*/ "", [s._param("field", X)]),
          label: s._(/*BTDS*/ ""),
          loggingName: "MAIBALWIFormProposalSeeOtherOptions",
          onClick: function () {
            return D(
              r("fbs")
                ._(/*BTDS*/ "", [r("fbs")._param("field", String(X))])
                .toString(),
            );
          },
          variant: "default",
        }),
        oe =
          ee == null
            ? null
            : u.jsxs(u.Fragment, {
                children: [
                  u.jsx(r("GeoText.react"), { children: ee }),
                  (V == null ? void 0 : V.resultNote) == null
                    ? null
                    : u.jsxs(u.Fragment, {
                        children: [
                          " ",
                          u.jsx(r("GeoText.react"), { children: V.resultNote }),
                        ],
                      }),
                  J == null
                    ? null
                    : u.jsxs(u.Fragment, {
                        children: [
                          " ",
                          u.jsx(r("GeoText.react"), { children: J }),
                        ],
                      }),
                  A == null
                    ? null
                    : u.jsxs(u.Fragment, {
                        children: [
                          " ",
                          u.jsx(r("GeoText.react"), {
                            children: o(
                              "MAIBALWIFieldCopy",
                            ).describeLWIFieldResult(N.field, A, U),
                          }),
                        ],
                      }),
                  Z == null
                    ? null
                    : u.jsxs(u.Fragment, {
                        children: [
                          " ",
                          u.jsx(r("GeoText.react"), { children: Z }),
                        ],
                      }),
                ],
              }),
        ae = u.jsxs(u.Fragment, {
          children: [
            ne
              ? u.jsx(r("GeoText.react"), {
                  children:
                    O != null
                      ? o(
                          "MAIBALWIFormProposalResult",
                        ).describeLWIAudienceRowChange(N.field, G, j)
                      : o("MAIBALWIFieldCopy").describeLWIFieldProposal(
                          N.field,
                          G,
                          j,
                        ),
                })
              : null,
            te == null
              ? null
              : u.jsxs(u.Fragment, {
                  children: [" ", u.jsx(r("GeoText.react"), { children: te })],
                }),
            V == null
              ? void 0
              : V.concerns.map(function (e, t) {
                  return u.jsxs(
                    u.Fragment,
                    {
                      children: [
                        " ",
                        u.jsx(r("GeoText.react"), { children: e }),
                      ],
                    },
                    t,
                  );
                }),
            Y == null
              ? null
              : u.jsxs(u.Fragment, {
                  children: [" ", u.jsx(r("GeoText.react"), { children: Y })],
                }),
          ],
        }),
        ie = L
          ? u.jsx(r("GeoText.react"), { children: c })
          : ee != null
            ? oe
            : l != null
              ? u.jsxs(u.Fragment, {
                  children: [
                    u.jsx(r("GeoText.react"), {
                      children: o(
                        "MAIBALWIFormProposalResult",
                      ).describeLWIBudgetChoice(G),
                    }),
                    M == null
                      ? null
                      : u.jsxs(u.Fragment, {
                          children: [
                            " ",
                            u.jsx(r("GeoText.react"), {
                              children: o(
                                "MAIBALWIFieldCopy",
                              ).describeLWIFieldRefusal(N.field, M, "preview"),
                            }),
                          ],
                        }),
                  ],
                })
              : ae,
        le =
          x != null
            ? u.jsx(r("GeoButton.react"), {
                ariaLabel: s._(/*BTDS*/ "", [s._param("field", X)]),
                label: s._(/*BTDS*/ ""),
                loggingName: "MAIBALWIFormProposalShow",
                onClick: x,
                variant: "default",
              })
            : null;
      if (O != null) {
        var se = o("MAIBALWIFormProposalResult").getLWIProposalFieldTitle(
            N.field,
          ),
          ue =
            (w == null ? void 0 : w.action) === "apply" &&
            W != null &&
            W.status !== "refused" &&
            W.field !== "daily_budget" &&
            W.field !== "duration_days" &&
            W.field !== "start_date"
              ? W.display
              : null,
          ce = L
            ? u.jsx(r("GeoText.react"), { children: c })
            : ue != null
              ? u.jsx(r("GeoText.react"), {
                  children: o(
                    "MAIBALWIFormProposalResult",
                  ).describeLWIAudienceRowChange(
                    N.field,
                    ue.from,
                    ue.requested,
                  ),
                })
              : ee != null && S && w == null && !E && !C
                ? u.jsx(r("GeoText.react"), { children: ee })
                : ae,
          de = w != null && !E && !C ? oe : null,
          me = O.receiptTarget;
        return u.jsxs(
          o("MAIBASelectableCardsLayout.react").MAIBASelectableCardsRow,
          {
            isLast: O.isLast,
            children: [
              u.jsxs(
                o("MAIBASelectableCardsLayout.react")
                  .MAIBASelectableCardsRowBody,
                {
                  children: [
                    u.jsx(r("GeoBaseText.react"), {
                      color: "heading",
                      size: "value",
                      weight: "bold",
                      children: se,
                    }),
                    u.jsx("div", {
                      ref: B,
                      role: "status",
                      tabIndex: -1,
                      children: ce,
                    }),
                    le == null
                      ? null
                      : u.jsx(r("GeoHStack.react"), {
                          context: "container",
                          relation: "related",
                          children: le,
                        }),
                  ],
                },
              ),
              me == null
                ? null
                : o("ReactDOM").createPortal(
                    u.jsx(
                      "div",
                      babelHelpers.extends(
                        {},
                        { 0: {}, 1: { className: "x1xmf6yo" } }[
                          (de != null) << 0
                        ],
                        { children: de },
                      ),
                    ),
                    me,
                  ),
              O.isCheckable
                ? u.jsx(
                    o("MAIBASelectableCardsLayout.react")
                      .MAIBASelectableCardsCheckbox,
                    {
                      isChecked: O.isChecked,
                      isDisabled: O.isDisabled,
                      label: s._(/*BTDS*/ "", [s._param("change", se)]),
                      onChange: O.onToggle,
                    },
                  )
                : null,
            ],
          },
        );
      }
      return u.jsxs(r("GeoVStack.react"), {
        context: "component",
        relation: "unrelated",
        children: [
          u.jsx("div", { ref: B, role: "status", tabIndex: -1, children: ie }),
          !L && l != null && ee == null
            ? h(l, X, U, re)
            : !L && (T != null || $ != null || x != null)
              ? u.jsxs(r("GeoHStack.react"), {
                  context: "container",
                  relation: "related",
                  children: [
                    T != null
                      ? u.jsxs(u.Fragment, {
                          children: [
                            u.jsx(r("GeoButton.react"), {
                              ariaLabel:
                                (n = V == null ? void 0 : V.apply) != null
                                  ? n
                                  : s._(/*BTDS*/ "", [
                                      s._param("field", X),
                                      s._param(
                                        "amount",
                                        K != null
                                          ? K
                                          : o(
                                              "MAIBALWIFieldCopy",
                                            ).describeLWIFieldValue(N.field, j),
                                      ),
                                    ]),
                              label: s._(/*BTDS*/ ""),
                              loggingName: "MAIBALWIFormProposalApply",
                              onClick: T,
                              variant: "primary",
                            }),
                            re,
                          ],
                        })
                      : null,
                    $ != null
                      ? u.jsx(r("GeoButton.react"), {
                          ariaLabel:
                            (a = V == null ? void 0 : V.undo) != null
                              ? a
                              : s._(/*BTDS*/ "", [
                                  s._param("field", X),
                                  s._param(
                                    "amount",
                                    o(
                                      "MAIBALWIFieldCopy",
                                    ).describeLWIFieldValue(N.field, Q),
                                  ),
                                ]),
                          isDisabled: I,
                          label: s._(/*BTDS*/ ""),
                          loggingName: "MAIBALWIFormProposalUndo",
                          onClick: $,
                          variant: "default",
                        })
                      : null,
                    le,
                  ],
                })
              : null,
        ],
      });
    }
    ((y.displayName = y.name + " [from " + i.id + "]"), (l.default = y));
  },
  226,
);
