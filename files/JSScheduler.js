__d(
  "JSScheduler",
  ["SchedulerFb-Internals_DO_NOT_USE"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("SchedulerFb-Internals_DO_NOT_USE"),
      s = {
        unstable_Idle: e.unstable_IdlePriority,
        unstable_Immediate: e.unstable_ImmediatePriority,
        unstable_Low: e.unstable_LowPriority,
        unstable_Normal: e.unstable_NormalPriority,
        unstable_UserBlocking: e.unstable_UserBlockingPriority,
      },
      u = !1,
      c = e.unstable_scheduleCallback,
      d = e.unstable_cancelCallback,
      m = {
        cancelCallback: function (t) {
          d(t);
        },
        cancelDelayedCallback_DO_NOT_USE: function (t) {
          var e = t;
          return d(e);
        },
        defer: function (t) {
          var e = m.getCurrentPriorityLevel();
          return c(e, t);
        },
        deferUserBlockingRunAtCurrentPri_DO_NOT_USE: function (n) {
          var t = m.getCurrentPriorityLevel();
          return c(s.unstable_UserBlocking, function () {
            e.unstable_runWithPriority(t, n);
          });
        },
        getCallbackScheduler: function () {
          var e = m.getCurrentPriorityLevel();
          return function (t) {
            return c(e, t);
          };
        },
        getCurrentPriorityLevel: e.unstable_getCurrentPriorityLevel,
        getUserBlockingRunAtCurrentPriCallbackScheduler_DO_NOT_USE:
          function () {
            var t = m.getCurrentPriorityLevel();
            return function (n) {
              return c(s.unstable_UserBlocking, function () {
                e.unstable_runWithPriority(t, n);
              });
            };
          },
        makeSchedulerGlobalEntry: function (r, o, a) {
          (r === void 0 && (r = null),
            o === void 0 && (o = !1),
            a === void 0 && (a = !1),
            r != null && e.unstable_forceFrameRate(r),
            o && m.startEventProfiling(),
            a !== !0 &&
              (t.ScheduleJSWork = function (e) {
                return function () {
                  for (
                    var t = arguments.length, n = new Array(t), r = 0;
                    r < t;
                    r++
                  )
                    n[r] = arguments[r];
                  u
                    ? e.apply(void 0, n)
                    : m.deferUserBlockingRunAtCurrentPri_DO_NOT_USE(
                        function () {
                          u = !0;
                          try {
                            e.apply(void 0, n);
                          } finally {
                            u = !1;
                          }
                        },
                      );
                };
              }));
        },
        priorities: s,
        runWithPriority: e.unstable_runWithPriority,
        runWithPriority_DO_NOT_USE: e.unstable_runWithPriority,
        scheduleDelayedCallback_DO_NOT_USE: function (t, n, r) {
          var e = c(t, r, { delay: n });
          return e;
        },
        scheduleImmediatePriCallback: function (t) {
          return c(s.unstable_Immediate, t);
        },
        scheduleLoggingPriCallback: function (t) {
          return c(s.unstable_Low, t);
        },
        scheduleNormalPriCallback: function (t) {
          return c(s.unstable_Normal, t);
        },
        scheduleSpeculativeCallback: function (t) {
          return c(s.unstable_Idle, t);
        },
        scheduleUserBlockingPriCallback: function (t) {
          return c(s.unstable_UserBlocking, t);
        },
        shouldYield: e.unstable_shouldYield,
        startEventProfiling: function () {
          var t,
            n =
              (t = e.unstable_Profiling) == null
                ? void 0
                : t.startLoggingProfilingEvents;
          typeof n == "function" && n();
        },
        stopEventProfiling: function () {
          var t,
            n =
              (t = e.unstable_Profiling) == null
                ? void 0
                : t.stopLoggingProfilingEvents;
          return typeof n == "function" ? n() : null;
        },
      };
    i.exports = m;
  },
  34,
);
