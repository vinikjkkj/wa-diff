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
      E = 128 * 1024,
      k = { avatar: E, photo: 32 * 1024 },
      I = 1024 * 1024,
      T = 4,
      D = new Set(["already_ended", "declined", "unknown"]),
      x = 400,
      $ = 409,
      P = 403,
      N = 404,
      M = 502,
      w = 500,
      A = 503,
      F = 3e4,
      O = 4e4,
      B = new Set([P, N, M, A]),
      W = "invite_already_claimed",
      q = "peer_rule_not_found",
      U = "peer_relationship_not_found",
      V = 75e3,
      H = 6,
      G = 500,
      z = 4e3,
      j = new Set([
        "no_live_sas",
        "peer_status_starting",
        "peer_transport_unavailable",
      ]),
      K = new Set(["sas_ceremony_unavailable", "sas_confirm_request_conflict"]),
      Q = "disabled",
      X = new Set(["connections_unavailable", "peer_operation_unavailable"]),
      Y = {
        availability: "unavailable",
        canAccept: !1,
        canConfirm: !1,
        canInvite: !1,
      };
    async function J() {
      return Xe("read-status", async function (e) {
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
          : Ye(t)
            ? { kind: "ok", value: Y }
            : nt("read-status", t);
      });
    }
    var Z = new Map(),
      ee = null;
    async function te() {
      var e = await Xe("read-connections", function (e) {
        return ne(e, null, 0, []);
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
    async function ne(t, n, r, a) {
      var i = await t.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTIONS(f, n),
        { responseShape: "flat-or-envelope" },
      );
      if (i.kind !== "Ok") return nt("read-connections", i);
      var l = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerConnections(
        i.value,
      );
      if (l == null) return rt("read-connections", "malformed");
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
          : ne(t, u, r + 1, s);
    }
    async function re(e) {
      return Xe("read-connection", async function (t) {
        var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTION(e);
        if (n == null) return rt("read-connection", "invalid_id");
        var r = await t.request("GET", n, {
          responseShape: "flat-or-envelope",
        });
        if (r.kind !== "Ok") return nt("read-connection", r);
        var a = o(
          "WAWebHatchPeerConnectionsDecoder",
        ).decodeHatchPeerConnectionDetail(r.value);
        return a != null
          ? { kind: "ok", value: a }
          : rt("read-connection", "malformed");
      });
    }
    async function oe(e) {
      var t = await Xe("read-pending", async function (t) {
        var n = await Promise.all([
            Le(t, "read-pending-contacts", ie),
            e ? ae(t) : null,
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
                  o.kind === "ok" ? { kind: "ok", value: be(o.value, a) } : o,
              },
            };
      });
      return t.kind === "ok"
        ? t.value
        : { confirmations: { kind: "failed" }, requests: { kind: "failed" } };
    }
    async function ae(e) {
      var t = await Ge(e);
      return t != null && t.count === t.items.length
        ? { kind: "ok", value: t }
        : ze(e);
    }
    function ie(e) {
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
    async function le() {
      return o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? Xe("read-recommendations", async function (e) {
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
              return Je(t)
                ? { kind: "ok", value: [] }
                : nt("read-recommendations", t);
            var n = o(
              "WAWebHatchPeerRecommendationsDecoder",
            ).decodeHatchPeerSuggestions(t.value);
            return n != null
              ? { kind: "ok", value: n }
              : rt("read-recommendations", "malformed");
          })
        : { kind: "ok", value: [] };
    }
    var se = new Map(),
      ue = new Set();
    function ce(e) {
      return ge("", e, function (e) {
        var t,
          n = "" + b + ((t = ct(e, "fragment")) != null ? t : "");
        return o("WAWebHatchPeerInviteUrl").isHatchPeerInviteUrl(n) ? n : null;
      });
    }
    function de(e, t) {
      return ge(e, t, function (e) {
        var t = ct(e, "invite_b64"),
          n = o("WAWebHatchJsonReaders").readInteger(e, "expires_at_ms");
        return t != null &&
          st(t) &&
          n != null &&
          Number.isSafeInteger(n) &&
          n > 0
          ? { expiresAtMs: n, inviteB64: t }
          : null;
      });
    }
    async function me(e) {
      if (!o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled())
        return { kind: "failed" };
      var t = String(o("WAWebHatchVmConnection").getHatchVmAccountGeneration()),
        n = t + "|person:" + e,
        r = Ze(t, n);
      try {
        return await Xe("person-invite", async function (t) {
          if (
            !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
          )
            return { kind: "failed" };
          var a = await t.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES,
            {
              body: dt({ create_request_id: r, person_id: e }),
              responseShape: "flat-or-envelope",
              timeoutMs: C,
            },
          );
          return (
            (a.kind === "Ok" || it(a)) && et(n, r),
            o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
              ? lt(a)
              : { kind: "failed" }
          );
        });
      } finally {
        ue.delete(r);
      }
    }
    async function pe(e, t) {
      se.delete(
        o("WAWebHatchVmConnection").getHatchVmAccountGeneration() +
          "|person:" +
          e,
      );
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITE(t);
      return n == null ||
        !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? { kind: "failed" }
        : Xe("cancel-invite", async function (e) {
            if (
              !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
            )
              return { kind: "failed" };
            var t = await e.request("DELETE", n, {
              responseShape: "flat-or-envelope",
              timeoutMs: h,
            });
            return t.kind !== "Ok"
              ? _e(t)
                ? { kind: "ok", value: null }
                : rt("cancel-invite", t.kind.toLowerCase())
              : ot(t.value, "accepted")
                ? { kind: "ok", value: null }
                : rt("cancel-invite", "not_applied");
          });
    }
    function _e(e) {
      return (
        e.kind === "Rejected" &&
        (e.statusCode === N || (e.statusCode === $ && e.errorCode === W))
      );
    }
    async function fe(e, t) {
      return o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? Xe("mailbox-send", async function (n) {
            var r = await n.request(
              "POST",
              o("WAWebHatchVmTransport").JarvisPaths.PEERS_MAILBOX_SEND,
              {
                body: dt({
                  expires_at_ms: t.expiresAtMs,
                  invite_b64: t.inviteB64,
                  offered_preset: v,
                  recipient: at(e),
                }),
                responseShape: "flat-or-envelope",
                timeoutMs: h,
              },
            );
            if (r.kind !== "Ok")
              return Ye(r) ? { kind: "failed" } : nt("mailbox-send", r);
            var a = ut(r.value);
            return a != null
              ? { kind: "ok", value: a }
              : rt("mailbox-send", "not_sent");
          })
        : { kind: "failed" };
    }
    async function ge(e, t, n) {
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
        l = Ze(r, i);
      try {
        return await Xe("mint-invite", async function (e) {
          var t = await e.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES,
            {
              body: dt({
                create_request_id: l,
                label: a,
                offered_preset: v,
                recipient_name: a,
              }),
              responseShape: "flat-or-envelope",
              timeoutMs: C,
            },
          );
          if ((tt(t) && et(i, l), t.kind !== "Ok"))
            return Ye(t) ? { kind: "failed" } : nt("mint-invite", t);
          var r = n(t.value);
          return r != null
            ? { kind: "ok", value: r }
            : rt("mint-invite", "malformed");
        });
      } finally {
        ue.delete(l);
      }
    }
    async function he(e, t) {
      t === void 0 && (t = o("WAWebBoolFunc").returnTrue);
      var n = o("WAWebHatchVmRun").createHatchVmCurrentCheck(
          o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled,
        ),
        r = function () {
          return n() && t();
        };
      if (!t()) return { kind: "failed" };
      var a = await Xe("accept-read", async function (n) {
        if (!t()) return { kind: "failed" };
        var r = await Promise.all([
            Ce(n, e),
            e.kind === "opened" ? Re(n) : null,
          ]),
          o = r[0],
          a = o.call,
          i = o.request,
          l = r[1];
        if (a.kind !== "Ok") return nt("accept-read", a);
        var s = Se(a.value, i, l != null ? l : new Set());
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
            return rt("accept-read", "malformed");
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
      return r() ? ye(i) : { kind: "failed" };
    }
    function ye(e) {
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
          return (rt("accept", r), { kind: "refused", outcome: r });
          break e;
        }
        if (t === "failed") return rt("accept", e);
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      }
    }
    async function Ce(e, t) {
      var n;
      if (t.kind === "delivery") return { call: await je(e), request: t };
      var r = await Promise.all([je(e), Ke(e)]),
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
        c = be({ count: l.length, items: l }, new Set()).items.find(
          function (e) {
            return u != null && e.museId === u;
          },
        );
      return c == null ? { call: i, request: t } : { call: a, request: c };
    }
    function be(e, t) {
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
        var i = o.get(ve(a));
        (i == null || a.receivedAtMs > i.receivedAtMs) && o.set(ve(a), a);
      }
      var l = r.filter(function (e) {
        return o.get(ve(e)) === e;
      });
      return {
        count: Math.max(l.length, e.count - (e.items.length - l.length)),
        items: l,
      };
    }
    function ve(e) {
      var t;
      return e.kind + ":" + ((t = e.museId) != null ? t : "id:" + e.id);
    }
    function Se(e, t, n) {
      var r,
        a =
          t.kind === "delivery"
            ? o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerInbox(e)
            : o(
                "WAWebHatchPeerConnectionsDecoder",
              ).decodeHatchPeerOpenedInvites(e);
      if (a == null) return { kind: "malformed" };
      var i = ve(
          (r = a.find(function (e) {
            return e.id === t.id;
          })) != null
            ? r
            : t,
        ),
        l = be({ count: a.length, items: a }, n).items.find(function (e) {
          return ve(e) === i;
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
    async function Re(e) {
      var t = await Le(
          e,
          "read-contacts",
          o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerKnownMuseIds,
        ),
        n = t.items;
      return new Set(n);
    }
    async function Le(e, t, n, r, a, i, l, s) {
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
        return (nt(t, c), { complete: !1, failed: !0, items: s });
      var d = n(c.value);
      if (d == null)
        return (rt(t, "malformed"), { complete: !1, failed: !0, items: s });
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
          : Le(e, t, n, r, a, p, l + 1, m);
    }
    var Ee = new Map();
    async function ke(e, t) {
      t === void 0 &&
        (t = o("WAWebHatchVmConnection").getHatchVmAccountGeneration());
      var n = e.relationship.generationId,
        r = o("WAWebHatchVmTransport").JarvisPaths.PEERS_REQUEST_SAS(n),
        a = o("WAWebHatchVmTransport").JarvisPaths.PEERS_REQUEST_SAS_CONFIRM(n);
      if (r == null || a == null) return rt("confirm", "invalid_id");
      if (t !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration())
        return { kind: "failed" };
      var i = o("WAWebHatchVmRun").createHatchVmCurrentCheck(
          o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled,
        ),
        l = await Xe("confirm", async function (o) {
          var l = await Te(o, r, i, 0);
          if (l.kind !== "ok" || l.value.kind === "not_ready")
            return l.kind === "ok" ? { kind: "ok", value: "not_ready" } : l;
          if (l.value.kind === "open") {
            var s = l.value.ceremonyId;
            if (!i()) return { kind: "failed" };
            var u = await De(o, a, t + "|" + n + "|" + s, n, s);
            if (u.kind !== "ok" || u.value === "not_ready") return u;
          }
          return xe(o, e, i);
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
    async function Ie(e, t) {
      t === void 0 &&
        (t = o("WAWebHatchVmConnection").getHatchVmAccountGeneration());
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONTACT_REMOVE(
        e.museId,
        e.relationship,
      );
      return n == null
        ? rt("remove", "invalid_id")
        : t !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
          ? { kind: "failed" }
          : Xe("remove", async function (e) {
              var t = await e.request("DELETE", n, {
                responseShape: "flat-or-envelope",
                timeoutMs: h,
              });
              return t.kind !== "Ok"
                ? Ne("remove", t)
                : ot(t.value, "accepted")
                  ? { kind: "ok", value: null }
                  : rt("remove", "not_applied");
            });
    }
    async function Te(e, t, n, r) {
      if (!n()) return { kind: "failed" };
      var a = await e.request("GET", t, { responseShape: "flat-or-envelope" });
      if (a.kind === "Ok") {
        var i = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerCeremonyId(
          a.value,
        );
        return i != null
          ? { kind: "ok", value: { ceremonyId: i, kind: "open" } }
          : rt("confirm-read-code", "malformed");
      }
      return $e(a)
        ? { kind: "ok", value: { kind: "confirmed" } }
        : Pe(a)
          ? r >= H
            ? { kind: "ok", value: { kind: "not_ready" } }
            : (await o("WAPromiseDelays").delayMs(
                Math.min(G * Math.pow(2, r), z),
              ),
              Te(e, t, n, r + 1))
          : Ne("confirm-read-code", a);
    }
    async function De(e, t, n, o, a) {
      var i,
        l = (i = Ee.get(n)) != null ? i : r("WAWebPonyfillsCryptoRandomUUID")();
      Ee.set(n, l);
      var s = await e.request("POST", t, {
        body: dt({ ceremony_id: a, confirm_request_id: l }),
        responseShape: "flat-or-envelope",
        timeoutMs: V,
      });
      return (
        (s.kind === "Ok" || $e(s)) && Ee.delete(n),
        s.kind !== "Ok"
          ? $e(s)
            ? { kind: "ok", value: "confirmed" }
            : Pe(s)
              ? { kind: "ok", value: "not_ready" }
              : Ne("confirm", s)
          : ct(s.value, "relationship_generation_id") === o &&
              ct(s.value, "ceremony_id") === a
            ? { kind: "ok", value: "confirmed" }
            : rt("confirm", "not_applied")
      );
    }
    async function xe(e, t, n) {
      var r = t.museId,
        a = await Le(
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
    function $e(e) {
      return e.kind === "Rejected" && K.has(e.errorCode);
    }
    function Pe(e) {
      return e.kind === "Rejected" && j.has(e.errorCode);
    }
    function Ne(e, t) {
      return t.kind === "Rejected" && (t.errorCode === U || t.statusCode === N)
        ? { kind: "gone" }
        : nt(e, t);
    }
    function Me() {
      var e = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        t = Date.now(),
        n = ee;
      if (
        n != null &&
        n.generation === e &&
        (n.fetched != null || t - n.atMs < F)
      ) {
        var r;
        return (r = n.fetched) != null ? r : Promise.resolve(!1);
      }
      var a = { atMs: t, fetched: null, generation: e },
        i = we().finally(function () {
          a.fetched = null;
        });
      return ((a.fetched = i), (ee = a), i);
    }
    async function we() {
      var e = await Xe("fetch-inbox", async function (e) {
        var t = await e.request(
          "POST",
          o("WAWebHatchVmTransport").JarvisPaths.PEERS_INBOX_FETCH,
          { responseShape: "flat-or-envelope", timeoutMs: O },
        );
        return t.kind === "Ok"
          ? { kind: "ok", value: null }
          : t.kind === "Rejected" && B.has(t.statusCode)
            ? (o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-peer-connections: fetch-inbox unavailable status=",
                    "",
                  ])),
                String(t.statusCode),
              ),
              { kind: "failed" })
            : nt("fetch-inbox", t);
      });
      return e.kind === "ok";
    }
    async function Ae(e) {
      return Qe(
        "ignore",
        function (t) {
          return t.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INBOX_DECLINE,
            {
              body: dt({ delivery_id: e }),
              responseShape: "flat-or-envelope",
              timeoutMs: h,
            },
          );
        },
        function (e) {
          return D.has(ct(e, "status"));
        },
      );
    }
    async function Fe(e) {
      var t = o(
        "WAWebHatchVmTransport",
      ).JarvisPaths.PEERS_CONNECTION_DISCONNECT(e);
      return t == null
        ? rt("disconnect", "invalid_id")
        : Qe(
            "disconnect",
            function (e) {
              return e.request("POST", t, {
                body: dt({}),
                responseShape: "flat-or-envelope",
                timeoutMs: h,
              });
            },
            function (e) {
              return ot(e, "disconnected");
            },
          );
    }
    async function Oe(e, t) {
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTION_RULE(
        e,
        t,
      );
      return n == null
        ? rt("remove-rule", "invalid_id")
        : Xe("remove-rule", async function (e) {
            var t = await e.request("DELETE", n, {
              responseShape: "flat-or-envelope",
              timeoutMs: h,
            });
            return t.kind === "Rejected" && t.errorCode === q
              ? { kind: "ok", value: null }
              : t.kind !== "Ok"
                ? nt("remove-rule", t)
                : ot(t.value, "accepted")
                  ? { kind: "ok", value: null }
                  : rt("remove-rule", "not_applied");
          });
    }
    async function Be(e, t) {
      t === void 0 && (t = o("WAWebBoolFunc").returnTrue);
      var n = await Xe("read-image", async function (n) {
        if (!t()) return { kind: "failed" };
        var r = await n.peerImage(e.museId, e.kind, e.sha256);
        return r.kind !== "Ok"
          ? nt("read-image", r)
          : He("read-image", r.value, {
              maxBytes: k[e.kind],
              sha256: e.sha256,
            });
      });
      return n.kind === "ok" ? We(n.value) : null;
    }
    function We(e) {
      return URL.createObjectURL(new Blob([e], { type: "image/jpeg" }));
    }
    async function qe() {
      var e = await Xe("read-connect-intro", Ue);
      return e.kind === "ok" ? URL.createObjectURL(e.value) : null;
    }
    async function Ue(e) {
      var t = await e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_STATUS,
        { responseShape: "flat-or-envelope" },
      );
      if (t.kind !== "Ok")
        return rt("read-connect-intro", t.kind.toLowerCase());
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
        return n.kind === "Rejected" && n.statusCode === A
          ? { kind: "gone" }
          : nt("read-connect-intro", n);
      var r = o(
        "WAWebHatchPeerConnectionsDecoder",
      ).decodeHatchPeerConnectIntroImage(n.value);
      if (r == null) return { kind: "gone" };
      var a = Z.get(r.sha256);
      return a != null ? { kind: "ok", value: a } : Ve(e, r);
    }
    async function Ve(e, t) {
      if (t.byteLength > I) return rt("read-connect-intro-image", "size");
      var n = await e.peerConnectIntroImage(t.sha256);
      if (n.kind !== "Ok") return nt("read-connect-intro-image", n);
      var r = await He("read-connect-intro-image", n.value, {
        byteLength: t.byteLength,
        maxBytes: I,
        sha256: t.sha256,
      });
      if (r.kind !== "ok") return { kind: "failed" };
      var o = new Blob([r.value], { type: "image/jpeg" });
      return (
        Z.size >= T && Z.clear(),
        Z.set(t.sha256, o),
        { kind: "ok", value: o }
      );
    }
    async function He(e, t, n) {
      if (
        t.byteLength === 0 ||
        t.byteLength > n.maxBytes ||
        (n.byteLength != null && t.byteLength !== n.byteLength)
      )
        return rt(e, "size");
      var r;
      try {
        r = await o("WACryptoSha256").sha256(t);
      } catch (t) {
        return rt(e, "digest_unavailable");
      }
      return o("WAWebHatchAttestationBytes").bytesToHex(new Uint8Array(r)) ===
        n.sha256
        ? { kind: "ok", value: t }
        : rt(e, "digest_mismatch");
    }
    async function Ge(e) {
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
    async function ze(e) {
      var t = await Promise.all([je(e), Ke(e)]),
        n = t[0],
        r = t[1];
      if (n.kind !== "Ok") return nt("read-inbox", n);
      var a = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerInbox(
        n.value,
      );
      if (a == null) return rt("read-inbox", "malformed");
      var i = [];
      if (r.kind === "Ok")
        i = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerOpenedInvites(
          r.value,
        );
      else if (!Ye(r)) return nt("read-opened", r);
      if (i == null) return rt("read-opened", "malformed");
      var l = [].concat(a, i).sort(function (e, t) {
        return t.receivedAtMs - e.receivedAtMs;
      });
      return { kind: "ok", value: { count: l.length, items: l } };
    }
    function je(e) {
      return e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_INBOX,
        { responseShape: "flat-or-envelope" },
      );
    }
    function Ke(e) {
      return e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES_OPENED,
        { responseShape: "flat-or-envelope" },
      );
    }
    async function Qe(e, t, n) {
      return (
        n === void 0 && (n = o("WAWebBoolFunc").returnTrue),
        Xe(e, async function (r) {
          var o = await t(r);
          return o.kind !== "Ok"
            ? nt(e, o)
            : n(o.value)
              ? { kind: "ok", value: null }
              : rt(e, "not_applied");
        })
      );
    }
    async function Xe(e, t) {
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
          return rt(e, "no_vm");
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
    function Ye(e) {
      return (
        e.kind === "Rejected" &&
        (e.statusCode === N ||
          e.errorCode === Q ||
          (e.statusCode === A && X.has(e.errorCode)))
      );
    }
    function Je(e) {
      return Ye(e) || (e.kind === "Rejected" && e.statusCode === P);
    }
    function Ze(e, t) {
      for (var n of se.keys()) n.startsWith(e + "|") || se.delete(n);
      var o = se.get(t),
        a = o != null && !ue.has(o) ? o : r("WAWebPonyfillsCryptoRandomUUID")();
      return (se.set(t, a), ue.add(a), a);
    }
    function et(e, t) {
      se.get(e) === t && se.delete(e);
    }
    function tt(e) {
      return (
        e.kind === "Ok" ||
        Ye(e) ||
        (e.kind === "Rejected" && (e.statusCode === $ || L.has(e.errorCode)))
      );
    }
    function nt(e, t) {
      return t.kind === "Rejected" && t.statusCode === $
        ? { kind: "conflict" }
        : rt(e, t.kind.toLowerCase());
    }
    function rt(e, t) {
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
    function ot(e, t) {
      return (
        e != null && typeof e == "object" && !Array.isArray(e) && e[t] === !0
      );
    }
    function at(e) {
      return { app_target: "WHATSAPP", recipient_id: e.lid.user };
    }
    function it(e) {
      return (
        e.kind === "Rejected" &&
        e.statusCode != null &&
        e.statusCode >= x &&
        e.statusCode < w
      );
    }
    function lt(e) {
      if (e.kind === "Rejected" && it(e)) {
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
      if (e.kind !== "Ok") return rt("person-invite", e.kind.toLowerCase());
      var n = ct(e.value, "delivery");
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
    function st(e) {
      return e.length > 0 && e.length <= S && R.test(e);
    }
    function ut(e) {
      return (function (t) {
        return t === "sent"
          ? ct(e, "delivery_id") != null
            ? "sent"
            : null
          : t === "not_reachable"
            ? "not_reachable"
            : null;
      })(ct(e, "status"));
    }
    function ct(e, t) {
      if (e == null || typeof e != "object" || Array.isArray(e)) return null;
      var n = e[t];
      return typeof n == "string" ? n : null;
    }
    function dt(e) {
      return new TextEncoder().encode(JSON.stringify(e));
    }
    ((l.MAX_HATCH_PEER_AVATAR_BYTES = E),
      (l.readHatchPeerStatus = J),
      (l.readHatchPeerConnections = te),
      (l.readHatchPeerConnection = re),
      (l.readHatchPeerPending = oe),
      (l.readHatchPeerRecommendations = le),
      (l.mintHatchPeerInviteLink = ce),
      (l.mintHatchPeerMailboxInvite = de),
      (l.requestHatchPeerPersonConnection = me),
      (l.cancelHatchPeerPersonRequest = pe),
      (l.sendHatchPeerMailboxInvite = fe),
      (l.acceptHatchPeerRequest = he),
      (l.confirmHatchPeerRelationship = ke),
      (l.removeHatchPeerConfirmation = Ie),
      (l.fetchHatchPeerInbox = Me),
      (l.ignoreHatchPeerInboxRequest = Ae),
      (l.disconnectHatchPeerConnection = Fe),
      (l.removeHatchPeerConnectionRule = Oe),
      (l.readHatchPeerImageUrl = Be),
      (l.createHatchPeerJpegObjectUrl = We),
      (l.readHatchPeerConnectIntroImageUrl = qe));
  },
  98,
);
