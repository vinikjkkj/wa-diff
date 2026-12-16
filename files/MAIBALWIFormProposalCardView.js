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
    function f(e, t, n, r) {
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
    function g(e, t, n, r, a, i) {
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
        l = e.choices,
        C = l === void 0 ? null : l,
        b = e.command,
        v = e.isDismissed,
        S = e.isDowngraded,
        R = S === void 0 ? !1 : S,
        L = e.isHandledEarlier,
        E = e.isPending,
        k = E === void 0 ? !1 : E,
        I = e.isPressed,
        T = e.isUndoDisabled,
        D = T === void 0 ? !1 : T,
        x = e.onApply,
        $ = e.onSeeOtherOptions,
        P = e.onUndo,
        N = e.presses,
        M = N === void 0 ? null : N,
        w = e.preview,
        A = e.proposal,
        F = e.refused,
        O = e.result,
        B = e.retry,
        W = e.row,
        q = W === void 0 ? null : W,
        U = e.textRef,
        V = e.timelineRef,
        H = V === void 0 ? null : V,
        G = function (t) {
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
              r != null ? r : A.currency,
              e,
              !1,
              !0,
            );
          };
        },
        z = O == null ? void 0 : O.receipt,
        j = G(O),
        K =
          A.field === "duration_days"
            ? o("MAIBALWIDurationFieldCopy").getLWIDurationCardCopy(
                A,
                w,
                I ? null : O,
              )
            : A.field === "start_date"
              ? o("MAIBALWIStartDateFieldCopy").getLWIStartDateCardCopy(A, w)
              : null,
        Q = f(w, b, A, j),
        X = Q.from,
        Y = Q.titles,
        J = Q.to,
        Z = Q.willSet,
        ee =
          z != null &&
          z.status !== "refused" &&
          z.field !== "daily_budget" &&
          z.field !== "duration_days" &&
          z.field !== "start_date"
            ? z.display.from
            : X,
        te = m(A.field),
        ne = p(w),
        re = q == null || O == null ? O : _(O),
        oe = q == null || B == null ? B : _(B),
        ae =
          (P != null || (q == null ? void 0 : q.isUndoOffered) === !0) &&
          re != null
            ? o("MAIBALWIFieldCopy").describeLWIFieldUndoDisclosure(
                A.field,
                re.receipt,
              )
            : null,
        ie = g(v, I, L, A.field, re, j),
        le = h(A.field, F, R, Z, J, K),
        se =
          (A.field !== "goal" && A.field !== "cta") || F == null || Y != null,
        ue = u.jsx(r("GeoButton.react"), {
          ariaLabel: s._(/*BTDS*/ "", [s._param("field", te)]),
          label: s._(/*BTDS*/ ""),
          loggingName: "MAIBALWIFormProposalSeeOtherOptions",
          onClick: function () {
            return $(
              r("fbs")
                ._(/*BTDS*/ "", [r("fbs")._param("field", String(te))])
                .toString(),
            );
          },
          variant: "default",
        }),
        ce =
          ie == null
            ? null
            : u.jsxs(u.Fragment, {
                children: [
                  u.jsx(r("GeoText.react"), { children: ie }),
                  (K == null ? void 0 : K.resultNote) == null
                    ? null
                    : u.jsxs(u.Fragment, {
                        children: [
                          " ",
                          u.jsx(r("GeoText.react"), { children: K.resultNote }),
                        ],
                      }),
                  oe == null
                    ? null
                    : u.jsxs(u.Fragment, {
                        children: [
                          " ",
                          u.jsx(r("GeoText.react"), {
                            children: o(
                              "MAIBALWIFieldCopy",
                            ).describeLWIFieldResult(A.field, oe, j),
                          }),
                        ],
                      }),
                  ae == null
                    ? null
                    : u.jsxs(u.Fragment, {
                        children: [
                          " ",
                          u.jsx(r("GeoText.react"), { children: ae }),
                        ],
                      }),
                ],
              }),
        de = u.jsxs(u.Fragment, {
          children: [
            se
              ? u.jsx(r("GeoText.react"), {
                  children:
                    q != null
                      ? o(
                          "MAIBALWIFormProposalResult",
                        ).describeLWIAudienceRowChange(A.field, X, J)
                      : o("MAIBALWIFieldCopy").describeLWIFieldProposal(
                          A.field,
                          X,
                          J,
                        ),
                })
              : null,
            le == null
              ? null
              : u.jsxs(u.Fragment, {
                  children: [" ", u.jsx(r("GeoText.react"), { children: le })],
                }),
            K == null
              ? void 0
              : K.concerns.map(function (e, t) {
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
            ne == null
              ? null
              : u.jsxs(u.Fragment, {
                  children: [" ", u.jsx(r("GeoText.react"), { children: ne })],
                }),
          ],
        }),
        me = function (t) {
          var e =
            A.field === "duration_days"
              ? o("MAIBALWIDurationFieldCopy").getLWIDurationCardCopy(A, w, t)
                  .resultNote
              : null;
          return u.jsxs(u.Fragment, {
            children: [
              u.jsx(r("GeoText.react"), {
                children: o("MAIBALWIFieldCopy").describeLWIFieldResult(
                  A.field,
                  t,
                  G(t),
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
        pe =
          ae == null
            ? null
            : u.jsxs(u.Fragment, {
                children: [" ", u.jsx(r("GeoText.react"), { children: ae })],
              }),
        _e = M == null ? void 0 : M.apply,
        fe = M == null ? void 0 : M.undone,
        ge =
          fe != null
            ? fe
            : (O == null ? void 0 : O.action) === "apply"
              ? O
              : null,
        he = ge == null ? void 0 : ge.receipt,
        ye =
          he != null &&
          he.status !== "refused" &&
          he.field !== "daily_budget" &&
          he.field !== "duration_days" &&
          he.field !== "start_date"
            ? he.display
            : null,
        Ce =
          he != null && he.status !== "refused"
            ? u.jsx(r("GeoText.react"), {
                children: o("MAIBALWIFieldCopy").describeLWIFieldProposal(
                  A.field,
                  (t = ye == null ? void 0 : ye.from) != null ? t : X,
                  (n = ye == null ? void 0 : ye.requested) != null ? n : J,
                ),
              })
            : de,
        be = s._(/*BTDS*/ ""),
        ve = s._(/*BTDS*/ ""),
        Se = I && fe == null,
        Re = null;
      !I && B != null
        ? (Re = u.jsx(r("GeoText.react"), {
            children: o("MAIBALWIFieldCopy").describeLWIFieldResult(
              A.field,
              B,
              j,
            ),
          }))
        : !I && (O == null ? void 0 : O.action) === "undo" && (Re = me(O));
      var Le = { easeOverMs: d, title: s._(/*BTDS*/ "") },
        Ee = k
          ? u.jsx(r("GeoText.react"), { children: c })
          : _e != null && !v
            ? Ce
            : fe != null
              ? u.jsxs(u.Fragment, { children: [me(fe), pe] })
              : ie != null
                ? ce
                : C != null
                  ? u.jsxs(u.Fragment, {
                      children: [
                        u.jsx(r("GeoText.react"), {
                          children: o(
                            "MAIBALWIFormProposalResult",
                          ).describeLWIBudgetChoice(X),
                        }),
                        F == null
                          ? null
                          : u.jsxs(u.Fragment, {
                              children: [
                                " ",
                                u.jsx(r("GeoText.react"), {
                                  children: o(
                                    "MAIBALWIFieldCopy",
                                  ).describeLWIFieldRefusal(
                                    A.field,
                                    F,
                                    "preview",
                                  ),
                                }),
                              ],
                            }),
                      ],
                    })
                  : de;
      if (q != null) {
        var ke = o("MAIBALWIFormProposalResult").getLWIProposalFieldTitle(
            A.field,
          ),
          Ie =
            (O == null ? void 0 : O.action) === "apply" &&
            z != null &&
            z.status !== "refused" &&
            z.field !== "daily_budget" &&
            z.field !== "duration_days" &&
            z.field !== "start_date"
              ? z.display
              : null,
          Te = k
            ? u.jsx(r("GeoText.react"), { children: c })
            : Ie != null
              ? u.jsx(r("GeoText.react"), {
                  children: o(
                    "MAIBALWIFormProposalResult",
                  ).describeLWIAudienceRowChange(
                    A.field,
                    Ie.from,
                    Ie.requested,
                  ),
                })
              : ie != null && L && O == null && !I && !v
                ? u.jsx(r("GeoText.react"), { children: ie })
                : de,
          De = O != null && !I && !v ? ce : null,
          xe = q.receiptTarget;
        return u.jsxs(
          o("MAIBASelectableCardsLayout.react").MAIBASelectableCardsRow,
          {
            isLast: q.isLast,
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
                      children: ke,
                    }),
                    u.jsx("div", {
                      ref: U,
                      role: "status",
                      tabIndex: -1,
                      children: Te,
                    }),
                  ],
                },
              ),
              xe == null
                ? null
                : o("ReactDOM").createPortal(
                    u.jsx(
                      "div",
                      babelHelpers.extends(
                        {},
                        { 0: {}, 1: { className: "x1xmf6yo" } }[
                          (De != null) << 0
                        ],
                        { children: De },
                      ),
                    ),
                    xe,
                  ),
              q.isCheckable
                ? u.jsx(
                    o("MAIBASelectableCardsLayout.react")
                      .MAIBASelectableCardsCheckbox,
                    {
                      isChecked: q.isChecked,
                      isDisabled: q.isDisabled,
                      label: s._(/*BTDS*/ "", [s._param("change", ke)]),
                      onChange: q.onToggle,
                    },
                  )
                : null,
            ],
          },
        );
      }
      var $e = _e != null || fe != null,
        Pe =
          P == null
            ? null
            : u.jsx(r("GeoButton.react"), {
                ariaLabel:
                  (a = K == null ? void 0 : K.undo) != null
                    ? a
                    : s._(/*BTDS*/ "", [
                        s._param("field", te),
                        s._param(
                          "amount",
                          o("MAIBALWIFieldCopy").describeLWIFieldValue(
                            A.field,
                            ee,
                          ),
                        ),
                      ]),
                isDisabled: D,
                label: ve,
                loggingName: "MAIBALWIFormProposalUndo",
                onClick: P,
                variant: "default",
              }),
        Ne = u.jsxs(r("GeoVStack.react"), {
          context: "component",
          relation: "unrelated",
          children: [
            u.jsx("div", {
              ref: U,
              role: "status",
              tabIndex: -1,
              children: Ee,
            }),
            !k && C != null && ie == null
              ? y(C, te, j, ue)
              : !k && (x != null || (P != null && !$e))
                ? u.jsxs(r("GeoHStack.react"), {
                    context: "container",
                    relation: "related",
                    children: [
                      x != null
                        ? u.jsxs(u.Fragment, {
                            children: [
                              u.jsx(r("GeoButton.react"), {
                                ariaLabel:
                                  (i = K == null ? void 0 : K.apply) != null
                                    ? i
                                    : s._(/*BTDS*/ "", [
                                        s._param("field", te),
                                        s._param(
                                          "amount",
                                          Z != null
                                            ? Z
                                            : o(
                                                "MAIBALWIFieldCopy",
                                              ).describeLWIFieldValue(
                                                A.field,
                                                J,
                                              ),
                                        ),
                                      ]),
                                label: be,
                                loggingName: "MAIBALWIFormProposalApply",
                                onClick: x,
                                variant: "primary",
                              }),
                              ue,
                            ],
                          })
                        : null,
                      $e ? null : Pe,
                    ],
                  })
                : null,
          ],
        });
      return u.jsxs(u.Fragment, {
        children: [
          Ne,
          !k &&
          (x != null || P != null || C != null || _e != null || fe != null)
            ? u.jsx(r("MAIBALWIFormProposalPressTimeline"), {
                actions: $e ? Pe : null,
                presses: [
                  _e == null
                    ? null
                    : {
                        label: String(
                          _e.isChoice &&
                            (b == null ? void 0 : b.field) === "daily_budget"
                            ? s._(/*BTDS*/ "", [
                                s._param("amount", j(b.toMinor)),
                              ])
                            : be,
                        ),
                        progress: Se ? Le : null,
                        result:
                          Se || ge == null
                            ? null
                            : u.jsxs(u.Fragment, { children: [me(ge), pe] }),
                      },
                  fe == null
                    ? null
                    : {
                        label: String(ve),
                        progress: I ? Le : null,
                        result: Re,
                      },
                ],
                ref: H,
              })
            : null,
        ],
      });
    }
    ((C.displayName = C.name + " [from " + i.id + "]"), (l.default = C));
  },
  226,
);
