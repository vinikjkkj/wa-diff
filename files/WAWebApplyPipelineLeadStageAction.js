__d(
  "WAWebApplyPipelineLeadStageAction",
  [
    "WALogger",
    "WAWebApplyLeadStageSublistAction",
    "WAWebCustomerManagerSaveQpl",
    "WAWebSyncLeadStageToProfile",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(t, n, a, i, l) {
      var s = c(n, a, i),
        u = o("WAWebCustomerManagerSaveQpl").observeCustomerManagerSave(s);
      s == null || s.point("write_start");
      var m = null,
        p = [
          function (e) {
            m = e;
          },
        ].concat(s != null ? [u.onReceipt] : [], l != null ? [l] : []);
      return o("WAWebApplyLeadStageSublistAction")
        .applyLeadStageSublistForProfile(t, n, a, {
          logLeadSignal: !0,
          onLocalReceipt: function (t) {
            p.forEach(function (e) {
              d(e, t);
            });
          },
        })
        .then(function (e) {
          return (
            u.finish(),
            !e || m === "blocked"
              ? !1
              : (o("WAWebSyncLeadStageToProfile").syncLeadStageToProfile(t, n),
                !0)
          );
        })
        .catch(function (t) {
          return (
            u.fail("write_failed"),
            o("WALogger")
              .ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[customer_manager] lead stage write from the pipeline failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("lead-stage-sublist-pipeline-apply-fail"),
            !1
          );
        });
    }
    function c(e, t, n) {
      return n != null
        ? n.attempt
        : e !== t
          ? o("WAWebCustomerManagerSaveQpl").startCustomerManagerLeadSave(
              "customer_manager_pipeline",
            )
          : null;
    }
    function d(e, t) {
      try {
        e(t);
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[customer_manager] pipeline lead stage receipt observer failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("customer_manager_pipeline_receipt_observer_failed");
      }
    }
    l.applyPipelineLeadStage = u;
  },
  98,
);
