__d(
  "AdvertiserGuidanceQEProjectStageUtils",
  [
    "invariant",
    "AdvertiserGuidanceCompositeQeExposureLoggerFalcoEvent",
    "AdvertiserGuidanceQEProjectsL4SitevarConfig",
    "AdvertiserGuidanceQEProjectsSitevarConfig.experimental",
    "AdvertiserGuidanceQEWrapper",
    "FBLogger",
    "gkx",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = "enabled";
    function u(t, n, o) {
      o === void 0 && (o = null);
      var a = p(t);
      if (a.universeName == null || a.stage === "not_ready")
        return { qeResult: null, shouldRender: !1 };
      var i = o == null ? (a.stage === "production" ? e : t) : o;
      if (
        r("AdvertiserGuidanceQEWrapper").adAccount[a.universeName] == null ||
        r("AdvertiserGuidanceQEWrapper").adAccount[a.universeName][i] == null
      )
        return { qeResult: null, shouldRender: !1 };
      var l =
        n === !0
          ? r("AdvertiserGuidanceQEWrapper").adAccount[a.universeName][
              i
            ].withoutLog()
          : r("AdvertiserGuidanceQEWrapper").adAccount[a.universeName][
              i
            ].withLog();
      return { qeResult: l, shouldRender: _(a.stage) && l === !0 };
    }
    function c(t, n, o) {
      o === void 0 && (o = null);
      var a = m(t);
      if (a.universeName == null || a.stage === "not_ready")
        return { qeResult: null, shouldRender: !1 };
      var i = o == null ? (a.stage === "production" ? e : t) : o,
        l =
          n === !0
            ? r("AdvertiserGuidanceQEWrapper").adAccountParent[a.universeName][
                i
              ].withoutLog()
            : r("AdvertiserGuidanceQEWrapper").adAccountParent[a.universeName][
                i
              ].withLog();
      return { qeResult: l, shouldRender: _(a.stage) && l === !0 };
    }
    function d(e, t, n, o) {
      (n === void 0 && (n = !1), o === void 0 && (o = null));
      var a = r("gkx")("21423");
      return a
        ? { qeResult: null, shouldRender: !0 }
        : t === "ad_account"
          ? u(e, n, o)
          : c(e, n, o);
    }
    function m(e) {
      var t = r("AdvertiserGuidanceQEProjectsSitevarConfig.experimental")
        .stages[e];
      if (t == null)
        return (
          r("FBLogger")("advertiser_guidance_qe_project_stage_util").mustfix(
            'AdvertiserGuidanceQEProjectStageUtils: project [%s] not found from ADVERTISER_GUIDANCE_QE_PROJECTS "stages" definition, please check sitevar configuration',
            e,
          ),
          { universeName: null, stage: "not_ready" }
        );
      if (t.stage === "not_ready")
        return { universeName: null, stage: "not_ready" };
      var n = r("AdvertiserGuidanceQEProjectsSitevarConfig.experimental")
        .batches[t.batch];
      n != null || s(0, 94391, t.batch, e);
      var o = n[t.stage];
      return o == null
        ? (r("FBLogger")("advertiser_guidance_qe_project_stage_util").mustfix(
            'AdvertiserGuidanceQEProjectStageUtils: stage [%s] not found for project [%s] from ADVERTISER_GUIDANCE_QE_PROJECTS "batches" definition, please check sitevar configuration',
            t.stage,
            e,
          ),
          { universeName: null, stage: t.stage })
        : { universeName: o, stage: t.stage };
    }
    function p(e) {
      var t = r("AdvertiserGuidanceQEProjectsL4SitevarConfig").stages[e];
      if (t == null)
        return (
          r("FBLogger")("advertiser_guidance_qe_project_stage_util").mustfix(
            'AdvertiserGuidanceQEProjectStageUtils: project [%s] not found from ADVERTISER_GUIDANCE_QE_PROJECTS_L4 "stages" definition, please check sitevar configuration: %s',
            e,
            JSON.stringify(r("AdvertiserGuidanceQEProjectsL4SitevarConfig")),
          ),
          { universeName: null, stage: "not_ready" }
        );
      if (t.stage === "not_ready")
        return { universeName: null, stage: "not_ready" };
      var n = r("AdvertiserGuidanceQEProjectsL4SitevarConfig").batches[t.batch];
      if (n == null)
        return (
          r("FBLogger")("advertiser_guidance_qe_project_stage_util").mustfix(
            'AdvertiserGuidanceQEProjectStageUtils: batch [%s] not found for project [%s] from ADVERTISER_GUIDANCE_QE_PROJECTS_L4 "batches" definition, please check sitevar configuration: %s',
            t.stage,
            e,
            JSON.stringify(r("AdvertiserGuidanceQEProjectsL4SitevarConfig")),
          ),
          { universeName: null, stage: t.stage }
        );
      var o = n[t.stage];
      return o == null
        ? (r("FBLogger")("advertiser_guidance_qe_project_stage_util").mustfix(
            'AdvertiserGuidanceQEProjectStageUtils: stage [%s] not found for project [%s] from ADVERTISER_GUIDANCE_QE_PROJECTS_L4 "batches" definition, please check sitevar configuration',
            t.stage,
            e,
          ),
          { universeName: null, stage: t.stage })
        : { universeName: o, stage: t.stage };
    }
    function _(e) {
      return e === "staging_test" || e === "production";
    }
    function f(e, t) {
      var n = p(e),
        o =
          t.qe_group === "true"
            ? "test"
            : t.qe_group === "false"
              ? "control"
              : t.qe_group;
      r("AdvertiserGuidanceCompositeQeExposureLoggerFalcoEvent").log(
        function () {
          return babelHelpers.extends(
            {
              experiment_project: e,
              experiment_batch: g(e, "ad_account"),
              experiment_stage: n.stage,
              qe_universe: n.universeName,
              unit_type: "ad_account",
            },
            t,
            { qe_group: o },
          );
        },
      );
    }
    function g(e, t) {
      var n =
        t === "ad_account"
          ? r("AdvertiserGuidanceQEProjectsL4SitevarConfig").stages[e]
          : r("AdvertiserGuidanceQEProjectsSitevarConfig.experimental").stages[
              e
            ];
      return n.batch;
    }
    ((l.COMPOSITE_PARAMETER = e),
      (l.getBoolMaybe = d),
      (l.getUniverseAndStageForAdAccountParent = m),
      (l.getUniverseAndStageForAdAccount = p),
      (l.isStageEligibleForFeatureRendering = _),
      (l.logToManualLogger = f));
  },
  98,
);
