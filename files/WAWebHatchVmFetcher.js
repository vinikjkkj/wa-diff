__d(
  "WAWebHatchVmFetcher",
  ["WALogger", "WAWebHatchVmReliabilityRun", "WAWebODS", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = 3e4,
      d = "https://hatch-api.meta.ai/hatch/fetch_vms?notary_token=true",
      m = 1,
      p = "https://hatch-api.meta.ai/hatch/lease_vm",
      _ = "https://hatch-api.meta.ai/hatch/vm/wake",
      f =
        "https://hatch-api.meta.ai/hatch/channel-tos-status?tos_name=whatsapp_channel_dma&regions=eu,uk,br&region_passthrough=1",
      g = 1e4,
      h = 408,
      y = 429,
      C = 500,
      b = 4294967295,
      v = "hatch_vm",
      S = "invalid",
      R = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i,
      L = { lease: "lease_vm", wake: "wake_vm" };
    function E(t) {
      o("WALogger")
        .WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-vm-credentials: response rejected field ",
              "",
            ])),
          t,
        )
        .sendLogs("hatch-vm-credentials-rejected-field");
    }
    function k(e) {
      var t,
        n = e.phase,
        a = e.reason,
        i = e.stage,
        l = e.status;
      e: {
        if (a === "transport") {
          r("WAWebODS").incr("web.hatch.vm.fetch_vms.failure.transport");
          break e;
        }
        if (a === "timeout") {
          r("WAWebODS").incr("web.hatch.vm.fetch_vms.failure.timeout");
          break e;
        }
        if (a === "not_json") {
          r("WAWebODS").incr("web.hatch.vm.fetch_vms.failure.not_json");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            a,
        );
      }
      var u = ((t = self.navigator) == null ? void 0 : t.onLine) !== !1,
        c = l != null ? l : "unknown";
      o("WALogger")
        .WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-vm-credentials: request failed reason=",
              " call=fetch_vms phase=",
              " stage=",
              " nav_online=",
              " status=",
              "",
            ])),
          a,
          n,
          i,
          u,
          c,
        )
        .catching(
          r("err")(
            "hatch-vm-credentials: request failed reason=%s call=fetch_vms phase=%s stage=%s nav_online=%s status=%s",
            a,
            n,
            i,
            String(u),
            String(c),
          ),
        )
        .sendLogs("hatch-vm-credentials-request-failed");
    }
    function I(e) {
      return e instanceof SyntaxError ? "not_json" : "transport";
    }
    function T(e, t) {
      o("WALogger")
        .WARN(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-vm-credentials: ",
              " request failed reason=",
              "",
            ])),
          e,
          t,
        )
        .sendLogs("hatch-vm-credentials-control-failed");
    }
    function D(e) {
      var t = e.trim();
      return R.test(t) ? t : null;
    }
    function x(e) {
      var t;
      try {
        t = new URL(e);
      } catch (e) {
        return null;
      }
      var n = ".metaaivm.com",
        r = t.hostname.toLowerCase();
      if (!r.endsWith(n)) return null;
      var o = r.slice(0, -n.length);
      return D(o);
    }
    function $(e) {
      if (typeof e != "string") return null;
      var t = e.trim();
      return t === "" ? null : t;
    }
    function P(e) {
      return e == null || e === v;
    }
    function N(e, t) {
      if (!Array.isArray(e))
        return (
          E("vm_list"),
          {
            cause: "malformed",
            detail: "VM credential response omitted vm_list",
            kind: "failure",
          }
        );
      var n = [],
        r = [],
        o = new Set(),
        a = !1;
      for (var i of e) {
        var l = F(i, t);
        l.kind === "ok"
          ? n.push(l.entry)
          : (r.push(l.detail), o.add(l.field), a || (a = w(i)));
      }
      for (var s of o) E(s);
      return M({ droppedDecisiveEntry: a, entries: n, invalidDetails: r });
    }
    function M(e) {
      var t = e.droppedDecisiveEntry,
        n = e.entries,
        r = e.invalidDetails;
      return t
        ? {
            cause: "malformed",
            detail: "VM credential response had an invalid default or typed VM",
            kind: "failure",
          }
        : n.length === 0 && r.length > 0
          ? { cause: "malformed", detail: r[0], kind: "failure" }
          : { entries: n, kind: "ok" };
    }
    function w(e) {
      return e == null || typeof e != "object" || Array.isArray(e)
        ? !1
        : e.default === !0 || (e.vm_type != null && !P(e.vm_type));
    }
    function A(e) {
      return e == null ? null : typeof e == "string" ? e : S;
    }
    function F(e, t) {
      if (e == null || typeof e != "object" || Array.isArray(e))
        return {
          detail: "VM entry was not an object",
          field: "entry",
          kind: "failure",
        };
      var n = e,
        r = n.vm_ws_url,
        o = n.default === !0,
        a = n.vm_id,
        i = typeof n.vm_state == "string" ? n.vm_state : null,
        l = A(n.vm_type),
        s = n.vm_auth_token,
        u = n.vm_notary_tokens,
        c = n.notary_token_expiration_ts;
      if (typeof r != "string" || r.trim() === "")
        return {
          detail: "VM entry omitted its gateway URL",
          field: "vm_ws_url",
          kind: "failure",
        };
      var d = r.trim();
      if (typeof s != "string" || s.trim() === "")
        return {
          detail: "VM entry omitted its auth token",
          field: "vm_auth_token",
          kind: "failure",
        };
      var m = s.trim();
      if (u == null || typeof u != "object" || Array.isArray(u))
        return {
          detail: "VM entry omitted its notary tokens",
          field: "vm_notary_tokens",
          kind: "failure",
        };
      if (typeof c != "number" || !Number.isFinite(c) || c < 0 || c > b)
        return {
          detail: "VM entry had an invalid notary expiration",
          field: "notary_token_expiration_ts",
          kind: "failure",
        };
      var p = typeof a == "string" ? a.trim() : "",
        _ = p !== "",
        f = _ ? D(p) : x(d),
        g = $(u["/v1/noise"]),
        h = g != null ? g : $(u["/"]),
        y = c * 1e3;
      return f == null
        ? {
            detail: _
              ? "VM entry had an invalid VM id"
              : "VM entry had an invalid gateway host",
            field: _ ? "vm_id" : "vm_ws_url",
            kind: "failure",
          }
        : h == null
          ? {
              detail: "VM entry omitted its Noise notary token",
              field: "vm_notary_tokens",
              kind: "failure",
            }
          : y <= t
            ? {
                detail: "VM entry had an expired notary token",
                field: "notary_token_expiration_ts",
                kind: "failure",
              }
            : {
                entry: {
                  gatewayUrl: d,
                  isDefault: o,
                  noiseNotaryToken: g,
                  notaryExpiresAtMs: y,
                  notaryToken: h,
                  state: i,
                  vmAuthToken: m,
                  vmId: f,
                  vmType: l,
                },
                kind: "ok",
              };
    }
    var O = (function () {
      function e(e, t) {
        (t === void 0 &&
          (t = function () {
            return Date.now();
          }),
          (this.$1 = e),
          (this.$2 = t));
      }
      var t = e.prototype;
      return (
        (t.fetch = async function (t, n) {
          n === void 0 && (n = "lookup");
          var e = t.trim();
          if (e === "")
            return {
              cause: "empty_token",
              detail: "ABRA token is empty",
              kind: "failure",
            };
          r("WAWebODS").incr("web.hatch.vm.fetch_vms.attempt");
          var o = await this.$3(e, n);
          return (
            o.kind === "ok"
              ? r("WAWebODS").incr("web.hatch.vm.fetch_vms.success")
              : r("WAWebODS").incr("web.hatch.vm.fetch_vms.failure"),
            o
          );
        }),
        (t.$3 = async function (t, n) {
          var e = new AbortController(),
            a = self.setTimeout(function () {
              return e.abort();
            }, c);
          try {
            var i;
            try {
              i = await o("WAWebHatchVmReliabilityRun").trackHatchVmRunCall(
                "fetch_vms",
                this.$1(d, {
                  headers: {
                    Accept: "application/json",
                    Authorization: "Bearer " + t,
                  },
                  method: "GET",
                  signal: e.signal,
                }),
              );
            } catch (t) {
              var l = e.signal.aborted;
              return (
                k({
                  phase: n,
                  reason: l ? "timeout" : "transport",
                  stage: "headers",
                }),
                {
                  cause: l ? "timeout" : "network",
                  detail: l
                    ? "VM credential request timed out"
                    : "VM credential request failed",
                  kind: "failure",
                }
              );
            }
            if (i.status === 401)
              return (
                r("WAWebODS").incr("web.hatch.vm.fetch_vms.failure.http_401"),
                { detail: "ABRA token was refused", kind: "unauthorized" }
              );
            if (i.status === 403)
              return (
                r("WAWebODS").incr("web.hatch.vm.fetch_vms.failure.http_403"),
                {
                  cause: "forbidden",
                  detail:
                    "ABRA token is stale or not scoped for Hatch VM discovery",
                  kind: "failure",
                }
              );
            if (!i.ok)
              return (
                r("WAWebODS").incr("web.hatch.vm.fetch_vms.failure.http_other"),
                {
                  cause: "http",
                  detail: "VM credential request returned HTTP " + i.status,
                  kind: "failure",
                }
              );
            var s;
            try {
              s = await i.json();
            } catch (t) {
              var u = e.signal.aborted;
              return (
                k({
                  phase: n,
                  reason: u ? "timeout" : I(t),
                  stage: "body",
                  status: i.status,
                }),
                {
                  cause: u ? "timeout" : "malformed",
                  detail: u
                    ? "VM credential request timed out"
                    : "VM credential response was not JSON",
                  kind: "failure",
                }
              );
            }
            if (s == null || typeof s != "object" || Array.isArray(s))
              return (
                r("WAWebODS").incr(
                  "web.hatch.vm.fetch_vms.failure.invalid_response",
                ),
                {
                  cause: "malformed",
                  detail: "VM credential response was invalid",
                  kind: "failure",
                }
              );
            var m = N(s.vm_list, this.$2());
            return (
              m.kind === "failure" &&
                r("WAWebODS").incr(
                  "web.hatch.vm.fetch_vms.failure.invalid_response",
                ),
              m
            );
          } finally {
            self.clearTimeout(a);
          }
        }),
        (t.readChannelTosStatus = async function (t) {
          var e = t.trim();
          if (e === "") return { kind: "failed" };
          var n = new AbortController(),
            r = self.setTimeout(function () {
              return n.abort();
            }, g);
          try {
            var o = await this.$1(f, {
              headers: {
                Accept: "application/json",
                Authorization: "Bearer " + e,
              },
              method: "GET",
              signal: n.signal,
            });
            if (!o.ok) return { kind: W(o.status) };
            var a = await o.json(),
              i =
                a != null && typeof a == "object" && !Array.isArray(a)
                  ? a.acceptance
                  : null;
            if (typeof i != "string") return { kind: "retryable" };
            var l = q(i);
            return l != null
              ? { acceptance: l, kind: "ok" }
              : { kind: "failed" };
          } catch (e) {
            return { kind: "retryable" };
          } finally {
            self.clearTimeout(r);
          }
        }),
        (t.lease = function (t) {
          return this.$4({
            abraToken: t,
            body: { hatchling_vm_type: m, notary_token: !0 },
            label: "lease",
            url: p,
          });
        }),
        (t.wake = function (t, n, r) {
          var e = r === void 0 ? { trackRun: !0 } : r,
            o = e.trackRun;
          return this.$4({
            abraToken: t,
            body: { retry_count: 0, vm_id: n },
            label: "wake",
            trackRun: o,
            url: _,
          });
        }),
        (t.$4 = async function (t) {
          var e = t.abraToken,
            n = t.body,
            r = t.label,
            o = t.trackRun,
            a = o === void 0 ? !0 : o,
            i = t.url,
            l = e.trim();
          if (l === "")
            return {
              cause: "empty_token",
              detail: "ABRA token is empty",
              kind: "failure",
            };
          var s = new AbortController(),
            u = self.setTimeout(function () {
              return s.abort();
            }, c),
            d;
          try {
            d = await B(
              { label: r, trackRun: a },
              this.$1(i, {
                body: JSON.stringify(n),
                headers: {
                  Accept: "application/json",
                  Authorization: "Bearer " + l,
                  "Content-Type": "application/json",
                },
                method: "POST",
                signal: s.signal,
              }),
            );
          } catch (e) {
            var m = s.signal.aborted;
            return (
              T(r, m ? "timeout" : "transport"),
              {
                cause: m ? "timeout" : "network",
                detail: m
                  ? "VM " + r + " request timed out"
                  : "VM " + r + " request failed",
                kind: "failure",
              }
            );
          } finally {
            self.clearTimeout(u);
          }
          if (d.status === 401)
            return {
              detail: "ABRA token was refused for the VM " + r,
              kind: "unauthorized",
            };
          if (!d.ok) {
            var p = "VM " + r + " request returned HTTP " + d.status;
            return d.status === 404
              ? { detail: p, kind: "not_found" }
              : {
                  cause: d.status === 403 ? "forbidden" : "http",
                  detail: p,
                  kind: "failure",
                };
          }
          return { kind: "ok" };
        }),
        e
      );
    })();
    function B(e, t) {
      var n = e.label,
        r = e.trackRun;
      return r
        ? o("WAWebHatchVmReliabilityRun").trackHatchVmRunCall(L[n], t)
        : t;
    }
    function W(e) {
      return e === 401
        ? "unauthorized"
        : e === h || e === y || e >= C
          ? "retryable"
          : "failed";
    }
    function q(e) {
      return e === "accepted"
        ? "accepted"
        : e === "not_accepted"
          ? "not_accepted"
          : e === "not_needed"
            ? "not_needed"
            : null;
    }
    ((l.extractVmId = x),
      (l.isStandardVmType = P),
      (l.WAWebHatchVmFetcher = O));
  },
  98,
);
