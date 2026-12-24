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
      T = new Set(["declined", "unknown"]),
      D = 400,
      x = 409,
      $ = 403,
      P = 404,
      N = 502,
      M = 500,
      w = 503,
      A = 3e4,
      F = 4e4,
      O = new Set([$, P, N, w]),
      B = "invite_already_claimed",
      W = "peer_rule_not_found",
      q = "peer_relationship_not_found",
      U = "peer_relationship_expired",
      V = "not_found",
      H = 75e3,
      G = 6,
      z = 500,
      j = 4e3,
      K = new Set(["sas_ceremony_unavailable", "sas_confirm_request_conflict"]),
      Q = "disabled",
      X = {
        availability: "unavailable",
        canAccept: !1,
        canConfirm: !1,
        canInvite: !1,
      };
    async function Y(e) {
      return (
        e === void 0 &&
          (e = function () {
            return !0;
          }),
        tt("read-status", async function (t) {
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
            : nt(n)
              ? { kind: "ok", value: X }
              : lt("read-status", n);
        })
      );
    }
    var J = new Map(),
      Z = null;
    async function ee(e) {
      e === void 0 &&
        (e = function () {
          return !0;
        });
      var t = await tt("read-connections", function (t) {
        return te(t, e, null, 0, []);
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
    async function te(t, n, r, a, i) {
      if (!n()) return { kind: "failed" };
      var l = await t.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTIONS(f, r),
        { responseShape: "flat-or-envelope" },
      );
      if (l.kind !== "Ok") return lt("read-connections", l);
      var s = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerConnections(
        l.value,
      );
      if (s == null) return st("read-connections", "malformed");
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
          : te(t, n, c, a + 1, u);
    }
    async function ne(e) {
      return tt("read-connection", async function (t) {
        var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTION(e);
        if (n == null) return st("read-connection", "invalid_id");
        var r = await t.request("GET", n, {
          responseShape: "flat-or-envelope",
        });
        if (r.kind !== "Ok") return lt("read-connection", r);
        var a = o(
          "WAWebHatchPeerConnectionsDecoder",
        ).decodeHatchPeerConnectionDetail(r.value);
        return a != null
          ? { kind: "ok", value: a }
          : st("read-connection", "malformed");
      });
    }
    async function re(e, t) {
      t === void 0 &&
        (t = function () {
          return !0;
        });
      var n = await tt("read-pending", async function (n) {
        var r = await Promise.all([
            Ie(n, "read-pending-contacts", ae, null, t),
            e ? oe(n, t) : null,
          ]),
          a = r[0],
          i = r[1],
          l = new Set(
            a.items.flatMap(function (e) {
              return e.knownMuseIds;
            }),
          ),
          s = o(
            "WAWebHatchPeerInviteLocalState",
          ).getHatchPeerInviteRequestedMuseIds(),
          u = a.failed
            ? { kind: "failed" }
            : {
                kind: "ok",
                value: a.items
                  .flatMap(function (e) {
                    return e.confirmations;
                  })
                  .map(function (e) {
                    return s.has(e.museId)
                      ? babelHelpers.extends({}, e, {
                          hasAcceptedInvitation: !0,
                        })
                      : e;
                  }),
              };
        return i == null
          ? {
              kind: "ok",
              value: { confirmations: u, requests: { kind: "ok", value: _ } },
            }
          : {
              kind: "ok",
              value: {
                confirmations: u,
                requests:
                  i.kind === "ok" ? { kind: "ok", value: Re(i.value, l) } : i,
              },
            };
      });
      return n.kind === "ok"
        ? n.value
        : { confirmations: { kind: "failed" }, requests: { kind: "failed" } };
    }
    async function oe(e, t) {
      if (!t()) return { kind: "failed" };
      var n = await Xe(e);
      return n != null && n.count === n.items.length
        ? { kind: "ok", value: n }
        : t()
          ? Ye(e)
          : { kind: "failed" };
    }
    function ae(e) {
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
    async function ie() {
      return o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? tt("read-recommendations", async function (e) {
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
              return rt(t)
                ? { kind: "ok", value: [] }
                : lt("read-recommendations", t);
            var n = o(
              "WAWebHatchPeerRecommendationsDecoder",
            ).decodeHatchPeerSuggestions(t.value);
            return n != null
              ? { kind: "ok", value: n }
              : st("read-recommendations", "malformed");
          })
        : { kind: "ok", value: [] };
    }
    var le = new Map(),
      se = new Set();
    function ue(e) {
      return ye("", e, function (e) {
        var t,
          n = "" + b + ((t = pt(e, "fragment")) != null ? t : "");
        return o("WAWebHatchPeerInviteUrl").isHatchPeerInviteUrl(n) ? n : null;
      });
    }
    async function ce(e) {
      if (!o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled())
        return { kind: "failed" };
      var t = String(o("WAWebHatchVmConnection").getHatchVmAccountGeneration()),
        n = t + "|person:" + e,
        r = ot(t, n);
      try {
        return await tt("person-invite", async function (t) {
          if (
            !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
          )
            return { kind: "failed" };
          var a = await t.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES,
            {
              body: _t({ create_request_id: r, person_id: e }),
              responseShape: "flat-or-envelope",
              timeoutMs: C,
            },
          );
          return (
            (a.kind === "Ok" || ct(a)) && at(n, r),
            o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
              ? dt(a)
              : { kind: "failed" }
          );
        });
      } finally {
        se.delete(r);
      }
    }
    async function de(e, t) {
      return (
        le.delete(
          o("WAWebHatchVmConnection").getHatchVmAccountGeneration() +
            "|person:" +
            e,
        ),
        pe("cancel-invite", t)
      );
    }
    function me(e) {
      return pe("cancel-contact-request", e);
    }
    async function pe(e, t) {
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITE(t);
      return n == null ||
        !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? { kind: "failed" }
        : tt(e, async function (t) {
            if (
              !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
            )
              return { kind: "failed" };
            var r = await t.request("DELETE", n, {
              responseShape: "flat-or-envelope",
              timeoutMs: h,
            });
            return r.kind !== "Ok"
              ? _e(r)
                ? { kind: "ok", value: null }
                : st(e, r.kind.toLowerCase())
              : ut(r.value, "accepted")
                ? { kind: "ok", value: null }
                : st(e, "not_applied");
          });
    }
    function _e(e) {
      return (
        e.kind === "Rejected" &&
        (e.statusCode === P || (e.statusCode === x && e.errorCode === B))
      );
    }
    function fe(e, t, n) {
      var r = ge(t);
      return ye(
        e,
        r,
        function (e) {
          var t = he(e),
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
    function ge(e) {
      return (
        "" +
        o("WAWebHatchPeerContactRequestActions")
          .HATCH_PEER_CONTACT_RECIPIENT_PREFIX +
        e.user
      );
    }
    function he(e) {
      var t = pt(e, "invite_b64"),
        n = o("WAWebHatchJsonReaders").readInteger(e, "expires_at_ms");
      return t != null && mt(t) && n != null && Number.isSafeInteger(n) && n > 0
        ? { expiresAtMs: n, inviteB64: t }
        : null;
    }
    async function ye(e, t, n, r) {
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
        s = ot(a, l);
      try {
        return await tt("mint-invite", async function (e) {
          var t = await e.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES,
            {
              body: _t(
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
          if ((it(t) && at(l, s), t.kind !== "Ok"))
            return nt(t)
              ? { failureClass: "rejected", kind: "failed" }
              : lt(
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
            : st("mint-invite", "malformed", null, "malformed");
        });
      } finally {
        se.delete(s);
      }
    }
    async function Ce(e, t) {
      t === void 0 && (t = o("WAWebBoolFunc").returnTrue);
      var n = o("WAWebHatchVmRun").createHatchVmCurrentCheck(
          o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled,
        ),
        r = function () {
          return n() && t();
        };
      if (!t()) return { kind: "failed" };
      var a = await tt("accept-read", async function (n) {
        if (!t()) return { kind: "failed" };
        var a = await Promise.all([
            Se(n, e),
            e.kind === "opened" ? ke(n) : null,
          ]),
          i = a[0],
          l = i.call,
          s = i.request,
          u = a[1];
        if (l.kind !== "Ok")
          return lt(
            "accept-read",
            l,
            o("WAWebHatchPeerInvite").readHatchPeerFailureReason(l),
            o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(l),
          );
        var c = Ee(l.value, s, u != null ? u : new Set());
        return (
          await be(n, c, e, r),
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
              return st("accept-read", "malformed", null, "malformed");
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
          ve(c, s, l))
        : { kind: "failed" };
    }
    async function be(e, t, n, r) {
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
        var s = await Ie(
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
    function ve(e, t, n) {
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
          return (st("accept", i), { kind: "refused", outcome: i });
          break e;
        }
        if (r === "failed") return st("accept", e, t, n);
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            r,
        );
      }
    }
    async function Se(e, t) {
      var n;
      if (t.kind === "delivery") return { call: await Je(e), request: t };
      var r = await Promise.all([Je(e), Ze(e)]),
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
        c = Re({ count: l.length, items: l }, new Set()).items.find(
          function (e) {
            return u != null && e.museId === u;
          },
        );
      return c == null ? { call: i, request: t } : { call: a, request: c };
    }
    function Re(e, t) {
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
        var i = o.get(Le(a));
        (i == null || a.receivedAtMs > i.receivedAtMs) && o.set(Le(a), a);
      }
      var l = r.filter(function (e) {
        return o.get(Le(e)) === e;
      });
      return {
        count: Math.max(l.length, e.count - (e.items.length - l.length)),
        items: l,
      };
    }
    function Le(e) {
      var t;
      return e.kind + ":" + ((t = e.museId) != null ? t : "id:" + e.id);
    }
    function Ee(e, t, n) {
      var r,
        a =
          t.kind === "delivery"
            ? o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerInbox(e)
            : o(
                "WAWebHatchPeerConnectionsDecoder",
              ).decodeHatchPeerOpenedInvites(e);
      if (a == null) return { kind: "malformed" };
      var i = Le(
          (r = a.find(function (e) {
            return e.id === t.id;
          })) != null
            ? r
            : t,
        ),
        l = Re({ count: a.length, items: a }, n).items.find(function (e) {
          return Le(e) === i;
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
    async function ke(e) {
      var t = await Ie(
          e,
          "read-contacts",
          o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerKnownMuseIds,
        ),
        n = t.items;
      return new Set(n);
    }
    async function Ie(e, t, n, r, a, i, l, s) {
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
          lt(t, c),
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
          st(t, "malformed"),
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
          : Ie(e, t, n, r, a, p, l + 1, m);
    }
    var Te = new Map();
    async function De(e, t) {
      t === void 0 &&
        (t = o("WAWebHatchVmConnection").getHatchVmAccountGeneration());
      var n = e.relationship.generationId,
        r = o("WAWebHatchVmTransport").JarvisPaths.PEERS_REQUEST_SAS(n),
        a = o("WAWebHatchVmTransport").JarvisPaths.PEERS_REQUEST_SAS_CONFIRM(n);
      if (r == null || a == null) return st("confirm", "invalid_id");
      if (t !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration())
        return { failureClass: "cancelled", kind: "failed" };
      var i = o("WAWebHatchVmRun").createHatchVmCurrentCheck(
          o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled,
        ),
        l = await tt("confirm", async function (o) {
          var l = await $e(o, r, i, 0);
          if (l.kind !== "ok" || l.value.kind === "not_ready")
            return l.kind === "ok" ? { kind: "ok", value: "not_ready" } : l;
          if (l.value.kind === "open") {
            var s = l.value.ceremonyId;
            if (!i()) return { kind: "failed" };
            var u = await Pe(o, a, t + "|" + n + "|" + s, n, s);
            if (u.kind !== "ok" || u.value === "not_ready") return u;
          }
          return Ne(o, e, i);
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
    async function xe(e, t) {
      t === void 0 &&
        (t = o("WAWebHatchVmConnection").getHatchVmAccountGeneration());
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONTACT_REMOVE(
        e.museId,
        e.relationship,
      );
      return n == null
        ? st("remove", "invalid_id")
        : t !== o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
          ? { failureClass: "cancelled", kind: "failed" }
          : tt("remove", async function (e) {
              var t = await e.request("DELETE", n, {
                responseShape: "flat-or-envelope",
                timeoutMs: h,
              });
              return t.kind !== "Ok"
                ? Ae("remove", t)
                : ut(t.value, "accepted")
                  ? { kind: "ok", value: null }
                  : st("remove", "not_applied");
            });
    }
    async function $e(e, t, n, r) {
      if (!n()) return { kind: "failed" };
      var a = await e.request("GET", t, { responseShape: "flat-or-envelope" });
      if (a.kind === "Ok") {
        var i = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerCeremonyId(
          a.value,
        );
        return i != null
          ? { kind: "ok", value: { ceremonyId: i, kind: "open" } }
          : st("confirm-read-code", "malformed", null, "malformed");
      }
      return Me(a)
        ? { kind: "ok", value: { kind: "confirmed" } }
        : we(a)
          ? r >= G
            ? { kind: "ok", value: { kind: "not_ready" } }
            : (await o("WAPromiseDelays").delayMs(
                Math.min(z * Math.pow(2, r), j),
              ),
              $e(e, t, n, r + 1))
          : Ae("confirm-read-code", a);
    }
    async function Pe(e, t, n, o, a) {
      var i,
        l = (i = Te.get(n)) != null ? i : r("WAWebPonyfillsCryptoRandomUUID")();
      Te.set(n, l);
      var s = await e.request("POST", t, {
        body: _t({ ceremony_id: a, confirm_request_id: l }),
        responseShape: "flat-or-envelope",
        timeoutMs: H,
      });
      return (
        (s.kind === "Ok" || Me(s)) && Te.delete(n),
        s.kind !== "Ok"
          ? Me(s)
            ? { kind: "ok", value: "confirmed" }
            : we(s)
              ? { kind: "ok", value: "not_ready" }
              : Ae("confirm", s)
          : pt(s.value, "relationship_generation_id") === o &&
              pt(s.value, "ceremony_id") === a
            ? { kind: "ok", value: "confirmed" }
            : st("confirm", "not_applied")
      );
    }
    async function Ne(e, t, n) {
      var r = t.museId,
        a = await Ie(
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
    function Me(e) {
      return e.kind === "Rejected" && K.has(e.errorCode);
    }
    function we(e) {
      return (
        e.kind === "Rejected" &&
        o("WAWebHatchPeerInvite").HATCH_PEER_NOT_READY_ERRORS.has(e.errorCode)
      );
    }
    function Ae(e, t) {
      return t.kind === "Rejected" &&
        (t.errorCode === q ||
          t.statusCode === P ||
          (t.statusCode === x && t.errorCode === U))
        ? { kind: "gone" }
        : lt(
            e,
            t,
            o("WAWebHatchPeerInvite").readHatchPeerFailureReason(t),
            o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(t),
          );
    }
    function Fe(e) {
      var t = o("WAWebHatchVmConnection").getHatchVmAccountGeneration();
      if (e != null && e !== t) return Promise.resolve(!1);
      var n = Date.now(),
        r = Z;
      if (
        r != null &&
        r.generation === t &&
        (r.fetched != null || n - r.atMs < A)
      ) {
        var a;
        return (a = r.fetched) != null ? a : Promise.resolve(!1);
      }
      var i = { atMs: n, fetched: null, generation: t },
        l = Oe().finally(function () {
          i.fetched = null;
        });
      return ((i.fetched = l), (Z = i), l);
    }
    async function Oe() {
      var e = await tt("fetch-inbox", async function (e) {
        var t = await e.request(
          "POST",
          o("WAWebHatchVmTransport").JarvisPaths.PEERS_INBOX_FETCH,
          { responseShape: "flat-or-envelope", timeoutMs: F },
        );
        return t.kind === "Ok"
          ? { kind: "ok", value: null }
          : t.kind === "Rejected" && O.has(t.statusCode)
            ? (o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-peer-connections: fetch-inbox unavailable status=",
                    "",
                  ])),
                String(t.statusCode),
              ),
              { kind: "failed" })
            : lt("fetch-inbox", t);
      });
      return e.kind === "ok";
    }
    async function Be(e) {
      return et(
        "ignore",
        function (t) {
          return t.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INBOX_DECLINE,
            {
              body: _t({ delivery_id: e }),
              responseShape: "flat-or-envelope",
              timeoutMs: h,
            },
          );
        },
        function (e) {
          return I.has(pt(e, "status"));
        },
      );
    }
    async function We(e) {
      var t = o(
        "WAWebHatchVmTransport",
      ).JarvisPaths.PEERS_INVITES_OPENED_DECLINE(e);
      return t == null
        ? st("decline-opened", "malformed")
        : et(
            "decline-opened",
            function (e) {
              return e.request("POST", t, {
                body: _t({}),
                responseShape: "flat-or-envelope",
                timeoutMs: h,
              });
            },
            function (e) {
              return T.has(pt(e, "status"));
            },
          );
    }
    async function qe(e) {
      var t = o(
        "WAWebHatchVmTransport",
      ).JarvisPaths.PEERS_CONNECTION_DISCONNECT(e);
      return t == null
        ? st("disconnect", "invalid_id")
        : tt("disconnect", async function (e) {
            var n = await e.request("POST", t, {
              body: _t({}),
              responseShape: "flat-or-envelope",
              timeoutMs: h,
            });
            return Ue(n)
              ? { kind: "gone" }
              : n.kind !== "Ok"
                ? lt(
                    "disconnect",
                    n,
                    null,
                    o(
                      "WAWebHatchConnectionsLogging",
                    ).hatchConnectionFailureClass(n),
                  )
                : ut(n.value, "disconnected")
                  ? { kind: "ok", value: null }
                  : st("disconnect", "not_applied");
          });
    }
    function Ue(e) {
      return (
        e.kind === "Rejected" &&
        (e.errorCode === q ||
          (e.statusCode === x && e.errorCode === U) ||
          (e.statusCode === P && (e.errorCode == null || e.errorCode === V)))
      );
    }
    async function Ve(e, t) {
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTION_RULE(
        e,
        t,
      );
      return n == null
        ? st("remove-rule", "invalid_id")
        : tt("remove-rule", async function (e) {
            var t = await e.request("DELETE", n, {
              responseShape: "flat-or-envelope",
              timeoutMs: h,
            });
            return t.kind === "Rejected" && t.errorCode === W
              ? { kind: "gone" }
              : t.kind !== "Ok"
                ? lt(
                    "remove-rule",
                    t,
                    null,
                    o(
                      "WAWebHatchConnectionsLogging",
                    ).hatchConnectionFailureClass(t),
                  )
                : ut(t.value, "accepted")
                  ? { kind: "ok", value: null }
                  : st("remove-rule", "not_applied");
          });
    }
    async function He(e, t) {
      t === void 0 && (t = o("WAWebBoolFunc").returnTrue);
      var n = await tt("read-image", async function (n) {
        if (!t()) return { kind: "failed" };
        var r = await n.peerImage(e.museId, e.kind, e.sha256);
        return r.kind !== "Ok"
          ? lt("read-image", r)
          : Qe("read-image", r.value, { sha256: e.sha256 });
      });
      return n.kind === "ok" ? Ge(n.value) : null;
    }
    function Ge(e) {
      return URL.createObjectURL(new Blob([e], { type: "image/jpeg" }));
    }
    async function ze() {
      var e = await tt("read-connect-intro", je);
      return e.kind === "ok" ? URL.createObjectURL(e.value) : null;
    }
    async function je(e) {
      var t = await e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_STATUS,
        { responseShape: "flat-or-envelope" },
      );
      if (t.kind !== "Ok")
        return st("read-connect-intro", t.kind.toLowerCase());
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
        return n.kind === "Rejected" && n.statusCode === w
          ? { kind: "gone" }
          : lt("read-connect-intro", n);
      var r = o(
        "WAWebHatchPeerConnectionsDecoder",
      ).decodeHatchPeerConnectIntroImage(n.value);
      if (r == null) return { kind: "gone" };
      var a = J.get(r.sha256);
      return a != null ? { kind: "ok", value: a } : Ke(e, r);
    }
    async function Ke(e, t) {
      if (t.byteLength > E) return st("read-connect-intro-image", "size");
      var n = await e.peerConnectIntroImage(t.sha256);
      if (n.kind !== "Ok") return lt("read-connect-intro-image", n);
      var r = await Qe("read-connect-intro-image", n.value, {
        byteLength: t.byteLength,
        sha256: t.sha256,
      });
      if (r.kind !== "ok") return { kind: "failed" };
      var o = new Blob([r.value], { type: "image/jpeg" });
      return (
        J.size >= k && J.clear(),
        J.set(t.sha256, o),
        { kind: "ok", value: o }
      );
    }
    async function Qe(e, t, n) {
      if (
        t.byteLength === 0 ||
        (n.byteLength != null && t.byteLength !== n.byteLength)
      )
        return st(e, "size");
      var r;
      try {
        r = await o("WACryptoSha256").sha256(t);
      } catch (t) {
        return st(e, "digest_unavailable");
      }
      return o("WAWebHatchAttestationBytes").bytesToHex(new Uint8Array(r)) ===
        n.sha256
        ? { kind: "ok", value: t }
        : st(e, "digest_mismatch");
    }
    async function Xe(e) {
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
    async function Ye(e) {
      var t = await Promise.all([Je(e), Ze(e)]),
        n = t[0],
        r = t[1];
      if (n.kind !== "Ok") return lt("read-inbox", n);
      var a = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerInbox(
        n.value,
      );
      if (a == null) return st("read-inbox", "malformed");
      var i = [];
      if (r.kind === "Ok")
        i = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerOpenedInvites(
          r.value,
        );
      else if (!nt(r)) return lt("read-opened", r);
      if (i == null) return st("read-opened", "malformed");
      var l = [].concat(a, i).sort(function (e, t) {
        return t.receivedAtMs - e.receivedAtMs;
      });
      return { kind: "ok", value: { count: l.length, items: l } };
    }
    function Je(e) {
      return e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_INBOX,
        { responseShape: "flat-or-envelope" },
      );
    }
    function Ze(e) {
      return e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES_OPENED,
        { responseShape: "flat-or-envelope" },
      );
    }
    async function et(e, t, n) {
      return (
        n === void 0 && (n = o("WAWebBoolFunc").returnTrue),
        tt(e, async function (r) {
          var a = await t(r);
          return a.kind !== "Ok"
            ? lt(
                e,
                a,
                null,
                o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(
                  a,
                ),
              )
            : n(a.value)
              ? { kind: "ok", value: null }
              : st(e, "not_applied");
        })
      );
    }
    async function tt(e, t) {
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
          return st(e, "no_vm", null, "no_channel");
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
    function nt(e) {
      return (
        e.kind === "Rejected" &&
        (e.statusCode === P ||
          e.errorCode === Q ||
          (e.statusCode === w &&
            o("WAWebHatchPeerInvite").HATCH_PEER_UNAVAILABLE_503_ERRORS.has(
              e.errorCode,
            )))
      );
    }
    function rt(e) {
      return nt(e) || (e.kind === "Rejected" && e.statusCode === $);
    }
    function ot(e, t) {
      for (var n of le.keys()) n.startsWith(e + "|") || le.delete(n);
      var o = le.get(t),
        a = o != null && !se.has(o) ? o : r("WAWebPonyfillsCryptoRandomUUID")();
      return (le.set(t, a), se.add(a), a);
    }
    function at(e, t) {
      le.get(e) === t && le.delete(e);
    }
    function it(e) {
      return (
        e.kind === "Ok" ||
        nt(e) ||
        (e.kind === "Rejected" && (e.statusCode === x || L.has(e.errorCode)))
      );
    }
    function lt(e, t, n, r) {
      return t.kind === "Rejected" && t.statusCode === x
        ? { kind: "conflict" }
        : st(e, t.kind.toLowerCase(), n, r);
    }
    function st(e, t, n, r) {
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
    function ut(e, t) {
      return (
        e != null && typeof e == "object" && !Array.isArray(e) && e[t] === !0
      );
    }
    function ct(e) {
      return (
        e.kind === "Rejected" &&
        e.statusCode != null &&
        e.statusCode >= D &&
        e.statusCode < M
      );
    }
    function dt(e) {
      if (e.kind === "Rejected" && ct(e)) {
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
        return st(
          "person-invite",
          e.kind.toLowerCase(),
          null,
          o("WAWebHatchConnectionsLogging").hatchConnectionFailureClass(e),
        );
      var n = pt(e.value, "delivery");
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
    function mt(e) {
      return e.length > 0 && e.length <= S && R.test(e);
    }
    function pt(e, t) {
      if (e == null || typeof e != "object" || Array.isArray(e)) return null;
      var n = e[t];
      return typeof n == "string" ? n : null;
    }
    function _t(e) {
      return new TextEncoder().encode(JSON.stringify(e));
    }
    ((l.readHatchPeerStatus = Y),
      (l.readHatchPeerConnections = ee),
      (l.readHatchPeerConnection = ne),
      (l.readHatchPeerPending = re),
      (l.readHatchPeerRecommendations = ie),
      (l.mintHatchPeerInviteLink = ue),
      (l.requestHatchPeerPersonConnection = ce),
      (l.cancelHatchPeerPersonRequest = de),
      (l.cancelHatchPeerContactRequest = me),
      (l.mintHatchPeerContactRequest = fe),
      (l.acceptHatchPeerRequest = Ce),
      (l.confirmHatchPeerRelationship = De),
      (l.removeHatchPeerConfirmation = xe),
      (l.fetchHatchPeerInbox = Fe),
      (l.ignoreHatchPeerInboxRequest = Be),
      (l.declineHatchPeerOpenedInvite = We),
      (l.disconnectHatchPeerConnection = qe),
      (l.removeHatchPeerConnectionRule = Ve),
      (l.readHatchPeerImageUrl = He),
      (l.createHatchPeerJpegObjectUrl = Ge),
      (l.readHatchPeerConnectIntroImageUrl = ze),
      (l.isUnavailableRefusal = nt));
  },
  98,
);
