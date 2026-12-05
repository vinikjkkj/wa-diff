__d(
  "WAWebApplyPipelineLeadStageAction",
  [
    "WALogger",
    "WAWebApplyLeadStageSublistAction",
    "WAWebBoolFunc",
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
      var m = [].concat(s != null ? [u.onReceipt] : [], l != null ? [l] : []);
      return o("WAWebApplyLeadStageSublistAction")
        .applyLeadStageSublistForProfile(
          t,
          n,
          a,
          babelHelpers.extends(
            { logLeadSignal: !0 },
            m.length > 0
              ? {
                  onLocalReceipt: function (t) {
                    m.forEach(function (e) {
                      d(e, t);
                    });
                  },
                }
              : null,
          ),
        )
        .then(function () {
          (u.finish(),
            o("WAWebSyncLeadStageToProfile").syncLeadStageToProfile(t, n));
        })
        .then(o("WAWebBoolFunc").returnTrue)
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
