__d(
  "WAWebHatchPeerConnectionsActions",
  [
    "WACryptoSha256",
    "WALogger",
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
      _ = 100,
      f = 10,
      g = 25e3,
      h = 25e3,
      y = 9e4,
      C = "https://muse.ai/peer/accept#",
      b = "restricted",
      v = 4096,
      S = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/,
      R = new Set([
        "invite_create_request_conflict",
        "invite_create_request_terminal",
        "invite_create_request_generation_unsupported",
      ]),
      L = new Set(["already_paired", "connected", "requested"]),
      E = { avatar: 128 * 1024, photo: 32 * 1024 },
      k = 1024 * 1024,
      I = 4,
      T = new Set(["already_ended", "declined", "unknown"]),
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
      q = "disabled",
      U = new Set(["connections_unavailable", "peer_operation_unavailable"]),
      V = { availability: "unavailable", canAccept: !1, canInvite: !1 };
    async function H() {
      return xe("read-status", async function (e) {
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
          : $e(t)
            ? { kind: "ok", value: V }
            : Fe("read-status", t);
      });
    }
    var G = new Map(),
      z = null;
    async function j() {
      var e = await xe("read-connections", function (e) {
        return K(e, null, 0, []);
      });
      return e.kind === "ok" &&
        e.value.some(function (e) {
          return e.museAgentChatEntry != null;
        }) &&
        o("WAWebHatchFrontendGating").isMuseAgentChatEnabled()
        ? {
            kind: "ok",
            value: e.value.filter(function (e) {
              return e.museAgentChatEntry == null;
            }),
          }
        : e;
    }
    async function K(t, n, r, a) {
      var i = await t.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTIONS(_, n),
        { responseShape: "flat-or-envelope" },
      );
      if (i.kind !== "Ok") return Fe("read-connections", i);
      var l = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerConnections(
        i.value,
      );
      if (l == null) return Oe("read-connections", "malformed");
      var s = [].concat(a, l),
        u = o(
          "WAWebHatchPeerConnectionsDecoder",
        ).decodeHatchPeerConnectionsCursor(i.value);
      return u == null
        ? { kind: "ok", value: s }
        : u === n || r + 1 >= f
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
          : K(t, u, r + 1, s);
    }
    async function Q(e) {
      return xe("read-connection", async function (t) {
        var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTION(e);
        if (n == null) return Oe("read-connection", "invalid_id");
        var r = await t.request("GET", n, {
          responseShape: "flat-or-envelope",
        });
        if (r.kind !== "Ok") return Fe("read-connection", r);
        var a = o(
          "WAWebHatchPeerConnectionsDecoder",
        ).decodeHatchPeerConnectionDetail(r.value);
        return a != null
          ? { kind: "ok", value: a }
          : Oe("read-connection", "malformed");
      });
    }
    async function X(e) {
      return xe("read-requests", async function (t) {
        var n = await Ee(t);
        if (n != null && (!e || n.count === n.items.length))
          return { kind: "ok", value: await ue(t, n) };
        var r = await ke(t);
        return r.kind === "ok"
          ? { kind: "ok", value: await ue(t, r.value) }
          : r;
      });
    }
    async function Y() {
      return o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? xe("read-recommendations", async function (e) {
            var t = await e.request(
              "GET",
              o("WAWebHatchVmTransport").JarvisPaths.PEERS_SUGGESTIONS,
              { responseShape: "flat-or-envelope", timeoutMs: h },
            );
            if (
              !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
            )
              return { kind: "ok", value: [] };
            if (t.kind !== "Ok")
              return Pe(t)
                ? { kind: "ok", value: [] }
                : Fe("read-recommendations", t);
            var n = o(
              "WAWebHatchPeerRecommendationsDecoder",
            ).decodeHatchPeerSuggestions(t.value);
            return n != null
              ? { kind: "ok", value: n }
              : Oe("read-recommendations", "malformed");
          })
        : { kind: "ok", value: [] };
    }
    var J = new Map(),
      Z = new Set();
    function ee(e) {
      return ie("", e, function (e) {
        var t,
          n = "" + C + ((t = Ge(e, "fragment")) != null ? t : "");
        return o("WAWebHatchPeerInviteUrl").isHatchPeerInviteUrl(n) ? n : null;
      });
    }
    function te(e, t) {
      return ie(e, t, function (e) {
        var t = Ge(e, "invite_b64"),
          n = o("WAWebHatchJsonReaders").readInteger(e, "expires_at_ms");
        return t != null &&
          Ve(t) &&
          n != null &&
          Number.isSafeInteger(n) &&
          n > 0
          ? { expiresAtMs: n, inviteB64: t }
          : null;
      });
    }
    async function ne(e) {
      if (!o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled())
        return { kind: "failed" };
      var t = String(o("WAWebHatchVmConnection").getHatchVmAccountGeneration()),
        n = t + "|person:" + e,
        r = Ne(t, n);
      try {
        return await xe("person-invite", async function (t) {
          if (
            !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
          )
            return { kind: "failed" };
          var a = await t.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES,
            {
              body: ze({ create_request_id: r, person_id: e }),
              responseShape: "flat-or-envelope",
              timeoutMs: y,
            },
          );
          return (
            (a.kind === "Ok" || qe(a)) && Me(n, r),
            o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
              ? Ue(a)
              : { kind: "failed" }
          );
        });
      } finally {
        Z.delete(r);
      }
    }
    async function re(e, t) {
      J.delete(
        o("WAWebHatchVmConnection").getHatchVmAccountGeneration() +
          "|person:" +
          e,
      );
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITE(t);
      return n == null ||
        !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? { kind: "failed" }
        : xe("cancel-invite", async function (e) {
            if (
              !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
            )
              return { kind: "failed" };
            var t = await e.request("DELETE", n, {
              responseShape: "flat-or-envelope",
              timeoutMs: g,
            });
            return t.kind !== "Ok"
              ? oe(t)
                ? { kind: "ok", value: null }
                : Oe("cancel-invite", t.kind.toLowerCase())
              : Be(t.value, "accepted")
                ? { kind: "ok", value: null }
                : Oe("cancel-invite", "not_applied");
          });
    }
    function oe(e) {
      return (
        e.kind === "Rejected" &&
        (e.statusCode === P || (e.statusCode === x && e.errorCode === B))
      );
    }
    async function ae(e, t) {
      return o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? xe("mailbox-send", async function (n) {
            var r = await n.request(
              "POST",
              o("WAWebHatchVmTransport").JarvisPaths.PEERS_MAILBOX_SEND,
              {
                body: ze({
                  expires_at_ms: t.expiresAtMs,
                  invite_b64: t.inviteB64,
                  offered_preset: b,
                  recipient: We(e),
                }),
                responseShape: "flat-or-envelope",
                timeoutMs: g,
              },
            );
            if (r.kind !== "Ok")
              return $e(r) ? { kind: "failed" } : Fe("mailbox-send", r);
            var a = He(r.value);
            return a != null
              ? { kind: "ok", value: a }
              : Oe("mailbox-send", "not_sent");
          })
        : { kind: "failed" };
    }
    async function ie(e, t, n) {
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
        l = Ne(r, i);
      try {
        return await xe("mint-invite", async function (e) {
          var t = await e.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES,
            {
              body: ze({
                create_request_id: l,
                label: a,
                offered_preset: b,
                recipient_name: a,
              }),
              responseShape: "flat-or-envelope",
              timeoutMs: y,
            },
          );
          if ((we(t) && Me(i, l), t.kind !== "Ok"))
            return $e(t) ? { kind: "failed" } : Fe("mint-invite", t);
          var r = n(t.value);
          return r != null
            ? { kind: "ok", value: r }
            : Oe("mint-invite", "malformed");
        });
      } finally {
        Z.delete(l);
      }
    }
    async function le(e, t) {
      t === void 0 && (t = o("WAWebBoolFunc").returnTrue);
      var n = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        r = function () {
          return Ae(n) && t();
        };
      if (!t()) return { kind: "failed" };
      var a = await xe("accept-read", async function (n) {
        if (!t()) return { kind: "failed" };
        var r = await Promise.all([
            se(n, e),
            e.kind === "opened" ? pe(n) : null,
          ]),
          o = r[0],
          a = o.call,
          i = o.request,
          l = r[1];
        if (a.kind !== "Ok") return Fe("accept-read", a);
        var s = me(a.value, i, l != null ? l : new Set());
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
            return Oe("accept-read", "malformed");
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
      return r()
        ? i === "conflict"
          ? (o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-peer-connections: accept conflict",
                ])),
            ),
            { kind: "conflict" })
          : L.has(i)
            ? { kind: "ok", value: null }
            : Oe("accept", i)
        : { kind: "failed" };
    }
    async function se(e, t) {
      var n;
      if (t.kind === "delivery") return { call: await Ie(e), request: t };
      var r = await Promise.all([Ie(e), Te(e)]),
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
        c = ce({ count: l.length, items: l }, new Set()).items.find(
          function (e) {
            return u != null && e.museId === u;
          },
        );
      return c == null ? { call: i, request: t } : { call: a, request: c };
    }
    async function ue(e, t) {
      var n = t.items.some(function (e) {
          return e.kind === "opened";
        }),
        r = n ? await pe(e) : null;
      return ce(t, r != null ? r : new Set());
    }
    function ce(e, t) {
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
        var i = o.get(de(a));
        (i == null || a.receivedAtMs > i.receivedAtMs) && o.set(de(a), a);
      }
      var l = r.filter(function (e) {
        return o.get(de(e)) === e;
      });
      return {
        count: Math.max(l.length, e.count - (e.items.length - l.length)),
        items: l,
      };
    }
    function de(e) {
      var t;
      return e.kind + ":" + ((t = e.museId) != null ? t : "id:" + e.id);
    }
    function me(e, t, n) {
      var r,
        a =
          t.kind === "delivery"
            ? o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerInbox(e)
            : o(
                "WAWebHatchPeerConnectionsDecoder",
              ).decodeHatchPeerOpenedInvites(e);
      if (a == null) return { kind: "malformed" };
      var i = de(
          (r = a.find(function (e) {
            return e.id === t.id;
          })) != null
            ? r
            : t,
        ),
        l = ce({ count: a.length, items: a }, n).items.find(function (e) {
          return de(e) === i;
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
    async function pe(e) {
      var t = await _e(
          e,
          "read-contacts",
          o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerKnownMuseIds,
        ),
        n = t.items;
      return new Set(n);
    }
    async function _e(e, t, n, r, a, i) {
      (r === void 0 && (r = null),
        a === void 0 && (a = 0),
        i === void 0 && (i = []));
      var l = await e.peerContacts(_, r);
      if (l.kind !== "Ok") return (Fe(t, l), { complete: !1, items: i });
      var s = n(l.value);
      if (s == null) return (Oe(t, "malformed"), { complete: !1, items: i });
      var c = [].concat(i, s),
        d = o("WAWebHatchPeerInvite").readHatchPeerContactsCursor(l.value);
      return d == null
        ? { complete: !0, items: c }
        : d === r || a + 1 >= f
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
                d === r ? "cursor_repeat" : "page_cap",
                c.length,
              )
              .sendLogs("hatch-peer-connections-truncated"),
            { complete: !1, items: c })
          : _e(e, t, n, d, a + 1, c);
    }
    function fe() {
      var e = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        t = Date.now(),
        n = z;
      if (
        n != null &&
        n.generation === e &&
        (n.fetched != null || t - n.atMs < A)
      ) {
        var r;
        return (r = n.fetched) != null ? r : Promise.resolve(!1);
      }
      var a = { atMs: t, fetched: null, generation: e },
        i = ge().finally(function () {
          a.fetched = null;
        });
      return ((a.fetched = i), (z = a), i);
    }
    async function ge() {
      var e = await xe("fetch-inbox", async function (e) {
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
            : Fe("fetch-inbox", t);
      });
      return e.kind === "ok";
    }
    async function he(e) {
      return De(
        "ignore",
        function (t) {
          return t.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INBOX_DECLINE,
            {
              body: ze({ delivery_id: e }),
              responseShape: "flat-or-envelope",
              timeoutMs: g,
            },
          );
        },
        function (e) {
          return T.has(Ge(e, "status"));
        },
      );
    }
    async function ye(e) {
      var t = o(
        "WAWebHatchVmTransport",
      ).JarvisPaths.PEERS_CONNECTION_DISCONNECT(e);
      return t == null
        ? Oe("disconnect", "invalid_id")
        : De(
            "disconnect",
            function (e) {
              return e.request("POST", t, {
                body: ze({}),
                responseShape: "flat-or-envelope",
                timeoutMs: g,
              });
            },
            function (e) {
              return Be(e, "disconnected");
            },
          );
    }
    async function Ce(e, t) {
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTION_RULE(
        e,
        t,
      );
      return n == null
        ? Oe("remove-rule", "invalid_id")
        : xe("remove-rule", async function (e) {
            var t = await e.request("DELETE", n, {
              responseShape: "flat-or-envelope",
              timeoutMs: g,
            });
            return t.kind === "Rejected" && t.errorCode === W
              ? { kind: "ok", value: null }
              : t.kind !== "Ok"
                ? Fe("remove-rule", t)
                : Be(t.value, "accepted")
                  ? { kind: "ok", value: null }
                  : Oe("remove-rule", "not_applied");
          });
    }
    async function be(e) {
      var t = await xe("read-image", async function (t) {
        var n = await t.peerImage(e.museId, e.kind, e.sha256);
        return n.kind !== "Ok"
          ? Fe("read-image", n)
          : Le("read-image", n.value, {
              maxBytes: E[e.kind],
              sha256: e.sha256,
            });
      });
      return t.kind === "ok"
        ? URL.createObjectURL(new Blob([t.value], { type: "image/jpeg" }))
        : null;
    }
    async function ve() {
      var e = await xe("read-connect-intro", Se);
      return e.kind === "ok" ? URL.createObjectURL(e.value) : null;
    }
    async function Se(e) {
      var t = await e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_STATUS,
        { responseShape: "flat-or-envelope" },
      );
      if (t.kind !== "Ok")
        return Oe("read-connect-intro", t.kind.toLowerCase());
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
          : Fe("read-connect-intro", n);
      var r = o(
        "WAWebHatchPeerConnectionsDecoder",
      ).decodeHatchPeerConnectIntroImage(n.value);
      if (r == null) return { kind: "gone" };
      var a = G.get(r.sha256);
      return a != null ? { kind: "ok", value: a } : Re(e, r);
    }
    async function Re(e, t) {
      if (t.byteLength > k) return Oe("read-connect-intro-image", "size");
      var n = await e.peerConnectIntroImage(t.sha256);
      if (n.kind !== "Ok") return Fe("read-connect-intro-image", n);
      var r = await Le("read-connect-intro-image", n.value, {
        byteLength: t.byteLength,
        maxBytes: k,
        sha256: t.sha256,
      });
      if (r.kind !== "ok") return { kind: "failed" };
      var o = new Blob([r.value], { type: "image/jpeg" });
      return (
        G.size >= I && G.clear(),
        G.set(t.sha256, o),
        { kind: "ok", value: o }
      );
    }
    async function Le(e, t, n) {
      if (
        t.byteLength === 0 ||
        t.byteLength > n.maxBytes ||
        (n.byteLength != null && t.byteLength !== n.byteLength)
      )
        return Oe(e, "size");
      var r;
      try {
        r = await o("WACryptoSha256").sha256(t);
      } catch (t) {
        return Oe(e, "digest_unavailable");
      }
      return o("WAWebHatchAttestationBytes").bytesToHex(new Uint8Array(r)) ===
        n.sha256
        ? { kind: "ok", value: t }
        : Oe(e, "digest_mismatch");
    }
    async function Ee(e) {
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
    async function ke(e) {
      var t = await Promise.all([Ie(e), Te(e)]),
        n = t[0],
        r = t[1];
      if (n.kind !== "Ok") return Fe("read-inbox", n);
      var a = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerInbox(
        n.value,
      );
      if (a == null) return Oe("read-inbox", "malformed");
      var i = [];
      if (r.kind === "Ok")
        i = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerOpenedInvites(
          r.value,
        );
      else if (!$e(r)) return Fe("read-opened", r);
      if (i == null) return Oe("read-opened", "malformed");
      var l = [].concat(a, i).sort(function (e, t) {
        return t.receivedAtMs - e.receivedAtMs;
      });
      return { kind: "ok", value: { count: l.length, items: l } };
    }
    function Ie(e) {
      return e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_INBOX,
        { responseShape: "flat-or-envelope" },
      );
    }
    function Te(e) {
      return e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES_OPENED,
        { responseShape: "flat-or-envelope" },
      );
    }
    async function De(e, t, n) {
      return (
        n === void 0 && (n = o("WAWebBoolFunc").returnTrue),
        xe(e, async function (r) {
          var o = await t(r);
          return o.kind !== "Ok"
            ? Fe(e, o)
            : n(o.value)
              ? { kind: "ok", value: null }
              : Oe(e, "not_applied");
        })
      );
    }
    async function xe(e, t) {
      if (!o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled())
        return { kind: "failed" };
      var n = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        r = await o("WAWebHatchVmConnection").connectHatchVmApiWithResult(
          new AbortController().signal,
        );
      if (!Ae(n)) return { kind: "failed" };
      if (r.kind !== "ready") return Oe(e, "no_vm");
      var a = await t(r.api);
      return Ae(n) ? a : { kind: "failed" };
    }
    function $e(e) {
      return (
        e.kind === "Rejected" &&
        (e.statusCode === P ||
          e.errorCode === q ||
          (e.statusCode === w && U.has(e.errorCode)))
      );
    }
    function Pe(e) {
      return $e(e) || (e.kind === "Rejected" && e.statusCode === $);
    }
    function Ne(e, t) {
      for (var n of J.keys()) n.startsWith(e + "|") || J.delete(n);
      var o = J.get(t),
        a = o != null && !Z.has(o) ? o : r("WAWebPonyfillsCryptoRandomUUID")();
      return (J.set(t, a), Z.add(a), a);
    }
    function Me(e, t) {
      J.get(e) === t && J.delete(e);
    }
    function we(e) {
      return (
        e.kind === "Ok" ||
        $e(e) ||
        (e.kind === "Rejected" && (e.statusCode === x || R.has(e.errorCode)))
      );
    }
    function Ae(e) {
      return (
        o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled() &&
        e === o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
      );
    }
    function Fe(e, t) {
      return t.kind === "Rejected" && t.statusCode === x
        ? { kind: "conflict" }
        : Oe(e, t.kind.toLowerCase());
    }
    function Oe(e, t) {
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
    function Be(e, t) {
      return (
        e != null && typeof e == "object" && !Array.isArray(e) && e[t] === !0
      );
    }
    function We(e) {
      return { app_target: "WHATSAPP", recipient_id: e.lid.user };
    }
    function qe(e) {
      return (
        e.kind === "Rejected" &&
        e.statusCode != null &&
        e.statusCode >= D &&
        e.statusCode < M
      );
    }
    function Ue(e) {
      if (e.kind === "Rejected" && qe(e)) {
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
      if (e.kind !== "Ok") return Oe("person-invite", e.kind.toLowerCase());
      var n = Ge(e.value, "delivery");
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
    function Ve(e) {
      return e.length > 0 && e.length <= v && S.test(e);
    }
    function He(e) {
      return (function (t) {
        return t === "sent"
          ? Ge(e, "delivery_id") != null
            ? "sent"
            : null
          : t === "not_reachable"
            ? "not_reachable"
            : null;
      })(Ge(e, "status"));
    }
    function Ge(e, t) {
      if (e == null || typeof e != "object" || Array.isArray(e)) return null;
      var n = e[t];
      return typeof n == "string" ? n : null;
    }
    function ze(e) {
      return new TextEncoder().encode(JSON.stringify(e));
    }
    ((l.readHatchPeerStatus = H),
      (l.readHatchPeerConnections = j),
      (l.readHatchPeerConnection = Q),
      (l.readHatchPeerRequests = X),
      (l.readHatchPeerRecommendations = Y),
      (l.mintHatchPeerInviteLink = ee),
      (l.mintHatchPeerMailboxInvite = te),
      (l.requestHatchPeerPersonConnection = ne),
      (l.cancelHatchPeerPersonRequest = re),
      (l.sendHatchPeerMailboxInvite = ae),
      (l.acceptHatchPeerRequest = le),
      (l.fetchHatchPeerInbox = fe),
      (l.ignoreHatchPeerInboxRequest = he),
      (l.disconnectHatchPeerConnection = ye),
      (l.removeHatchPeerConnectionRule = Ce),
      (l.readHatchPeerImageUrl = be),
      (l.readHatchPeerConnectIntroImageUrl = ve));
  },
  98,
);
