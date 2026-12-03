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
      m = 100,
      p = 10,
      _ = 25e3,
      f = 25e3,
      g = 9e4,
      h = "https://muse.ai/peer/accept#",
      y = "restricted",
      C = 4096,
      b = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/,
      v = new Set([
        "invite_create_request_conflict",
        "invite_create_request_terminal",
        "invite_create_request_generation_unsupported",
      ]),
      S = new Set(["already_paired", "connected", "requested"]),
      R = { avatar: 128 * 1024, photo: 32 * 1024 },
      L = 1024 * 1024,
      E = 4,
      k = new Set(["already_ended", "declined", "unknown"]),
      I = 400,
      T = 409,
      D = 403,
      x = 404,
      $ = 502,
      P = 500,
      N = 503,
      M = 3e4,
      w = 4e4,
      A = new Set([D, x, $, N]),
      F = "invite_already_claimed",
      O = "peer_rule_not_found",
      B = "disabled",
      W = new Set(["connections_unavailable", "peer_operation_unavailable"]),
      q = { availability: "unavailable", canAccept: !1, canInvite: !1 };
    async function U() {
      return ve("read-status", async function (e) {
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
          : Se(t)
            ? { kind: "ok", value: q }
            : Te("read-status", t);
      });
    }
    var V = new Map(),
      H = null;
    async function G() {
      return ve("read-connections", function (e) {
        return z(e, null, 0, []);
      });
    }
    async function z(t, n, r, a) {
      var i = await t.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTIONS(m, n),
        { responseShape: "flat-or-envelope" },
      );
      if (i.kind !== "Ok") return Te("read-connections", i);
      var l = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerConnections(
        i.value,
      );
      if (l == null) return De("read-connections", "malformed");
      var s = [].concat(a, l),
        u = o(
          "WAWebHatchPeerConnectionsDecoder",
        ).decodeHatchPeerConnectionsCursor(i.value);
      return u == null
        ? { kind: "ok", value: s }
        : u === n || r + 1 >= p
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
          : z(t, u, r + 1, s);
    }
    async function j(e) {
      return ve("read-connection", async function (t) {
        var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTION(e);
        if (n == null) return De("read-connection", "invalid_id");
        var r = await t.request("GET", n, {
          responseShape: "flat-or-envelope",
        });
        if (r.kind !== "Ok") return Te("read-connection", r);
        var a = o(
          "WAWebHatchPeerConnectionsDecoder",
        ).decodeHatchPeerConnectionDetail(r.value);
        return a != null
          ? { kind: "ok", value: a }
          : De("read-connection", "malformed");
      });
    }
    async function K(e) {
      return ve("read-requests", async function (t) {
        var n = await ge(t);
        return n != null && (!e || n.count === n.items.length)
          ? { kind: "ok", value: n }
          : he(t);
      });
    }
    async function Q() {
      return o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? ve("read-recommendations", async function (e) {
            var t = await e.request(
              "GET",
              o("WAWebHatchVmTransport").JarvisPaths.PEERS_SUGGESTIONS,
              { responseShape: "flat-or-envelope", timeoutMs: f },
            );
            if (
              !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
            )
              return { kind: "ok", value: [] };
            if (t.kind !== "Ok")
              return Re(t)
                ? { kind: "ok", value: [] }
                : Te("read-recommendations", t);
            var n = o(
              "WAWebHatchPeerRecommendationsDecoder",
            ).decodeHatchPeerSuggestions(t.value);
            return n != null
              ? { kind: "ok", value: n }
              : De("read-recommendations", "malformed");
          })
        : { kind: "ok", value: [] };
    }
    var X = new Map(),
      Y = new Set();
    function J(e) {
      return oe("", e, function (e) {
        var t,
          n = "" + h + ((t = Ae(e, "fragment")) != null ? t : "");
        return o("WAWebHatchPeerInviteUrl").isHatchPeerInviteUrl(n) ? n : null;
      });
    }
    function Z(e, t) {
      return oe(e, t, function (e) {
        var t = Ae(e, "invite_b64"),
          n = o("WAWebHatchJsonReaders").readInteger(e, "expires_at_ms");
        return t != null &&
          Me(t) &&
          n != null &&
          Number.isSafeInteger(n) &&
          n > 0
          ? { expiresAtMs: n, inviteB64: t }
          : null;
      });
    }
    async function ee(e) {
      if (!o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled())
        return { kind: "failed" };
      var t = String(o("WAWebHatchVmConnection").getHatchVmAccountGeneration()),
        n = t + "|person:" + e,
        r = Le(t, n);
      try {
        return await ve("person-invite", async function (t) {
          if (
            !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
          )
            return { kind: "failed" };
          var a = await t.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES,
            {
              body: Fe({ create_request_id: r, person_id: e }),
              responseShape: "flat-or-envelope",
              timeoutMs: g,
            },
          );
          return (
            (a.kind === "Ok" || Pe(a)) && Ee(n, r),
            o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
              ? Ne(a)
              : { kind: "failed" }
          );
        });
      } finally {
        Y.delete(r);
      }
    }
    async function te(e, t) {
      X.delete(
        o("WAWebHatchVmConnection").getHatchVmAccountGeneration() +
          "|person:" +
          e,
      );
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITE(t);
      return n == null ||
        !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? { kind: "failed" }
        : ve("cancel-invite", async function (e) {
            if (
              !o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
            )
              return { kind: "failed" };
            var t = await e.request("DELETE", n, {
              responseShape: "flat-or-envelope",
              timeoutMs: _,
            });
            return t.kind !== "Ok"
              ? ne(t)
                ? { kind: "ok", value: null }
                : De("cancel-invite", t.kind.toLowerCase())
              : xe(t.value, "accepted")
                ? { kind: "ok", value: null }
                : De("cancel-invite", "not_applied");
          });
    }
    function ne(e) {
      return (
        e.kind === "Rejected" &&
        (e.statusCode === x || (e.statusCode === T && e.errorCode === F))
      );
    }
    async function re(e, t) {
      return o("WAWebHatchFrontendGating").isHatchPeerConnectionsSendEnabled()
        ? ve("mailbox-send", async function (n) {
            var r = await n.request(
              "POST",
              o("WAWebHatchVmTransport").JarvisPaths.PEERS_MAILBOX_SEND,
              {
                body: Fe({
                  expires_at_ms: t.expiresAtMs,
                  invite_b64: t.inviteB64,
                  offered_preset: y,
                  recipient: $e(e),
                }),
                responseShape: "flat-or-envelope",
                timeoutMs: _,
              },
            );
            if (r.kind !== "Ok")
              return Se(r) ? { kind: "failed" } : Te("mailbox-send", r);
            var a = we(r.value);
            return a != null
              ? { kind: "ok", value: a }
              : De("mailbox-send", "not_sent");
          })
        : { kind: "failed" };
    }
    async function oe(e, t, n) {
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
        l = Le(r, i);
      try {
        return await ve("mint-invite", async function (e) {
          var t = await e.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES,
            {
              body: Fe({
                create_request_id: l,
                label: a,
                offered_preset: y,
                recipient_name: a,
              }),
              responseShape: "flat-or-envelope",
              timeoutMs: g,
            },
          );
          if ((ke(t) && Ee(i, l), t.kind !== "Ok"))
            return Se(t) ? { kind: "failed" } : Te("mint-invite", t);
          var r = n(t.value);
          return r != null
            ? { kind: "ok", value: r }
            : De("mint-invite", "malformed");
        });
      } finally {
        Y.delete(l);
      }
    }
    async function ae(e, t) {
      t === void 0 && (t = o("WAWebBoolFunc").returnTrue);
      var n = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        r = function () {
          return Ie(n) && t();
        };
      if (!t()) return { kind: "failed" };
      var a = await ve("accept-read", async function (n) {
        if (!t()) return { kind: "failed" };
        var r = await (e.kind === "delivery" ? ye(n) : Ce(n));
        if (r.kind !== "Ok") return Te("accept-read", r);
        var a =
          e.kind === "delivery"
            ? o(
                "WAWebHatchPeerConnectionsDecoder",
              ).readHatchPeerInboxInvitationUrl(r.value, e.id)
            : o(
                "WAWebHatchPeerConnectionsDecoder",
              ).readHatchPeerOpenedInvitationUrl(r.value, e.id);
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
            return De("accept-read", "malformed");
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              e,
          );
        })(a);
      });
      if (a.kind !== "ok") return t() ? a : { kind: "failed" };
      if (!r()) return { kind: "failed" };
      var i = await o("WAWebHatchPeerInviteActions").acceptHatchPeerInvite(
        a.value,
        r,
      );
      return r()
        ? S.has(i)
          ? { kind: "ok", value: null }
          : De("accept", i)
        : { kind: "failed" };
    }
    function ie() {
      var e = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        t = Date.now(),
        n = H;
      if (
        n != null &&
        n.generation === e &&
        (n.fetched != null || t - n.atMs < M)
      ) {
        var r;
        return (r = n.fetched) != null ? r : Promise.resolve(!1);
      }
      var a = { atMs: t, fetched: null, generation: e },
        i = le().finally(function () {
          a.fetched = null;
        });
      return ((a.fetched = i), (H = a), i);
    }
    async function le() {
      var e = await ve("fetch-inbox", async function (e) {
        var t = await e.request(
          "POST",
          o("WAWebHatchVmTransport").JarvisPaths.PEERS_INBOX_FETCH,
          { responseShape: "flat-or-envelope", timeoutMs: w },
        );
        return t.kind === "Ok"
          ? { kind: "ok", value: null }
          : t.kind === "Rejected" && A.has(t.statusCode)
            ? (o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-peer-connections: fetch-inbox unavailable status=",
                    "",
                  ])),
                String(t.statusCode),
              ),
              { kind: "failed" })
            : Te("fetch-inbox", t);
      });
      return e.kind === "ok";
    }
    async function se(e) {
      return be(
        "ignore",
        function (t) {
          return t.request(
            "POST",
            o("WAWebHatchVmTransport").JarvisPaths.PEERS_INBOX_DECLINE,
            {
              body: Fe({ delivery_id: e }),
              responseShape: "flat-or-envelope",
              timeoutMs: _,
            },
          );
        },
        function (e) {
          return k.has(Ae(e, "status"));
        },
      );
    }
    async function ue(e) {
      var t = o(
        "WAWebHatchVmTransport",
      ).JarvisPaths.PEERS_CONNECTION_DISCONNECT(e);
      return t == null
        ? De("disconnect", "invalid_id")
        : be(
            "disconnect",
            function (e) {
              return e.request("POST", t, {
                body: Fe({}),
                responseShape: "flat-or-envelope",
                timeoutMs: _,
              });
            },
            function (e) {
              return xe(e, "disconnected");
            },
          );
    }
    async function ce(e, t) {
      var n = o("WAWebHatchVmTransport").JarvisPaths.PEERS_CONNECTION_RULE(
        e,
        t,
      );
      return n == null
        ? De("remove-rule", "invalid_id")
        : ve("remove-rule", async function (e) {
            var t = await e.request("DELETE", n, {
              responseShape: "flat-or-envelope",
              timeoutMs: _,
            });
            return t.kind === "Rejected" && t.errorCode === O
              ? { kind: "ok", value: null }
              : t.kind !== "Ok"
                ? Te("remove-rule", t)
                : xe(t.value, "accepted")
                  ? { kind: "ok", value: null }
                  : De("remove-rule", "not_applied");
          });
    }
    async function de(e) {
      var t = await ve("read-image", async function (t) {
        var n = await t.peerImage(e.museId, e.kind, e.sha256);
        return n.kind !== "Ok"
          ? Te("read-image", n)
          : fe("read-image", n.value, {
              maxBytes: R[e.kind],
              sha256: e.sha256,
            });
      });
      return t.kind === "ok"
        ? URL.createObjectURL(new Blob([t.value], { type: "image/jpeg" }))
        : null;
    }
    async function me() {
      var e = await ve("read-connect-intro", pe);
      return e.kind === "ok" ? URL.createObjectURL(e.value) : null;
    }
    async function pe(e) {
      var t = await e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_STATUS,
        { responseShape: "flat-or-envelope" },
      );
      if (t.kind !== "Ok")
        return De("read-connect-intro", t.kind.toLowerCase());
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
        return n.kind === "Rejected" && n.statusCode === N
          ? { kind: "gone" }
          : Te("read-connect-intro", n);
      var r = o(
        "WAWebHatchPeerConnectionsDecoder",
      ).decodeHatchPeerConnectIntroImage(n.value);
      if (r == null) return { kind: "gone" };
      var a = V.get(r.sha256);
      return a != null ? { kind: "ok", value: a } : _e(e, r);
    }
    async function _e(e, t) {
      if (t.byteLength > L) return De("read-connect-intro-image", "size");
      var n = await e.peerConnectIntroImage(t.sha256);
      if (n.kind !== "Ok") return Te("read-connect-intro-image", n);
      var r = await fe("read-connect-intro-image", n.value, {
        byteLength: t.byteLength,
        maxBytes: L,
        sha256: t.sha256,
      });
      if (r.kind !== "ok") return { kind: "failed" };
      var o = new Blob([r.value], { type: "image/jpeg" });
      return (
        V.size >= E && V.clear(),
        V.set(t.sha256, o),
        { kind: "ok", value: o }
      );
    }
    async function fe(e, t, n) {
      if (
        t.byteLength === 0 ||
        t.byteLength > n.maxBytes ||
        (n.byteLength != null && t.byteLength !== n.byteLength)
      )
        return De(e, "size");
      var r;
      try {
        r = await o("WACryptoSha256").sha256(t);
      } catch (t) {
        return De(e, "digest_unavailable");
      }
      return o("WAWebHatchAttestationBytes").bytesToHex(new Uint8Array(r)) ===
        n.sha256
        ? { kind: "ok", value: t }
        : De(e, "digest_mismatch");
    }
    async function ge(e) {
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
    async function he(e) {
      var t = await Promise.all([ye(e), Ce(e)]),
        n = t[0],
        r = t[1];
      if (n.kind !== "Ok") return Te("read-inbox", n);
      var a = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerInbox(
        n.value,
      );
      if (a == null) return De("read-inbox", "malformed");
      var i = [];
      if (r.kind === "Ok")
        i = o("WAWebHatchPeerConnectionsDecoder").decodeHatchPeerOpenedInvites(
          r.value,
        );
      else if (!Se(r)) return Te("read-opened", r);
      if (i == null) return De("read-opened", "malformed");
      var l = [].concat(a, i).sort(function (e, t) {
        return t.receivedAtMs - e.receivedAtMs;
      });
      return { kind: "ok", value: { count: l.length, items: l } };
    }
    function ye(e) {
      return e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_INBOX,
        { responseShape: "flat-or-envelope" },
      );
    }
    function Ce(e) {
      return e.request(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.PEERS_INVITES_OPENED,
        { responseShape: "flat-or-envelope" },
      );
    }
    async function be(e, t, n) {
      return (
        n === void 0 && (n = o("WAWebBoolFunc").returnTrue),
        ve(e, async function (r) {
          var o = await t(r);
          return o.kind !== "Ok"
            ? Te(e, o)
            : n(o.value)
              ? { kind: "ok", value: null }
              : De(e, "not_applied");
        })
      );
    }
    async function ve(e, t) {
      if (!o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled())
        return { kind: "failed" };
      var n = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        r = await o("WAWebHatchVmConnection").connectHatchVmApiWithResult(
          new AbortController().signal,
        );
      if (!Ie(n)) return { kind: "failed" };
      if (r.kind !== "ready") return De(e, "no_vm");
      var a = await t(r.api);
      return Ie(n) ? a : { kind: "failed" };
    }
    function Se(e) {
      return (
        e.kind === "Rejected" &&
        (e.statusCode === x ||
          e.errorCode === B ||
          (e.statusCode === N && W.has(e.errorCode)))
      );
    }
    function Re(e) {
      return Se(e) || (e.kind === "Rejected" && e.statusCode === D);
    }
    function Le(e, t) {
      for (var n of X.keys()) n.startsWith(e + "|") || X.delete(n);
      var o = X.get(t),
        a = o != null && !Y.has(o) ? o : r("WAWebPonyfillsCryptoRandomUUID")();
      return (X.set(t, a), Y.add(a), a);
    }
    function Ee(e, t) {
      X.get(e) === t && X.delete(e);
    }
    function ke(e) {
      return (
        e.kind === "Ok" ||
        Se(e) ||
        (e.kind === "Rejected" && (e.statusCode === T || v.has(e.errorCode)))
      );
    }
    function Ie(e) {
      return (
        o("WAWebHatchFrontendGating").isHatchPeerPairingCardEnabled() &&
        e === o("WAWebHatchVmConnection").getHatchVmAccountGeneration()
      );
    }
    function Te(e, t) {
      return t.kind === "Rejected" && t.statusCode === T
        ? { kind: "conflict" }
        : De(e, t.kind.toLowerCase());
    }
    function De(e, t) {
      return (
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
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
    function xe(e, t) {
      return (
        e != null && typeof e == "object" && !Array.isArray(e) && e[t] === !0
      );
    }
    function $e(e) {
      return { app_target: "WHATSAPP", recipient_id: e.lid.user };
    }
    function Pe(e) {
      return (
        e.kind === "Rejected" &&
        e.statusCode != null &&
        e.statusCode >= I &&
        e.statusCode < P
      );
    }
    function Ne(e) {
      if (e.kind === "Rejected" && Pe(e)) {
        var t;
        return (
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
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
      if (e.kind !== "Ok") return De("person-invite", e.kind.toLowerCase());
      var n = Ae(e.value, "delivery");
      return n == null
        ? (o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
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
    function Me(e) {
      return e.length > 0 && e.length <= C && b.test(e);
    }
    function we(e) {
      return (function (t) {
        return t === "sent"
          ? Ae(e, "delivery_id") != null
            ? "sent"
            : null
          : t === "not_reachable"
            ? "not_reachable"
            : null;
      })(Ae(e, "status"));
    }
    function Ae(e, t) {
      if (e == null || typeof e != "object" || Array.isArray(e)) return null;
      var n = e[t];
      return typeof n == "string" ? n : null;
    }
    function Fe(e) {
      return new TextEncoder().encode(JSON.stringify(e));
    }
    ((l.readHatchPeerStatus = U),
      (l.readHatchPeerConnections = G),
      (l.readHatchPeerConnection = j),
      (l.readHatchPeerRequests = K),
      (l.readHatchPeerRecommendations = Q),
      (l.mintHatchPeerInviteLink = J),
      (l.mintHatchPeerMailboxInvite = Z),
      (l.requestHatchPeerPersonConnection = ee),
      (l.cancelHatchPeerPersonRequest = te),
      (l.sendHatchPeerMailboxInvite = re),
      (l.acceptHatchPeerRequest = ae),
      (l.fetchHatchPeerInbox = ie),
      (l.ignoreHatchPeerInboxRequest = se),
      (l.disconnectHatchPeerConnection = ue),
      (l.removeHatchPeerConnectionRule = ce),
      (l.readHatchPeerImageUrl = de),
      (l.readHatchPeerConnectIntroImageUrl = me));
  },
  98,
);
