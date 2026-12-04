__d(
  "WAWebPsGroupJoinSafetyCheckWamEvent",
  [
    "WAWebWamCodegenUtils",
    "WAWebWamEnumPsGroupJoinExperimentArm",
    "WAWebWamEnumPsGroupJoinSafetyCheckAction",
  ],
  function (t, n, r, o, a, i, l) {
    var e = o("WAWebWamCodegenUtils").defineEvents(
      {
        PsGroupJoinSafetyCheck: [
          8526,
          {
            psGroupJoinExperimentArm: [
              1,
              o("WAWebWamEnumPsGroupJoinExperimentArm")
                .PS_GROUP_JOIN_EXPERIMENT_ARM,
            ],
            psGroupJoinGroupId: [2, o("WAWebWamCodegenUtils").TYPES.STRING],
            psGroupJoinSafetyCheckAction: [
              3,
              o("WAWebWamEnumPsGroupJoinSafetyCheckAction")
                .PS_GROUP_JOIN_SAFETY_CHECK_ACTION,
            ],
            psUserGroupHash: [4, o("WAWebWamCodegenUtils").TYPES.STRING],
          },
          [1, 1, 1],
          "private",
          216763284,
        ],
      },
      { PsGroupJoinSafetyCheck: [] },
    );
    l.PsGroupJoinSafetyCheckWamEvent = e;
  },
  98,
);
