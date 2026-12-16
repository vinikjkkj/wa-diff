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
    "WAWebHatchPeerContactRequestActions",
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
      U = "not_found",
      V = 75e3,
      H = 6,
      G = 500,
      z = 4e3,
      j = new Set(["sas_ceremony_unavailable", "sas_confirm_request_conflict"]),
      K = "disabled",
      Q = {
        availability: "unavailable",
        canAccept: !1,
        canConfirm: !1,
        canInvite: !1,
      };
    async function X() {
      return Je("read-status", async function (e) {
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
          : Ze(t)
            ? { kind: "ok", value: Q }
            : ot("read-status", t);
      });
    }
    var Y = new Map(),
      J = null;
    async function Z() {
      var e = await Je("read-connections", function (e) {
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
      if (i.kind !== "Ok") return ot("read-connections", i);
      var l = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerConnections(
        i.value,
      );
      if (l == null) return at("read-connections", "malformed");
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
      return Je("read-connection", async function (t) {
        var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTION(e);
        if (n == null) return at("read-connection", "invalid_id");
        var r = await t.request("GET", n, {
          responseShape: "flat-or-envelope",
        });
        if (r.kind !== "Ok") return ot("read-connection", r);
        var a = o(
          "WAWebHatchPeerConnectionsDecoder",
        ).decodeHatchPeerConnectionDetail(r.value);
        return a != null
          ? { kind: "ok", value: a }
          : at("read-connection", "malformed");
      });
    }
    async function ne(e) {
      var t = await Je("read-pending", async function (t) {
        var n = await Promise.all([
            Ee(t, "read-pending-contacts", oe),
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
                  o.kind === "ok" ? { kind: "ok", value: ve(o.value, a) } : o,
              },
            };
      });
      return t.kind === "ok"
        ? t.value
        : { confirmations: { kind: "failed" }, requests: { kind: "failed" } };
    }
    async function re(e) {
      var t = await je(e);
      return t != null && t.count === t.items.length
        ? { kind: "ok", value: t }
        : Ke(e);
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
        ? Je("read-recommendations", async function (e) {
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
              return et(t)
                ? { kind: "ok", value: [] }
                : ot("read-recommendations", t);
            var n = o(
              "WAWebHatchPeerRecommendationsDecoder",
            ).decodeHatchPeerSuggestions(t.value);
            return n != null
              ? { kind: "ok", value: n }
              : at("read-recommendations", "malformed");
          })
        : { kind: "ok", value: [] };
    }
    var ie = new Map(),
      le = new Set();
    function se(e) {
      return he("", e, function (e) {
        var t,
          n = "" + b + ((t = ct(e, "fragment")) != null ? t : "");
        return o("WAWebHatchPeerInviteUrl").isHatchPeerInviteUrl(n) ? n : null;
      });
    }
    async function ue(e) {
      if (!o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled())
        return { kind: "failed" };
      var t = String(o("WAWebHatchVmConnection").getHatchVmAccountGeneration()),
        n = t + "|person:" + e,
        r = tt(t, n);
      try {
        return await Je("person-invite", async function (t) {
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
            (a.kind === "Ok" || lt(a)) && nt(n, r),
            o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
              ? st(a)
              : { kind: "failed" }
          );
        });
      } finally {
        le.delete(r);
      }
    }
    async function ce(e, t) {
      return (
        ie.delete(
          o("WAWebHatchVmConnection").getHatchVmAccountGeneration() +
            "|person:" +
            e,
        ),
        me("cancel-invite", t)
      );
    }
    function de(e) {
      return me("cancel-contact-request", e);
    }
    async function me(e, t) {
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITE(t);
      return n == null ||
        !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? { kind: "failed" }
        : Je(e, async function (t) {
            if (
              !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
            )
              return { kind: "failed" };
            var r = await t.request("DELETE", n, {
              responseShape: "flat-or-envelope",
              timeoutMs: h,
            });
            return r.kind !== "Ok"
              ? pe(r)
                ? { kind: "ok", value: null }
                : at(e, r.kind.toLowerCase())
              : it(r.value, "accepted")
                ? { kind: "ok", value: null }
                : at(e, "not_applied");
          });
    }
    function pe(e) {
      return (
        e.kind === "Rejected" &&
        (e.statusCode === $ || (e.statusCode === D && e.errorCode === O))
      );
    }
    function _e(e, t, n) {
      var r = fe(t);
      return he(
        e,
        r,
        function (e) {
          var t = ge(e),
            n = o("WAWebHatchPeerRecommendationsDecoder").readHatchPeerInviteId(
              e,
              "invite_id_b64",
            );
          return t != null && n != null
            ? babelHelpers.extends({}, t, { inviteId: n })
            : null;
        },
        { invite_proof_b64: n, recipient_ref: r },
      );
    }
    function fe(e) {
      return (
        "" +
        o("WAWebHatchPeerContactRequestActions")
          .HATCH_PEER_CONTACT_RECIPIENT_PREFIX +
        e.user
      );
    }
    function ge(e) {
      var t = ct(e, "invite_b64"),
        n = o("WAWebHatchJsonReaders").readInteger(e, "expires_at_ms");
      return t != null && ut(t) && n != null && Number.isSafeInteger(n) && n > 0
        ? { expiresAtMs: n, inviteB64: t }
        : null;
    }
    async function he(e, t, n, r) {
      if (!o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled())
        return { kind: "failed" };
      var a = String(o("WAWebHatchVmConnection").getHatchVmAccountGeneration()),
        i = e.replace(/[\0-\x1F\x7F-\x9F]/g, "").trim(),
        l =
          a +
          "|" +
          t +
          `
` +
          i,
        s = tt(a, l);
      try {
        return await Je("mint-invite", async function (e) {
          var t = await e.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES,
            {
              body: dt(
                babelHelpers.extends({}, r, {
                  create_request_id: s,
                  label: i,
                  offered_preset: v,
                  recipient_name: i,
                }),
              ),
              responseShape: "flat-or-envelope",
              timeoutMs: C,
            },
          );
          if ((rt(t) && nt(l, s), t.kind !== "Ok"))
            return Ze(t)
              ? { failureClass: "rejected", kind: "failed" }
              : ot(
                  "mint-invite",
                  t,
                  null,
                  o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(
                    t,
                  ),
                );
          var a = n(t.value);
          return a != null
            ? { kind: "ok", value: a }
            : at("mint-invite", "malformed", null, "malformed");
        });
      } finally {
        le.delete(s);
      }
    }
    async function ye(e, t) {
      t === void 0 && (t = o("WAWebBoolFunc").returnTrue);
      var n = o("WAWebHatchVmRun").createHatchVmCurrentCheck(
          o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled,
        ),
        r = function () {
          return n() && t();
        };
      if (!t()) return { kind: "failed" };
      var a = await Je("accept-read", async function (n) {
        if (!t()) return { kind: "failed" };
        var r = await Promise.all([
            be(n, e),
            e.kind === "opened" ? Le(n) : null,
          ]),
          a = r[0],
          i = a.call,
          l = a.request,
          s = r[1];
        if (i.kind !== "Ok")
          return ot(
            "accept-read",
            i,
            o("WAWebHatchPeerInvite").readHatchPeerFailureReason(i),
            o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(i),
          );
        var u = Re(i.value, l, s != null ? s : new Set());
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
            return at("accept-read", "malformed", null, "malformed");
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
      return r() ? Ce(u, s, l) : { kind: "failed" };
    }
    function Ce(e, t, n) {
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
          return (at("accept", i), { kind: "refused", outcome: i });
          break e;
        }
        if (r === "failed") return at("accept", e, t, n);
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            r,
        );
      }
    }
    async function be(e, t) {
      var n;
      if (t.kind === "delivery") return { call: await Qe(e), request: t };
      var r = await Promise.all([Qe(e), Xe(e)]),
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
        c = ve({ count: l.length, items: l }, new Set()).items.find(
          function (e) {
            return u != null && e.museId === u;
          },
        );
      return c == null ? { call: i, request: t } : { call: a, request: c };
    }
    function ve(e, t) {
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
        var i = o.get(Se(a));
        (i == null || a.receivedAtMs > i.receivedAtMs) && o.set(Se(a), a);
      }
      var l = r.filter(function (e) {
        return o.get(Se(e)) === e;
      });
      return {
        count: Math.max(l.length, e.count - (e.items.length - l.length)),
        items: l,
      };
    }
    function Se(e) {
      var t;
      return e.kind + ":" + ((t = e.museId) != null ? t : "id:" + e.id);
    }
    function Re(e, t, n) {
      var r,
        a =
          t.kind === "delivery"
            ? o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerInbox(e)
            : o(
                "WAWebHatchPeerConnectionsDecoder",
              ).decodeHatchPeerOpenedInvites(e);
      if (a == null) return { kind: "malformed" };
      var i = Se(
          (r = a.find(function (e) {
            return e.id === t.id;
          })) != null
            ? r
            : t,
        ),
        l = ve({ count: a.length, items: a }, n).items.find(function (e) {
          return Se(e) === i;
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
    async function Le(e) {
      var t = await Ee(
          e,
          "read-contacts",
          o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerKnownMuseIds,
        ),
        n = t.items;
      return new Set(n);
    }
    async function Ee(e, t, n, r, a, i, l, s) {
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
          ot(t, c),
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
          at(t, "malformed"),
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
          : Ee(e, t, n, r, a, p, l + 1, m);
    }
    var ke = new Map();
    async function Ie(e, t) {
      t === void 0 &&
        (t = o("WAWebHatchVmConnection").getHatchVmAccountGeneration());
      var n = e.relationship.generationId,
        r = o("WAWebHatchVmTransport").JarvisPaths.PEERS_REQUEST_SAS(n),
        a = o("WAWebHatchVmTransport").JarvisPaths.PEERS_REQUEST_SAS_CONFIRM(n);
      if (r == null || a == null) return at("confirm", "invalid_id");
      if (t !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration())
        return { failureClass: "cancelled", kind: "failed" };
      var i = o("WAWebHatchVmRun").createHatchVmCurrentCheck(
          o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled,
        ),
        l = await Je("confirm", async function (o) {
          var l = await De(o, r, i, 0);
          if (l.kind !== "ok" || l.value.kind === "not_ready")
            return l.kind === "ok" ? { kind: "ok", value: "not_ready" } : l;
          if (l.value.kind === "open") {
            var s = l.value.ceremonyId;
            if (!i()) return { kind: "failed" };
            var u = await xe(o, a, t + "|" + n + "|" + s, n, s);
            if (u.kind !== "ok" || u.value === "not_ready") return u;
          }
          return $e(o, e, i);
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
    async function Te(e, t) {
      t === void 0 &&
        (t = o("WAWebHatchVmConnection").getHatchVmAccountGeneration());
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONTACT_REMOVE(
        e.museId,
        e.relationship,
      );
      return n == null
        ? at("remove", "invalid_id")
        : t !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
          ? { failureClass: "cancelled", kind: "failed" }
          : Je("remove", async function (e) {
              var t = await e.request("DELETE", n, {
                responseShape: "flat-or-envelope",
                timeoutMs: h,
              });
              return t.kind !== "Ok"
                ? Me("remove", t)
                : it(t.value, "accepted")
                  ? { kind: "ok", value: null }
                  : at("remove", "not_applied");
            });
    }
    async function De(e, t, n, r) {
      if (!n()) return { kind: "failed" };
      var a = await e.request("GET", t, { responseShape: "flat-or-envelope" });
      if (a.kind === "Ok") {
        var i = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerCeremonyId(
          a.value,
        );
        return i != null
          ? { kind: "ok", value: { ceremonyId: i, kind: "open" } }
          : at("confirm-read-code", "malformed", null, "malformed");
      }
      return Pe(a)
        ? { kind: "ok", value: { kind: "confirmed" } }
        : Ne(a)
          ? r >= H
            ? { kind: "ok", value: { kind: "not_ready" } }
            : (await o("WAPromiseDelays").delayMs(
                Math.min(G * Math.pow(2, r), z),
              ),
              De(e, t, n, r + 1))
          : Me("confirm-read-code", a);
    }
    async function xe(e, t, n, o, a) {
      var i,
        l = (i = ke.get(n)) != null ? i : r("WAWebPonyfillsCryptoRandomUUID")();
      ke.set(n, l);
      var s = await e.request("POST", t, {
        body: dt({ ceremony_id: a, confirm_request_id: l }),
        responseShape: "flat-or-envelope",
        timeoutMs: V,
      });
      return (
        (s.kind === "Ok" || Pe(s)) && ke.delete(n),
        s.kind !== "Ok"
          ? Pe(s)
            ? { kind: "ok", value: "confirmed" }
            : Ne(s)
              ? { kind: "ok", value: "not_ready" }
              : Me("confirm", s)
          : ct(s.value, "relationship_generation_id") === o &&
              ct(s.value, "ceremony_id") === a
            ? { kind: "ok", value: "confirmed" }
            : at("confirm", "not_applied")
      );
    }
    async function $e(e, t, n) {
      var r = t.museId,
        a = await Ee(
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
    function Pe(e) {
      return e.kind === "Rejected" && j.has(e.errorCode);
    }
    function Ne(e) {
      return (
        e.kind === "Rejected" &&
        o("WAWebHatchPeerInvite").HATCH_PEER_NOT_READY_ERRORS.has(e.errorCode)
      );
    }
    function Me(e, t) {
      return t.kind === "Rejected" &&
        (t.errorCode === W ||
          t.statusCode === $ ||
          (t.statusCode === D && t.errorCode === q))
        ? { kind: "gone" }
        : ot(
            e,
            t,
            o("WAWebHatchPeerInvite").readHatchPeerFailureReason(t),
            o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(t),
          );
    }
    function we() {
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
        i = Ae().finally(function () {
          a.fetched = null;
        });
      return ((a.fetched = i), (J = a), i);
    }
    async function Ae() {
      var e = await Je("fetch-inbox", async function (e) {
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
            : ot("fetch-inbox", t);
      });
      return e.kind === "ok";
    }
    async function Fe(e) {
      return Ye(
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
          return I.has(ct(e, "status"));
        },
      );
    }
    async function Oe(e) {
      var t = o(
        "WAWebHatchVmTransport",
      ).JarvisPaths.PEERS_CONNECTION_DISCONNECT(e);
      return t == null
        ? at("disconnect", "invalid_id")
        : Je("disconnect", async function (e) {
            var n = await e.request("POST", t, {
              body: dt({}),
              responseShape: "flat-or-envelope",
              timeoutMs: h,
            });
            return Be(n)
              ? { kind: "gone" }
              : n.kind !== "Ok"
                ? ot(
                    "disconnect",
                    n,
                    null,
                    o(
                      "WAWebHatchConnectionsLogging",
                    ).hatchConnectionFailureClass(n),
                  )
                : it(n.value, "disconnected")
                  ? { kind: "ok", value: null }
                  : at("disconnect", "not_applied");
          });
    }
    function Be(e) {
      return (
        e.kind === "Rejected" &&
        (e.errorCode === W ||
          (e.statusCode === D && e.errorCode === q) ||
          (e.statusCode === $ && (e.errorCode == null || e.errorCode === U)))
      );
    }
    async function We(e, t) {
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTION_RULE(
        e,
        t,
      );
      return n == null
        ? at("remove-rule", "invalid_id")
        : Je("remove-rule", async function (e) {
            var t = await e.request("DELETE", n, {
              responseShape: "flat-or-envelope",
              timeoutMs: h,
            });
            return t.kind === "Rejected" && t.errorCode === B
              ? { kind: "gone" }
              : t.kind !== "Ok"
                ? ot(
                    "remove-rule",
                    t,
                    null,
                    o(
                      "WAWebHatchConnectionsLogging",
                    ).hatchConnectionFailureClass(t),
                  )
                : it(t.value, "accepted")
                  ? { kind: "ok", value: null }
                  : at("remove-rule", "not_applied");
          });
    }
    async function qe(e, t) {
      t === void 0 && (t = o("WAWebBoolFunc").returnTrue);
      var n = await Je("read-image", async function (n) {
        if (!t()) return { kind: "failed" };
        var r = await n.peerImage(e.museId, e.kind, e.sha256);
        return r.kind !== "Ok"
          ? ot("read-image", r)
          : ze("read-image", r.value, { sha256: e.sha256 });
      });
      return n.kind === "ok" ? Ue(n.value) : null;
    }
    function Ue(e) {
      return URL.createObjectURL(new Blob([e], { type: "image/jpeg" }));
    }
    async function Ve() {
      var e = await Je("read-connect-intro", He);
      return e.kind === "ok" ? URL.createObjectURL(e.value) : null;
    }
    async function He(e) {
      var t = await e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_STATUS,
        { responseShape: "flat-or-envelope" },
      );
      if (t.kind !== "Ok")
        return at("read-connect-intro", t.kind.toLowerCase());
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
          : ot("read-connect-intro", n);
      var r = o(
        "WAWebHatchPeerConnectionsDecoder",
      ).decodeHatchPeerConnectIntroImage(n.value);
      if (r == null) return { kind: "gone" };
      var a = Y.get(r.sha256);
      return a != null ? { kind: "ok", value: a } : Ge(e, r);
    }
    async function Ge(e, t) {
      if (t.byteLength > E) return at("read-connect-intro-image", "size");
      var n = await e.peerConnectIntroImage(t.sha256);
      if (n.kind !== "Ok") return ot("read-connect-intro-image", n);
      var r = await ze("read-connect-intro-image", n.value, {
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
    async function ze(e, t, n) {
      if (
        t.byteLength === 0 ||
        (n.byteLength != null && t.byteLength !== n.byteLength)
      )
        return at(e, "size");
      var r;
      try {
        r = await o("WACryptoSha256").sha256(t);
      } catch (t) {
        return at(e, "digest_unavailable");
      }
      return o("WAWebHatchAttestationBytes").bytesToHex(new Uint8Array(r)) ===
        n.sha256
        ? { kind: "ok", value: t }
        : at(e, "digest_mismatch");
    }
    async function je(e) {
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
    async function Ke(e) {
      var t = await Promise.all([Qe(e), Xe(e)]),
        n = t[0],
        r = t[1];
      if (n.kind !== "Ok") return ot("read-inbox", n);
      var a = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerInbox(
        n.value,
      );
      if (a == null) return at("read-inbox", "malformed");
      var i = [];
      if (r.kind === "Ok")
        i = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerOpenedInvites(
          r.value,
        );
      else if (!Ze(r)) return ot("read-opened", r);
      if (i == null) return at("read-opened", "malformed");
      var l = [].concat(a, i).sort(function (e, t) {
        return t.receivedAtMs - e.receivedAtMs;
      });
      return { kind: "ok", value: { count: l.length, items: l } };
    }
    function Qe(e) {
      return e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_INBOX,
        { responseShape: "flat-or-envelope" },
      );
    }
    function Xe(e) {
      return e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES_OPENED,
        { responseShape: "flat-or-envelope" },
      );
    }
    async function Ye(e, t, n) {
      return (
        n === void 0 && (n = o("WAWebBoolFunc").returnTrue),
        Je(e, async function (r) {
          var a = await t(r);
          return a.kind !== "Ok"
            ? ot(
                e,
                a,
                null,
                o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(
                  a,
                ),
              )
            : n(a.value)
              ? { kind: "ok", value: null }
              : at(e, "not_applied");
        })
      );
    }
    async function Je(e, t) {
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
          return at(e, "no_vm", null, "no_channel");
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
    function Ze(e) {
      return (
        e.kind === "Rejected" &&
        (e.statusCode === $ ||
          e.errorCode === K ||
          (e.statusCode === M &&
            o("WAWebHatchPeerInvite").HATCH_PEER_UNAVAILABLE_503_ERRORS.has(
              e.errorCode,
            )))
      );
    }
    function et(e) {
      return Ze(e) || (e.kind === "Rejected" && e.statusCode === x);
    }
    function tt(e, t) {
      for (var n of ie.keys()) n.startsWith(e + "|") || ie.delete(n);
      var o = ie.get(t),
        a = o != null && !le.has(o) ? o : r("WAWebPonyfillsCryptoRandomUUID")();
      return (ie.set(t, a), le.add(a), a);
    }
    function nt(e, t) {
      ie.get(e) === t && ie.delete(e);
    }
    function rt(e) {
      return (
        e.kind === "Ok" ||
        Ze(e) ||
        (e.kind === "Rejected" && (e.statusCode === D || L.has(e.errorCode)))
      );
    }
    function ot(e, t, n, r) {
      return t.kind === "Rejected" && t.statusCode === D
        ? { kind: "conflict" }
        : at(e, t.kind.toLowerCase(), n, r);
    }
    function at(e, t, n, r) {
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
    function it(e, t) {
      return (
        e != null && typeof e == "object" && !Array.isArray(e) && e[t] === !0
      );
    }
    function lt(e) {
      return (
        e.kind === "Rejected" &&
        e.statusCode != null &&
        e.statusCode >= T &&
        e.statusCode < N
      );
    }
    function st(e) {
      if (e.kind === "Rejected" && lt(e)) {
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
        return at(
          "person-invite",
          e.kind.toLowerCase(),
          null,
          o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(e),
        );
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
    function ut(e) {
      return e.length > 0 && e.length <= S && R.test(e);
    }
    function ct(e, t) {
      if (e == null || typeof e != "object" || Array.isArray(e)) return null;
      var n = e[t];
      return typeof n == "string" ? n : null;
    }
    function dt(e) {
      return new TextEncoder().encode(JSON.stringify(e));
    }
    ((l.readHatchPeerStatus = X),
      (l.readHatchPeerConnections = Z),
      (l.readHatchPeerConnection = te),
      (l.readHatchPeerPending = ne),
      (l.readHatchPeerRecommendations = ae),
      (l.mintHatchPeerInviteLink = se),
      (l.requestHatchPeerPersonConnection = ue),
      (l.cancelHatchPeerPersonRequest = ce),
      (l.cancelHatchPeerContactRequest = de),
      (l.mintHatchPeerContactRequest = _e),
      (l.acceptHatchPeerRequest = ye),
      (l.confirmHatchPeerRelationship = Ie),
      (l.removeHatchPeerConfirmation = Te),
      (l.fetchHatchPeerInbox = we),
      (l.ignoreHatchPeerInboxRequest = Fe),
      (l.disconnectHatchPeerConnection = Oe),
      (l.removeHatchPeerConnectionRule = We),
      (l.readHatchPeerImageUrl = qe),
      (l.createHatchPeerJpegObjectUrl = Ue),
      (l.readHatchPeerConnectIntroImageUrl = Ve));
  },
  98,
);
