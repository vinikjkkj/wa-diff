__d(
  "WAWebHatchPeerConnectionsActions",
  [
    "WACryptoSha256",
    "WALogger",
    "WAPromiseDelays",
    "WAWebBoolFunc",
    "WAWebHatchAttestationBytes",
    "WAWebHatchConnectionsLogging",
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
      q = "peer_relationship_expired",
      U = 75e3,
      V = 6,
      H = 500,
      G = 4e3,
      z = new Set(["sas_ceremony_unavailable", "sas_confirm_request_conflict"]),
      j = "disabled",
      K = {
        availability: "unavailable",
        canAccept: !1,
        canConfirm: !1,
        canInvite: !1,
      };
    async function Q() {
      return je("read-status", async function (e) {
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
          : Ke(t)
            ? { kind: "ok", value: K }
            : Ze("read-status", t);
      });
    }
    var X = new Map(),
      Y = null;
    async function J() {
      var e = await je("read-connections", function (e) {
        return Z(e, null, 0, []);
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
    async function Z(t, n, r, a) {
      var i = await t.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTIONS(f, n),
        { responseShape: "flat-or-envelope" },
      );
      if (i.kind !== "Ok") return Ze("read-connections", i);
      var l = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerConnections(
        i.value,
      );
      if (l == null) return et("read-connections", "malformed");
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
          : Z(t, u, r + 1, s);
    }
    async function ee(e) {
      return je("read-connection", async function (t) {
        var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTION(e);
        if (n == null) return et("read-connection", "invalid_id");
        var r = await t.request("GET", n, {
          responseShape: "flat-or-envelope",
        });
        if (r.kind !== "Ok") return Ze("read-connection", r);
        var a = o(
          "WAWebHatchPeerConnectionsDecoder",
        ).decodeHatchPeerConnectionDetail(r.value);
        return a != null
          ? { kind: "ok", value: a }
          : et("read-connection", "malformed");
      });
    }
    async function te(e) {
      var t = await je("read-pending", async function (t) {
        var n = await Promise.all([
            ve(t, "read-pending-contacts", re),
            e ? ne(t) : null,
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
                  o.kind === "ok" ? { kind: "ok", value: he(o.value, a) } : o,
              },
            };
      });
      return t.kind === "ok"
        ? t.value
        : { confirmations: { kind: "failed" }, requests: { kind: "failed" } };
    }
    async function ne(e) {
      var t = await Ue(e);
      return t != null && t.count === t.items.length
        ? { kind: "ok", value: t }
        : Ve(e);
    }
    function re(e) {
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
    async function oe() {
      return o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? je("read-recommendations", async function (e) {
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
              return Qe(t)
                ? { kind: "ok", value: [] }
                : Ze("read-recommendations", t);
            var n = o(
              "WAWebHatchPeerRecommendationsDecoder",
            ).decodeHatchPeerSuggestions(t.value);
            return n != null
              ? { kind: "ok", value: n }
              : et("read-recommendations", "malformed");
          })
        : { kind: "ok", value: [] };
    }
    var ae = new Map(),
      ie = new Set();
    function le(e) {
      return pe("", e, function (e) {
        var t,
          n = "" + b + ((t = lt(e, "fragment")) != null ? t : "");
        return o("WAWebHatchPeerInviteUrl").isHatchPeerInviteUrl(n) ? n : null;
      });
    }
    function se(e, t) {
      return pe(e, t, function (e) {
        var t = lt(e, "invite_b64"),
          n = o("WAWebHatchJsonReaders").readInteger(e, "expires_at_ms");
        return t != null &&
          at(t) &&
          n != null &&
          Number.isSafeInteger(n) &&
          n > 0
          ? { expiresAtMs: n, inviteB64: t }
          : null;
      });
    }
    async function ue(e) {
      if (!o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled())
        return { kind: "failed" };
      var t = String(o("WAWebHatchVmConnection").getHatchVmAccountGeneration()),
        n = t + "|person:" + e,
        r = Xe(t, n);
      try {
        return await je("person-invite", async function (t) {
          if (
            !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
          )
            return { kind: "failed" };
          var a = await t.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES,
            {
              body: st({ create_request_id: r, person_id: e }),
              responseShape: "flat-or-envelope",
              timeoutMs: C,
            },
          );
          return (
            (a.kind === "Ok" || rt(a)) && Ye(n, r),
            o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
              ? ot(a)
              : { kind: "failed" }
          );
        });
      } finally {
        ie.delete(r);
      }
    }
    async function ce(e, t) {
      ae.delete(
        o("WAWebHatchVmConnection").getHatchVmAccountGeneration() +
          "|person:" +
          e,
      );
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITE(t);
      return n == null ||
        !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? { kind: "failed" }
        : je("cancel-invite", async function (e) {
            if (
              !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
            )
              return { kind: "failed" };
            var t = await e.request("DELETE", n, {
              responseShape: "flat-or-envelope",
              timeoutMs: h,
            });
            return t.kind !== "Ok"
              ? de(t)
                ? { kind: "ok", value: null }
                : et("cancel-invite", t.kind.toLowerCase())
              : tt(t.value, "accepted")
                ? { kind: "ok", value: null }
                : et("cancel-invite", "not_applied");
          });
    }
    function de(e) {
      return (
        e.kind === "Rejected" &&
        (e.statusCode === $ || (e.statusCode === D && e.errorCode === O))
      );
    }
    async function me(e, t) {
      return o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? je("mailbox-send", async function (n) {
            var r = await n.request(
              "POST",
              o("WAWebHatchVmTransport").JarvisPaths.PEERS_MAILBOX_SEND,
              {
                body: st({
                  expires_at_ms: t.expiresAtMs,
                  invite_b64: t.inviteB64,
                  offered_preset: v,
                  recipient: nt(e),
                }),
                responseShape: "flat-or-envelope",
                timeoutMs: h,
              },
            );
            if (r.kind !== "Ok")
              return Ke(r) ? { kind: "failed" } : Ze("mailbox-send", r);
            var a = it(r.value);
            return a != null
              ? { kind: "ok", value: a }
              : et("mailbox-send", "not_sent");
          })
        : { kind: "failed" };
    }
    async function pe(e, t, n) {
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
        l = Xe(r, i);
      try {
        return await je("mint-invite", async function (e) {
          var t = await e.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES,
            {
              body: st({
                create_request_id: l,
                label: a,
                offered_preset: v,
                recipient_name: a,
              }),
              responseShape: "flat-or-envelope",
              timeoutMs: C,
            },
          );
          if ((Je(t) && Ye(i, l), t.kind !== "Ok"))
            return Ke(t)
              ? { failureClass: "rejected", kind: "failed" }
              : Ze(
                  "mint-invite",
                  t,
                  null,
                  o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(
                    t,
                  ),
                );
          var r = n(t.value);
          return r != null
            ? { kind: "ok", value: r }
            : et("mint-invite", "malformed", null, "malformed");
        });
      } finally {
        ie.delete(l);
      }
    }
    async function _e(e, t) {
      t === void 0 && (t = o("WAWebBoolFunc").returnTrue);
      var n = o("WAWebHatchVmRun").createHatchVmCurrentCheck(
          o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled,
        ),
        r = function () {
          return n() && t();
        };
      if (!t()) return { kind: "failed" };
      var a = await je("accept-read", async function (n) {
        if (!t()) return { kind: "failed" };
        var r = await Promise.all([
            ge(n, e),
            e.kind === "opened" ? be(n) : null,
          ]),
          a = r[0],
          i = a.call,
          l = a.request,
          s = r[1];
        if (i.kind !== "Ok")
          return Ze(
            "accept-read",
            i,
            o("WAWebHatchPeerInvite").readHatchPeerFailureReason(i),
            o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(i),
          );
        var u = Ce(i.value, l, s != null ? s : new Set());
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
            return et("accept-read", "malformed", null, "malformed");
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              e,
          );
        })(u);
      });
      if (a.kind !== "ok") return t() ? a : { kind: "failed" };
      if (!r()) return { kind: "failed" };
      var i = await o(
          "WAWebHatchPeerInviteActions",
        ).acceptHatchPeerInviteWithMuseId(a.value, r),
        l = i.failureClass,
        s = i.failureReason,
        u = i.outcome;
      return r() ? fe(u, s, l) : { kind: "failed" };
    }
    function fe(e, t, n) {
      e: {
        var r = e;
        if (r === "requested" || r === "connected" || r === "already_paired") {
          var a = r;
          return { kind: "ok", value: a };
        }
        if (r === "conflict") {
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
        if (r === "expired" || r === "invalid" || r === "no_chat") {
          var i = r;
          return (et("accept", i), { kind: "refused", outcome: i });
          break e;
        }
        if (r === "failed") return et("accept", e, t, n);
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            r,
        );
      }
    }
    async function ge(e, t) {
      var n;
      if (t.kind === "delivery") return { call: await He(e), request: t };
      var r = await Promise.all([He(e), Ge(e)]),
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
        c = he({ count: l.length, items: l }, new Set()).items.find(
          function (e) {
            return u != null && e.museId === u;
          },
        );
      return c == null ? { call: i, request: t } : { call: a, request: c };
    }
    function he(e, t) {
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
        var i = o.get(ye(a));
        (i == null || a.receivedAtMs > i.receivedAtMs) && o.set(ye(a), a);
      }
      var l = r.filter(function (e) {
        return o.get(ye(e)) === e;
      });
      return {
        count: Math.max(l.length, e.count - (e.items.length - l.length)),
        items: l,
      };
    }
    function ye(e) {
      var t;
      return e.kind + ":" + ((t = e.museId) != null ? t : "id:" + e.id);
    }
    function Ce(e, t, n) {
      var r,
        a =
          t.kind === "delivery"
            ? o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerInbox(e)
            : o(
                "WAWebHatchPeerConnectionsDecoder",
              ).decodeHatchPeerOpenedInvites(e);
      if (a == null) return { kind: "malformed" };
      var i = ye(
          (r = a.find(function (e) {
            return e.id === t.id;
          })) != null
            ? r
            : t,
        ),
        l = he({ count: a.length, items: a }, n).items.find(function (e) {
          return ye(e) === i;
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
    async function be(e) {
      var t = await ve(
          e,
          "read-contacts",
          o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerKnownMuseIds,
        ),
        n = t.items;
      return new Set(n);
    }
    async function ve(e, t, n, r, a, i, l, s) {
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
        return (
          Ze(t, c),
          {
            complete: !1,
            failed: !0,
            failureClass: o(
              "WAWebHatchConnectionsLogging",
            ).hatchConnectionFailureClass(c),
            items: s,
          }
        );
      var d = n(c.value);
      if (d == null)
        return (
          et(t, "malformed"),
          { complete: !1, failed: !0, failureClass: "malformed", items: s }
        );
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
          : ve(e, t, n, r, a, p, l + 1, m);
    }
    var Se = new Map();
    async function Re(e, t) {
      t === void 0 &&
        (t = o("WAWebHatchVmConnection").getHatchVmAccountGeneration());
      var n = e.relationship.generationId,
        r = o("WAWebHatchVmTransport").JarvisPaths.PEERS_REQUEST_SAS(n),
        a = o("WAWebHatchVmTransport").JarvisPaths.PEERS_REQUEST_SAS_CONFIRM(n);
      if (r == null || a == null) return et("confirm", "invalid_id");
      if (t !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration())
        return { failureClass: "cancelled", kind: "failed" };
      var i = o("WAWebHatchVmRun").createHatchVmCurrentCheck(
          o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled,
        ),
        l = await je("confirm", async function (o) {
          var l = await Ee(o, r, i, 0);
          if (l.kind !== "ok" || l.value.kind === "not_ready")
            return l.kind === "ok" ? { kind: "ok", value: "not_ready" } : l;
          if (l.value.kind === "open") {
            var s = l.value.ceremonyId;
            if (!i()) return { kind: "failed" };
            var u = await ke(o, a, t + "|" + n + "|" + s, n, s);
            if (u.kind !== "ok" || u.value === "not_ready") return u;
          }
          return Ie(o, e, i);
        });
      return l.kind !== "ok"
        ? l
        : (function (e) {
            if (e === "confirmed") return { kind: "ok", value: null };
            if (e === "not_ready") return { kind: "not_ready" };
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.kind === "unknown"
            ) {
              var t = e;
              return t;
            }
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                e,
            );
          })(l.value);
    }
    async function Le(e, t) {
      t === void 0 &&
        (t = o("WAWebHatchVmConnection").getHatchVmAccountGeneration());
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONTACT_REMOVE(
        e.museId,
        e.relationship,
      );
      return n == null
        ? et("remove", "invalid_id")
        : t !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
          ? { failureClass: "cancelled", kind: "failed" }
          : je("remove", async function (e) {
              var t = await e.request("DELETE", n, {
                responseShape: "flat-or-envelope",
                timeoutMs: h,
              });
              return t.kind !== "Ok"
                ? xe("remove", t)
                : tt(t.value, "accepted")
                  ? { kind: "ok", value: null }
                  : et("remove", "not_applied");
            });
    }
    async function Ee(e, t, n, r) {
      if (!n()) return { kind: "failed" };
      var a = await e.request("GET", t, { responseShape: "flat-or-envelope" });
      if (a.kind === "Ok") {
        var i = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerCeremonyId(
          a.value,
        );
        return i != null
          ? { kind: "ok", value: { ceremonyId: i, kind: "open" } }
          : et("confirm-read-code", "malformed", null, "malformed");
      }
      return Te(a)
        ? { kind: "ok", value: { kind: "confirmed" } }
        : De(a)
          ? r >= V
            ? { kind: "ok", value: { kind: "not_ready" } }
            : (await o("WAPromiseDelays").delayMs(
                Math.min(H * Math.pow(2, r), G),
              ),
              Ee(e, t, n, r + 1))
          : xe("confirm-read-code", a);
    }
    async function ke(e, t, n, o, a) {
      var i,
        l = (i = Se.get(n)) != null ? i : r("WAWebPonyfillsCryptoRandomUUID")();
      Se.set(n, l);
      var s = await e.request("POST", t, {
        body: st({ ceremony_id: a, confirm_request_id: l }),
        responseShape: "flat-or-envelope",
        timeoutMs: U,
      });
      return (
        (s.kind === "Ok" || Te(s)) && Se.delete(n),
        s.kind !== "Ok"
          ? Te(s)
            ? { kind: "ok", value: "confirmed" }
            : De(s)
              ? { kind: "ok", value: "not_ready" }
              : xe("confirm", s)
          : lt(s.value, "relationship_generation_id") === o &&
              lt(s.value, "ceremony_id") === a
            ? { kind: "ok", value: "confirmed" }
            : et("confirm", "not_applied")
      );
    }
    async function Ie(e, t, n) {
      var r = t.museId,
        a = await ve(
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
          : {
              kind: "ok",
              value: { failureClass: a.failureClass, kind: "unknown" },
            }
        : i.isVerified
          ? { kind: "ok", value: "confirmed" }
          : i.generationId !== t.relationship.generationId
            ? { kind: "gone" }
            : {
                kind: "ok",
                value: i.isConfirmedLocally ? "confirmed" : "not_ready",
              };
    }
    function Te(e) {
      return e.kind === "Rejected" && z.has(e.errorCode);
    }
    function De(e) {
      return (
        e.kind === "Rejected" &&
        o("WAWebHatchPeerInvite").HATCH_PEER_NOT_READY_ERRORS.has(e.errorCode)
      );
    }
    function xe(e, t) {
      return t.kind === "Rejected" &&
        (t.errorCode === W ||
          t.statusCode === $ ||
          (t.statusCode === D && t.errorCode === q))
        ? { kind: "gone" }
        : Ze(
            e,
            t,
            o("WAWebHatchPeerInvite").readHatchPeerFailureReason(t),
            o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(t),
          );
    }
    function $e() {
      var e = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        t = Date.now(),
        n = Y;
      if (
        n != null &&
        n.generation === e &&
        (n.fetched != null || t - n.atMs < w)
      ) {
        var r;
        return (r = n.fetched) != null ? r : Promise.resolve(!1);
      }
      var a = { atMs: t, fetched: null, generation: e },
        i = Pe().finally(function () {
          a.fetched = null;
        });
      return ((a.fetched = i), (Y = a), i);
    }
    async function Pe() {
      var e = await je("fetch-inbox", async function (e) {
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
            : Ze("fetch-inbox", t);
      });
      return e.kind === "ok";
    }
    async function Ne(e) {
      return ze(
        "ignore",
        function (t) {
          return t.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INBOX_DECLINE,
            {
              body: st({ delivery_id: e }),
              responseShape: "flat-or-envelope",
              timeoutMs: h,
            },
          );
        },
        function (e) {
          return I.has(lt(e, "status"));
        },
      );
    }
    async function Me(e) {
      var t = o(
        "WAWebHatchVmTransport",
      ).JarvisPaths.PEERS_CONNECTION_DISCONNECT(e);
      return t == null
        ? et("disconnect", "invalid_id")
        : ze(
            "disconnect",
            function (e) {
              return e.request("POST", t, {
                body: st({}),
                responseShape: "flat-or-envelope",
                timeoutMs: h,
              });
            },
            function (e) {
              return tt(e, "disconnected");
            },
          );
    }
    async function we(e, t) {
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTION_RULE(
        e,
        t,
      );
      return n == null
        ? et("remove-rule", "invalid_id")
        : je("remove-rule", async function (e) {
            var t = await e.request("DELETE", n, {
              responseShape: "flat-or-envelope",
              timeoutMs: h,
            });
            return t.kind === "Rejected" && t.errorCode === B
              ? { kind: "ok", value: null }
              : t.kind !== "Ok"
                ? Ze(
                    "remove-rule",
                    t,
                    null,
                    o(
                      "WAWebHatchConnectionsLogging",
                    ).hatchConnectionFailureClass(t),
                  )
                : tt(t.value, "accepted")
                  ? { kind: "ok", value: null }
                  : et("remove-rule", "not_applied");
          });
    }
    async function Ae(e, t) {
      t === void 0 && (t = o("WAWebBoolFunc").returnTrue);
      var n = await je("read-image", async function (n) {
        if (!t()) return { kind: "failed" };
        var r = await n.peerImage(e.museId, e.kind, e.sha256);
        return r.kind !== "Ok"
          ? Ze("read-image", r)
          : qe("read-image", r.value, { sha256: e.sha256 });
      });
      return n.kind === "ok" ? Fe(n.value) : null;
    }
    function Fe(e) {
      return URL.createObjectURL(new Blob([e], { type: "image/jpeg" }));
    }
    async function Oe() {
      var e = await je("read-connect-intro", Be);
      return e.kind === "ok" ? URL.createObjectURL(e.value) : null;
    }
    async function Be(e) {
      var t = await e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_STATUS,
        { responseShape: "flat-or-envelope" },
      );
      if (t.kind !== "Ok")
        return et("read-connect-intro", t.kind.toLowerCase());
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
          : Ze("read-connect-intro", n);
      var r = o(
        "WAWebHatchPeerConnectionsDecoder",
      ).decodeHatchPeerConnectIntroImage(n.value);
      if (r == null) return { kind: "gone" };
      var a = X.get(r.sha256);
      return a != null ? { kind: "ok", value: a } : We(e, r);
    }
    async function We(e, t) {
      if (t.byteLength > E) return et("read-connect-intro-image", "size");
      var n = await e.peerConnectIntroImage(t.sha256);
      if (n.kind !== "Ok") return Ze("read-connect-intro-image", n);
      var r = await qe("read-connect-intro-image", n.value, {
        byteLength: t.byteLength,
        sha256: t.sha256,
      });
      if (r.kind !== "ok") return { kind: "failed" };
      var o = new Blob([r.value], { type: "image/jpeg" });
      return (
        X.size >= k && X.clear(),
        X.set(t.sha256, o),
        { kind: "ok", value: o }
      );
    }
    async function qe(e, t, n) {
      if (
        t.byteLength === 0 ||
        (n.byteLength != null && t.byteLength !== n.byteLength)
      )
        return et(e, "size");
      var r;
      try {
        r = await o("WACryptoSha256").sha256(t);
      } catch (t) {
        return et(e, "digest_unavailable");
      }
      return o("WAWebHatchAttestationBytes").bytesToHex(new Uint8Array(r)) ===
        n.sha256
        ? { kind: "ok", value: t }
        : et(e, "digest_mismatch");
    }
    async function Ue(e) {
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
    async function Ve(e) {
      var t = await Promise.all([He(e), Ge(e)]),
        n = t[0],
        r = t[1];
      if (n.kind !== "Ok") return Ze("read-inbox", n);
      var a = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerInbox(
        n.value,
      );
      if (a == null) return et("read-inbox", "malformed");
      var i = [];
      if (r.kind === "Ok")
        i = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerOpenedInvites(
          r.value,
        );
      else if (!Ke(r)) return Ze("read-opened", r);
      if (i == null) return et("read-opened", "malformed");
      var l = [].concat(a, i).sort(function (e, t) {
        return t.receivedAtMs - e.receivedAtMs;
      });
      return { kind: "ok", value: { count: l.length, items: l } };
    }
    function He(e) {
      return e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_INBOX,
        { responseShape: "flat-or-envelope" },
      );
    }
    function Ge(e) {
      return e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES_OPENED,
        { responseShape: "flat-or-envelope" },
      );
    }
    async function ze(e, t, n) {
      return (
        n === void 0 && (n = o("WAWebBoolFunc").returnTrue),
        je(e, async function (r) {
          var a = await t(r);
          return a.kind !== "Ok"
            ? Ze(
                e,
                a,
                null,
                o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(
                  a,
                ),
              )
            : n(a.value)
              ? { kind: "ok", value: null }
              : et(e, "not_applied");
        })
      );
    }
    async function je(e, t) {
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
          return et(e, "no_vm", null, "no_channel");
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
    function Ke(e) {
      return (
        e.kind === "Rejected" &&
        (e.statusCode === $ ||
          e.errorCode === j ||
          (e.statusCode === M &&
            o("WAWebHatchPeerInvite").HATCH_PEER_UNAVAILABLE_503_ERRORS.has(
              e.errorCode,
            )))
      );
    }
    function Qe(e) {
      return Ke(e) || (e.kind === "Rejected" && e.statusCode === x);
    }
    function Xe(e, t) {
      for (var n of ae.keys()) n.startsWith(e + "|") || ae.delete(n);
      var o = ae.get(t),
        a = o != null && !ie.has(o) ? o : r("WAWebPonyfillsCryptoRandomUUID")();
      return (ae.set(t, a), ie.add(a), a);
    }
    function Ye(e, t) {
      ae.get(e) === t && ae.delete(e);
    }
    function Je(e) {
      return (
        e.kind === "Ok" ||
        Ke(e) ||
        (e.kind === "Rejected" && (e.statusCode === D || L.has(e.errorCode)))
      );
    }
    function Ze(e, t, n, r) {
      return t.kind === "Rejected" && t.statusCode === D
        ? { kind: "conflict" }
        : et(e, t.kind.toLowerCase(), n, r);
    }
    function et(e, t, n, r) {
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
        n == null
          ? { failureClass: r, kind: "failed" }
          : { failureClass: r, kind: "failed", reason: n }
      );
    }
    function tt(e, t) {
      return (
        e != null && typeof e == "object" && !Array.isArray(e) && e[t] === !0
      );
    }
    function nt(e) {
      return { app_target: "WHATSAPP", recipient_id: e.lid.user };
    }
    function rt(e) {
      return (
        e.kind === "Rejected" &&
        e.statusCode != null &&
        e.statusCode >= T &&
        e.statusCode < N
      );
    }
    function ot(e) {
      if (e.kind === "Rejected" && rt(e)) {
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
      if (e.kind !== "Ok")
        return et(
          "person-invite",
          e.kind.toLowerCase(),
          null,
          o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(e),
        );
      var n = lt(e.value, "delivery");
      return n == null
        ? (o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-peer-connections: person-invite answer has no delivery",
                ])),
            )
            .sendLogs("hatch-peer-connections-person-invite-no-delivery"),
          { kind: "ok", value: null })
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
    function at(e) {
      return e.length > 0 && e.length <= S && R.test(e);
    }
    function it(e) {
      return (function (t) {
        return t === "sent"
          ? lt(e, "delivery_id") != null
            ? "sent"
            : null
          : t === "not_reachable"
            ? "not_reachable"
            : null;
      })(lt(e, "status"));
    }
    function lt(e, t) {
      if (e == null || typeof e != "object" || Array.isArray(e)) return null;
      var n = e[t];
      return typeof n == "string" ? n : null;
    }
    function st(e) {
      return new TextEncoder().encode(JSON.stringify(e));
    }
    ((l.readHatchPeerStatus = Q),
      (l.readHatchPeerConnections = J),
      (l.readHatchPeerConnection = ee),
      (l.readHatchPeerPending = te),
      (l.readHatchPeerRecommendations = oe),
      (l.mintHatchPeerInviteLink = le),
      (l.mintHatchPeerMailboxInvite = se),
      (l.requestHatchPeerPersonConnection = ue),
      (l.cancelHatchPeerPersonRequest = ce),
      (l.sendHatchPeerMailboxInvite = me),
      (l.acceptHatchPeerRequest = _e),
      (l.confirmHatchPeerRelationship = Re),
      (l.removeHatchPeerConfirmation = Le),
      (l.fetchHatchPeerInbox = $e),
      (l.ignoreHatchPeerInboxRequest = Ne),
      (l.disconnectHatchPeerConnection = Me),
      (l.removeHatchPeerConnectionRule = we),
      (l.readHatchPeerImageUrl = Ae),
      (l.createHatchPeerJpegObjectUrl = Fe),
      (l.readHatchPeerConnectIntroImageUrl = Oe));
  },
  98,
);
