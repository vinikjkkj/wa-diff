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
    "MAIBALWIAdvantageAudienceFieldCopy",
    "MAIBALWIDurationFieldCopy",
    "MAIBALWIFieldCopy",
    "MAIBALWIFormProposalPressTimeline",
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
        "audience_advantage_plus",
        o("MAIBALWIAdvantageAudienceFieldCopy").advantageAudienceFieldCopy,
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
    var c = "\xA0",
      d = 3e3;
    function m(e) {
      return e === "goal"
        ? s._(/*BTDS*/ "")
        : e === "cta"
          ? s._(/*BTDS*/ "")
          : e === "duration_days"
            ? s._(/*BTDS*/ "")
            : e === "start_date"
              ? s._(/*BTDS*/ "")
              : e === "audience_advantage_plus"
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
    function p(e) {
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
    function _(e) {
      var t = e.receipt;
      return t.status !== "refused" &&
        (t.field === "audience_age" ||
          t.field === "audience_custom" ||
          t.field === "audience_gender" ||
          t.field === "audience_interests" ||
          t.field === "audience_location") &&
        t.audienceSwitch != null
        ? babelHelpers.extends({}, e, {
            receipt: babelHelpers.extends({}, t, { audienceSwitch: void 0 }),
          })
        : e;
    }
    function f(e, t, n, r, o) {
      var a,
        i,
        l,
        s,
        u,
        c,
        d =
          (e == null ? void 0 : e.status) === "ok" &&
          e.field === "daily_budget" &&
          e.to !== e.requested
            ? o(e.to)
            : null,
        m =
          ((e == null ? void 0 : e.status) === "ok" ||
            (e == null ? void 0 : e.status) === "noop") &&
          e.field === (t == null ? void 0 : t.field)
            ? e
            : null,
        p = null;
      m != null && m.field !== "duration_days" && m.field !== "start_date"
        ? (p = m.display)
        : (e == null ? void 0 : e.status) === "refused" &&
          e.display != null &&
          (p = e.display);
      var _ =
        (a =
          (i = (l = p) == null ? void 0 : l.from) != null
            ? i
            : r == null
              ? void 0
              : r.from) != null
          ? a
          : n.from;
      (t == null ? void 0 : t.field) === "daily_budget"
        ? (_ = o(
            (m == null ? void 0 : m.field) === "daily_budget"
              ? m.from
              : t.fromMinor,
          ))
        : ((m == null ? void 0 : m.field) === "start_date" ||
            ((m == null ? void 0 : m.field) === "duration_days" &&
              m.status === "ok")) &&
          (_ = String(m.from));
      var f =
        (t == null ? void 0 : t.field) === "daily_budget"
          ? o(t.toMinor)
          : (s =
                (u = (c = p) == null ? void 0 : c.requested) != null
                  ? u
                  : r == null
                    ? void 0
                    : r.to) != null
            ? s
            : n.to;
      return { from: _, titles: p, to: f, willSet: d };
    }
    function g(e, t, n, r, a, i, l) {
      return e
        ? o("MAIBALWIFormProposalResult").describeLWIProposalSuperseded()
        : t
          ? s._(/*BTDS*/ "")
          : n
            ? s._(/*BTDS*/ "")
            : r
              ? s._(/*BTDS*/ "")
              : i != null
                ? o("MAIBALWIFieldCopy").describeLWIFieldResult(a, i, l)
                : null;
    }
    function h(e, t, n, r, a, i) {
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
    function y(e, t, n, o) {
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
    y.displayName = y.name + " [from " + i.id + "]";
    function C(e) {
      var t,
        n,
        a,
        i,
        l,
        C = e.choices,
        b = C === void 0 ? null : C,
        v = e.command,
        S = e.isDismissed,
        R = e.isDowngraded,
        L = R === void 0 ? !1 : R,
        E = e.isHandledEarlier,
        k = e.isPending,
        I = k === void 0 ? !1 : k,
        T = e.isPressed,
        D = e.isSuperseded,
        x = D === void 0 ? !1 : D,
        $ = e.isUndoDisabled,
        P = $ === void 0 ? !1 : $,
        N = e.names,
        M = N === void 0 ? null : N,
        w = e.onApply,
        A = e.onSeeOtherOptions,
        F = e.onUndo,
        O = e.presses,
        B = O === void 0 ? null : O,
        W = e.preview,
        q = e.proposal,
        U = e.refused,
        V = e.result,
        H = e.retry,
        G = e.row,
        z = G === void 0 ? null : G,
        j = e.textRef,
        K = e.timelineRef,
        Q = K === void 0 ? null : K,
        X = function (t) {
          var e,
            n = t == null ? void 0 : t.receipt,
            r =
              n != null && n.status !== "refused" && n.field === "goal"
                ? (e = n.budgetSideEffect) == null
                  ? void 0
                  : e.currency
                : null;
          return function (e) {
            return o("AdsCurrencyFormatter").formatCurrencyFullFormat(
              r != null ? r : q.currency,
              e,
              !1,
              !0,
            );
          };
        },
        Y = V == null ? void 0 : V.receipt,
        J = X(V),
        Z =
          q.field === "duration_days"
            ? o("MAIBALWIDurationFieldCopy").getLWIDurationCardCopy(
                q,
                W,
                T ? null : V,
              )
            : q.field === "start_date"
              ? o("MAIBALWIStartDateFieldCopy").getLWIStartDateCardCopy(q, W, V)
              : null,
        ee = f(W, v, q, M, J),
        te = ee.from,
        ne = ee.titles,
        re = ee.to,
        oe = ee.willSet,
        ae = te;
      Y != null &&
        Y.status !== "refused" &&
        (Y.field === "daily_budget"
          ? (ae = J(Y.from))
          : Y.field !== "duration_days" &&
            Y.field !== "start_date" &&
            (ae = Y.display.from));
      var ie = m(q.field),
        le = p(W),
        se = z == null || V == null ? V : _(V),
        ue = z == null || H == null ? H : _(H),
        ce =
          (F != null || (z == null ? void 0 : z.isUndoOffered) === !0) &&
          se != null
            ? o("MAIBALWIFieldCopy").describeLWIFieldUndoDisclosure(
                q.field,
                se.receipt,
              )
            : null,
        de = g(x, S, T, E, q.field, se, J),
        me = h(q.field, U, L, oe, re, Z),
        pe =
          (q.field !== "goal" && q.field !== "cta") || U == null || ne != null,
        _e = u.jsx(r("GeoButton.react"), {
          ariaLabel: s._(/*BTDS*/ "", [s._param("field", ie)]),
          label: s._(/*BTDS*/ ""),
          loggingName: "MAIBALWIFormProposalSeeOtherOptions",
          onClick: function () {
            return A(
              r("fbs")
                ._(/*BTDS*/ "", [r("fbs")._param("field", String(ie))])
                .toString(),
            );
          },
          variant: "default",
        }),
        fe =
          de == null
            ? null
            : u.jsxs(u.Fragment, {
                children: [
                  u.jsx(r("GeoText.react"), { children: de }),
                  (Z == null ? void 0 : Z.resultNote) == null
                    ? null
                    : u.jsxs(u.Fragment, {
                        children: [
                          " ",
                          u.jsx(r("GeoText.react"), { children: Z.resultNote }),
                        ],
                      }),
                  ue == null
                    ? null
                    : u.jsxs(u.Fragment, {
                        children: [
                          " ",
                          u.jsx(r("GeoText.react"), {
                            children: o(
                              "MAIBALWIFieldCopy",
                            ).describeLWIFieldResult(q.field, ue, J),
                          }),
                        ],
                      }),
                  ce == null
                    ? null
                    : u.jsxs(u.Fragment, {
                        children: [
                          " ",
                          u.jsx(r("GeoText.react"), { children: ce }),
                        ],
                      }),
                ],
              }),
        ge = u.jsxs(u.Fragment, {
          children: [
            pe
              ? u.jsx(r("GeoText.react"), {
                  children:
                    z != null
                      ? o(
                          "MAIBALWIFormProposalResult",
                        ).describeLWIAudienceRowChange(q.field, te, re)
                      : o("MAIBALWIFieldCopy").describeLWIFieldProposal(
                          q.field,
                          te,
                          re,
                        ),
                })
              : null,
            me == null
              ? null
              : u.jsxs(u.Fragment, {
                  children: [" ", u.jsx(r("GeoText.react"), { children: me })],
                }),
            Z == null
              ? void 0
              : Z.concerns.map(function (e, t) {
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
            le == null
              ? null
              : u.jsxs(u.Fragment, {
                  children: [" ", u.jsx(r("GeoText.react"), { children: le })],
                }),
          ],
        }),
        he = function (t) {
          var e =
            q.field === "duration_days"
              ? o("MAIBALWIDurationFieldCopy").getLWIDurationCardCopy(q, W, t)
                  .resultNote
              : null;
          return u.jsxs(u.Fragment, {
            children: [
              u.jsx(r("GeoText.react"), {
                children: o("MAIBALWIFieldCopy").describeLWIFieldResult(
                  q.field,
                  t,
                  X(t),
                ),
              }),
              e == null
                ? null
                : u.jsxs(u.Fragment, {
                    children: [" ", u.jsx(r("GeoText.react"), { children: e })],
                  }),
            ],
          });
        },
        ye =
          ce == null
            ? null
            : u.jsxs(u.Fragment, {
                children: [" ", u.jsx(r("GeoText.react"), { children: ce })],
              }),
        Ce = B == null ? void 0 : B.apply,
        be = B == null ? void 0 : B.undone,
        ve =
          be != null
            ? be
            : (V == null ? void 0 : V.action) === "apply"
              ? V
              : null,
        Se = ve == null ? void 0 : ve.receipt,
        Re =
          Se != null &&
          Se.status !== "refused" &&
          Se.field !== "daily_budget" &&
          Se.field !== "duration_days" &&
          Se.field !== "start_date"
            ? Se.display
            : null,
        Le = null;
      Se != null &&
        Se.status !== "refused" &&
        (Se.field === "daily_budget"
          ? (Le = J(Se.from))
          : (Se.field === "duration_days" || Se.field === "start_date") &&
            (Le = String(Se.from)));
      var Ee =
          Se != null && Se.status !== "refused"
            ? u.jsx(r("GeoText.react"), {
                children: o("MAIBALWIFieldCopy").describeLWIFieldProposal(
                  q.field,
                  (t = (n = Re == null ? void 0 : Re.from) != null ? n : Le) !=
                    null
                    ? t
                    : te,
                  (a = Re == null ? void 0 : Re.requested) != null ? a : re,
                ),
              })
            : ge,
        ke = s._(/*BTDS*/ ""),
        Ie = s._(/*BTDS*/ ""),
        Te = T && be == null,
        De = null;
      !T && H != null
        ? (De = u.jsx(r("GeoText.react"), {
            children: o("MAIBALWIFieldCopy").describeLWIFieldResult(
              q.field,
              H,
              J,
            ),
          }))
        : !T && (V == null ? void 0 : V.action) === "undo" && (De = he(V));
      var xe = { easeOverMs: d, title: s._(/*BTDS*/ "") },
        $e =
          (q.field === "goal" || q.field === "cta") &&
          ne == null &&
          ((M == null ? void 0 : M.from) == null || M.to == null),
        Pe = x
          ? u.jsxs(u.Fragment, {
              children: [
                $e
                  ? null
                  : u.jsxs(u.Fragment, {
                      children: [
                        u.jsx(r("GeoBaseText.react"), {
                          color: "value",
                          isDisabled: !0,
                          size: "value",
                          children: o(
                            "MAIBALWIFieldCopy",
                          ).describeLWIFieldProposal(q.field, te, re),
                        }),
                        " ",
                      ],
                    }),
                u.jsx(r("GeoText.react"), {
                  children: o(
                    "MAIBALWIFormProposalResult",
                  ).describeLWIProposalSuperseded(),
                }),
              ],
            })
          : I
            ? u.jsx(r("GeoText.react"), { children: c })
            : Ce != null && !S
              ? Ee
              : be != null
                ? u.jsxs(u.Fragment, { children: [he(be), ye] })
                : de != null
                  ? fe
                  : b != null
                    ? u.jsxs(u.Fragment, {
                        children: [
                          u.jsx(r("GeoText.react"), {
                            children: o(
                              "MAIBALWIFormProposalResult",
                            ).describeLWIBudgetChoice(te),
                          }),
                          U == null
                            ? null
                            : u.jsxs(u.Fragment, {
                                children: [
                                  " ",
                                  u.jsx(r("GeoText.react"), {
                                    children: o(
                                      "MAIBALWIFieldCopy",
                                    ).describeLWIFieldRefusal(
                                      q.field,
                                      U,
                                      "preview",
                                    ),
                                  }),
                                ],
                              }),
                        ],
                      })
                    : ge;
      if (z != null) {
        var Ne = o("MAIBALWIFormProposalResult").getLWIProposalFieldTitle(
            q.field,
          ),
          Me =
            (V == null ? void 0 : V.action) === "apply" &&
            Y != null &&
            Y.status !== "refused" &&
            Y.field !== "daily_budget" &&
            Y.field !== "duration_days" &&
            Y.field !== "start_date"
              ? Y.display
              : null,
          we = x
            ? u.jsx(r("GeoText.react"), {
                children: o(
                  "MAIBALWIFormProposalResult",
                ).describeLWIAudienceRowChange(q.field, te, re),
              })
            : I
              ? u.jsx(r("GeoText.react"), { children: c })
              : Me != null
                ? u.jsx(r("GeoText.react"), {
                    children: o(
                      "MAIBALWIFormProposalResult",
                    ).describeLWIAudienceRowChange(
                      q.field,
                      Me.from,
                      Me.requested,
                    ),
                  })
                : de != null && E && V == null && !T && !S
                  ? u.jsx(r("GeoText.react"), { children: de })
                  : ge,
          Ae = V != null && !T && !S && !x ? fe : null,
          Fe = z.receiptTarget;
        return u.jsxs(
          o("MAIBASelectableCardsLayout.react").MAIBASelectableCardsRow,
          {
            isDimmed: x,
            isLast: z.isLast,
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
                      children: Ne,
                    }),
                    u.jsx("div", {
                      ref: j,
                      role: "status",
                      tabIndex: -1,
                      children: we,
                    }),
                  ],
                },
              ),
              Fe == null
                ? null
                : o("ReactDOM").createPortal(
                    u.jsx(
                      "div",
                      babelHelpers.extends(
                        {},
                        { 0: {}, 1: { className: "x1xmf6yo" } }[
                          (Ae != null) << 0
                        ],
                        { children: Ae },
                      ),
                    ),
                    Fe,
                  ),
              z.isCheckable
                ? u.jsx(
                    o("MAIBASelectableCardsLayout.react")
                      .MAIBASelectableCardsCheckbox,
                    {
                      isChecked: z.isChecked,
                      isDisabled: z.isDisabled,
                      label: s._(/*BTDS*/ "", [s._param("change", Ne)]),
                      onChange: z.onToggle,
                    },
                  )
                : null,
            ],
          },
        );
      }
      var Oe = Ce != null || be != null,
        Be =
          F == null
            ? null
            : u.jsx(r("GeoButton.react"), {
                ariaLabel:
                  (i = Z == null ? void 0 : Z.undo) != null
                    ? i
                    : s._(/*BTDS*/ "", [
                        s._param("field", ie),
                        s._param(
                          "amount",
                          o("MAIBALWIFieldCopy").describeLWIFieldValue(
                            q.field,
                            ae,
                          ),
                        ),
                      ]),
                isDisabled: P,
                label: Ie,
                loggingName: "MAIBALWIFormProposalUndo",
                onClick: F,
                variant: "default",
              }),
        We = u.jsxs(r("GeoVStack.react"), {
          context: "component",
          relation: "unrelated",
          children: [
            u.jsx("div", {
              ref: j,
              role: "status",
              tabIndex: -1,
              children: Pe,
            }),
            !I && b != null && de == null
              ? y(b, ie, J, _e)
              : !I && (w != null || (F != null && !Oe))
                ? u.jsxs(r("GeoHStack.react"), {
                    context: "container",
                    relation: "related",
                    children: [
                      w != null
                        ? u.jsxs(u.Fragment, {
                            children: [
                              u.jsx(r("GeoButton.react"), {
                                ariaLabel:
                                  (l = Z == null ? void 0 : Z.apply) != null
                                    ? l
                                    : s._(/*BTDS*/ "", [
                                        s._param("field", ie),
                                        s._param(
                                          "amount",
                                          oe != null
                                            ? oe
                                            : o(
                                                "MAIBALWIFieldCopy",
                                              ).describeLWIFieldValue(
                                                q.field,
                                                re,
                                              ),
                                        ),
                                      ]),
                                label: ke,
                                loggingName: "MAIBALWIFormProposalApply",
                                onClick: w,
                                variant: "primary",
                              }),
                              _e,
                            ],
                          })
                        : null,
                      Oe ? null : Be,
                    ],
                  })
                : null,
          ],
        });
      return u.jsxs(u.Fragment, {
        children: [
          We,
          !I &&
          (w != null || F != null || b != null || Ce != null || be != null)
            ? u.jsx(r("MAIBALWIFormProposalPressTimeline"), {
                actions: Oe ? Be : null,
                presses: [
                  Ce == null
                    ? null
                    : {
                        label: String(
                          Ce.isChoice &&
                            (v == null ? void 0 : v.field) === "daily_budget"
                            ? s._(/*BTDS*/ "", [
                                s._param("amount", J(v.toMinor)),
                              ])
                            : ke,
                        ),
                        progress: Te ? xe : null,
                        result:
                          Te || ve == null
                            ? null
                            : u.jsxs(u.Fragment, { children: [he(ve), ye] }),
                      },
                  be == null
                    ? null
                    : {
                        label: String(Ie),
                        progress: T ? xe : null,
                        result: De,
                      },
                ],
                ref: Q,
              })
            : null,
        ],
      });
    }
    ((C.displayName = C.name + " [from " + i.id + "]"), (l.default = C));
  },
  226,
);
