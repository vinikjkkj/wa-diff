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
    "WAWebHatchM2MConsent",
    "WAWebHatchPeerConnectionsDecoder",
    "WAWebHatchPeerContactRequestActions",
    "WAWebHatchPeerInvite",
    "WAWebHatchPeerInviteActions",
    "WAWebHatchPeerInviteLocalState",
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
    async function X(e) {
      return (
        e === void 0 &&
          (e = function () {
            return !0;
          }),
        Ze("read-status", async function (t) {
          if (!e()) return { kind: "failed" };
          var n = await t.request(
            "GET",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_STATUS,
            { responseShape: "flat-or-envelope" },
          );
          return n.kind === "Ok"
            ? {
                kind: "ok",
                value: o(
                  "WAWebHatchPeerConnectionsDecoder",
                ).decodeHatchPeerStatus(n.value),
              }
            : et(n)
              ? { kind: "ok", value: Q }
              : at("read-status", n);
        })
      );
    }
    var Y = new Map(),
      J = null;
    async function Z(e) {
      e === void 0 &&
        (e = function () {
          return !0;
        });
      var t = await Ze("read-connections", function (t) {
        return ee(t, e, null, 0, []);
      });
      return t.kind === "ok"
        ? {
            kind: "ok",
            value: t.value.filter(function (e) {
              return e.museAgentChatEntry == null;
            }),
          }
        : t;
    }
    async function ee(t, n, r, a, i) {
      if (!n()) return { kind: "failed" };
      var l = await t.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTIONS(f, r),
        { responseShape: "flat-or-envelope" },
      );
      if (l.kind !== "Ok") return at("read-connections", l);
      var s = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerConnections(
        l.value,
      );
      if (s == null) return it("read-connections", "malformed");
      var u = [].concat(i, s),
        c = o(
          "WAWebHatchPeerConnectionsDecoder",
        ).decodeHatchPeerConnectionsCursor(l.value);
      return c == null
        ? { kind: "ok", value: u }
        : c === r || a + 1 >= g
          ? (o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-peer-connections: read-connections truncated reason=",
                    " count=",
                    "",
                  ])),
                c === r ? "cursor_repeat" : "page_cap",
                u.length,
              )
              .sendLogs("hatch-peer-connections-truncated"),
            { kind: "ok", value: u })
          : ee(t, n, c, a + 1, u);
    }
    async function te(e) {
      return Ze("read-connection", async function (t) {
        var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTION(e);
        if (n == null) return it("read-connection", "invalid_id");
        var r = await t.request("GET", n, {
          responseShape: "flat-or-envelope",
        });
        if (r.kind !== "Ok") return at("read-connection", r);
        var a = o(
          "WAWebHatchPeerConnectionsDecoder",
        ).decodeHatchPeerConnectionDetail(r.value);
        return a != null
          ? { kind: "ok", value: a }
          : it("read-connection", "malformed");
      });
    }
    async function ne(e, t) {
      t === void 0 &&
        (t = function () {
          return !0;
        });
      var n = await Ze("read-pending", async function (n) {
        var r = await Promise.all([
            ke(n, "read-pending-contacts", oe, null, t),
            e ? re(n, t) : null,
          ]),
          o = r[0],
          a = r[1],
          i = new Set(
            o.items.flatMap(function (e) {
              return e.knownMuseIds;
            }),
          ),
          l = o.failed
            ? { kind: "failed" }
            : {
                kind: "ok",
                value: o.items.flatMap(function (e) {
                  return e.confirmations;
                }),
              };
        return a == null
          ? {
              kind: "ok",
              value: { confirmations: l, requests: { kind: "ok", value: _ } },
            }
          : {
              kind: "ok",
              value: {
                confirmations: l,
                requests:
                  a.kind === "ok" ? { kind: "ok", value: Se(a.value, i) } : a,
              },
            };
      });
      return n.kind === "ok"
        ? n.value
        : { confirmations: { kind: "failed" }, requests: { kind: "failed" } };
    }
    async function re(e, t) {
      if (!t()) return { kind: "failed" };
      var n = await Ke(e);
      return n != null && n.count === n.items.length
        ? { kind: "ok", value: n }
        : t()
          ? Qe(e)
          : { kind: "failed" };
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
        ? Ze("read-recommendations", async function (e) {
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
              return tt(t)
                ? { kind: "ok", value: [] }
                : at("read-recommendations", t);
            var n = o(
              "WAWebHatchPeerRecommendationsDecoder",
            ).decodeHatchPeerSuggestions(t.value);
            return n != null
              ? { kind: "ok", value: n }
              : it("read-recommendations", "malformed");
          })
        : { kind: "ok", value: [] };
    }
    var ie = new Map(),
      le = new Set();
    function se(e) {
      return he("", e, function (e) {
        var t,
          n = "" + b + ((t = dt(e, "fragment")) != null ? t : "");
        return o("WAWebHatchPeerInviteUrl").isHatchPeerInviteUrl(n) ? n : null;
      });
    }
    async function ue(e) {
      if (!o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled())
        return { kind: "failed" };
      var t = String(o("WAWebHatchVmConnection").getHatchVmAccountGeneration()),
        n = t + "|person:" + e,
        r = nt(t, n);
      try {
        return await Ze("person-invite", async function (t) {
          if (
            !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
          )
            return { kind: "failed" };
          var a = await t.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES,
            {
              body: mt({ create_request_id: r, person_id: e }),
              responseShape: "flat-or-envelope",
              timeoutMs: C,
            },
          );
          return (
            (a.kind === "Ok" || st(a)) && rt(n, r),
            o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
              ? ut(a)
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
        : Ze(e, async function (t) {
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
                : it(e, r.kind.toLowerCase())
              : lt(r.value, "accepted")
                ? { kind: "ok", value: null }
                : it(e, "not_applied");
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
      var t = dt(e, "invite_b64"),
        n = o("WAWebHatchJsonReaders").readInteger(e, "expires_at_ms");
      return t != null && ct(t) && n != null && Number.isSafeInteger(n) && n > 0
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
        s = nt(a, l);
      try {
        return await Ze("mint-invite", async function (e) {
          var t = await e.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES,
            {
              body: mt(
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
          if ((ot(t) && rt(l, s), t.kind !== "Ok"))
            return et(t)
              ? { failureClass: "rejected", kind: "failed" }
              : at(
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
            : it("mint-invite", "malformed", null, "malformed");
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
      var a = await Ze("accept-read", async function (n) {
        if (!t()) return { kind: "failed" };
        var a = await Promise.all([
            ve(n, e),
            e.kind === "opened" ? Ee(n) : null,
          ]),
          i = a[0],
          l = i.call,
          s = i.request,
          u = a[1];
        if (l.kind !== "Ok")
          return at(
            "accept-read",
            l,
            o("WAWebHatchPeerInvite").readHatchPeerFailureReason(l),
            o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(l),
          );
        var c = Le(l.value, s, u != null ? u : new Set());
        return (
          await Ce(n, c, e, r),
          (function (e) {
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.kind === "ok" &&
              "url" in e
            ) {
              var t = e.url;
              return { kind: "ok", value: t };
            }
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.kind === "gone"
            )
              return { kind: "gone" };
            if (
              ((typeof e == "object" && e !== null) ||
                typeof e == "function") &&
              e.kind === "malformed"
            )
              return it("accept-read", "malformed", null, "malformed");
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                e,
            );
          })(c)
        );
      });
      if (a.kind !== "ok") return t() ? a : { kind: "failed" };
      if (!r()) return { kind: "failed" };
      var i = await o(
          "WAWebHatchPeerInviteActions",
        ).acceptHatchPeerInviteWithMuseId(a.value, r),
        l = i.failureClass,
        s = i.failureReason,
        u = i.museId,
        c = i.outcome;
      return r()
        ? (o("WAWebHatchPeerInviteLocalState").saveHatchPeerInviteAcceptOutcome(
            a.value,
            c,
            u,
          ),
          be(c, s, l))
        : { kind: "failed" };
    }
    async function Ce(e, t, n, r) {
      var a = n.id,
        i = n.kind,
        l = n.museId;
      if (
        !(
          t.kind !== "gone" ||
          i !== "delivery" ||
          l == null ||
          !o("WAWebHatchM2MConsent").isHatchM2MConsentSatisfied()
        )
      ) {
        var s = await ke(
          e,
          "read-contacts",
          o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerKnownMuseIds,
          function (e) {
            return e.includes(l);
          },
          r,
        );
        s.complete &&
          !s.items.includes(l) &&
          r() &&
          o("WAWebHatchPeerInviteLocalState").markHatchPeerDeliveryExpired(a);
      }
    }
    function be(e, t, n) {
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
          return (it("accept", i), { kind: "refused", outcome: i });
          break e;
        }
        if (r === "failed") return it("accept", e, t, n);
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            r,
        );
      }
    }
    async function ve(e, t) {
      var n;
      if (t.kind === "delivery") return { call: await Xe(e), request: t };
      var r = await Promise.all([Xe(e), Ye(e)]),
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
        c = Se({ count: l.length, items: l }, new Set()).items.find(
          function (e) {
            return u != null && e.museId === u;
          },
        );
      return c == null ? { call: i, request: t } : { call: a, request: c };
    }
    function Se(e, t) {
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
        var i = o.get(Re(a));
        (i == null || a.receivedAtMs > i.receivedAtMs) && o.set(Re(a), a);
      }
      var l = r.filter(function (e) {
        return o.get(Re(e)) === e;
      });
      return {
        count: Math.max(l.length, e.count - (e.items.length - l.length)),
        items: l,
      };
    }
    function Re(e) {
      var t;
      return e.kind + ":" + ((t = e.museId) != null ? t : "id:" + e.id);
    }
    function Le(e, t, n) {
      var r,
        a =
          t.kind === "delivery"
            ? o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerInbox(e)
            : o(
                "WAWebHatchPeerConnectionsDecoder",
              ).decodeHatchPeerOpenedInvites(e);
      if (a == null) return { kind: "malformed" };
      var i = Re(
          (r = a.find(function (e) {
            return e.id === t.id;
          })) != null
            ? r
            : t,
        ),
        l = Se({ count: a.length, items: a }, n).items.find(function (e) {
          return Re(e) === i;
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
    async function Ee(e) {
      var t = await ke(
          e,
          "read-contacts",
          o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerKnownMuseIds,
        ),
        n = t.items;
      return new Set(n);
    }
    async function ke(e, t, n, r, a, i, l, s) {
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
          at(t, c),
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
          it(t, "malformed"),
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
          : ke(e, t, n, r, a, p, l + 1, m);
    }
    var Ie = new Map();
    async function Te(e, t) {
      t === void 0 &&
        (t = o("WAWebHatchVmConnection").getHatchVmAccountGeneration());
      var n = e.relationship.generationId,
        r = o("WAWebHatchVmTransport").JarvisPaths.PEERS_REQUEST_SAS(n),
        a = o("WAWebHatchVmTransport").JarvisPaths.PEERS_REQUEST_SAS_CONFIRM(n);
      if (r == null || a == null) return it("confirm", "invalid_id");
      if (t !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration())
        return { failureClass: "cancelled", kind: "failed" };
      var i = o("WAWebHatchVmRun").createHatchVmCurrentCheck(
          o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled,
        ),
        l = await Ze("confirm", async function (o) {
          var l = await xe(o, r, i, 0);
          if (l.kind !== "ok" || l.value.kind === "not_ready")
            return l.kind === "ok" ? { kind: "ok", value: "not_ready" } : l;
          if (l.value.kind === "open") {
            var s = l.value.ceremonyId;
            if (!i()) return { kind: "failed" };
            var u = await $e(o, a, t + "|" + n + "|" + s, n, s);
            if (u.kind !== "ok" || u.value === "not_ready") return u;
          }
          return Pe(o, e, i);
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
    async function De(e, t) {
      t === void 0 &&
        (t = o("WAWebHatchVmConnection").getHatchVmAccountGeneration());
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONTACT_REMOVE(
        e.museId,
        e.relationship,
      );
      return n == null
        ? it("remove", "invalid_id")
        : t !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
          ? { failureClass: "cancelled", kind: "failed" }
          : Ze("remove", async function (e) {
              var t = await e.request("DELETE", n, {
                responseShape: "flat-or-envelope",
                timeoutMs: h,
              });
              return t.kind !== "Ok"
                ? we("remove", t)
                : lt(t.value, "accepted")
                  ? { kind: "ok", value: null }
                  : it("remove", "not_applied");
            });
    }
    async function xe(e, t, n, r) {
      if (!n()) return { kind: "failed" };
      var a = await e.request("GET", t, { responseShape: "flat-or-envelope" });
      if (a.kind === "Ok") {
        var i = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerCeremonyId(
          a.value,
        );
        return i != null
          ? { kind: "ok", value: { ceremonyId: i, kind: "open" } }
          : it("confirm-read-code", "malformed", null, "malformed");
      }
      return Ne(a)
        ? { kind: "ok", value: { kind: "confirmed" } }
        : Me(a)
          ? r >= H
            ? { kind: "ok", value: { kind: "not_ready" } }
            : (await o("WAPromiseDelays").delayMs(
                Math.min(G * Math.pow(2, r), z),
              ),
              xe(e, t, n, r + 1))
          : we("confirm-read-code", a);
    }
    async function $e(e, t, n, o, a) {
      var i,
        l = (i = Ie.get(n)) != null ? i : r("WAWebPonyfillsCryptoRandomUUID")();
      Ie.set(n, l);
      var s = await e.request("POST", t, {
        body: mt({ ceremony_id: a, confirm_request_id: l }),
        responseShape: "flat-or-envelope",
        timeoutMs: V,
      });
      return (
        (s.kind === "Ok" || Ne(s)) && Ie.delete(n),
        s.kind !== "Ok"
          ? Ne(s)
            ? { kind: "ok", value: "confirmed" }
            : Me(s)
              ? { kind: "ok", value: "not_ready" }
              : we("confirm", s)
          : dt(s.value, "relationship_generation_id") === o &&
              dt(s.value, "ceremony_id") === a
            ? { kind: "ok", value: "confirmed" }
            : it("confirm", "not_applied")
      );
    }
    async function Pe(e, t, n) {
      var r = t.museId,
        a = await ke(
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
    function Ne(e) {
      return e.kind === "Rejected" && j.has(e.errorCode);
    }
    function Me(e) {
      return (
        e.kind === "Rejected" &&
        o("WAWebHatchPeerInvite").HATCH_PEER_NOT_READY_ERRORS.has(e.errorCode)
      );
    }
    function we(e, t) {
      return t.kind === "Rejected" &&
        (t.errorCode === W ||
          t.statusCode === $ ||
          (t.statusCode === D && t.errorCode === q))
        ? { kind: "gone" }
        : at(
            e,
            t,
            o("WAWebHatchPeerInvite").readHatchPeerFailureReason(t),
            o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(t),
          );
    }
    function Ae(e) {
      var t = o("WAWebHatchVmConnection").getHatchVmAccountGeneration();
      if (e != null && e !== t) return Promise.resolve(!1);
      var n = Date.now(),
        r = J;
      if (
        r != null &&
        r.generation === t &&
        (r.fetched != null || n - r.atMs < w)
      ) {
        var a;
        return (a = r.fetched) != null ? a : Promise.resolve(!1);
      }
      var i = { atMs: n, fetched: null, generation: t },
        l = Fe().finally(function () {
          i.fetched = null;
        });
      return ((i.fetched = l), (J = i), l);
    }
    async function Fe() {
      var e = await Ze("fetch-inbox", async function (e) {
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
            : at("fetch-inbox", t);
      });
      return e.kind === "ok";
    }
    async function Oe(e) {
      return Je(
        "ignore",
        function (t) {
          return t.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INBOX_DECLINE,
            {
              body: mt({ delivery_id: e }),
              responseShape: "flat-or-envelope",
              timeoutMs: h,
            },
          );
        },
        function (e) {
          return I.has(dt(e, "status"));
        },
      );
    }
    async function Be(e) {
      var t = o(
        "WAWebHatchVmTransport",
      ).JarvisPaths.PEERS_CONNECTION_DISCONNECT(e);
      return t == null
        ? it("disconnect", "invalid_id")
        : Ze("disconnect", async function (e) {
            var n = await e.request("POST", t, {
              body: mt({}),
              responseShape: "flat-or-envelope",
              timeoutMs: h,
            });
            return We(n)
              ? { kind: "gone" }
              : n.kind !== "Ok"
                ? at(
                    "disconnect",
                    n,
                    null,
                    o(
                      "WAWebHatchConnectionsLogging",
                    ).hatchConnectionFailureClass(n),
                  )
                : lt(n.value, "disconnected")
                  ? { kind: "ok", value: null }
                  : it("disconnect", "not_applied");
          });
    }
    function We(e) {
      return (
        e.kind === "Rejected" &&
        (e.errorCode === W ||
          (e.statusCode === D && e.errorCode === q) ||
          (e.statusCode === $ && (e.errorCode == null || e.errorCode === U)))
      );
    }
    async function qe(e, t) {
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTION_RULE(
        e,
        t,
      );
      return n == null
        ? it("remove-rule", "invalid_id")
        : Ze("remove-rule", async function (e) {
            var t = await e.request("DELETE", n, {
              responseShape: "flat-or-envelope",
              timeoutMs: h,
            });
            return t.kind === "Rejected" && t.errorCode === B
              ? { kind: "gone" }
              : t.kind !== "Ok"
                ? at(
                    "remove-rule",
                    t,
                    null,
                    o(
                      "WAWebHatchConnectionsLogging",
                    ).hatchConnectionFailureClass(t),
                  )
                : lt(t.value, "accepted")
                  ? { kind: "ok", value: null }
                  : it("remove-rule", "not_applied");
          });
    }
    async function Ue(e, t) {
      t === void 0 && (t = o("WAWebBoolFunc").returnTrue);
      var n = await Ze("read-image", async function (n) {
        if (!t()) return { kind: "failed" };
        var r = await n.peerImage(e.museId, e.kind, e.sha256);
        return r.kind !== "Ok"
          ? at("read-image", r)
          : je("read-image", r.value, { sha256: e.sha256 });
      });
      return n.kind === "ok" ? Ve(n.value) : null;
    }
    function Ve(e) {
      return URL.createObjectURL(new Blob([e], { type: "image/jpeg" }));
    }
    async function He() {
      var e = await Ze("read-connect-intro", Ge);
      return e.kind === "ok" ? URL.createObjectURL(e.value) : null;
    }
    async function Ge(e) {
      var t = await e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_STATUS,
        { responseShape: "flat-or-envelope" },
      );
      if (t.kind !== "Ok")
        return it("read-connect-intro", t.kind.toLowerCase());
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
          : at("read-connect-intro", n);
      var r = o(
        "WAWebHatchPeerConnectionsDecoder",
      ).decodeHatchPeerConnectIntroImage(n.value);
      if (r == null) return { kind: "gone" };
      var a = Y.get(r.sha256);
      return a != null ? { kind: "ok", value: a } : ze(e, r);
    }
    async function ze(e, t) {
      if (t.byteLength > E) return it("read-connect-intro-image", "size");
      var n = await e.peerConnectIntroImage(t.sha256);
      if (n.kind !== "Ok") return at("read-connect-intro-image", n);
      var r = await je("read-connect-intro-image", n.value, {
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
    async function je(e, t, n) {
      if (
        t.byteLength === 0 ||
        (n.byteLength != null && t.byteLength !== n.byteLength)
      )
        return it(e, "size");
      var r;
      try {
        r = await o("WACryptoSha256").sha256(t);
      } catch (t) {
        return it(e, "digest_unavailable");
      }
      return o("WAWebHatchAttestationBytes").bytesToHex(new Uint8Array(r)) ===
        n.sha256
        ? { kind: "ok", value: t }
        : it(e, "digest_mismatch");
    }
    async function Ke(e) {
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
    async function Qe(e) {
      var t = await Promise.all([Xe(e), Ye(e)]),
        n = t[0],
        r = t[1];
      if (n.kind !== "Ok") return at("read-inbox", n);
      var a = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerInbox(
        n.value,
      );
      if (a == null) return it("read-inbox", "malformed");
      var i = [];
      if (r.kind === "Ok")
        i = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerOpenedInvites(
          r.value,
        );
      else if (!et(r)) return at("read-opened", r);
      if (i == null) return it("read-opened", "malformed");
      var l = [].concat(a, i).sort(function (e, t) {
        return t.receivedAtMs - e.receivedAtMs;
      });
      return { kind: "ok", value: { count: l.length, items: l } };
    }
    function Xe(e) {
      return e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_INBOX,
        { responseShape: "flat-or-envelope" },
      );
    }
    function Ye(e) {
      return e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES_OPENED,
        { responseShape: "flat-or-envelope" },
      );
    }
    async function Je(e, t, n) {
      return (
        n === void 0 && (n = o("WAWebBoolFunc").returnTrue),
        Ze(e, async function (r) {
          var a = await t(r);
          return a.kind !== "Ok"
            ? at(
                e,
                a,
                null,
                o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(
                  a,
                ),
              )
            : n(a.value)
              ? { kind: "ok", value: null }
              : it(e, "not_applied");
        })
      );
    }
    async function Ze(e, t) {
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
          return it(e, "no_vm", null, "no_channel");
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
    function et(e) {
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
    function tt(e) {
      return et(e) || (e.kind === "Rejected" && e.statusCode === x);
    }
    function nt(e, t) {
      for (var n of ie.keys()) n.startsWith(e + "|") || ie.delete(n);
      var o = ie.get(t),
        a = o != null && !le.has(o) ? o : r("WAWebPonyfillsCryptoRandomUUID")();
      return (ie.set(t, a), le.add(a), a);
    }
    function rt(e, t) {
      ie.get(e) === t && ie.delete(e);
    }
    function ot(e) {
      return (
        e.kind === "Ok" ||
        et(e) ||
        (e.kind === "Rejected" && (e.statusCode === D || L.has(e.errorCode)))
      );
    }
    function at(e, t, n, r) {
      return t.kind === "Rejected" && t.statusCode === D
        ? { kind: "conflict" }
        : it(e, t.kind.toLowerCase(), n, r);
    }
    function it(e, t, n, r) {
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
    function lt(e, t) {
      return (
        e != null && typeof e == "object" && !Array.isArray(e) && e[t] === !0
      );
    }
    function st(e) {
      return (
        e.kind === "Rejected" &&
        e.statusCode != null &&
        e.statusCode >= T &&
        e.statusCode < N
      );
    }
    function ut(e) {
      if (e.kind === "Rejected" && st(e)) {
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
        return it(
          "person-invite",
          e.kind.toLowerCase(),
          null,
          o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(e),
        );
      var n = dt(e.value, "delivery");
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
    function ct(e) {
      return e.length > 0 && e.length <= S && R.test(e);
    }
    function dt(e, t) {
      if (e == null || typeof e != "object" || Array.isArray(e)) return null;
      var n = e[t];
      return typeof n == "string" ? n : null;
    }
    function mt(e) {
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
      (l.confirmHatchPeerRelationship = Te),
      (l.removeHatchPeerConfirmation = De),
      (l.fetchHatchPeerInbox = Ae),
      (l.ignoreHatchPeerInboxRequest = Oe),
      (l.disconnectHatchPeerConnection = Be),
      (l.removeHatchPeerConnectionRule = qe),
      (l.readHatchPeerImageUrl = Ue),
      (l.createHatchPeerJpegObjectUrl = Ve),
      (l.readHatchPeerConnectIntroImageUrl = He),
      (l.isUnavailableRefusal = et));
  },
  98,
);
