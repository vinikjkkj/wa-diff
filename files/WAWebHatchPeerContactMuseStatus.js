__d(
  "WAWebHatchPeerContactMuseStatus",
  [
    "WACustomError",
    "WALogger",
    "WAPromiseTimeout",
    "WATimeUtils",
    "WAWebChatCollection",
    "WAWebHatchFrontendGating",
    "WAWebHatchPeerContactMuseStatusJob",
    "WAWebHatchVmConnection",
    "WAWebTrustedContactsUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = 100,
      c = 50,
      d = 15 * o("WATimeUtils").MINUTE_MILLISECONDS,
      m = 15e3,
      p = 8 * 1024,
      _ = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;
    function f() {
      var t = new Map(),
        n = o("WAWebHatchVmConnection").getHatchVmAccountGeneration(),
        a = Promise.resolve(),
        i = function (t) {
          return (
            t === o("WAWebHatchVmConnection").getHatchVmAccountGeneration() &&
            o("WAWebHatchFrontendGating").isHatchPeerContactMuseStatusEnabled()
          );
        },
        l = function (n, r) {
          var e = t.get(n);
          return e == null ||
            r == null ||
            !v(e.token, r) ||
            b(e, o("WATimeUtils").unixTimeMs())
            ? null
            : e;
        },
        s = async function (r) {
          if (
            !o("WAWebHatchFrontendGating").isHatchPeerContactMuseStatusEnabled()
          )
            return ((t = new Map()), { kind: "answered", statuses: new Map() });
          var e = o("WAWebHatchVmConnection").getHatchVmAccountGeneration();
          e !== n && ((t = new Map()), (n = e));
          var a = R(r),
            s = L(a);
          for (var c of a) l(c, s.get(c)) == null && t.delete(c);
          var d = a
            .filter(function (e) {
              return s.has(e) && !t.has(e);
            })
            .slice(0, u);
          if (d.length > 0) {
            var m = o("WATimeUtils").unixTimeMs(),
              p = await h(
                d.map(function (e) {
                  var t, n;
                  return {
                    lid: e,
                    tcTokenB64:
                      (t = (n = s.get(e)) == null ? void 0 : n.b64) != null
                        ? t
                        : "",
                  };
                }),
              );
            if (!i(e)) return { failureClass: "cancelled", kind: "failed" };
            if (typeof p == "string")
              return { failureClass: p, kind: "failed" };
            y(t, d, s, p, m);
          }
          return {
            kind: "answered",
            statuses: new Map(
              a.flatMap(function (e) {
                var n = t.get(e);
                return n != null ? [[e, C(n)]] : [];
              }),
            ),
          };
        },
        c = function (n) {
          var t = a.then(function () {
            return s(n).catch(function (t) {
              return (
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "hatch-peer-contact-muse-status: lookup threw",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t))
                  .sendLogs("hatch-peer-contact-muse-status-lookup-threw"),
                { failureClass: "other", kind: "failed" }
              );
            });
          });
          return ((a = t), t);
        },
        d = function (t) {
          return c(t).then(function (e) {
            return e.kind === "answered" ? e.statuses : null;
          });
        },
        m = function (t) {
          var e, r;
          if (!i(n)) return null;
          var o = L([t]).get(t);
          return (e = (r = l(t, o)) == null ? void 0 : r.proof) != null
            ? e
            : null;
        };
      return {
        forget: function (n) {
          t.delete(n);
        },
        lookUp: d,
        proof: m,
        renewProof: async function (t) {
          var e,
            n = m(t);
          if (n != null) return { hasMuse: !0, proof: n };
          var r = await c([t]);
          if (r.kind === "failed")
            return { failureClass: r.failureClass, hasMuse: null, proof: null };
          var o = ((e = r.statuses.get(t)) == null ? void 0 : e.hasMuse) === !0;
          return { hasMuse: o, proof: o ? m(t) : null };
        },
        tokenHolders: function (t) {
          return new Set(L(R(t)).keys());
        },
      };
    }
    function g(e, t) {
      var n = [],
        r = [],
        o = 0;
      for (var a of e) {
        var i = n.length === 0 ? c : u;
        (t(a) && (o === i && (n.push(r), (r = []), (o = 0)), (o += 1)),
          r.push(a));
      }
      return (r.length > 0 && n.push(r), n);
    }
    async function h(e) {
      try {
        return await o("WAPromiseTimeout").promiseTimeout(
          o(
            "WAWebHatchPeerContactMuseStatusJob",
          ).fetchHatchPeerContactMuseStatus(e),
          m,
          "hatch peer contact muse status query timed out",
        );
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-peer-contact-muse-status: query failed count=",
                  "",
                ])),
              e.length,
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("hatch-peer-contact-muse-status-query-failed"),
          t instanceof o("WACustomError").TimeoutError ? "timed_out" : "other"
        );
      }
    }
    function y(e, t, n, r, o) {
      var a = new Map();
      for (var i of r) a.set(i.lid, a.has(i.lid) ? null : i);
      var l = L(t);
      for (var s of t) {
        var u,
          c = n.get(s),
          d = a.get(s);
        c == null ||
          !v(c, l.get(s)) ||
          e.set(s, {
            atMs: o,
            connectionState:
              (u = d == null ? void 0 : d.connectionState) != null ? u : null,
            proof: S(d == null ? void 0 : d.inviteProofB64)
              ? d == null
                ? void 0
                : d.inviteProofB64
              : null,
            token: c,
          });
      }
    }
    function C(e) {
      return { connectionState: e.connectionState, hasMuse: e.proof != null };
    }
    function b(e, t) {
      return e.proof != null && (t - e.atMs >= d || t < e.atMs);
    }
    function v(e, t) {
      return t != null && e.ts === t.ts && e.b64 === t.b64;
    }
    function S(e) {
      return e != null && e.length > 0 && e.length <= p && _.test(e);
    }
    function R(e) {
      var t = new Set();
      return e.filter(function (e) {
        return !e.isLid() || t.has(e) ? !1 : (t.add(e), !0);
      });
    }
    function L(e) {
      var t = new Map();
      for (var n of e) {
        var r = o("WAWebChatCollection").ChatCollection.getChatByAccountLid(n),
          a = r == null ? void 0 : r.getTcToken(),
          i = r == null ? void 0 : r.tcTokenTimestamp;
        a != null &&
          i != null &&
          t.set(n, {
            b64: o("WAWebTrustedContactsUtils").encodeTcTokenForMex(a),
            ts: i,
          });
      }
      return t;
    }
    ((l.MAX_CONTACTS_PER_LOOKUP = u),
      (l.FIRST_LOOKUP_CONTACTS = c),
      (l.INVITE_PROOF_LIFETIME_MS = d),
      (l.createHatchPeerContactMuseStatusSession = f),
      (l.hatchPeerContactLookupBatches = g));
  },
  98,
);
