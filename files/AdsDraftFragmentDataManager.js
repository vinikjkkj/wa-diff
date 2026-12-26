__d(
  "AdsDraftFragmentDataManager",
  [
    "errorCode",
    "fbt",
    "invariant",
    "AdsAMUIQualityFixesExperiment",
    "AdsAddToastCardAction",
    "AdsApplicationIDs",
    "AdsBaseDataManager",
    "AdsDismissToastCardAction",
    "AdsDraftDraftFragmentBatchCreateErrorDataAction",
    "AdsDraftDraftFragmentBatchCreatedDataAction",
    "AdsDraftDraftFragmentBatchDeleteErrorDataAction",
    "AdsDraftDraftFragmentBatchDeletedDataAction",
    "AdsDraftDraftFragmentBatchLoadErrorDataAction",
    "AdsDraftDraftFragmentBatchLoadedDataAction",
    "AdsDraftDraftFragmentBatchUpdateErrorDataAction",
    "AdsDraftDraftFragmentBatchUpdatedDataAction",
    "AdsDraftDraftFragmentTooManyFragmentsInDraftDataAction",
    "AdsDraftFragmentDataManagerFields",
    "AdsDraftFragmentDataManagerUtils",
    "AdsDraftFragmentDeletedRegistry",
    "AdsDraftPublishRealtimeClient",
    "AdsDraftSaveOperation",
    "AdsGraphAPI",
    "AdsInstagramUserIdMigrationLogger",
    "AdsMgmtQPLLogger",
    "AdsNewIDs",
    "AdsPEHoverCardUtils",
    "AdsScopeUtils",
    "AdsUECampaignIncrementalAttributionUtils",
    "FBLogger",
    "GraphAPIRetry",
    "JSResource",
    "QPLDraftFragmentMutationLogger",
    "QPLUserFlow",
    "QuickPerformanceLogger",
    "adsDraftIsRecoverableError",
    "err",
    "getAdsDraftSaveErrorMetadata",
    "getErrorSafe",
    "gkx",
    "isFalsey",
    "justknobx",
    "maybePreloadAdsPreflightRecommendations",
    "promiseDone",
    "qpl",
  ],
  function (t, n, r, o, a, i, l, s, u, c) {
    "use strict";
    var e = ["active_errors", "validation_status"],
      d = ["id"],
      m = ["id"],
      p,
      _ = "acting_business_id";
    function f(e) {
      var t = o("AdsScopeUtils").getSelectedBusinessID();
      return t == null ||
        !r("gkx")("20290") ||
        e.some(function (e) {
          return e.field === _;
        })
        ? e
        : [].concat(e, [{ field: _, old_value: null, new_value: t }]);
    }
    function g(e, t, n) {
      e === "ad" &&
        o("AdsInstagramUserIdMigrationLogger").logBlankIGIDV2InFragmentValues(
          t,
          { action: n.action, source: n.source },
        );
    }
    var h = 2;
    function y(e) {
      if (!(e instanceof Error) && (typeof e != "object" || e === null))
        return !1;
      var t = e;
      return t.code === 1 && t.error_subcode === 1357045;
    }
    function C(e) {
      return y(e) && r("justknobx")._("6726");
    }
    var b = r("qpl")._(270215142, "1053");
    function v(e, t) {
      (r("AdsDraftDraftFragmentBatchUpdateErrorDataAction").dispatch(
        { errors: e, adsApplicationID: t },
        {
          line: "181",
          module: "AdsDraftFragmentDataManager.js",
          moduleID: i.id,
        },
      ),
        N(!0));
    }
    function S(e, t) {
      (t === r("AdsApplicationIDs").ADS_POWER_EDITOR &&
        o("AdsMgmtQPLLogger").addPoint(
          r("qpl")._(41484308, "1757"),
          "FRAGMENT_UPDATED_START",
          void 0,
          void 0,
          !0,
        ),
        r("AdsDraftDraftFragmentBatchUpdatedDataAction").dispatch(
          { fragments: e, adsApplicationID: t },
          {
            line: "202",
            module: "AdsDraftFragmentDataManager.js",
            moduleID: i.id,
          },
        ),
        x(e, t),
        t === r("AdsApplicationIDs").ADS_POWER_EDITOR &&
          (o("AdsMgmtQPLLogger").addPoint(
            r("qpl")._(41484308, "1757"),
            "FRAGMENT_UPDATED_END",
            void 0,
            void 0,
            !0,
          ),
          N()));
    }
    function R(e, t) {
      (r("AdsDraftDraftFragmentBatchDeleteErrorDataAction").dispatch(
        { errors: e, adsApplicationID: t },
        {
          line: "223",
          module: "AdsDraftFragmentDataManager.js",
          moduleID: i.id,
        },
      ),
        N(!0));
    }
    function L(e, t) {
      (t === r("AdsApplicationIDs").ADS_POWER_EDITOR &&
        o("AdsMgmtQPLLogger").addPoint(
          r("qpl")._(41484308, "1757"),
          "FRAGMENT_DELETED_START",
          void 0,
          void 0,
          !0,
        ),
        r("AdsDraftDraftFragmentBatchDeletedDataAction").dispatch(
          { fragments: e, adsApplicationID: t, forceDelete: !1 },
          {
            line: "245",
            module: "AdsDraftFragmentDataManager.js",
            moduleID: i.id,
          },
        ),
        t === r("AdsApplicationIDs").ADS_POWER_EDITOR &&
          (o("AdsMgmtQPLLogger").addPoint(
            r("qpl")._(41484308, "1757"),
            "FRAGMENT_DELETED_END",
            void 0,
            void 0,
            !0,
          ),
          N()));
    }
    var E = new Map(),
      k = new Set();
    function I(e) {
      return "draftFragmentCreateError:" + e;
    }
    function T(e) {
      (E.delete(e), k.delete(e));
    }
    function D(e, t) {
      var n,
        o = (n = E.get(t)) != null ? n : new Set();
      (e.forEach(function (e, n) {
        var a = e.ad_object_id;
        a == null
          ? o.add(n)
          : r("adsDraftIsRecoverableError")(e)
            ? o.add(a)
            : k.add(t);
      }),
        E.set(t, o));
    }
    function x(e, t) {
      var n = E.get(t);
      n != null &&
        (e.forEach(function (e) {
          e.ad_object_id != null && n.delete(e.ad_object_id);
          var t = e.tempID;
          t != null && n.delete(String(t));
        }),
        !(n.size > 0 || k.has(t)) &&
          (T(t),
          r("AdsDismissToastCardAction").dispatch(
            { id: I(t) },
            {
              line: "328",
              module: "AdsDraftFragmentDataManager.js",
              moduleID: i.id,
            },
          )));
    }
    function $(e, t) {
      (r("AdsDraftDraftFragmentBatchCreateErrorDataAction").dispatch(
        { errors: e, adsApplicationID: t },
        {
          line: "337",
          module: "AdsDraftFragmentDataManager.js",
          moduleID: i.id,
        },
      ),
        r("promiseDone")(
          r("JSResource")("AdsQuickCreateModalUtils")
            .__setRef("AdsDraftFragmentDataManager")
            .load()
            .then(function (e) {
              return e.closeQuickCreationModal();
            }),
        ),
        r("promiseDone")(
          r("JSResource")("AdsCampaignStructureInitCreationAction")
            .__setRef("AdsDraftFragmentDataManager")
            .load()
            .then(function (e) {
              return e.dispatch(
                { isCreating: !1 },
                {
                  line: "352",
                  module: "AdsDraftFragmentDataManager.js",
                  moduleID: i.id,
                },
              );
            }),
        ));
      var n = u._(/*BTDS*/ ""),
        a = u._(/*BTDS*/ ""),
        l =
          o("AdsAMUIQualityFixesExperiment").isAMUIQualityFixesTestArm(
            "t295803908",
          ) && r("justknobx")._("1544");
      (l && D(e, t),
        r("AdsAddToastCardAction").dispatch(
          {
            toastCard: {
              useCase: "creationError",
              loggingMetadata: r("getAdsDraftSaveErrorMetadata")(
                Array.from(e, function (e) {
                  var t = e[0],
                    n = e[1];
                  return { error: n, fragmentID: t };
                }),
                r("AdsDraftSaveOperation").Create,
              ),
              canDismiss: !0,
              cardType: "error",
              id: l ? I(t) : t,
              onDismiss: l
                ? function () {
                    return T(t);
                  }
                : void 0,
              header: n,
              bodyText: a,
            },
          },
          {
            line: "376",
            module: "AdsDraftFragmentDataManager.js",
            moduleID: i.id,
          },
        ),
        N(!0));
    }
    function P(e, t, n) {
      (n === void 0 && (n = !0),
        t === r("AdsApplicationIDs").ADS_POWER_EDITOR &&
          o("AdsMgmtQPLLogger").addPoint(
            r("qpl")._(41484308, "1757"),
            "FRAGMENT_CREATED_START",
            void 0,
            void 0,
            !0,
          ),
        r("AdsDraftDraftFragmentBatchCreatedDataAction").dispatch(
          { fragments: e, adsApplicationID: t, shouldValidate: n },
          {
            line: "413",
            module: "AdsDraftFragmentDataManager.js",
            moduleID: i.id,
          },
        ),
        x(e, t),
        t === r("AdsApplicationIDs").ADS_POWER_EDITOR &&
          (o("AdsMgmtQPLLogger").addPoint(
            r("qpl")._(41484308, "1757"),
            "FRAGMENT_CREATED_END",
            void 0,
            void 0,
            !0,
          ),
          N()),
        r("maybePreloadAdsPreflightRecommendations")(Array.from(e.values()), {
          shouldPreloadDeferredRecommendationFetchBatch: !0,
          shouldPreloadOptimistically: !0,
        }));
    }
    function N(e) {
      var t;
      e === void 0 && (e = !1);
      var n = (p || (p = r("QuickPerformanceLogger"))).getMarker(b, 0);
      n != null &&
        ((t = n.annotations) == null || (t = t.string) == null
          ? void 0
          : t.user_action) ===
          o("AdsPEHoverCardUtils").HoverCardAction.SaveToDraft &&
        (e
          ? r("QPLUserFlow").endFailure(b, "DRAFT_FRAGMENT_API_FAILED")
          : r("QPLUserFlow").endSuccess(b));
    }
    var M = new Map(),
      w = 10,
      A = 1e4;
    function F() {
      if (M.size >= w) {
        var e = M.keys().next().value;
        e != null && M.delete(e);
      }
    }
    function O(e) {
      var t = M.get(e);
      if (t == null) return !1;
      var n = Date.now();
      return n - t > A ? (M.delete(e), !1) : !0;
    }
    var B = (function (t) {
        function n() {
          for (var n, a = arguments.length, l = new Array(a), s = 0; s < a; s++)
            l[s] = arguments[s];
          return (
            (n = t.call.apply(t, [this].concat(l)) || this),
            (n.load = function (e) {
              return o("AdsDraftFragmentDeletedRegistry").isDeleted(e)
                ? Promise.resolve().then(function () {
                    n.__handleError(
                      ["load"],
                      e,
                      null,
                      o("AdsDraftFragmentDeletedRegistry").buildDeletedError(),
                    );
                  })
                : o("AdsGraphAPI")
                    .get(i.id)
                    .root("addraftfragment_" + e)
                    .batched()
                    .get({
                      fields: r("AdsDraftFragmentDataManagerFields").fields,
                    })
                    .then(
                      function (t) {
                        return n.__handleSuccess(["load"], e, null, t);
                      },
                      function (t) {
                        return n.__handleError(["load"], e, null, t);
                      },
                    );
            }),
            (n.delete = function (e, t, o) {
              var a = o != null ? o : r("AdsApplicationIDs").ADS_POWER_EDITOR;
              n.promiseDelete(e, t, a);
            }),
            (n.promiseDelete = function (e, t, a) {
              var l = t == null ? void 0 : t.ad_object_id;
              l != null &&
                l !== "" &&
                O(l) &&
                (r("FBLogger")("ads_draft_sync").mustfix(
                  "Attempting to delete ad object %s that was recently published.",
                  l,
                ),
                M.delete(l));
              var s = o("AdsGraphAPI")
                .get(i.id)
                .object("addraft_fragment", e)
                .batched()
                .remove();
              return s.then(
                function (r) {
                  return n.__handleSuccess(
                    ["delete"],
                    e,
                    null,
                    babelHelpers.extends({}, t, { adsApplicationID: a }),
                  );
                },
                function (r) {
                  return n.__handleError(
                    ["delete"],
                    e,
                    null,
                    babelHelpers.extends({}, r, {
                      message: r.message,
                      ad_object_id: t == null ? void 0 : t.ad_object_id,
                      adsApplicationID: a,
                    }),
                  );
                },
              );
            }),
            (n.update = function (t, r) {
              var a = t.active_errors,
                l = t.validation_status,
                s = babelHelpers.objectWithoutPropertiesLoose(t, e);
              return (
                (s.ad_object_type === "ad" ||
                  s.ad_object_type === "ad_set" ||
                  s.ad_object_type === "campaign") &&
                  s.values != null &&
                  (s.values = f(s.values)),
                g(s.ad_object_type, s.values, s),
                o("QPLDraftFragmentMutationLogger").markerStart(),
                o(
                  "QPLDraftFragmentMutationLogger",
                ).qplDraftSyncEmitPointUpdateAPICall(r),
                o("GraphAPIRetry")
                  .postWithRetries_UNSAFE_IDEMPOTENT_ONLY(
                    o("AdsGraphAPI").get(i.id).object("addraft_fragment", s.id),
                    s,
                    h,
                    C,
                  )
                  .then(
                    function (e) {
                      var a = o(
                        "AdsDraftFragmentDataManagerUtils",
                      ).transformUpdateResponse(e, t, r);
                      (o(
                        "AdsUECampaignIncrementalAttributionUtils",
                      ).refreshIncrementalAttributionStatus(t.id),
                        n.__handleSuccess(["update"], t.id, null, a));
                    },
                    function (e) {
                      return n.__handleError(
                        ["update"],
                        t.id,
                        null,
                        babelHelpers.extends({}, e, {
                          message: e.message,
                          ad_object_id: t.ad_object_id,
                          adsApplicationID: r,
                        }),
                      );
                    },
                  )
              );
            }),
            babelHelpers.assertThisInitialized(n) ||
              babelHelpers.assertThisInitialized(n)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.loadAll = function (t) {
            return Promise.all(t.map(this.load, this));
          }),
          (a.$AdsDraftFragmentDataManager$p_1 = function (t, n, r, a, i) {
            var e = o(
              "AdsDraftFragmentDataManagerUtils",
            ).transformCreateResponse(t, i, n, r, a);
            return (
              this.__handleSuccess(
                ["create"],
                e.campaign_group_id,
                null,
                o(
                  "AdsDraftFragmentDataManagerUtils",
                ).createResponseForMultiFragment(
                  e,
                  e.campaign_group_object_id,
                  e.campaign_group_id,
                  t.campaign_group_values,
                  t.campaign_group_fragment_data,
                ),
              ),
              e
            );
          }),
          (a.$AdsDraftFragmentDataManager$p_2 = function (t, n, r, a, i, l) {
            for (var e = 0; e < i.length; e++) {
              var s = t.campaign_values[e],
                u = i[e],
                c = o(
                  "AdsDraftFragmentDataManagerUtils",
                ).transformCreateResponse(t, u, n, r, a);
              this.__handleSuccess(
                ["create"],
                c.campaign_ids[e],
                null,
                o(
                  "AdsDraftFragmentDataManagerUtils",
                ).createResponseForMultiFragment(
                  c,
                  c.campaign_object_ids[e],
                  c.campaign_ids[e],
                  s,
                  t.campaign_fragment_data[e],
                  l,
                ),
              );
            }
          }),
          (a.$AdsDraftFragmentDataManager$p_3 = function (t, n, r, a, i) {
            for (var e = 0; e < i.length; e++) {
              var l,
                s = t.adgroup_values[e],
                u = i[e],
                d = o(
                  "AdsDraftFragmentDataManagerUtils",
                ).transformCreateResponse(t, u, n, r, a),
                m =
                  (l = s.find(function (e) {
                    return e.field === "parentAdObjectID";
                  })) == null
                    ? void 0
                    : l.new_value;
              m != null || c(0, 86292);
              var p = JSON.parse(m);
              this.__handleSuccess(
                ["create"],
                d.adgroup_ids[e],
                null,
                o(
                  "AdsDraftFragmentDataManagerUtils",
                ).createResponseForMultiFragment(
                  d,
                  d.adgroup_object_ids[e],
                  d.adgroup_ids[e],
                  s,
                  t.adgroup_fragment_data[e],
                  p,
                ),
              );
            }
          }),
          (a.createMultiObjects = function (t, n, a) {
            var e = this,
              l = n.campaigns.map(function (e) {
                var t = e.values;
                return f(t);
              }),
              s = n.campaigns
                .map(function (e) {
                  var t = e.ad_object_id;
                  return t;
                })
                .filter(Boolean),
              u = (n.adgroups || []).map(function (e) {
                var t = e.values;
                return f(t);
              });
            (n.adgroups || []).forEach(function (e) {
              return g("ad", e.values, e);
            });
            var c =
                n.campaignGroup != null ? f(n.campaignGroup.values) : void 0,
              d = this.getAPIParams(t, n.campaigns[0], a),
              m = d.params,
              p = d.tempID;
            (o("QPLDraftFragmentMutationLogger").markerStart(),
              o(
                "QPLDraftFragmentMutationLogger",
              ).qplDraftSyncEmitPointCreateAPICall(a));
            var _ = o("AdsGraphAPI")
              .get(i.id)
              .object("addraft", t)
              .edge("addraft_multi_fragments")
              .setPriority("HIGH")
              .batched()
              .post({
                action: m.action,
                ad_draft_id: m.ad_draft_id,
                validate: m.validate,
                source: m.source,
                campaign_group_values: c,
                campaign_values: l,
                adgroup_values: u,
              });
            return _.then(
              function (o) {
                var i = "";
                if (n.campaignGroup != null) {
                  var l = e.$AdsDraftFragmentDataManager$p_1(
                    o,
                    t,
                    p,
                    a,
                    n.campaignGroup,
                  );
                  i = l.campaign_group_object_id;
                } else i = n.campaigns[0].parent_ad_object_id;
                (o.campaign_values.length > 0 &&
                  e.$AdsDraftFragmentDataManager$p_2(
                    o,
                    t,
                    p,
                    a,
                    n.campaigns,
                    i,
                  ),
                  n.adgroups != null &&
                    o.adgroup_values.length > 0 &&
                    e.$AdsDraftFragmentDataManager$p_3(o, t, p, a, n.adgroups));
                var u = n.campaigns.length !== o.campaign_values.length,
                  c =
                    n.adgroups != null &&
                    n.adgroups.length !== o.adgroup_values.length;
                if (u || c) {
                  var d = u ? "Campaign" : "Adgroup",
                    m = r("err")(d + " creation failed");
                  m.is_js_error = !0;
                  var _ = m;
                  throw (
                    e.__handleError(
                      ["create"],
                      p,
                      null,
                      babelHelpers.extends({}, _, {
                        message: m.message,
                        campaign_object_ids: s,
                        adsApplicationID: a,
                      }),
                    ),
                    m
                  );
                }
                return o;
              },
              function (t) {
                throw (
                  e.__handleError(
                    ["create"],
                    p,
                    null,
                    babelHelpers.extends({}, t, {
                      message: t.message,
                      campaign_object_ids: s,
                      adsApplicationID: a,
                    }),
                  ),
                  t
                );
              },
            );
          }),
          (a.create = function (t, n, r) {
            var e = this,
              a = this.getAPIParams(t, n, r),
              l = a.adObjectID,
              s = a.params,
              u = a.tempID;
            return (
              o("QPLDraftFragmentMutationLogger").markerStart(),
              o(
                "QPLDraftFragmentMutationLogger",
              ).qplDraftSyncEmitPointCreateAPICall(r),
              o("AdsGraphAPI")
                .get(i.id)
                .object("addraft", t)
                .edge("addraft_fragments")
                .setPriority("HIGH")
                .batched()
                .post(babelHelpers.extends({}, s))
                .then(
                  function (a) {
                    var i = o(
                      "AdsDraftFragmentDataManagerUtils",
                    ).transformCreateResponse(a, n, t, u, r);
                    return (e.__handleSuccess(["create"], i.id, null, i), i);
                  },
                  function (t) {
                    throw (
                      e.__handleError(
                        ["create"],
                        u,
                        null,
                        babelHelpers.extends({}, t, {
                          message: t.message,
                          ad_object_id: l,
                          adsApplicationID: r,
                        }),
                      ),
                      t
                    );
                  },
                )
            );
          }),
          (a.getAPIParams = function (t, n, a) {
            var e =
                n.id != null && n.id !== ""
                  ? n.id
                  : String(o("AdsNewIDs").newNegativeID()),
              i = n.ad_object_id;
            +i || delete n.ad_object_id;
            var l = n.id,
              s = babelHelpers.objectWithoutPropertiesLoose(n, d);
            ((s == null || Object.keys(s).length === 0) &&
              r("FBLogger")("ads").warn(
                "Attempting to create a fragment %s for ad object %s under app %s with no values! This is guaranteed to fail.",
                e,
                i,
                a,
              ),
              r("isFalsey")(t) &&
                r("FBLogger")("ads").warn(
                  "Attempting to create a fragment %s for ad object %s under an invalid draft ID! This is guaranteed to fail.",
                  e,
                  i,
                ));
            var u =
              (n.ad_object_type === "ad" ||
                n.ad_object_type === "ad_set" ||
                n.ad_object_type === "campaign") &&
              s.values != null
                ? f(s.values)
                : s.values;
            return (
              g(n.ad_object_type, u, n),
              {
                params: babelHelpers.extends({}, s, {
                  values: u,
                  is_delete: n.action === "delete",
                  is_archive: n.action === "archive",
                }),
                adObjectID: i,
                tempID: e,
              }
            );
          }),
          (a.createAndPublish = function (t, n, a, l) {
            var e = this,
              s = n.ad_object_id;
            +s || delete n.ad_object_id;
            var u = n.id,
              c = babelHelpers.objectWithoutPropertiesLoose(n, m);
            return (
              (c == null || Object.keys(c).length === 0) &&
                r("FBLogger")("ads").warn(
                  "Attempting to create a fragment %s for ad object %s under app %s with no values! This is guaranteed to fail.",
                  a,
                  s,
                  l,
                ),
              (n.ad_object_type === "ad" ||
                n.ad_object_type === "ad_set" ||
                n.ad_object_type === "campaign") &&
                c.values != null &&
                (c.values = f(c.values)),
              g(n.ad_object_type, c.values, n),
              o("AdsGraphAPI")
                .get(i.id)
                .object("addraft", t)
                .edge("addraft_fragments_with_publish")
                .setPriority("HIGH")
                .post(c)
                .then(
                  function (e) {
                    var r = o(
                      "AdsDraftFragmentDataManagerUtils",
                    ).transformCreateResponse(e, n, t, a, l);
                    r.ad_object_id && (F(), M.set(r.ad_object_id, Date.now()));
                    var i = new Map();
                    (delete r.adsApplicationID, i.set(r.id, r), P(i, l, !1));
                    var s = r;
                    if ((s == null ? void 0 : s.async_request_set_id) != null) {
                      var u;
                      o("AdsDraftPublishRealtimeClient").updatePublishStatus(
                        s.async_request_set_id,
                        (u = s.publish_status) == null ? void 0 : u.status,
                      );
                    }
                    return s;
                  },
                  function (t) {
                    throw (
                      e.__handleError(
                        ["create"],
                        a,
                        null,
                        babelHelpers.extends({}, t, {
                          message: t.message,
                          ad_object_id: s,
                          adsApplicationID: l,
                        }),
                      ),
                      t
                    );
                  },
                )
            );
          }),
          (a.quickCreate = async function (t, n, a) {
            var e = this,
              l = n.map(function (e) {
                return {
                  ad_object_type: e.ad_object_type,
                  values:
                    e.ad_object_type === "ad" ||
                    e.ad_object_type === "ad_set" ||
                    e.ad_object_type === "campaign"
                      ? f(e.values)
                      : e.values,
                };
              });
            n.forEach(function (e, t) {
              return g(e.ad_object_type, l[t].values, e);
            });
            var s = { id: t, values_per_level: l },
              u = n.map(function (e) {
                return e.id != null && e.id !== ""
                  ? e.id
                  : String(o("AdsNewIDs").newNegativeID());
              });
            try {
              var c = await o("AdsGraphAPI")
                  .get(i.id)
                  .object("addraft", t)
                  .edge("quick_create_fragments")
                  .post(s),
                d,
                m;
              return (
                c.data.forEach(function (e, t) {
                  var r = n[t];
                  switch (r.ad_object_type) {
                    case "campaign":
                      d = e.ad_object_id;
                      break;
                    case "ad_set":
                      m = e.ad_object_id;
                      break;
                  }
                }),
                c.data.map(function (r, i) {
                  var l = n[i],
                    s = u[i],
                    c = [].concat(l.values);
                  switch (l.ad_object_type) {
                    case "ad":
                      (c.push({
                        field: "campaign_id",
                        old_value: null,
                        new_value: d,
                      }),
                        c.push({
                          field: "adset_id",
                          old_value: null,
                          new_value: m,
                        }));
                      break;
                    case "ad_set":
                      c.push({
                        field: "campaign_id",
                        old_value: null,
                        new_value: d,
                      });
                      break;
                  }
                  var p = o(
                    "AdsDraftFragmentDataManagerUtils",
                  ).transformCreateResponse(
                    r,
                    babelHelpers.extends({}, l, { values: c }),
                    t,
                    s,
                    a,
                  );
                  return (e.__handleSuccess(["create"], p.id, null, p), p);
                })
              );
            } catch (t) {
              var p = r("getErrorSafe")(t);
              throw (
                n.forEach(function (t, n) {
                  var r = u[n];
                  e.__handleError(
                    ["create"],
                    r,
                    null,
                    babelHelpers.extends({}, p, {
                      message: p.message,
                      ad_object_id: t.ad_object_id,
                      adsApplicationID: a,
                    }),
                  );
                }),
                p
              );
            }
          }),
          (a.__onBatchCreated = function (t) {
            o(
              "AdsDraftFragmentDataManagerUtils",
            ).groupResponsesByAppAndDispatch(t, P);
          }),
          (a.__onBatchCreateError = function (t) {
            var e,
              n = [];
            (t.forEach(function (r, o) {
              var a = r && r.error_subcode;
              a === 1815296 && (n.push(o), (e = r), t.delete(o));
            }),
              e != null &&
                r(
                  "AdsDraftDraftFragmentTooManyFragmentsInDraftDataAction",
                ).dispatch(
                  { error: e, fragmentIDs: n },
                  {
                    line: "1280",
                    module: "AdsDraftFragmentDataManager.js",
                    moduleID: i.id,
                  },
                ),
              t.size > 0 &&
                o(
                  "AdsDraftFragmentDataManagerUtils",
                ).groupResponsesByAppAndDispatch(t, $));
          }),
          (a.__onBatchDeleted = function (t) {
            o(
              "AdsDraftFragmentDataManagerUtils",
            ).groupResponsesByAppAndDispatch(t, L);
          }),
          (a.__onBatchDeleteError = function (t) {
            o(
              "AdsDraftFragmentDataManagerUtils",
            ).groupResponsesByAppAndDispatch(t, R);
          }),
          (a.__onBatchLoaded = function (t) {
            r("AdsDraftDraftFragmentBatchLoadedDataAction").dispatch(
              { fragments: t },
              {
                line: "1317",
                module: "AdsDraftFragmentDataManager.js",
                moduleID: i.id,
              },
            );
          }),
          (a.__onBatchLoadError = function (t) {
            r("AdsDraftDraftFragmentBatchLoadErrorDataAction").dispatch(
              { errors: t },
              {
                line: "1323",
                module: "AdsDraftFragmentDataManager.js",
                moduleID: i.id,
              },
            );
          }),
          (a.__onBatchUpdated = function (t) {
            o(
              "AdsDraftFragmentDataManagerUtils",
            ).groupResponsesByAppAndDispatch(t, S);
          }),
          (a.__onBatchUpdateError = function (t) {
            o(
              "AdsDraftFragmentDataManagerUtils",
            ).groupResponsesByAppAndDispatch(t, v);
          }),
          n
        );
      })(r("AdsBaseDataManager")),
      W = new B(),
      q = W;
    l.default = q;
  },
  226,
);
