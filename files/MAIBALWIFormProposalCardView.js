__d(
  "MAIBALWIFormProposalCardView",
  [
    "fbt",
    "AdsCurrencyFormatter",
    "GeoButton.react",
    "GeoFlexbox.react",
    "GeoHStack.react",
    "GeoText.react",
    "GeoVStack.react",
    "MAIBALWIDurationFieldCopy",
    "MAIBALWIFieldCopy",
    "MAIBALWIFormProposalResult",
    "MAIBALWIStartDateFieldCopy",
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
        A = e.textRef,
        F = M == null ? void 0 : M.receipt,
        O =
          F != null && F.status !== "refused" && F.field === "goal"
            ? (t = F.budgetSideEffect) == null
              ? void 0
              : t.currency
            : null,
        B = function (t) {
          return o("AdsCurrencyFormatter").formatCurrencyFullFormat(
            O != null ? O : P.currency,
            t,
            !1,
            !0,
          );
        },
        W =
          P.field === "duration_days"
            ? o("MAIBALWIDurationFieldCopy").getLWIDurationCardCopy(
                P,
                $,
                L ? null : M,
              )
            : P.field === "start_date"
              ? o("MAIBALWIStartDateFieldCopy").getLWIStartDateCardCopy(P, $)
              : null,
        q = p($, h, P, B),
        U = q.from,
        V = q.titles,
        H = q.to,
        G = q.willSet,
        z =
          F != null &&
          F.status !== "refused" &&
          F.field !== "daily_budget" &&
          F.field !== "duration_days" &&
          F.field !== "start_date"
            ? F.display.from
            : U,
        j = d(P.field),
        K = m($),
        Q =
          x != null && M != null
            ? o("MAIBALWIFieldCopy").describeLWIFieldUndoDisclosure(
                P.field,
                M.receipt,
              )
            : null,
        X = _(y, L, v, P.field, M, B),
        Y = f(P.field, N, b, G, H, W),
        J = (P.field !== "goal" && P.field !== "cta") || N == null || V != null,
        Z = u.jsx(r("GeoButton.react"), {
          ariaLabel: s._(/*BTDS*/ "", [s._param("field", j)]),
          label: s._(/*BTDS*/ ""),
          loggingName: "MAIBALWIFormProposalSeeOtherOptions",
          onClick: function () {
            return T(
              r("fbs")
                ._(/*BTDS*/ "", [r("fbs")._param("field", String(j))])
                .toString(),
            );
          },
          variant: "default",
        });
      return u.jsxs(r("GeoVStack.react"), {
        context: "component",
        relation: "unrelated",
        children: [
          u.jsx("div", {
            ref: A,
            role: "status",
            tabIndex: -1,
            children: R
              ? u.jsx(r("GeoText.react"), { children: c })
              : X != null
                ? u.jsxs(u.Fragment, {
                    children: [
                      u.jsx(r("GeoText.react"), { children: X }),
                      (W == null ? void 0 : W.resultNote) == null
                        ? null
                        : u.jsxs(u.Fragment, {
                            children: [
                              " ",
                              u.jsx(r("GeoText.react"), {
                                children: W.resultNote,
                              }),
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
                                ).describeLWIFieldResult(P.field, w, B),
                              }),
                            ],
                          }),
                      Q == null
                        ? null
                        : u.jsxs(u.Fragment, {
                            children: [
                              " ",
                              u.jsx(r("GeoText.react"), { children: Q }),
                            ],
                          }),
                    ],
                  })
                : l != null
                  ? u.jsxs(u.Fragment, {
                      children: [
                        u.jsx(r("GeoText.react"), {
                          children: o(
                            "MAIBALWIFormProposalResult",
                          ).describeLWIBudgetChoice(U),
                        }),
                        N == null
                          ? null
                          : u.jsxs(u.Fragment, {
                              children: [
                                " ",
                                u.jsx(r("GeoText.react"), {
                                  children: o(
                                    "MAIBALWIFieldCopy",
                                  ).describeLWIFieldRefusal(
                                    P.field,
                                    N,
                                    "preview",
                                  ),
                                }),
                              ],
                            }),
                      ],
                    })
                  : u.jsxs(u.Fragment, {
                      children: [
                        J
                          ? u.jsx(r("GeoText.react"), {
                              children: o(
                                "MAIBALWIFieldCopy",
                              ).describeLWIFieldProposal(P.field, U, H),
                            })
                          : null,
                        Y == null
                          ? null
                          : u.jsxs(u.Fragment, {
                              children: [
                                " ",
                                u.jsx(r("GeoText.react"), { children: Y }),
                              ],
                            }),
                        W == null
                          ? void 0
                          : W.concerns.map(function (e, t) {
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
                        K == null
                          ? null
                          : u.jsxs(u.Fragment, {
                              children: [
                                " ",
                                u.jsx(r("GeoText.react"), { children: K }),
                              ],
                            }),
                      ],
                    }),
          }),
          !R && l != null && X == null
            ? g(l, j, B, Z)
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
                                (n = W == null ? void 0 : W.apply) != null
                                  ? n
                                  : s._(/*BTDS*/ "", [
                                      s._param("field", j),
                                      s._param(
                                        "amount",
                                        G != null
                                          ? G
                                          : o(
                                              "MAIBALWIFieldCopy",
                                            ).describeLWIFieldValue(P.field, H),
                                      ),
                                    ]),
                              label: s._(/*BTDS*/ ""),
                              loggingName: "MAIBALWIFormProposalApply",
                              onClick: I,
                              variant: "primary",
                            }),
                            Z,
                          ],
                        })
                      : null,
                    x != null
                      ? u.jsx(r("GeoButton.react"), {
                          ariaLabel:
                            (a = W == null ? void 0 : W.undo) != null
                              ? a
                              : s._(/*BTDS*/ "", [
                                  s._param("field", j),
                                  s._param(
                                    "amount",
                                    o(
                                      "MAIBALWIFieldCopy",
                                    ).describeLWIFieldValue(P.field, z),
                                  ),
                                ]),
                          isDisabled: k,
                          label: s._(/*BTDS*/ ""),
                          loggingName: "MAIBALWIFormProposalUndo",
                          onClick: x,
                          variant: "default",
                        })
                      : null,
                    D != null
                      ? u.jsx(r("GeoButton.react"), {
                          ariaLabel: s._(/*BTDS*/ "", [s._param("field", j)]),
                          label: s._(/*BTDS*/ ""),
                          loggingName: "MAIBALWIFormProposalShow",
                          onClick: D,
                          variant: "default",
                        })
                      : null,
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
