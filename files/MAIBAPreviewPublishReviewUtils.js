__d(
  "MAIBAPreviewPublishReviewUtils",
  [
    "fbt",
    "MAIBAPreviewPublishCreativeFormatter",
    "MAIBAPreviewPublishFieldFormatter",
    "MAIBAPreviewPublishMetricStrings",
    "MAIBAPreviewPublishReviewImageUrls",
    "MAIBAPreviewPublishReviewStrings",
    "MAIBAPreviewPublishStructuredDiff",
    "MAIBAPreviewPublishTargetingFormatter",
    "MAIBAPreviewPublishValueDisplay",
    "actionabilityProcessorShared",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = "in_draft";
    function u(t, n) {
      var r,
        a,
        i =
          (r = o("MAIBAPreviewPublishStructuredDiff").asStructuredObject(
            t == null ? void 0 : t.spec_diff,
          )) == null
            ? void 0
            : r.fragments,
        l = Array.isArray(i)
          ? i.find(function (e) {
              var t;
              return (
                ((t = o("MAIBAPreviewPublishStructuredDiff").asStructuredObject(
                  e,
                )) == null
                  ? void 0
                  : t.fragment_id) === n
              );
            })
          : null;
      return ((a = o("MAIBAPreviewPublishStructuredDiff").asStructuredObject(
        l,
      )) == null
        ? void 0
        : a.action) === "MODIFY"
        ? "unpublished_edits"
        : e;
    }
    var c = "ADGROUP",
      d = "CAMPAIGN";
    function m(e) {
      var t = o("MAIBAPreviewPublishValueDisplay").parseStoredValue(e);
      return typeof t == "string" || typeof t == "number" ? String(t) : "-";
    }
    function p(e) {
      var t = o("MAIBAPreviewPublishValueDisplay").parseStoredValue(e);
      return typeof t != "number" || t <= 0
        ? "-"
        : o("MAIBAPreviewPublishReviewStrings").formatABTestDuration(t);
    }
    function _(e) {
      var t = m(e);
      return t === "-"
        ? t
        : o("MAIBAPreviewPublishMetricStrings").formatABTestObjectiveMetric(t);
    }
    function f(e, t, n) {
      if (
        typeof e != "string" ||
        t == null ||
        (o("MAIBAPreviewPublishFieldFormatter").isCurrencyField(e) &&
          ((n == null ? void 0 : n.currency) == null || n.currency === ""))
      )
        return "-";
      var r = o("MAIBAPreviewPublishValueDisplay").displayValue(t, e, n);
      return e !== "daily_budget"
        ? r
        : o("MAIBAPreviewPublishReviewStrings").formatABTestDailyBudget(r);
    }
    function g(e, t) {
      var n = e == null ? void 0 : e.ab_test_summaries;
      if (!Array.isArray(n)) return [];
      var r = [];
      for (var a of n) {
        var i = o("MAIBAPreviewPublishStructuredDiff").asStructuredObject(a);
        if (i != null) {
          var l = m(i.study_id);
          l !== "-" &&
            r.push({
              caption: o(
                "MAIBAPreviewPublishReviewStrings",
              ).getABTestDetailsCaption(),
              rows: [
                {
                  label: o(
                    "MAIBAPreviewPublishReviewStrings",
                  ).getABTestStudyNameLabel(),
                  value: m(i.study_name),
                },
                {
                  label: o(
                    "MAIBAPreviewPublishReviewStrings",
                  ).getABTestSourceNameLabel(),
                  value: m(i.source_name),
                },
                {
                  label: o(
                    "MAIBAPreviewPublishReviewStrings",
                  ).getABTestVariantNameLabel(),
                  value: m(i.variant_name),
                },
                {
                  label: o(
                    "MAIBAPreviewPublishReviewStrings",
                  ).getABTestObjectiveMetricLabel(),
                  value: _(i.objective_metric),
                },
                {
                  label: o(
                    "MAIBAPreviewPublishReviewStrings",
                  ).getABTestDurationLabel(),
                  value: p(i.duration_days),
                },
                {
                  label: o(
                    "MAIBAPreviewPublishReviewStrings",
                  ).getABTestBudgetLabel(),
                  value: f(i.budget_field, i.budget_value, t),
                },
              ],
              studyId: l,
            });
        }
      }
      return r;
    }
    function h(e) {
      return o("MAIBAPreviewPublishReviewStrings").formatCreativeAssetSummary(
        e,
      );
    }
    function y(e, t) {
      return e === 0 && t > 0
        ? o("MAIBAPreviewPublishReviewStrings").formatCreativeTextSummary(t)
        : t > 0
          ? h(e) +
            " \u2022 " +
            o("MAIBAPreviewPublishReviewStrings").formatCreativeTextSummary(t)
          : h(e);
    }
    function C(t, n, r) {
      var a,
        i = r[0];
      if (
        i == null ||
        (r.length > 1 && i.parentObjectId === "") ||
        i.sourceObjectId === "" ||
        r.some(function (e) {
          return (
            e.parentObjectId !== i.parentObjectId ||
            e.sourceObjectId !== i.sourceObjectId
          );
        })
      )
        return null;
      var l = i.sourceHashes[0],
        s = {
          image_url:
            l == null
              ? void 0
              : o("MAIBAPreviewPublishReviewImageUrls").resolveImageUrls(
                  [l],
                  n,
                )[0],
          label: i.sourceName,
        },
        u = r.map(function (e) {
          var t = new Set(e.sourceHashes),
            n = e.hashes.filter(function (e) {
              return !t.has(e);
            });
          return {
            fragment: e,
            hashes: n.length > 0 ? n : e.hashes.slice(0, 1),
          };
        }),
        m = u.map(function (e) {
          return {
            image_urls: o(
              "MAIBAPreviewPublishReviewImageUrls",
            ).resolveImageUrls(e.hashes, n),
            label: e.fragment.name,
          };
        }),
        p = i.parentName,
        _ = p === "" ? i.sourceName : p;
      return {
        addsOnlyTextOptions: !1,
        component: {
          adBeforeAfterPublishCard: {
            adgroup_id: i.objectId,
            after_items: [s].concat(m),
            after_summary: o(
              "MAIBAPreviewPublishReviewStrings",
            ).formatAdCountSummary(1 + m.length),
            attributes_json: JSON.stringify(
              babelHelpers.extends(
                {
                  account_id:
                    (a = n == null ? void 0 : n.accountID) != null ? a : "",
                  ad_draft_fragment_id: i.fragmentId,
                  ad_draft_id: L(t, "ad_draft_id"),
                  campaign_group_id: "",
                  campaign_id: "",
                },
                p === "" ? {} : { object_level: "adset" },
                { product: "ads_manager", status: e },
              ),
            ),
            before_items: [s],
            before_summary: o(
              "MAIBAPreviewPublishReviewStrings",
            ).formatAdCountSummary(1),
            images_pending: (n == null ? void 0 : n.imageUrlsPending) === !0,
            subtitle: String(
              o(
                "actionabilityProcessorShared",
              ).getAdObjectLevelLabelCapitalized(p === "" ? c : d),
            ),
            title: _,
          },
          component: "AdBeforeAfterPublishCard",
          id: "root",
          text: _,
        },
        coverage: u.map(function (e) {
          var t = l == null ? [] : [l],
            n = [].concat(t, e.hashes);
          return {
            afterImageHashes: n,
            afterTexts: [],
            beforeImageHashes: t,
            beforeTexts: [],
            coversDuplicateIdentity: !0,
            fragmentId: e.fragment.fragmentId,
          };
        }),
      };
    }
    function b(e) {
      return String(e === "headline" ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""));
    }
    function v(e, t, n) {
      return e.map(function (e) {
        var r,
          o,
          a =
            (r =
              (o = t.find(function (t) {
                return t.role === e.role;
              })) == null
                ? void 0
                : o.texts) != null
              ? r
              : [],
          i = function (t) {
            return a.includes(t) || (t === "" && a.length === 0);
          },
          l = e.texts.filter(i),
          u = e.texts.filter(function (e) {
            return !i(e);
          });
        return babelHelpers.extends(
          { label: b(e.role) },
          n ? { new_from: l.length } : {},
          {
            texts: [].concat(l, u).map(function (e) {
              return e === "" ? String(s._(/*BTDS*/ "")) : e;
            }),
          },
        );
      });
    }
    function S(e, t) {
      var n,
        r,
        a,
        i,
        l,
        s,
        c,
        d,
        m,
        p,
        _,
        f,
        g = o("MAIBAPreviewPublishCreativeFormatter").collectAddedAdFragments(
          e,
        ),
        h = o(
          "MAIBAPreviewPublishCreativeFormatter",
        ).collectCreativeImageFragments(e),
        b = o(
          "MAIBAPreviewPublishCreativeFormatter",
        ).collectCreativeTextFragments(e);
      if (g.length > 0) {
        var S = new Set(
          g.map(function (e) {
            return e.fragmentId;
          }),
        );
        return h.some(function (e) {
          return !S.has(e.fragmentId);
        }) ||
          b.some(function (e) {
            return !S.has(e.fragmentId);
          })
          ? null
          : C(e, t, g);
      }
      var R = new Set(
        [].concat(h, b).map(function (e) {
          return e.fragmentId + "\0" + e.objectId;
        }),
      );
      if (R.size !== 1) return null;
      var E = (n = h[0]) != null ? n : b[0];
      if (E == null || E.objectId === "") return null;
      var k = E.fragmentId + "\0" + E.objectId,
        I =
          (r = h.find(function (e) {
            return e.fragmentId + "\0" + e.objectId === k;
          })) != null
            ? r
            : null,
        T =
          (a = b.find(function (e) {
            return e.fragmentId + "\0" + e.objectId === k;
          })) != null
            ? a
            : null,
        D =
          I != null
            ? I
            : T != null
              ? o(
                  "MAIBAPreviewPublishCreativeFormatter",
                ).collectCreativeImageContext(e, T.objectId)
              : null,
        x = (i = D == null ? void 0 : D.beforeHashes) != null ? i : [],
        $ = (l = D == null ? void 0 : D.afterHashes) != null ? l : [],
        P = (s = T == null ? void 0 : T.beforeTexts) != null ? s : [],
        N = (c = T == null ? void 0 : T.afterTexts) != null ? c : [],
        M = v(
          (d = T == null ? void 0 : T.beforeTextGroups) != null ? d : [],
          [],
          !1,
        ),
        w = v(
          (m = T == null ? void 0 : T.afterTextGroups) != null ? m : [],
          (p = T == null ? void 0 : T.beforeTextGroups) != null ? p : [],
          !0,
        ),
        A =
          I == null &&
          P.every(function (e) {
            return N.includes(e);
          }) &&
          ((_ = T == null ? void 0 : T.beforeTextGroups) != null
            ? _
            : []
          ).every(function (e) {
            var t;
            return (
              (t = T == null ? void 0 : T.afterTextGroups) != null ? t : []
            ).some(function (t) {
              return (
                t.role === e.role &&
                e.texts.every(function (e) {
                  return t.texts.includes(e);
                })
              );
            });
          }) &&
          w.some(function (e) {
            var t;
            return (
              ((t = e.new_from) != null ? t : e.texts.length) < e.texts.length
            );
          });
      return {
        addsOnlyTextOptions: A,
        component: {
          adBeforeAfterPublishCard: {
            adgroup_id: E.objectId,
            after_image_urls: o(
              "MAIBAPreviewPublishReviewImageUrls",
            ).resolveImageUrls($, t),
            after_summary: y(I == null ? 0 : $.length, N.length),
            after_text_groups: w,
            after_texts: N,
            attributes_json: JSON.stringify({
              account_id:
                (f = t == null ? void 0 : t.accountID) != null ? f : "",
              ad_draft_fragment_id: E.fragmentId,
              ad_draft_id: L(e, "ad_draft_id"),
              campaign_group_id: "",
              campaign_id: "",
              product: "ads_manager",
              status: u(e, E.fragmentId),
            }),
            before_image_urls: o(
              "MAIBAPreviewPublishReviewImageUrls",
            ).resolveImageUrls(x, t),
            before_summary: y(I == null ? 0 : x.length, P.length),
            before_text_groups: M,
            before_texts: P,
            images_pending:
              $.length > 0 && (t == null ? void 0 : t.imageUrlsPending) === !0,
            title: E.name,
          },
          component: "AdBeforeAfterPublishCard",
          id: "root",
          text: E.name,
        },
        coverage: [
          {
            afterImageHashes: $,
            afterTexts: N,
            beforeImageHashes: x,
            beforeTexts: P,
            coversDuplicateIdentity: !1,
            fragmentId: E.fragmentId,
          },
        ],
      };
    }
    function R(e, t) {
      var n, r;
      return (n = (r = S(e, t)) == null ? void 0 : r.component) != null
        ? n
        : null;
    }
    function L(e, t) {
      var n = e == null ? void 0 : e[t];
      return typeof n == "string" ? n : "";
    }
    function E(e) {
      var t,
        n =
          (t = o("MAIBAPreviewPublishStructuredDiff").asStructuredObject(
            e == null ? void 0 : e.spec_diff,
          )) == null
            ? void 0
            : t.fragments;
      if (!Array.isArray(n)) return [];
      var r = [];
      for (var a of n) {
        var i,
          l =
            (i = o("MAIBAPreviewPublishStructuredDiff").asStructuredObject(
              a,
            )) == null
              ? void 0
              : i.changes;
        if (Array.isArray(l))
          for (var s of l) {
            var u = o("MAIBAPreviewPublishStructuredDiff").asStructuredObject(
              s,
            );
            if (
              !(
                u == null ||
                !o("MAIBAPreviewPublishTargetingFormatter").isTargetingField(
                  String(u.field),
                )
              )
            )
              for (var c of [u.old, u.new])
                typeof c == "string" && c !== "" && r.push(c);
          }
      }
      return r;
    }
    function k(e, t) {
      if (Array.isArray(e)) {
        for (var n of e) k(n, t);
        return;
      }
      var r = o("MAIBAPreviewPublishStructuredDiff").asStructuredObject(e);
      if (r != null)
        for (var a of Object.entries(r)) {
          var i = a[0],
            l = a[1];
          (o("MAIBAPreviewPublishFieldFormatter").isCurrencyField(i) &&
            t.add(i),
            k(l, t));
        }
    }
    function I(e) {
      var t,
        n = new Set(),
        r = e == null ? void 0 : e.ab_test_summaries;
      if (Array.isArray(r))
        for (var a of r) {
          var i,
            l =
              (i = o("MAIBAPreviewPublishStructuredDiff").asStructuredObject(
                a,
              )) == null
                ? void 0
                : i.budget_field;
          typeof l == "string" &&
            o("MAIBAPreviewPublishFieldFormatter").isCurrencyField(l) &&
            n.add(l);
        }
      var s =
        (t = o("MAIBAPreviewPublishStructuredDiff").asStructuredObject(
          e == null ? void 0 : e.spec_diff,
        )) == null
          ? void 0
          : t.fragments;
      if (!Array.isArray(s)) return Array.from(n);
      for (var u of s) {
        var c,
          d =
            (c = o("MAIBAPreviewPublishStructuredDiff").asStructuredObject(
              u,
            )) == null
              ? void 0
              : c.changes;
        if (Array.isArray(d))
          for (var m of d) {
            var p = o("MAIBAPreviewPublishStructuredDiff").asStructuredObject(
              m,
            );
            if (p != null) {
              var _ = p.field;
              (typeof _ == "string" &&
                o("MAIBAPreviewPublishFieldFormatter").isCurrencyField(_) &&
                n.add(_),
                _ === "adset_bid_amounts" && n.add("bid_amount"));
              for (var f of [p.old, p.new])
                k(o("MAIBAPreviewPublishValueDisplay").parseStoredValue(f), n);
            }
          }
      }
      return Array.from(n);
    }
    function T(e) {
      var t,
        n = new Set(),
        r =
          (t = o("MAIBAPreviewPublishStructuredDiff").asStructuredObject(
            e == null ? void 0 : e.spec_diff,
          )) == null
            ? void 0
            : t.fragments;
      if (!Array.isArray(r)) return [];
      for (var a of r) {
        var i,
          l =
            (i = o("MAIBAPreviewPublishStructuredDiff").asStructuredObject(
              a,
            )) == null
              ? void 0
              : i.changes;
        if (Array.isArray(l))
          for (var s of l) {
            var u = o("MAIBAPreviewPublishStructuredDiff").asStructuredObject(
              s,
            );
            if (u != null) {
              var c = u.field;
              (typeof c == "string" &&
                o("MAIBAPreviewPublishFieldFormatter").isCurrencyField(c) &&
                n.add(c),
                c === "adset_bid_amounts" && n.add("bid_amount"));
              for (var d of [u.old, u.new])
                k(o("MAIBAPreviewPublishValueDisplay").parseStoredValue(d), n);
            }
          }
      }
      return Array.from(n);
    }
    ((l.formatAdObjectCaption = o(
      "MAIBAPreviewPublishReviewStrings",
    ).formatAdObjectCaption),
      (l.getReviewTableHeaders = o(
        "MAIBAPreviewPublishReviewStrings",
      ).getReviewTableHeaders),
      (l.buildPreviewPublishABTestSummaries = g),
      (l.buildCreativeCardReview = S),
      (l.buildCreativeCardComponent = R),
      (l.collectRawTargetingSpecs = E),
      (l.collectCurrencyFields = I),
      (l.collectDiffCurrencyFields = T));
  },
  226,
);
