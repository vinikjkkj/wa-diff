__d(
  "MAIBALWICopilotBoostNullState",
  ["fbt", "LWIMAIBACopilotGating", "LWIMAIBAFormPresence", "react"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = (e || (e = o("react"))).useSyncExternalStore;
    function c() {
      return (
        o("LWIMAIBAFormPresence").isLWIMAIBAFormPresent() &&
        o("LWIMAIBACopilotGating").isCopilotEntryEnabled()
      );
    }
    function d(e) {
      var t = o("LWIMAIBAFormPresence").subscribeToLWIMAIBAFormPresence(e),
        n = o("LWIMAIBACopilotGating").subscribeCopilotEntryEnabled(e);
      return function () {
        (t(), n());
      };
    }
    function m() {
      return u(d, c);
    }
    function p(e) {
      var t = [
        { id: "lwi_copilot_boost_best_settings", label: s._(/*BTDS*/ "") },
        { id: "lwi_copilot_boost_goal", label: s._(/*BTDS*/ "") },
        { id: "lwi_copilot_boost_audience", label: s._(/*BTDS*/ "") },
        { id: "lwi_copilot_boost_schedule_budget", label: s._(/*BTDS*/ "") },
      ];
      return t.map(function (t) {
        return { id: t.id, prompt_placement: e, text: t.label.toString() };
      });
    }
    ((l.isLWIMAIBACopilotBoostNullState = c),
      (l.useLWIMAIBACopilotBoostNullState = m),
      (l.getLWIMAIBACopilotBoostNullStatePrompts = p));
  },
  226,
);
