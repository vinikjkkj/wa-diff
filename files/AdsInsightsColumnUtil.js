__d(
  "AdsInsightsColumnUtil",
  [
    "AdsInsightsAttributionSettingsUtil",
    "AdsInsightsAttributionWindows",
    "AdsInsightsBreakdowns",
    "AdsInsightsColumns",
    "AdsInsightsComparisonColumns",
    "AdsInsightsField",
    "AdsInsightsFieldDescriptor",
    "AdsInsightsFields",
    "AdsInsightsStoreVisitsDeprecationConfig",
    "AdsInsightsSuggestionsUtil",
    "AdsMgmtColumn",
    "AdsMgmtColumns",
    "AdsMgmtCustomLabelsGatingUtils",
    "AdsObjectTypes",
    "AdsUniqueMetricsDeprecationUtils",
    "adsMgmtColumnGetRootColumn",
    "adsMgmtColumnIdToType",
    "adsMgmtColumnIsValid",
    "adsMgmtCustomLabelColumnGroups",
    "adsMgmtRecommendationsColumnUtil",
    "adsMgmtSupportedAttributionWindowsUtil",
    "adsMgmtTableGetColumnConfigAndDescriptor",
    "distinctArray",
    "flatMapArray",
    "immutable",
    "justknobx",
    "sortBy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p =
        ((e = {}),
        (e[(d = r("AdsInsightsField")).AD_ID] = d.ADGROUP_ID),
        (e[d.AD_NAME] = d.ADGROUP_NAME),
        (e[d.AD_BID_TYPE] = d.ADGROUP_BID_TYPE),
        (e[d.AD_BID_VALUE] = d.ADGROUP_BID_VALUE),
        (e[d.AD_DELIVERY] = d.ADGROUP_DELIVERY),
        (e[d.ADSET_ID] = d.CAMPAIGN_ID),
        (e[d.ADSET_NAME] = d.CAMPAIGN_NAME),
        (e[d.ADSET_BID_TYPE] = d.CAMPAIGN_BID_TYPE),
        (e[d.ADSET_BID_VALUE] = d.CAMPAIGN_BID_VALUE),
        (e[d.ADSET_BUDGET_TYPE] = d.CAMPAIGN_BUDGET_TYPE),
        (e[d.ADSET_BUDGET_VALUE] = d.CAMPAIGN_BUDGET_VALUE),
        (e[d.ADSET_DELIVERY] = d.CAMPAIGN_DELIVERY),
        (e[d.CAMPAIGN_BUDGET_TYPE] = d.CAMPAIGN_GROUP_BUDGET_TYPE),
        (e[d.CAMPAIGN_BUDGET_VALUE] = d.CAMPAIGN_GROUP_BUDGET_VALUE),
        (e[d.ADSET_END] = d.CAMPAIGN_END),
        (e[d.ADSET_START] = d.CAMPAIGN_START),
        (e[d.CAMPAIGN_ID] = d.CAMPAIGN_GROUP_ID),
        (e[d.CAMPAIGN_NAME] = d.CAMPAIGN_GROUP_NAME),
        (e[d.CAMPAIGN_DELIVERY] = d.CAMPAIGN_GROUP_DELIVERY),
        (e[d.CAMPAIGN_END] = d.CAMPAIGN_GROUP_END),
        (e[d.CAMPAIGN_START] = d.CAMPAIGN_GROUP_START),
        e),
      _ = [
        (m = r("AdsMgmtColumn")).AGE,
        m.BODY,
        m.BUDGET_REMAINING,
        m.DESTINATION,
        m.GENDER,
        m.LINK,
        m.LOCATION,
        m.PREVIEW_LINK,
        m.RELATED_PAGE,
        m.LABELS,
        m.TITLE,
        m.CONVERSION_LOCATION,
        m.RECOMMENDATIONS_GUIDANCE,
        m.link_click_results,
        m.cost_per_link_click_result,
      ],
      f = [
        (c = o("AdsInsightsColumns")).makeActionID(
          "actions",
          "onsite_conversion.messaging_user_depth_5_message_send",
        ),
      ],
      g =
        ((s = {}),
        (s[c.makeActionID("actions", "post_like")] = c.makeActionID(
          "actions",
          o("AdsInsightsFields").getPostReactionActionTypeName(),
        )),
        (s[c.makeActionID("cost_per_action_type", "post_like")] =
          c.makeActionID(
            "cost_per_action_type",
            o("AdsInsightsFields").getPostReactionActionTypeName(),
          )),
        (s[c.makeActionID("video_complete_watched_actions", "video_view")] =
          c.makeActionID("video_30_sec_watched_actions", "video_view")),
        s),
      h = [m.ROW_SELECTOR, m.TOGGLE],
      y = [
        m.LINE_NUMBER,
        m.LINE_AMOUNT,
        m.LINE_DESCRIPTION,
        m.LINE_TARGETS,
        m.PRODUCT_TYPE,
        m.LINE_START,
        m.LINE_END,
        m.AD_SET_IMPRESSIONS,
        m.LINE_REMAINING_IMPRESSIONS,
        m.LINE_IMPRESSIONS,
        m.LINE_PRICE,
        m.UOM,
        m.IO_NAME,
        m.IO_NUMBER,
      ];
    function C(e) {
      return p[e] || e;
    }
    function b() {
      return h;
    }
    function v(e) {
      return r("flatMapArray")(e, function (e) {
        return o("AdsInsightsComparisonColumns")
          .getAll()
          .map(function (t) {
            return o("adsMgmtColumnIdToType").forComparisonColumnType(e, t);
          });
      });
    }
    function S() {
      return y;
    }
    function R() {
      return p;
    }
    function L() {
      return r("justknobx")._("6004");
    }
    function E(e, t, n, a, i, l, s, u, c) {
      (i === void 0 && (i = !1),
        s === void 0 && (s = !1),
        u === void 0 && (u = !1));
      var d = r("sortBy")(
          t,
          o("AdsInsightsAttributionSettingsUtil").getAttributionWindowWeight,
        ),
        m = [].concat(e);
      (i && (m = m.concat(S())),
        (m = m.filter(function (e) {
          return !o("AdsInsightsStoreVisitsDeprecationConfig")
            .getDeprecatedStoreVisitsMetrics()
            .includes(e);
        })),
        (m = m.filter(function (e) {
          return !o("AdsUniqueMetricsDeprecationUtils").isDeprecatableMetric(e);
        })),
        s &&
          (n === r("AdsObjectTypes").CAMPAIGN
            ? (m = m.filter(function (e) {
                return (
                  r("adsMgmtColumnGetRootColumn")(e) !==
                  r("AdsInsightsField").CAMPAIGN_GROUP_ID
                );
              }))
            : n === r("AdsObjectTypes").ADGROUP &&
              (m = m.filter(function (e) {
                return (
                  r("adsMgmtColumnGetRootColumn")(e) !==
                    r("AdsInsightsField").CAMPAIGN_GROUP_ID &&
                  r("adsMgmtColumnGetRootColumn")(e) !==
                    r("AdsInsightsField").CAMPAIGN_ID
                );
              }))));
      var p = o("adsMgmtRecommendationsColumnUtil").groupOSQVColumns(
          I(m, n, d, u, c),
        ),
        _ = o(
          "AdsMgmtCustomLabelsGatingUtils",
        ).getIsAccountInCustomLabelsWithoutExposure()
          ? o("adsMgmtCustomLabelColumnGroups").groupCustomLabelColumns(p)
          : p;
      return _.map(function (e) {
        return a && a.has(e.columnGroup)
          ? babelHelpers.extends({}, e, { columns: v(e.columns) })
          : e;
      });
    }
    function k(e, t) {
      var n = b(),
        r = e.filter(function (e) {
          return !n.includes(e);
        }),
        a = n.concat(r);
      return a.concat(
        o("AdsInsightsSuggestionsUtil").getSuggestionsToggleID(t),
      );
    }
    function I(e, t, n, a, i) {
      return (
        a === void 0 && (a = !1),
        r("flatMapArray")(k(e, t), function (e) {
          var l,
            s = e;
          if (String(s) === "undefined") return [];
          var u = o("AdsMgmtColumns").getConfig(s);
          if (!u.objectTypes.includes(t)) return [];
          u.levelSpecificProps &&
            (s = o("adsMgmtColumnIdToType").forObjectType(s, t));
          var c = { default: 0, view: 1, click: 2, dda: 3 };
          function d(e) {
            switch (e) {
              case "default":
                return c.default;
              case "view":
                return c.view;
              case "click":
                return c.click;
              case "dda":
                return c.dda;
              default:
                return c.default;
            }
          }
          var m =
              (n.length === 2 &&
                n.includes("dda") &&
                n.includes(o("AdsInsightsAttributionWindows").getDefault())) ||
              a,
            p = [].concat(n);
          if (!m && n.length > 1 && u.supportInlineAttributionColumn === !0) {
            var _ = o("AdsInsightsAttributionWindows").getInline();
            ((c = { default: 0, view: 2, click: 3, dda: 4 }),
              (c[_] = 1),
              p.push(_));
          }
          var f = (l = i == null ? void 0 : i.has(s)) != null ? l : !1;
          a && !f && (p = [o("AdsInsightsAttributionWindows").getDefault()]);
          var g = [];
          if (
            ((p = [].concat(
              o(
                "adsMgmtSupportedAttributionWindowsUtil",
              ).filteredAttributionWindows(u, p),
            )),
            u.supportAttributionWindow === !0)
          ) {
            if (a) {
              var h = {};
              h[o("AdsInsightsAttributionWindows").getDefault()] = p.map(
                function (e) {
                  return o("adsMgmtColumnIdToType").forAttributionWindow(s, e);
                },
              );
              var y = r("sortBy")(Object.keys(h), d);
              g = y.map(function (e) {
                return {
                  columns: h[e],
                  columnGroup: o(
                    "adsMgmtColumnIdToType",
                  ).forAttributionWindowType(s, e),
                };
              });
              var C = [{ columns: [s], columnGroup: s }];
              return [].concat(C, g);
            } else {
              var b = {};
              p.forEach(function (e) {
                var t,
                  n = o(
                    "AdsInsightsAttributionSettingsUtil",
                  ).getAttributionWindowType(e);
                ((b[n] = (t = b[n]) != null ? t : []),
                  b[n].push(
                    o("adsMgmtColumnIdToType").forAttributionWindow(s, e),
                  ));
              });
              var v = r("sortBy")(Object.keys(b), d);
              g = v.map(function (e) {
                return {
                  columns: b[e],
                  columnGroup: o(
                    "adsMgmtColumnIdToType",
                  ).forAttributionWindowType(s, e),
                };
              });
            }
            return g;
          } else return [{ columns: [s], columnGroup: s }];
        })
      );
    }
    function T(e, t, n, o, a, i, l) {
      i === void 0 && (i = !1);
      var s = E(e, t, n, o, !1, null, !1, i, l);
      return r("flatMapArray")(s, function (e) {
        return e.columns;
      });
    }
    function D(e, t, n, o) {
      var a = T(e, t, n, void 0, null, t.length > 1),
        i = r("flatMapArray")(a, function (e) {
          var t = r("adsMgmtTableGetColumnConfigAndDescriptor")(
            e,
          ).fieldsForExport;
          if (r("adsMgmtColumnGetRootColumn")(e) === r("AdsMgmtColumn").NAME) {
            var n,
              a,
              i,
              l = r("AdsInsightsBreakdowns").groupByType(o);
            return t.concat(
              l.impression,
              l.action ? [l.action] : [],
              (n = l.geography) != null ? n : [],
              (a = l.demographics) != null ? a : [],
              (i = l.creative) != null ? i : [],
            );
          } else return t;
        });
      return (u || (u = r("distinctArray")))(i);
    }
    function x(e, t, n, r, o, a) {
      o === void 0 && (o = !1);
      var i = T(e, t, n, void 0, null, o, a);
      return $(i);
    }
    function $(e) {
      return (u || (u = r("distinctArray")))(
        r("flatMapArray")(e, function (e) {
          return r("adsMgmtTableGetColumnConfigAndDescriptor")(e).fields;
        }),
      );
    }
    function P(e, t) {
      return e.filter(function (e) {
        var n = o("AdsMgmtColumns").getConfig(e);
        return n.objectTypes.includes(t) && e;
      });
    }
    function N() {
      return _;
    }
    function M(e, t, n, o, a) {
      o === void 0 && (o = !1);
      var i = T(e, t, n, void 0, null, o, a),
        l = r("immutable")
          .Set()
          .withMutations(function (e) {
            i.forEach(function (t) {
              var n = r("adsMgmtTableGetColumnConfigAndDescriptor")(
                t,
              ).sortField;
              n != null && e.add(n);
            });
          });
      return l;
    }
    function w(e, t, n) {
      var r = {},
        o = 0,
        a = 0;
      (t.forEach(function (e) {
        var t = e.flexGrow,
          n = e.minWidth;
        ((o += n), (a += t));
      }),
        (a = Math.max(a, 1)));
      var i = Math.max(e - o, 0),
        l = t[t.length - 1].columnGroup;
      t.forEach(function (e, t) {
        var n = e.columnGroup,
          o = e.flexGrow,
          s = e.id,
          u = e.isResizable,
          c = e.minWidth,
          d = c + Math.floor((i * o) / a),
          m = 0;
        (n === l && ((d = c), (m = 1)),
          (r[s] = { flexGrow: m, isResizable: u, minWidth: d, width: d }));
      });
      var s = t.filter(function (e) {
          var t = e.shouldResize;
          return t;
        }),
        u = 0;
      return (
        s.forEach(function (e) {
          var t = e.minWidth;
          u += t;
        }),
        (u = u || 1),
        s.forEach(function (e) {
          var t = e.id,
            o = e.isResizable,
            a = e.minWidth,
            i = Math.floor((n * a) / u);
          r[t] = { flexGrow: 0, isResizable: o, minWidth: i, width: i };
        }),
        r
      );
    }
    function A(e) {
      var t = r("adsMgmtColumnGetRootColumn")(e);
      return o("AdsInsightsFields").isCustomConversion(t);
    }
    function F(e) {
      var t = r("adsMgmtColumnGetRootColumn")(e),
        n = o("AdsInsightsFieldDescriptor").get(t),
        a = n.conversionID;
      return a;
    }
    function O(e) {
      var t = r("adsMgmtColumnGetRootColumn")(e),
        n = o("AdsInsightsFieldDescriptor").get(t),
        a = n.customMetricID;
      return a;
    }
    function B(e) {
      return e.ids ? babelHelpers.extends({}, e, { ids: W(e.ids) }) : e;
    }
    function W(e) {
      var t = L();
      return e
        .map(function (e) {
          return g[e] || e;
        })
        .filter(function (e) {
          return !t || !f.includes(e);
        })
        .filter(function (e) {
          return r("adsMgmtColumnIsValid")(e);
        });
    }
    function q(e) {
      var t = [].concat(e);
      return (
        t.splice(t.indexOf(r("AdsMgmtColumn").NAME), 1),
        t.unshift(r("AdsMgmtColumn").NAME),
        t
      );
    }
    ((l.getStickyColumnIDs = b),
      (l.getComparisonColumns = v),
      (l.getIOColumns = S),
      (l.getColumnNameMap = R),
      (l.isAdsManagerMessageDepthMetricRemovalEnabled = L),
      (l.computeColumnGroupsForTable = E),
      (l.getDerivedColumns = T),
      (l.getFieldsForExport = D),
      (l.getFields = x),
      (l.getFieldsForDerivedColumns = $),
      (l.getAvailableColumnIDsForCurrentLevel = P),
      (l.getNotExportableColumns = N),
      (l.getSortFields = M),
      (l.resizeColumnGroup = w),
      (l.isCustomConversionColumn = A),
      (l.getCustomConversionIDOrNull = F),
      (l.getCustomMetricIDOrNull = O),
      (l.sanitize = B),
      (l.sanitizeColumnIDs = W),
      (l.getColumnsInOrder = q),
      (l.getDerivedColumnConfig = r(
        "adsMgmtTableGetColumnConfigAndDescriptor",
      )),
      (l.forObjectType = o("adsMgmtColumnIdToType").forObjectType),
      (l.renameFromV25ToV24 = C),
      (l.getRootColumn = r("adsMgmtColumnGetRootColumn")));
  },
  98,
);
