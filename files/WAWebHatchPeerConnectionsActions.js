__d(
  "WAWebHatchPeerConnectionsActions",
  [
    "WACryptoSha256",
    "WALogger",
    "WAPromiseDelays",
    "WAWebBoolFunc",
    "WAWebHatchAttestationBytes",
    "WAWebHatchFrontendGating",
    "WAWebHatchJsonReaders",
    "WAWebHatchPeerConnectionsDecoder",
    "WAWebHatchPeerInvite",
    "WAWebHatchPeerInviteActions",
    "WAWebHatchPeerInviteUrl",
    "WAWebHatchPeerRecommendationsDecoder",
    "WAWebHatchVmConnection",
    "WAWebHatchVmRun",
    "WAWebHatchVmTransport",
    "WAWebPonyfillsCryptoRandomUUID",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _ = { count: 0, items: [] },
      f = 100,
      g = 10,
      h = 25e3,
      y = 25e3,
      C = 9e4,
      b = "https://muse.ai/peer/accept#",
      v = "restricted",
      S = 4096,
      R = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/,
      L = new Set([
        "invite_create_request_conflict",
        "invite_create_request_terminal",
        "invite_create_request_generation_unsupported",
      ]),
      E = 1024 * 1024,
      k = 4,
      I = new Set(["already_ended", "declined", "unknown"]),
      T = 400,
      D = 409,
      x = 403,
      $ = 404,
      P = 502,
      N = 500,
      M = 503,
      w = 3e4,
      A = 4e4,
      F = new Set([x, $, P, M]),
      O = "invite_already_claimed",
      B = "peer_rule_not_found",
      W = "peer_relationship_not_found",
      q = 75e3,
      U = 6,
      V = 500,
      H = 4e3,
      G = new Set([
        "no_live_sas",
        "peer_status_starting",
        "peer_transport_unavailable",
      ]),
      z = new Set(["sas_ceremony_unavailable", "sas_confirm_request_conflict"]),
      j = "disabled",
      K = new Set(["connections_unavailable", "peer_operation_unavailable"]),
      Q = {
        availability: "unavailable",
        canAccept: !1,
        canConfirm: !1,
        canInvite: !1,
      };
    async function X() {
      return Ke("read-status", async function (e) {
        var t = await e.request(
          "GET",
          o("WAWebHatchVmTransport").JarvisPaths.PEERS_STATUS,
          { responseShape: "flat-or-envelope" },
        );
        return t.kind === "Ok"
          ? {
              kind: "ok",
              value: o(
                "WAWebHatchPeerConnectionsDecoder",
              ).decodeHatchPeerStatus(t.value),
            }
          : Qe(t)
            ? { kind: "ok", value: Q }
            : et("read-status", t);
      });
    }
    var Y = new Map(),
      J = null;
    async function Z() {
      var e = await Ke("read-connections", function (e) {
        return ee(e, null, 0, []);
      });
      return e.kind === "ok"
        ? {
            kind: "ok",
            value: e.value.filter(function (e) {
              return e.museAgentChatEntry == null;
            }),
          }
        : e;
    }
    async function ee(t, n, r, a) {
      var i = await t.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTIONS(f, n),
        { responseShape: "flat-or-envelope" },
      );
      if (i.kind !== "Ok") return et("read-connections", i);
      var l = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerConnections(
        i.value,
      );
      if (l == null) return tt("read-connections", "malformed");
      var s = [].concat(a, l),
        u = o(
          "WAWebHatchPeerConnectionsDecoder",
        ).decodeHatchPeerConnectionsCursor(i.value);
      return u == null
        ? { kind: "ok", value: s }
        : u === n || r + 1 >= g
          ? (o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-peer-connections: read-connections truncated reason=",
                    " count=",
                    "",
                  ])),
                u === n ? "cursor_repeat" : "page_cap",
                s.length,
              )
              .sendLogs("hatch-peer-connections-truncated"),
            { kind: "ok", value: s })
          : ee(t, u, r + 1, s);
    }
    async function te(e) {
      return Ke("read-connection", async function (t) {
        var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTION(e);
        if (n == null) return tt("read-connection", "invalid_id");
        var r = await t.request("GET", n, {
          responseShape: "flat-or-envelope",
        });
        if (r.kind !== "Ok") return et("read-connection", r);
        var a = o(
          "WAWebHatchPeerConnectionsDecoder",
        ).decodeHatchPeerConnectionDetail(r.value);
        return a != null
          ? { kind: "ok", value: a }
          : tt("read-connection", "malformed");
      });
    }
    async function ne(e) {
      var t = await Ke("read-pending", async function (t) {
        var n = await Promise.all([
            Se(t, "read-pending-contacts", oe),
            e ? re(t) : null,
          ]),
          r = n[0],
          o = n[1],
          a = new Set(
            r.items.flatMap(function (e) {
              return e.knownMuseIds;
            }),
          ),
          i = r.failed
            ? { kind: "failed" }
            : {
                kind: "ok",
                value: r.items.flatMap(function (e) {
                  return e.confirmations;
                }),
              };
        return o == null
          ? {
              kind: "ok",
              value: { confirmations: i, requests: { kind: "ok", value: _ } },
            }
          : {
              kind: "ok",
              value: {
                confirmations: i,
                requests:
                  o.kind === "ok" ? { kind: "ok", value: ye(o.value, a) } : o,
              },
            };
      });
      return t.kind === "ok"
        ? t.value
        : { confirmations: { kind: "failed" }, requests: { kind: "failed" } };
    }
    async function re(e) {
      var t = await Ve(e);
      return t != null && t.count === t.items.length
        ? { kind: "ok", value: t }
        : He(e);
    }
    function oe(e) {
      var t = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerKnownMuseIds(
          e,
        ),
        n = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerConfirmations(
          e,
        );
      return t == null || n == null
        ? null
        : [{ confirmations: n, knownMuseIds: t }];
    }
    async function ae() {
      return o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? Ke("read-recommendations", async function (e) {
            var t = await e.request(
              "GET",
              o("WAWebHatchVmTransport").JarvisPaths.PEERS_SUGGESTIONS,
              { responseShape: "flat-or-envelope", timeoutMs: y },
            );
            if (
              !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
            )
              return { kind: "ok", value: [] };
            if (t.kind !== "Ok")
              return Xe(t)
                ? { kind: "ok", value: [] }
                : et("read-recommendations", t);
            var n = o(
              "WAWebHatchPeerRecommendationsDecoder",
            ).decodeHatchPeerSuggestions(t.value);
            return n != null
              ? { kind: "ok", value: n }
              : tt("read-recommendations", "malformed");
          })
        : { kind: "ok", value: [] };
    }
    var ie = new Map(),
      le = new Set();
    function se(e) {
      return _e("", e, function (e) {
        var t,
          n = "" + b + ((t = st(e, "fragment")) != null ? t : "");
        return o("WAWebHatchPeerInviteUrl").isHatchPeerInviteUrl(n) ? n : null;
      });
    }
    function ue(e, t) {
      return _e(e, t, function (e) {
        var t = st(e, "invite_b64"),
          n = o("WAWebHatchJsonReaders").readInteger(e, "expires_at_ms");
        return t != null &&
          it(t) &&
          n != null &&
          Number.isSafeInteger(n) &&
          n > 0
          ? { expiresAtMs: n, inviteB64: t }
          : null;
      });
    }
    async function ce(e) {
      if (!o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled())
        return { kind: "failed" };
      var t = String(o("WAWebHatchVmConnection").getHatchVmAccountGeneration()),
        n = t + "|person:" + e,
        r = Ye(t, n);
      try {
        return await Ke("person-invite", async function (t) {
          if (
            !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
          )
            return { kind: "failed" };
          var a = await t.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES,
            {
              body: ut({ create_request_id: r, person_id: e }),
              responseShape: "flat-or-envelope",
              timeoutMs: C,
            },
          );
          return (
            (a.kind === "Ok" || ot(a)) && Je(n, r),
            o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
              ? at(a)
              : { kind: "failed" }
          );
        });
      } finally {
        le.delete(r);
      }
    }
    async function de(e, t) {
      ie.delete(
        o("WAWebHatchVmConnection").getHatchVmAccountGeneration() +
          "|person:" +
          e,
      );
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITE(t);
      return n == null ||
        !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? { kind: "failed" }
        : Ke("cancel-invite", async function (e) {
            if (
              !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
            )
              return { kind: "failed" };
            var t = await e.request("DELETE", n, {
              responseShape: "flat-or-envelope",
              timeoutMs: h,
            });
            return t.kind !== "Ok"
              ? me(t)
                ? { kind: "ok", value: null }
                : tt("cancel-invite", t.kind.toLowerCase())
              : nt(t.value, "accepted")
                ? { kind: "ok", value: null }
                : tt("cancel-invite", "not_applied");
          });
    }
    function me(e) {
      return (
        e.kind === "Rejected" &&
        (e.statusCode === $ || (e.statusCode === D && e.errorCode === O))
      );
    }
    async function pe(e, t) {
      return o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? Ke("mailbox-send", async function (n) {
            var r = await n.request(
              "POST",
              o("WAWebHatchVmTransport").JarvisPaths.PEERS_MAILBOX_SEND,
              {
                body: ut({
                  expires_at_ms: t.expiresAtMs,
                  invite_b64: t.inviteB64,
                  offered_preset: v,
                  recipient: rt(e),
                }),
                responseShape: "flat-or-envelope",
                timeoutMs: h,
              },
            );
            if (r.kind !== "Ok")
              return Qe(r) ? { kind: "failed" } : et("mailbox-send", r);
            var a = lt(r.value);
            return a != null
              ? { kind: "ok", value: a }
              : tt("mailbox-send", "not_sent");
          })
        : { kind: "failed" };
    }
    async function _e(e, t, n) {
      if (!o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled())
        return { kind: "failed" };
      var r = String(o("WAWebHatchVmConnection").getHatchVmAccountGeneration()),
        a = e.replace(/[\0-\x1F\x7F-\x9F]/g, "").trim(),
        i =
          r +
          "|" +
          t +
          `
` +
          a,
        l = Ye(r, i);
      try {
        return await Ke("mint-invite", async function (e) {
          var t = await e.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES,
            {
              body: ut({
                create_request_id: l,
                label: a,
                offered_preset: v,
                recipient_name: a,
              }),
              responseShape: "flat-or-envelope",
              timeoutMs: C,
            },
          );
          if ((Ze(t) && Je(i, l), t.kind !== "Ok"))
            return Qe(t) ? { kind: "failed" } : et("mint-invite", t);
          var r = n(t.value);
          return r != null
            ? { kind: "ok", value: r }
            : tt("mint-invite", "malformed");
        });
      } finally {
        le.delete(l);
      }
    }
    async function fe(e, t) {
      t === void 0 && (t = o("WAWebBoolFunc").returnTrue);
      var n = o("WAWebHatchVmRun").createHatchVmCurrentCheck(
          o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled,
        ),
        r = function () {
          return n() && t();
        };
      if (!t()) return { kind: "failed" };
      var a = await Ke("accept-read", async function (n) {
        if (!t()) return { kind: "failed" };
        var r = await Promise.all([
            he(n, e),
            e.kind === "opened" ? ve(n) : null,
          ]),
          o = r[0],
          a = o.call,
          i = o.request,
          l = r[1];
        if (a.kind !== "Ok") return et("accept-read", a);
        var s = be(a.value, i, l != null ? l : new Set());
        return (function (e) {
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.kind === "ok" &&
            "url" in e
          ) {
            var t = e.url;
            return { kind: "ok", value: t };
          }
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.kind === "gone"
          )
            return { kind: "gone" };
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.kind === "malformed"
          )
            return tt("accept-read", "malformed");
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              e,
          );
        })(s);
      });
      if (a.kind !== "ok") return t() ? a : { kind: "failed" };
      if (!r()) return { kind: "failed" };
      var i = await o("WAWebHatchPeerInviteActions").acceptHatchPeerInvite(
        a.value,
        r,
      );
      return r() ? ge(i) : { kind: "failed" };
    }
    function ge(e) {
      e: {
        var t = e;
        if (t === "requested" || t === "connected" || t === "already_paired") {
          var n = t;
          return { kind: "ok", value: n };
        }
        if (t === "conflict") {
          return (
            o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-peer-connections: accept conflict",
                ])),
            ),
            { kind: "conflict" }
          );
          break e;
        }
        if (t === "expired" || t === "invalid" || t === "no_chat") {
          var r = t;
          return (tt("accept", r), { kind: "refused", outcome: r });
          break e;
        }
        if (t === "failed") return tt("accept", e);
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      }
    }
    async function he(e, t) {
      var n;
      if (t.kind === "delivery") return { call: await Ge(e), request: t };
      var r = await Promise.all([Ge(e), ze(e)]),
        a = r[0],
        i = r[1];
      if (a.kind !== "Ok") return { call: a, request: t };
      if (i.kind !== "Ok") return { call: i, request: t };
      var l = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerInbox(
          a.value,
        ),
        s = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerOpenedInvites(
          i.value,
        );
      if (l == null || s == null)
        return {
          call: babelHelpers.extends({}, i, { value: null }),
          request: t,
        };
      var u = (
          (n = s.find(function (e) {
            return e.id === t.id;
          })) != null
            ? n
            : t
        ).museId,
        c = ye({ count: l.length, items: l }, new Set()).items.find(
          function (e) {
            return u != null && e.museId === u;
          },
        );
      return c == null ? { call: i, request: t } : { call: a, request: c };
    }
    function ye(e, t) {
      var n = new Set(
          e.items
            .filter(function (e) {
              return e.kind === "delivery";
            })
            .map(function (e) {
              return e.museId;
            })
            .filter(Boolean),
        ),
        r = e.items.filter(function (e) {
          return (
            e.kind === "delivery" ||
            e.museId == null ||
            (!t.has(e.museId) && !n.has(e.museId))
          );
        }),
        o = new Map();
      for (var a of r) {
        var i = o.get(Ce(a));
        (i == null || a.receivedAtMs > i.receivedAtMs) && o.set(Ce(a), a);
      }
      var l = r.filter(function (e) {
        return o.get(Ce(e)) === e;
      });
      return {
        count: Math.max(l.length, e.count - (e.items.length - l.length)),
        items: l,
      };
    }
    function Ce(e) {
      var t;
      return e.kind + ":" + ((t = e.museId) != null ? t : "id:" + e.id);
    }
    function be(e, t, n) {
      var r,
        a =
          t.kind === "delivery"
            ? o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerInbox(e)
            : o(
                "WAWebHatchPeerConnectionsDecoder",
              ).decodeHatchPeerOpenedInvites(e);
      if (a == null) return { kind: "malformed" };
      var i = Ce(
          (r = a.find(function (e) {
            return e.id === t.id;
          })) != null
            ? r
            : t,
        ),
        l = ye({ count: a.length, items: a }, n).items.find(function (e) {
          return Ce(e) === i;
        });
      return l == null
        ? { kind: "gone" }
        : l.kind === "delivery"
          ? o(
              "WAWebHatchPeerConnectionsDecoder",
            ).readHatchPeerInboxInvitationUrl(e, l.id)
          : o(
              "WAWebHatchPeerConnectionsDecoder",
            ).readHatchPeerOpenedInvitationUrl(e, l.id);
    }
    async function ve(e) {
      var t = await Se(
          e,
          "read-contacts",
          o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerKnownMuseIds,
        ),
        n = t.items;
      return new Set(n);
    }
    async function Se(e, t, n, r, a, i, l, s) {
      if (
        (r === void 0 && (r = null),
        a === void 0 &&
          (a = function () {
            return !0;
          }),
        i === void 0 && (i = null),
        l === void 0 && (l = 0),
        s === void 0 && (s = []),
        !a())
      )
        return { complete: !1, failed: !0, items: s };
      var c = await e.peerContacts(f, i);
      if (c.kind !== "Ok")
        return (et(t, c), { complete: !1, failed: !0, items: s });
      var d = n(c.value);
      if (d == null)
        return (tt(t, "malformed"), { complete: !1, failed: !0, items: s });
      var m = [].concat(s, d),
        p = o("WAWebHatchPeerInvite").readHatchPeerContactsCursor(c.value);
      return p == null || (r == null ? void 0 : r(m)) === !0
        ? { complete: !0, failed: !1, items: m }
        : p === i || l + 1 >= g
          ? (o("WALogger")
              .WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-peer-connections: ",
                    " truncated reason=",
                    " count=",
                    "",
                  ])),
                t,
                p === i ? "cursor_repeat" : "page_cap",
                m.length,
              )
              .sendLogs("hatch-peer-connections-truncated"),
            { complete: !1, failed: p === i, items: m })
          : Se(e, t, n, r, a, p, l + 1, m);
    }
    var Re = new Map();
    async function Le(e, t) {
      t === void 0 &&
        (t = o("WAWebHatchVmConnection").getHatchVmAccountGeneration());
      var n = e.relationship.generationId,
        r = o("WAWebHatchVmTransport").JarvisPaths.PEERS_REQUEST_SAS(n),
        a = o("WAWebHatchVmTransport").JarvisPaths.PEERS_REQUEST_SAS_CONFIRM(n);
      if (r == null || a == null) return tt("confirm", "invalid_id");
      if (t !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration())
        return { kind: "failed" };
      var i = o("WAWebHatchVmRun").createHatchVmCurrentCheck(
          o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled,
        ),
        l = await Ke("confirm", async function (o) {
          var l = await ke(o, r, i, 0);
          if (l.kind !== "ok" || l.value.kind === "not_ready")
            return l.kind === "ok" ? { kind: "ok", value: "not_ready" } : l;
          if (l.value.kind === "open") {
            var s = l.value.ceremonyId;
            if (!i()) return { kind: "failed" };
            var u = await Ie(o, a, t + "|" + n + "|" + s, n, s);
            if (u.kind !== "ok" || u.value === "not_ready") return u;
          }
          return Te(o, e, i);
        });
      return l.kind !== "ok"
        ? l
        : l.value === "confirmed"
          ? { kind: "ok", value: null }
          : l.value === "not_ready"
            ? { kind: "not_ready" }
            : l.value === "unknown"
              ? { kind: "unknown" }
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      l.value,
                  );
                })();
    }
    async function Ee(e, t) {
      t === void 0 &&
        (t = o("WAWebHatchVmConnection").getHatchVmAccountGeneration());
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONTACT_REMOVE(
        e.museId,
        e.relationship,
      );
      return n == null
        ? tt("remove", "invalid_id")
        : t !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
          ? { kind: "failed" }
          : Ke("remove", async function (e) {
              var t = await e.request("DELETE", n, {
                responseShape: "flat-or-envelope",
                timeoutMs: h,
              });
              return t.kind !== "Ok"
                ? $e("remove", t)
                : nt(t.value, "accepted")
                  ? { kind: "ok", value: null }
                  : tt("remove", "not_applied");
            });
    }
    async function ke(e, t, n, r) {
      if (!n()) return { kind: "failed" };
      var a = await e.request("GET", t, { responseShape: "flat-or-envelope" });
      if (a.kind === "Ok") {
        var i = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerCeremonyId(
          a.value,
        );
        return i != null
          ? { kind: "ok", value: { ceremonyId: i, kind: "open" } }
          : tt("confirm-read-code", "malformed");
      }
      return De(a)
        ? { kind: "ok", value: { kind: "confirmed" } }
        : xe(a)
          ? r >= U
            ? { kind: "ok", value: { kind: "not_ready" } }
            : (await o("WAPromiseDelays").delayMs(
                Math.min(V * Math.pow(2, r), H),
              ),
              ke(e, t, n, r + 1))
          : $e("confirm-read-code", a);
    }
    async function Ie(e, t, n, o, a) {
      var i,
        l = (i = Re.get(n)) != null ? i : r("WAWebPonyfillsCryptoRandomUUID")();
      Re.set(n, l);
      var s = await e.request("POST", t, {
        body: ut({ ceremony_id: a, confirm_request_id: l }),
        responseShape: "flat-or-envelope",
        timeoutMs: q,
      });
      return (
        (s.kind === "Ok" || De(s)) && Re.delete(n),
        s.kind !== "Ok"
          ? De(s)
            ? { kind: "ok", value: "confirmed" }
            : xe(s)
              ? { kind: "ok", value: "not_ready" }
              : $e("confirm", s)
          : st(s.value, "relationship_generation_id") === o &&
              st(s.value, "ceremony_id") === a
            ? { kind: "ok", value: "confirmed" }
            : tt("confirm", "not_applied")
      );
    }
    async function Te(e, t, n) {
      var r = t.museId,
        a = await Se(
          e,
          "confirm-check",
          o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerContactStates,
          function (e) {
            return e.some(function (e) {
              return e.museId === r;
            });
          },
          n,
        );
      if (!n()) return { kind: "failed" };
      var i = a.items.find(function (e) {
        return e.museId === r;
      });
      return i == null
        ? a.complete
          ? { kind: "gone" }
          : { kind: "ok", value: "unknown" }
        : i.isVerified
          ? { kind: "ok", value: "confirmed" }
          : i.generationId !== t.relationship.generationId
            ? { kind: "gone" }
            : {
                kind: "ok",
                value: i.isConfirmedLocally ? "confirmed" : "not_ready",
              };
    }
    function De(e) {
      return e.kind === "Rejected" && z.has(e.errorCode);
    }
    function xe(e) {
      return e.kind === "Rejected" && G.has(e.errorCode);
    }
    function $e(e, t) {
      return t.kind === "Rejected" && (t.errorCode === W || t.statusCode === $)
        ? { kind: "gone" }
        : et(e, t);
    }
    function Pe() {
      var e = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        t = Date.now(),
        n = J;
      if (
        n != null &&
        n.generation === e &&
        (n.fetched != null || t - n.atMs < w)
      ) {
        var r;
        return (r = n.fetched) != null ? r : Promise.resolve(!1);
      }
      var a = { atMs: t, fetched: null, generation: e },
        i = Ne().finally(function () {
          a.fetched = null;
        });
      return ((a.fetched = i), (J = a), i);
    }
    async function Ne() {
      var e = await Ke("fetch-inbox", async function (e) {
        var t = await e.request(
          "POST",
          o("WAWebHatchVmTransport").JarvisPaths.PEERS_INBOX_FETCH,
          { responseShape: "flat-or-envelope", timeoutMs: A },
        );
        return t.kind === "Ok"
          ? { kind: "ok", value: null }
          : t.kind === "Rejected" && F.has(t.statusCode)
            ? (o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-peer-connections: fetch-inbox unavailable status=",
                    "",
                  ])),
                String(t.statusCode),
              ),
              { kind: "failed" })
            : et("fetch-inbox", t);
      });
      return e.kind === "ok";
    }
    async function Me(e) {
      return je(
        "ignore",
        function (t) {
          return t.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INBOX_DECLINE,
            {
              body: ut({ delivery_id: e }),
              responseShape: "flat-or-envelope",
              timeoutMs: h,
            },
          );
        },
        function (e) {
          return I.has(st(e, "status"));
        },
      );
    }
    async function we(e) {
      var t = o(
        "WAWebHatchVmTransport",
      ).JarvisPaths.PEERS_CONNECTION_DISCONNECT(e);
      return t == null
        ? tt("disconnect", "invalid_id")
        : je(
            "disconnect",
            function (e) {
              return e.request("POST", t, {
                body: ut({}),
                responseShape: "flat-or-envelope",
                timeoutMs: h,
              });
            },
            function (e) {
              return nt(e, "disconnected");
            },
          );
    }
    async function Ae(e, t) {
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTION_RULE(
        e,
        t,
      );
      return n == null
        ? tt("remove-rule", "invalid_id")
        : Ke("remove-rule", async function (e) {
            var t = await e.request("DELETE", n, {
              responseShape: "flat-or-envelope",
              timeoutMs: h,
            });
            return t.kind === "Rejected" && t.errorCode === B
              ? { kind: "ok", value: null }
              : t.kind !== "Ok"
                ? et("remove-rule", t)
                : nt(t.value, "accepted")
                  ? { kind: "ok", value: null }
                  : tt("remove-rule", "not_applied");
          });
    }
    async function Fe(e, t) {
      t === void 0 && (t = o("WAWebBoolFunc").returnTrue);
      var n = await Ke("read-image", async function (n) {
        if (!t()) return { kind: "failed" };
        var r = await n.peerImage(e.museId, e.kind, e.sha256);
        return r.kind !== "Ok"
          ? et("read-image", r)
          : Ue("read-image", r.value, { sha256: e.sha256 });
      });
      return n.kind === "ok" ? Oe(n.value) : null;
    }
    function Oe(e) {
      return URL.createObjectURL(new Blob([e], { type: "image/jpeg" }));
    }
    async function Be() {
      var e = await Ke("read-connect-intro", We);
      return e.kind === "ok" ? URL.createObjectURL(e.value) : null;
    }
    async function We(e) {
      var t = await e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_STATUS,
        { responseShape: "flat-or-envelope" },
      );
      if (t.kind !== "Ok")
        return tt("read-connect-intro", t.kind.toLowerCase());
      if (
        !o(
          "WAWebHatchPeerConnectionsDecoder",
        ).decodeHatchPeerConnectIntroSupported(t.value)
      )
        return { kind: "gone" };
      var n = await e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECT_INTRO,
        { responseShape: "flat-or-envelope" },
      );
      if (n.kind !== "Ok")
        return n.kind === "Rejected" && n.statusCode === M
          ? { kind: "gone" }
          : et("read-connect-intro", n);
      var r = o(
        "WAWebHatchPeerConnectionsDecoder",
      ).decodeHatchPeerConnectIntroImage(n.value);
      if (r == null) return { kind: "gone" };
      var a = Y.get(r.sha256);
      return a != null ? { kind: "ok", value: a } : qe(e, r);
    }
    async function qe(e, t) {
      if (t.byteLength > E) return tt("read-connect-intro-image", "size");
      var n = await e.peerConnectIntroImage(t.sha256);
      if (n.kind !== "Ok") return et("read-connect-intro-image", n);
      var r = await Ue("read-connect-intro-image", n.value, {
        byteLength: t.byteLength,
        sha256: t.sha256,
      });
      if (r.kind !== "ok") return { kind: "failed" };
      var o = new Blob([r.value], { type: "image/jpeg" });
      return (
        Y.size >= k && Y.clear(),
        Y.set(t.sha256, o),
        { kind: "ok", value: o }
      );
    }
    async function Ue(e, t, n) {
      if (
        t.byteLength === 0 ||
        (n.byteLength != null && t.byteLength !== n.byteLength)
      )
        return tt(e, "size");
      var r;
      try {
        r = await o("WACryptoSha256").sha256(t);
      } catch (t) {
        return tt(e, "digest_unavailable");
      }
      return o("WAWebHatchAttestationBytes").bytesToHex(new Uint8Array(r)) ===
        n.sha256
        ? { kind: "ok", value: t }
        : tt(e, "digest_mismatch");
    }
    async function Ve(e) {
      var t = await e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_REQUEST_BANNER,
        { responseShape: "flat-or-envelope" },
      );
      return t.kind === "Ok"
        ? o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerRequestBanner(
            t.value,
          )
        : null;
    }
    async function He(e) {
      var t = await Promise.all([Ge(e), ze(e)]),
        n = t[0],
        r = t[1];
      if (n.kind !== "Ok") return et("read-inbox", n);
      var a = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerInbox(
        n.value,
      );
      if (a == null) return tt("read-inbox", "malformed");
      var i = [];
      if (r.kind === "Ok")
        i = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerOpenedInvites(
          r.value,
        );
      else if (!Qe(r)) return et("read-opened", r);
      if (i == null) return tt("read-opened", "malformed");
      var l = [].concat(a, i).sort(function (e, t) {
        return t.receivedAtMs - e.receivedAtMs;
      });
      return { kind: "ok", value: { count: l.length, items: l } };
    }
    function Ge(e) {
      return e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_INBOX,
        { responseShape: "flat-or-envelope" },
      );
    }
    function ze(e) {
      return e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES_OPENED,
        { responseShape: "flat-or-envelope" },
      );
    }
    async function je(e, t, n) {
      return (
        n === void 0 && (n = o("WAWebBoolFunc").returnTrue),
        Ke(e, async function (r) {
          var o = await t(r);
          return o.kind !== "Ok"
            ? et(e, o)
            : n(o.value)
              ? { kind: "ok", value: null }
              : tt(e, "not_applied");
        })
      );
    }
    async function Ke(e, t) {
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
          return tt(e, "no_vm");
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "stale"
        )
          return { kind: "failed" };
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(n);
    }
    function Qe(e) {
      return (
        e.kind === "Rejected" &&
        (e.statusCode === $ ||
          e.errorCode === j ||
          (e.statusCode === M && K.has(e.errorCode)))
      );
    }
    function Xe(e) {
      return Qe(e) || (e.kind === "Rejected" && e.statusCode === x);
    }
    function Ye(e, t) {
      for (var n of ie.keys()) n.startsWith(e + "|") || ie.delete(n);
      var o = ie.get(t),
        a = o != null && !le.has(o) ? o : r("WAWebPonyfillsCryptoRandomUUID")();
      return (ie.set(t, a), le.add(a), a);
    }
    function Je(e, t) {
      ie.get(e) === t && ie.delete(e);
    }
    function Ze(e) {
      return (
        e.kind === "Ok" ||
        Qe(e) ||
        (e.kind === "Rejected" && (e.statusCode === D || L.has(e.errorCode)))
      );
    }
    function et(e, t) {
      return t.kind === "Rejected" && t.statusCode === D
        ? { kind: "conflict" }
        : tt(e, t.kind.toLowerCase());
    }
    function tt(e, t) {
      return (
        o("WALogger")
          .WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "hatch-peer-connections: ",
                " failed reason=",
                "",
              ])),
            e,
            t,
          )
          .sendLogs("hatch-peer-connections-failed"),
        { kind: "failed" }
      );
    }
    function nt(e, t) {
      return (
        e != null && typeof e == "object" && !Array.isArray(e) && e[t] === !0
      );
    }
    function rt(e) {
      return { app_target: "WHATSAPP", recipient_id: e.lid.user };
    }
    function ot(e) {
      return (
        e.kind === "Rejected" &&
        e.statusCode != null &&
        e.statusCode >= T &&
        e.statusCode < N
      );
    }
    function at(e) {
      if (e.kind === "Rejected" && ot(e)) {
        var t;
        return (
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-peer-connections: person-invite refused status=",
                  " code=",
                  "",
                ])),
              String(e.statusCode),
              (t = e.errorCode) != null ? t : "none",
            )
            .sendLogs("hatch-peer-connections-person-invite-refused"),
          { kind: "gone" }
        );
      }
      if (e.kind !== "Ok") return tt("person-invite", e.kind.toLowerCase());
      var n = st(e.value, "delivery");
      return n == null
        ? (o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-peer-connections: person-invite answer has no delivery",
                ])),
            )
            .sendLogs("hatch-peer-connections-person-invite-no-delivery"),
          { kind: "gone" })
        : {
            kind: "ok",
            value: {
              inviteId: o(
                "WAWebHatchPeerRecommendationsDecoder",
              ).readHatchPeerInviteId(e.value, "invite_id_b64"),
              isSent: n === "on_muse",
            },
          };
    }
    function it(e) {
      return e.length > 0 && e.length <= S && R.test(e);
    }
    function lt(e) {
      return (function (t) {
        return t === "sent"
          ? st(e, "delivery_id") != null
            ? "sent"
            : null
          : t === "not_reachable"
            ? "not_reachable"
            : null;
      })(st(e, "status"));
    }
    function st(e, t) {
      if (e == null || typeof e != "object" || Array.isArray(e)) return null;
      var n = e[t];
      return typeof n == "string" ? n : null;
    }
    function ut(e) {
      return new TextEncoder().encode(JSON.stringify(e));
    }
    ((l.readHatchPeerStatus = X),
      (l.readHatchPeerConnections = Z),
      (l.readHatchPeerConnection = te),
      (l.readHatchPeerPending = ne),
      (l.readHatchPeerRecommendations = ae),
      (l.mintHatchPeerInviteLink = se),
      (l.mintHatchPeerMailboxInvite = ue),
      (l.requestHatchPeerPersonConnection = ce),
      (l.cancelHatchPeerPersonRequest = de),
      (l.sendHatchPeerMailboxInvite = pe),
      (l.acceptHatchPeerRequest = fe),
      (l.confirmHatchPeerRelationship = Le),
      (l.removeHatchPeerConfirmation = Ee),
      (l.fetchHatchPeerInbox = Pe),
      (l.ignoreHatchPeerInboxRequest = Me),
      (l.disconnectHatchPeerConnection = we),
      (l.removeHatchPeerConnectionRule = Ae),
      (l.readHatchPeerImageUrl = Fe),
      (l.createHatchPeerJpegObjectUrl = Oe),
      (l.readHatchPeerConnectIntroImageUrl = Be));
  },
  98,
);
