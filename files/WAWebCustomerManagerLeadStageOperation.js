__d(
  "WAWebCustomerManagerLeadStageOperation",
  ["WAWebCustomerManagerLeadStageJourneyEvents"],
  function (t, n, r, o, a, i, l) {
    var e = 0;
    function s(t) {
      var n = t.affectedCustomerCount,
        r = t.newStage,
        a = t.previousStage,
        i = t.source;
      if (n <= 0 || a === r) return null;
      e += 1;
      var l = {
        affectedCustomerCount: n,
        newStage: r,
        operationId: e,
        previousStage: a,
        source: i,
      };
      o("WAWebCustomerManagerLeadStageJourneyEvents").logLeadStageChange(l);
      var s = n,
        u = 0,
        c = 0,
        d = !0;
      return {
        settle: function (t) {
          if (s !== 0) {
            s -= 1;
            e: {
              if (t === "written" || t === "no_change") {
                u += 1;
                break e;
              }
              if (t === "blocked" || t === "failed") {
                c += 1;
                break e;
              }
              if (t === "unknown") {
                d = !1;
                break e;
              }
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  t,
              );
            }
            s === 0 &&
              d &&
              o(
                "WAWebCustomerManagerLeadStageJourneyEvents",
              ).logLeadStageSaveResult(l, u, c);
          }
        },
      };
    }
    function u(e) {
      return function (t) {
        var n = s(babelHelpers.extends({}, t, { source: e }));
        return n == null
          ? null
          : {
              onFailure: function () {
                return n.settle("failed");
              },
              onReceipt: n.settle,
            };
      };
    }
    ((l.beginCustomerManagerLeadStageChange = s),
      (l.createCustomerManagerLeadStageObserver = u));
  },
  98,
);
