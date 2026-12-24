__d(
  "WAWebGroupMuseConnectorsClient",
  [
    "WALogger",
    "WAWebGroupMuseConnectorsDecoder",
    "WAWebGroupMuseConnectorsEligibility",
    "WAWebHatchVmTransport",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 3e4,
      u = "group_member_connectors_disabled",
      c = new Set([
        u,
        "connector_not_connected",
        "group_link_failed",
        "group_member_left",
        "group_member_required",
        "invalid_params",
        "no_group_link",
        "not_found",
        "oauth_authorize_url_unavailable",
        "service_unavailable",
      ]);
    async function d(e) {
      var t = await e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.GROUP_MEMBER_CONNECTORS(
          "whatsapp",
          "settings",
        ),
        { responseShape: "flat-or-envelope", timeoutMs: s },
      );
      if (t.kind === "session_failed")
        return h(t.failure, "session_" + t.failure);
      var n = t.call;
      if (n.kind !== "Ok") return h(p(n), _(n));
      var r = o("WAWebGroupMuseConnectorsDecoder").decodeGroupMuseConnectors(
        n.value,
      );
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "listed" &&
          "connectors" in e
        ) {
          var t = e.connectors;
          return {
            kind: "loaded",
            canManage: o(
              "WAWebGroupMuseConnectorsEligibility",
            ).canManageGroupMuseConnectors(),
            connectors: t,
          };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "only_other_states"
        )
          return h("unavailable", "only_other_states");
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "malformed"
        )
          return h("retryable", "malformed");
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(r);
    }
    function m(e) {
      return (
        e.kind === "call" &&
        e.call.kind === "Rejected" &&
        e.call.statusCode === 403 &&
        e.call.errorCode === u
      );
    }
    function p(e) {
      return e.kind !== "Rejected"
        ? "retryable"
        : e.statusCode === 401
          ? "denied"
          : e.statusCode === 403
            ? e.errorCode === u
              ? "unavailable"
              : "denied"
            : e.statusCode === 404
              ? "unavailable"
              : "retryable";
    }
    function _(e) {
      if (e.kind === "Rejected")
        return "rejected status=" + f(e.statusCode) + " code=" + g(e.errorCode);
      if (e.kind === "Failure") {
        var t;
        return "failure " + ((t = e.reason) != null ? t : "none");
      }
      return e.kind.toLowerCase();
    }
    function f(e) {
      return e != null && Number.isInteger(e) && e >= 100 && e <= 599
        ? String(e)
        : "none";
    }
    function g(e) {
      return e == null ? "none" : c.has(e) ? e : "other";
    }
    function h(t, n) {
      return (
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "group-muse-connectors: list read failed failure=",
                " reason=",
                "",
              ])),
            t,
            n,
          )
          .sendLogs("group-muse-connectors-list-failed"),
        { kind: "failed", failure: t }
      );
    }
    ((l.readGroupMuseConnectors = d),
      (l.isGroupMuseConnectorsDisabledAnswer = m),
      (l.describeGroupMuseCall = _));
  },
  98,
);
