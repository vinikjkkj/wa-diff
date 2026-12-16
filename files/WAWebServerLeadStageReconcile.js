__d(
  "WAWebServerLeadStageReconcile",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      var t = e.hasFiledStage,
        n = e.isRecentLocalWrite,
        r = e.isStaleRead,
        o = e.server;
      return o == null
        ? l("no_profile")
        : e.isOnLeadList
          ? n
            ? l("recent_local_write")
            : r
              ? l("stale_read")
              : o.hasUnparsableLeadStage === !0
                ? l("unknown_stage")
                : o.leadStage != null
                  ? { kind: "apply", leadStageId: String(o.leadStage) }
                  : o.hasLeadStageUpdate !== !0
                    ? l("never_set")
                    : t
                      ? { kind: "apply", leadStageId: "" }
                      : l("no_filed_stage")
          : l("not_on_lead");
    }
    function l(e) {
      return { kind: "skip", reason: e };
    }
    i.decideServerLeadStageReconcile = e;
  },
  66,
);
