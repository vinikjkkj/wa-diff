__d(
  "WAWebHatchPeerContactRequestActions",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebHatchConnectionsLogging",
    "WAWebHatchFrontendGating",
    "WAWebHatchJsonReaders",
    "WAWebHatchPeerRecommendationsDecoder",
    "WAWebHatchVmRun",
    "WAWebHatchVmTransport",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "WHATSAPP:",
      u = 100,
      c = 10,
      d = /^[0-9]+$/,
      m = 25e3,
      p = "restricted";
    async function _(e, t, n) {
      return o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? S("contact-request-send", async function (r) {
            var a = await r.request(
              "POST",
              o("WAWebHatchVmTransport").JarvisPaths.PEERS_MAILBOX_SEND,
              {
                body: I({
                  expires_at_ms: t.expiresAtMs,
                  invite_b64: t.inviteB64,
                  invite_proof_b64: n,
                  offered_preset: p,
                  recipient: { app_target: "WHATSAPP", recipient_id: e.user },
                }),
                responseShape: "flat-or-envelope",
                timeoutMs: m,
              },
            );
            if (a.kind !== "Ok")
              return L(
                "contact-request-send",
                R(a),
                o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(
                  a,
                ),
              );
            var i = v(a.value);
            return i != null
              ? { kind: "ok", value: i }
              : L("contact-request-send", "malformed", "malformed");
          })
        : { kind: "failed" };
    }
    async function f(e, t) {
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITE_DELIVERY(e);
      return n == null
        ? { kind: "failed" }
        : S("register-delivery", async function (e) {
            var r = await e.request("POST", n, {
              body: I({ delivery_id: t }),
              responseShape: "flat-or-envelope",
              timeoutMs: m,
            });
            return r.kind !== "Ok"
              ? L("register-delivery", R(r))
              : E(r.value, "accepted")
                ? { kind: "ok", value: null }
                : L("register-delivery", "not_applied");
          });
    }
    async function g() {
      if (!o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled())
        return {
          kind: "ok",
          value: { liveInviteIds: new Set(), waiting: new Map() },
        };
      var e = await S("read-invitations", function (e) {
        return h(e, null, 0, []);
      });
      if (e.kind !== "ok") return e;
      var t = o("WATimeUtils").unixTimeMs(),
        n = new Map(),
        r = new Set();
      for (var a of e.value) {
        var i = b(a.recipientRef);
        if (
          !(i == null || a.isRevoked || C(a.expiresAtMs, t)) &&
          (r.add(a.inviteId), a.deliveryId != null && a.claimedByMuse == null)
        ) {
          var l;
          n.set(i, [].concat((l = n.get(i)) != null ? l : [], [a.inviteId]));
        }
      }
      return { kind: "ok", value: { liveInviteIds: r, waiting: n } };
    }
    async function h(e, t, n, r) {
      var a = await e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES_PAGE(u, t),
        { responseShape: "flat-or-envelope" },
      );
      if (a.kind !== "Ok") return L("read-invitations", R(a));
      var i = y(a.value);
      if (i == null) return L("read-invitations", "malformed");
      var l = [].concat(r, i),
        s = k(a.value, "next_cursor");
      return s == null || s === ""
        ? { kind: "ok", value: l }
        : s === t || n + 1 >= c
          ? L("read-invitations", "truncated")
          : h(e, s, n + 1, l);
    }
    function y(e) {
      var t =
        e != null && typeof e == "object" && !Array.isArray(e) ? e.items : null;
      return Array.isArray(t)
        ? t.flatMap(function (e) {
            var t,
              n = o(
                "WAWebHatchPeerRecommendationsDecoder",
              ).readHatchPeerInviteId(e, "invite_id_b64");
            return n == null
              ? []
              : [
                  {
                    claimedByMuse: k(e, "claimed_by_muse"),
                    deliveryId: k(e, "delivery_id"),
                    expiresAtMs:
                      (t = o("WAWebHatchJsonReaders").readInteger(
                        e,
                        "expires_at_ms",
                      )) != null
                        ? t
                        : 0,
                    inviteId: n,
                    isRevoked:
                      o("WAWebHatchJsonReaders").readInteger(
                        e,
                        "revoked_at_ms",
                      ) != null,
                    recipientRef: k(e, "recipient_ref"),
                  },
                ];
          })
        : null;
    }
    function C(e, t) {
      return e > 0 && e <= t;
    }
    function b(e) {
      if (e == null || !e.startsWith(s)) return null;
      var t = e.slice(s.length);
      return d.test(t)
        ? o("WAWebWidFactory").createUserLidOrThrow(t + "@lid")
        : null;
    }
    function v(e) {
      var t = k(e, "delivery_id");
      return (function (e) {
        return e === "sent"
          ? t != null
            ? { deliveryId: t, kind: "sent" }
            : null
          : e === "not_reachable"
            ? { kind: "not_reachable" }
            : null;
      })(k(e, "status"));
    }
    async function S(e, t) {
      if (!o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled())
        return { kind: "failed" };
      var n = await o("WAWebHatchVmRun").runWithHatchVmApi(
        o("WAWebHatchVmRun").createHatchVmCurrentCheck(
          o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled,
        ),
        t,
      );
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "ran" &&
          "value" in t
        ) {
          var n = t.value;
          return n;
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "no_vm"
        )
          return L(e, "no_vm", "no_channel");
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "stale"
        )
          return { failureClass: "cancelled", kind: "failed" };
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(n);
    }
    function R(e) {
      var t;
      return e.kind === "Rejected"
        ? "rejected_" + String((t = e.statusCode) != null ? t : "none")
        : e.kind.toLowerCase();
    }
    function L(t, n, r) {
      return (
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-peer-contact-request: ",
                " failed reason=",
                "",
              ])),
            t,
            n,
          )
          .sendLogs("hatch-peer-contact-request-failed"),
        { failureClass: r, kind: "failed" }
      );
    }
    function E(e, t) {
      return (
        e != null && typeof e == "object" && !Array.isArray(e) && e[t] === !0
      );
    }
    function k(e, t) {
      if (e == null || typeof e != "object" || Array.isArray(e)) return null;
      var n = e[t];
      return typeof n == "string" ? n : null;
    }
    function I(e) {
      return new TextEncoder().encode(JSON.stringify(e));
    }
    ((l.HATCH_PEER_CONTACT_RECIPIENT_PREFIX = s),
      (l.sendHatchPeerContactRequest = _),
      (l.registerHatchPeerInviteDelivery = f),
      (l.readHatchPeerContactRequests = g));
  },
  98,
);
