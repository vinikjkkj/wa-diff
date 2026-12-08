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
    function p(e, t, n, r) {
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
    function _(e, t, n, r, a, i) {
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
    function f(e, t, n, r, a, i) {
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
    function g(e, t, n, o) {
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
    g.displayName = g.name + " [from " + i.id + "]";
    function h(e) {
      var t,
        n,
        a,
        i = e.choices,
        l = i === void 0 ? null : i,
        h = e.command,
        y = e.isDismissed,
        C = e.isDowngraded,
        b = C === void 0 ? !1 : C,
        v = e.isHandledEarlier,
        S = e.isPending,
        R = S === void 0 ? !1 : S,
        L = e.isPressed,
        E = e.isUndoDisabled,
        k = E === void 0 ? !1 : E,
        I = e.onApply,
        T = e.onSeeOtherOptions,
        D = e.onShow,
        x = e.onUndo,
        $ = e.preview,
        P = e.proposal,
        N = e.refused,
        M = e.result,
        w = e.retry,
        A = e.row,
        F = A === void 0 ? null : A,
        O = e.textRef,
        B = M == null ? void 0 : M.receipt,
        W =
          B != null && B.status !== "refused" && B.field === "goal"
            ? (t = B.budgetSideEffect) == null
              ? void 0
              : t.currency
            : null,
        q = function (t) {
          return o("AdsCurrencyFormatter").formatCurrencyFullFormat(
            W != null ? W : P.currency,
            t,
            !1,
            !0,
          );
        },
        U =
          P.field === "duration_days"
            ? o("MAIBALWIDurationFieldCopy").getLWIDurationCardCopy(
                P,
                $,
                L ? null : M,
              )
            : P.field === "start_date"
              ? o("MAIBALWIStartDateFieldCopy").getLWIStartDateCardCopy(P, $)
              : null,
        V = p($, h, P, q),
        H = V.from,
        G = V.titles,
        z = V.to,
        j = V.willSet,
        K =
          B != null &&
          B.status !== "refused" &&
          B.field !== "daily_budget" &&
          B.field !== "duration_days" &&
          B.field !== "start_date"
            ? B.display.from
            : H,
        Q = d(P.field),
        X = m($),
        Y =
          (x != null || (F == null ? void 0 : F.isUndoOffered) === !0) &&
          M != null
            ? o("MAIBALWIFieldCopy").describeLWIFieldUndoDisclosure(
                P.field,
                M.receipt,
              )
            : null,
        J = _(y, L, v, P.field, M, q),
        Z = f(P.field, N, b, j, z, U),
        ee =
          (P.field !== "goal" && P.field !== "cta") || N == null || G != null,
        te = u.jsx(r("GeoButton.react"), {
          ariaLabel: s._(/*BTDS*/ "", [s._param("field", Q)]),
          label: s._(/*BTDS*/ ""),
          loggingName: "MAIBALWIFormProposalSeeOtherOptions",
          onClick: function () {
            return T(
              r("fbs")
                ._(/*BTDS*/ "", [r("fbs")._param("field", String(Q))])
                .toString(),
            );
          },
          variant: "default",
        }),
        ne =
          J == null
            ? null
            : u.jsxs(u.Fragment, {
                children: [
                  u.jsx(r("GeoText.react"), { children: J }),
                  (U == null ? void 0 : U.resultNote) == null
                    ? null
                    : u.jsxs(u.Fragment, {
                        children: [
                          " ",
                          u.jsx(r("GeoText.react"), { children: U.resultNote }),
                        ],
                      }),
                  w == null
                    ? null
                    : u.jsxs(u.Fragment, {
                        children: [
                          " ",
                          u.jsx(r("GeoText.react"), {
                            children: o(
                              "MAIBALWIFieldCopy",
                            ).describeLWIFieldResult(P.field, w, q),
                          }),
                        ],
                      }),
                  Y == null
                    ? null
                    : u.jsxs(u.Fragment, {
                        children: [
                          " ",
                          u.jsx(r("GeoText.react"), { children: Y }),
                        ],
                      }),
                ],
              }),
        re = u.jsxs(u.Fragment, {
          children: [
            ee
              ? u.jsx(r("GeoText.react"), {
                  children: o("MAIBALWIFieldCopy").describeLWIFieldProposal(
                    P.field,
                    H,
                    z,
                  ),
                })
              : null,
            Z == null
              ? null
              : u.jsxs(u.Fragment, {
                  children: [" ", u.jsx(r("GeoText.react"), { children: Z })],
                }),
            U == null
              ? void 0
              : U.concerns.map(function (e, t) {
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
            X == null
              ? null
              : u.jsxs(u.Fragment, {
                  children: [" ", u.jsx(r("GeoText.react"), { children: X })],
                }),
          ],
        }),
        oe = R
          ? u.jsx(r("GeoText.react"), { children: c })
          : J != null
            ? ne
            : l != null
              ? u.jsxs(u.Fragment, {
                  children: [
                    u.jsx(r("GeoText.react"), {
                      children: o(
                        "MAIBALWIFormProposalResult",
                      ).describeLWIBudgetChoice(H),
                    }),
                    N == null
                      ? null
                      : u.jsxs(u.Fragment, {
                          children: [
                            " ",
                            u.jsx(r("GeoText.react"), {
                              children: o(
                                "MAIBALWIFieldCopy",
                              ).describeLWIFieldRefusal(P.field, N, "preview"),
                            }),
                          ],
                        }),
                  ],
                })
              : re,
        ae =
          D != null
            ? u.jsx(r("GeoButton.react"), {
                ariaLabel: s._(/*BTDS*/ "", [s._param("field", Q)]),
                label: s._(/*BTDS*/ ""),
                loggingName: "MAIBALWIFormProposalShow",
                onClick: D,
                variant: "default",
              })
            : null;
      if (F != null) {
        var ie = o("MAIBALWIFormProposalResult").getLWIProposalFieldTitle(
            P.field,
          ),
          le =
            (M == null ? void 0 : M.action) === "apply" &&
            B != null &&
            B.status !== "refused" &&
            B.field !== "daily_budget" &&
            B.field !== "duration_days" &&
            B.field !== "start_date"
              ? B.display
              : null,
          se = R
            ? u.jsx(r("GeoText.react"), { children: c })
            : le != null
              ? u.jsx(r("GeoText.react"), {
                  children: o("MAIBALWIFieldCopy").describeLWIFieldProposal(
                    P.field,
                    le.from,
                    le.requested,
                  ),
                })
              : J != null && v && M == null && !L && !y
                ? u.jsx(r("GeoText.react"), { children: J })
                : re,
          ue = M != null && !L && !y ? ne : null,
          ce = F.receiptTarget;
        return u.jsxs(
          o("MAIBASelectableCardsLayout.react").MAIBASelectableCardsRow,
          {
            isLast: F.isLast,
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
                      children: ie,
                    }),
                    u.jsx("div", {
                      ref: O,
                      role: "status",
                      tabIndex: -1,
                      children: se,
                    }),
                    ae == null
                      ? null
                      : u.jsx(r("GeoHStack.react"), {
                          context: "container",
                          relation: "related",
                          children: ae,
                        }),
                  ],
                },
              ),
              ce == null
                ? null
                : o("ReactDOM").createPortal(
                    u.jsx(
                      "div",
                      babelHelpers.extends(
                        {},
                        { 0: {}, 1: { className: "x1xmf6yo" } }[
                          (ue != null) << 0
                        ],
                        { children: ue },
                      ),
                    ),
                    ce,
                  ),
              F.isCheckable
                ? u.jsx(
                    o("MAIBASelectableCardsLayout.react")
                      .MAIBASelectableCardsCheckbox,
                    {
                      isChecked: F.isChecked,
                      isDisabled: F.isDisabled,
                      label: s._(/*BTDS*/ "", [s._param("change", ie)]),
                      onChange: F.onToggle,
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
          u.jsx("div", { ref: O, role: "status", tabIndex: -1, children: oe }),
          !R && l != null && J == null
            ? g(l, Q, q, te)
            : !R && (I != null || x != null || D != null)
              ? u.jsxs(r("GeoHStack.react"), {
                  context: "container",
                  relation: "related",
                  children: [
                    I != null
                      ? u.jsxs(u.Fragment, {
                          children: [
                            u.jsx(r("GeoButton.react"), {
                              ariaLabel:
                                (n = U == null ? void 0 : U.apply) != null
                                  ? n
                                  : s._(/*BTDS*/ "", [
                                      s._param("field", Q),
                                      s._param(
                                        "amount",
                                        j != null
                                          ? j
                                          : o(
                                              "MAIBALWIFieldCopy",
                                            ).describeLWIFieldValue(P.field, z),
                                      ),
                                    ]),
                              label: s._(/*BTDS*/ ""),
                              loggingName: "MAIBALWIFormProposalApply",
                              onClick: I,
                              variant: "primary",
                            }),
                            te,
                          ],
                        })
                      : null,
                    x != null
                      ? u.jsx(r("GeoButton.react"), {
                          ariaLabel:
                            (a = U == null ? void 0 : U.undo) != null
                              ? a
                              : s._(/*BTDS*/ "", [
                                  s._param("field", Q),
                                  s._param(
                                    "amount",
                                    o(
                                      "MAIBALWIFieldCopy",
                                    ).describeLWIFieldValue(P.field, K),
                                  ),
                                ]),
                          isDisabled: k,
                          label: s._(/*BTDS*/ ""),
                          loggingName: "MAIBALWIFormProposalUndo",
                          onClick: x,
                          variant: "default",
                        })
                      : null,
                    ae,
                  ],
                })
              : null,
        ],
      });
    }
    ((h.displayName = h.name + " [from " + i.id + "]"), (l.default = h));
  },
  226,
);
