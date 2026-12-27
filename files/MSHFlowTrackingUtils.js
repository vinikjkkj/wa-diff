__d(
  "MSHFlowTrackingUtils",
  [
    "MSHFlowTrackingUtilsGenerateFlowIdMutation.graphql",
    "MSHFlowTrackingUtilsLogFlowEventMutation.graphql",
    "Promise",
    "RelayHooks",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d = c || (c = o("react")),
      m = d.useCallback,
      p = d.useEffect,
      _ = d.useMemo,
      f = d.useRef,
      g =
        e !== void 0
          ? e
          : (e = n("MSHFlowTrackingUtilsGenerateFlowIdMutation.graphql")),
      h =
        s !== void 0
          ? s
          : (s = n("MSHFlowTrackingUtilsLogFlowEventMutation.graphql"));
    function y() {
      var e = o("RelayHooks").useMutation(g),
        t = e[0],
        r = o("RelayHooks").useMutation(h),
        a = r[0],
        i = f(t),
        l = f(a);
      (p(
        function () {
          i.current = t;
        },
        [t],
      ),
        p(
          function () {
            l.current = a;
          },
          [a],
        ));
      var s = m(function () {
          return new (u || (u = n("Promise")))(function (e) {
            i.current({
              onCompleted: function (n) {
                var t,
                  r,
                  o =
                    (t =
                      (r = n.xfb_msh_generate_flow_id) == null
                        ? void 0
                        : r.flow_id) != null
                      ? t
                      : null;
                e(o);
              },
              onError: function () {
                e(null);
              },
              variables: {},
            });
          });
        }, []),
        c = m(function (e) {
          var t = e.automationId,
            r = e.extraData,
            o = e.flowEvent,
            a = e.flowId,
            i = e.flowMode,
            s = e.flowName,
            c = e.flowResult,
            d = e.flowSubEvent;
          return new (u || (u = n("Promise")))(function (e) {
            l.current({
              onCompleted: function (n) {
                var t, r;
                e(
                  (t =
                    (r = n.xfb_msh_log_flow_event) == null
                      ? void 0
                      : r.success) != null
                    ? t
                    : !1,
                );
              },
              onError: function () {
                e(!1);
              },
              variables: {
                input: {
                  automation_id: t,
                  extra_data: r,
                  flow_event: o,
                  flow_id: a,
                  flow_mode: i,
                  flow_name: s,
                  flow_result: c,
                  flow_sub_event: d != null ? d : "",
                },
              },
            });
          });
        }, []);
      return _(
        function () {
          return { genFlowId: s, logFlowEvent: c };
        },
        [s, c],
      );
    }
    l.useMSHFlowTrackingMutations = y;
  },
  98,
);
