__d(
  "WAWebJoinGroupContextLogging",
  [
    "WALogger",
    "WAWebIntegrityUserGroupHash",
    "WAWebPsGroupJoinSafetyCheckWamEvent",
    "WAWebUserUtils",
    "WAWebWamEnumPsGroupJoinExperimentArm",
    "WAWebWamEnumPsGroupJoinSafetyCheckAction",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e) {
      return e == null
        ? null
        : e.show
          ? "test"
          : e.skipReason === "control_arm"
            ? "control"
            : null;
    }
    function u(e) {
      var t = e.membershipApprovalMode,
        n = e.requestPending;
      return n
        ? "cancel_join_request_pressed"
        : t
          ? "request_to_join_pressed"
          : "join_button_pressed";
    }
    function c(t, n, a) {
      var i = o("WAWebUserUtils").getMaybeMeLidUser();
      if (i != null) {
        var l = function (r) {
          new (o(
            "WAWebPsGroupJoinSafetyCheckWamEvent",
          ).PsGroupJoinSafetyCheckWamEvent)({
            psGroupJoinExperimentArm: m(n),
            psGroupJoinGroupId: a.toString(),
            psGroupJoinSafetyCheckAction: d(t),
            psUserGroupHash: r,
          }).commit();
        };
        o("WAWebIntegrityUserGroupHash")
          .getIntegrityUserGroupHash(i, a)
          .then(l, function (t) {
            (o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[join-group-context] user-group hash failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("join-group-context-hash-failed"),
              l(""));
          });
      }
    }
    function d(e) {
      return e === "bottom_sheet_shown"
        ? o("WAWebWamEnumPsGroupJoinSafetyCheckAction")
            .PS_GROUP_JOIN_SAFETY_CHECK_ACTION.BOTTOM_SHEET_SHOWN
        : e === "bottom_sheet_dismissed"
          ? o("WAWebWamEnumPsGroupJoinSafetyCheckAction")
              .PS_GROUP_JOIN_SAFETY_CHECK_ACTION.BOTTOM_SHEET_DISMISSED
          : e === "join_button_pressed"
            ? o("WAWebWamEnumPsGroupJoinSafetyCheckAction")
                .PS_GROUP_JOIN_SAFETY_CHECK_ACTION.JOIN_BUTTON_PRESSED
            : e === "request_to_join_pressed"
              ? o("WAWebWamEnumPsGroupJoinSafetyCheckAction")
                  .PS_GROUP_JOIN_SAFETY_CHECK_ACTION.REQUEST_TO_JOIN_PRESSED
              : e === "cancel_button_pressed"
                ? o("WAWebWamEnumPsGroupJoinSafetyCheckAction")
                    .PS_GROUP_JOIN_SAFETY_CHECK_ACTION.CANCEL_BUTTON_PRESSED
                : e === "cancel_join_request_pressed"
                  ? o("WAWebWamEnumPsGroupJoinSafetyCheckAction")
                      .PS_GROUP_JOIN_SAFETY_CHECK_ACTION
                      .CANCEL_JOIN_REQUEST_PRESSED
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          e,
                      );
                    })();
    }
    function m(e) {
      return e === "test"
        ? o("WAWebWamEnumPsGroupJoinExperimentArm").PS_GROUP_JOIN_EXPERIMENT_ARM
            .TEST
        : e === "control"
          ? o("WAWebWamEnumPsGroupJoinExperimentArm")
              .PS_GROUP_JOIN_EXPERIMENT_ARM.CONTROL
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    ((l.getJoinGroupContextArm = s),
      (l.getJoinGroupContextButtonAction = u),
      (l.logJoinGroupContextAction = c));
  },
  98,
);
