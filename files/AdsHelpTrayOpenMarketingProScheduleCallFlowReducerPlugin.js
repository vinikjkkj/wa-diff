__d(
  "AdsHelpTrayOpenMarketingProScheduleCallFlowReducerPlugin",
  [
    "AdsHelpTrayNavigationHelper",
    "AdsOsmipMarketingProScheduleCallUtils",
    "CSS",
    "ExecutionEnvironment",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        reduce: function (n, a) {
          var t,
            i,
            l,
            s,
            u,
            c,
            d,
            m,
            p = n.navigationStack,
            _ = o("AdsHelpTrayNavigationHelper").getCurrentNavigationState(n),
            f = _.contentType !== "SCHEDULE_MARKETING_CALL",
            g = r("gkx")("15226"),
            h =
              g &&
              !f &&
              (a.data.callBookingSelection != null ||
                a.data.firstClickResponse != null) &&
              (!o(
                "AdsOsmipMarketingProScheduleCallUtils",
              ).areCallBookingSelectionsEqual(
                (t = _.osmipExtraData) == null
                  ? void 0
                  : t.callBookingSelection,
                a.data.callBookingSelection,
              ) ||
                (a.data.firstClickRequest != null &&
                  a.data.firstClickRequest.requestID !==
                    ((i = _.osmipExtraData) == null ||
                    (i = i.firstClickRequest) == null
                      ? void 0
                      : i.requestID)) ||
                ((l = a.data.firstClickResponse) == null ? void 0 : l.kind) !==
                  ((s = _.osmipExtraData) == null ||
                  (s = s.firstClickResponse) == null
                    ? void 0
                    : s.kind) ||
                ((u = _.osmipExtraData) == null
                  ? void 0
                  : u.isRescheduleCall) === !0 ||
                ((c =
                  (d = _.osmipExtraData) == null ? void 0 : d.isLiveCallFlow) !=
                null
                  ? c
                  : !1) !== ((m = a.data.isLiveCallFlow) != null ? m : !1));
          if (f || h) {
            var y,
              C = {
                contentType: "SCHEDULE_MARKETING_CALL",
                osmipExtraData: babelHelpers.extends(
                  { entryPoint: a.data.entryPoint },
                  g
                    ? {
                        callBookingSelection: a.data.callBookingSelection,
                        firstClickRequest: a.data.firstClickRequest,
                        firstClickResponse: a.data.firstClickResponse,
                      }
                    : {},
                  {
                    experimentData: a.data.experimentData,
                    isLiveCallFlow:
                      (y = a.data.isLiveCallFlow) != null ? y : !1,
                    isRescheduleCall: a.data.isRescheduleCall || !1,
                    leadSource: a.data.leadSource,
                    srtJobID: a.data.srtJobID,
                    surface: a.data.surface,
                  },
                ),
              };
            p = f
              ? o("AdsHelpTrayNavigationHelper").concatToNavigationStack(
                  n.navigationStack,
                  C,
                )
              : n.navigationStack.slice(0, -1).concat(C);
          }
          return (
            (e || (e = r("ExecutionEnvironment"))).canUseDOM &&
              document.body &&
              o("CSS").conditionClass(document.body, "has-helptray", !0),
            babelHelpers.extends({}, n, { isTrayOpen: !0, navigationStack: p })
          );
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
