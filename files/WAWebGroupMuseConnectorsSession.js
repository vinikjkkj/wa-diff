__d(
  "WAWebGroupMuseConnectorsSession",
  ["WAWebGroupMuseMemberSessions", "WAWebNoop"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = { failure: "unavailable", kind: "session_failed" };
    function s(t) {
      var n = o("WAWebGroupMuseMemberSessions").acquireGroupMuseMemberSession(
        t,
      );
      if (n.kind === "refused")
        return {
          release: r("WAWebNoop"),
          session: {
            request: function () {
              return Promise.resolve(e);
            },
          },
        };
      var a = n.hold;
      return {
        release: function () {
          return a.release();
        },
        session: {
          request: async function (t, n, r) {
            a.refusal() === "dials_failed" && a.resetAttempt();
            var e = await a.api.request(t, n, r),
              o = a.refusal();
            return o != null && e.kind !== "Ok"
              ? { failure: u(o), kind: "session_failed" }
              : { call: e, kind: "call" };
          },
        },
      };
    }
    function u(e) {
      return e === "not_member" || e === "member_left" || e === "not_admitted"
        ? "denied"
        : e === "gate_off" || e === "not_enabled" || e === "being_removed"
          ? "unavailable"
          : e === "dials_failed"
            ? "retryable"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    l.acquireGroupMuseConnectorsSession = s;
  },
  98,
);
