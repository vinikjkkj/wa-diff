__d(
  "getAssignedPermissionsSummaryFromTaskUIConfigs",
  [
    "RelayHooks",
    "getAssignedPermissionsSummary",
    "getAssignedPermissionsSummaryFromTaskUIConfigs_taskUIConfigs.graphql",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t) {
      var a = t.taskUIConfigs,
        i =
          a == null
            ? void 0
            : a.flatMap(function (t) {
                return o("RelayHooks").readInlineData(
                  e !== void 0
                    ? e
                    : (e = n(
                        "getAssignedPermissionsSummaryFromTaskUIConfigs_taskUIConfigs.graphql",
                      )),
                  t,
                );
              }),
        l = new Map(),
        s = !1;
      for (var u of i != null ? i : []) {
        var c,
          d,
          m = u.task_id,
          p = u.task_label,
          _ = u.task_permission_type;
        m == null ||
          p == null ||
          (_ === "FULL_CONTROL_TASK" && (s = !0),
          l.set(m, {
            hardImpliedTaskIDs:
              (c =
                (d = u.hard_implied_task_ids) != null
                  ? d
                  : u.implied_task_ids) != null
                ? c
                : [],
            permissionTaskType: _ != null ? _ : "PARTIAL_ACCESS_TASK",
            taskLabel: p,
          }));
      }
      return function (e, t) {
        var n = t === void 0 ? {} : t,
          o = n.excludeAccessTypePrefix,
          a = o === void 0 ? !1 : o,
          i = new Set(e),
          u = Array.from(l.keys()).filter(function (e) {
            return i.has(e);
          });
        return r("getAssignedPermissionsSummary")({
          assignedTaskIDs: u,
          excludeAccessTypePrefix: a,
          fullControlSupported: s,
          getAssetPermissionTaskType: function (t) {
            var e, n;
            return (e =
              (n = l.get(t)) == null ? void 0 : n.permissionTaskType) != null
              ? e
              : "PARTIAL_ACCESS_TASK";
          },
          getHardImpliedTaskIDs: function (t) {
            var e, n;
            return (e =
              (n = l.get(t)) == null ? void 0 : n.hardImpliedTaskIDs) != null
              ? e
              : [];
          },
          getTaskLabel: function (t) {
            var e;
            return (e = l.get(t)) == null ? void 0 : e.taskLabel;
          },
        });
      };
    }
    l.default = s;
  },
  98,
);
