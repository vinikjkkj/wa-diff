__d(
  "WAWebHandleHatchMetadataSync",
  [
    "WALogger",
    "WAWebAIHatchIdentityStore",
    "WAWebCurrentUser",
    "WAWebHandleHatchAgentStatus",
    "WAWebHandleHatchApproval",
    "WAWebHandleHatchChannelNotification",
    "WAWebHatchBodyEncoding",
    "WAWebHatchBrowserTaskPresentationLoader",
    "WAWebHatchChannelNotificationDecoder",
    "WAWebHatchMetadataExchangeManager",
    "WAWebHatchPayloadDecoder",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d = new Map();
    function m(t, n, a, i) {
      try {
        e: {
          var l = t;
          if (
            ((typeof l == "object" && l !== null) || typeof l == "function") &&
            l.type === "res" &&
            "requestId" in l &&
            "response" in l
          ) {
            var s = l.requestId,
              u = l.response;
            s != null && p(s, u);
            break e;
          }
          if (
            ((typeof l == "object" && l !== null) || typeof l == "function") &&
            l.type === "event" &&
            "event" in l
          ) {
            var c = l.event;
            _(c, n, a, i);
            break e;
          }
          break e;
        }
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-metadata: handler failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("hatch-metadata-handler-error");
      }
    }
    function p(e, t) {
      if (t.status !== "ok" || t.bodyEncoding == null) {
        r("WAWebHatchMetadataExchangeManager").resolveRequest(e, t);
        return;
      }
      var n = t.body;
      if (typeof n != "string") {
        r("WAWebHatchMetadataExchangeManager").failRequest(e, "decode_failed");
        return;
      }
      if (r("WAWebHatchMetadataExchangeManager").isPending(e)) {
        var a = t.method;
        o("WAWebHatchBodyEncoding")
          .inflateHatchResponseBody(n)
          .then(
            function (t) {
              var n = t.body,
                i = t.compressedBytes,
                l = t.inflatedBytes;
              (o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-metadata: inflated res method=",
                    " wire_bucket=",
                    " decoded_bucket=",
                    "",
                  ])),
                a,
                o("WAWebHatchBodyEncoding").hatchSizeBucket(i),
                o("WAWebHatchBodyEncoding").hatchSizeBucket(l),
              ),
                r("WAWebHatchMetadataExchangeManager").resolveRequest(e, {
                  status: "ok",
                  method: a,
                  body: n,
                }));
            },
            function (t) {
              (o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-metadata: gzip inflate failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs("hatch-metadata-gzip-inflate-error"),
                r("WAWebHatchMetadataExchangeManager").failRequest(
                  e,
                  "decode_failed",
                ));
            },
          );
      }
    }
    function _(e, t, n, r) {
      var a = o("WAWebHatchPayloadDecoder").decodeHatchPayload(e, r);
      if (
        !(
          !o("WAWebHatchPayloadDecoder").bypassesLastWriteWins(e.opKey) && !g(e)
        )
      ) {
        if ((h(t, e, a), e.operation === "REMOVE")) {
          a.kind === "approval_record" &&
            o("WAWebHandleHatchApproval").handleRemovedHatchApprovalRecord(
              a.event,
            );
          return;
        }
        f(a, n);
      }
    }
    function f(e, t) {
      e: {
        var n = e;
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "agent_status" &&
          "status" in n
        ) {
          var r = n.status;
          o("WAWebHandleHatchAgentStatus").handleHatchAgentStatus(r);
          break e;
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "identity" &&
          "identity" in n
        ) {
          var a = n.identity;
          o("WAWebAIHatchIdentityStore").applyHatchIdentity(a);
          break e;
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "approval_record" &&
          "event" in n
        ) {
          var i = n.event;
          o("WAWebHandleHatchApproval").handleHatchApprovalRecord(i, t);
          break e;
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "channel_notification" &&
          "notification" in n
        ) {
          var l = n.notification;
          o(
            "WAWebHandleHatchChannelNotification",
          ).handleHatchChannelNotification(l);
          break e;
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "browser_task" &&
          "payload" in n
        ) {
          var s = n.payload;
          o(
            "WAWebHatchBrowserTaskPresentationLoader",
          ).applyHatchBrowserTaskPresentationPayloadLater(s);
          break e;
        }
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "unknown"
        )
          return;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            n,
        );
      }
    }
    function g(e) {
      var t = e.index,
        n = e.seq,
        r = e.timestamp;
      if (r == null) return !0;
      var o = d.get(t),
        a =
          o == null ||
          r > o.timestamp ||
          (r === o.timestamp && n != null && o.seq != null && n > o.seq);
      return (a && d.set(t, { timestamp: r, seq: n }), a);
    }
    function h(e, t, n) {
      var r;
      if (o("WAWebCurrentUser").isEmployee()) {
        var a =
          n.kind === "agent_status"
            ? (r = n.status.activityCode) != null
              ? r
              : "none"
            : "n/a";
        o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-metadata: decoded msgId=",
              " op=",
              " action=",
              " kind=",
              " code=",
              "",
            ])),
          e != null ? e : "unknown",
          t.opKey,
          t.operation,
          n.kind,
          a,
        );
      }
    }
    function y(e) {
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "channel_notification" &&
          "notification" in t
        ) {
          var n = t.notification;
          return {
            kind: e.kind,
            notification: o(
              "WAWebHatchChannelNotificationDecoder",
            ).summarizeHatchChannelNotification(n),
          };
        }
        return ((typeof t == "object" && t !== null) ||
          typeof t == "function") &&
          t.kind === "browser_task"
          ? { kind: e.kind }
          : e;
      })(e);
    }
    l.handleHatchMetadataSync = m;
  },
  98,
);
