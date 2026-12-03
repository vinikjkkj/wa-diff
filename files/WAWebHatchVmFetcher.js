__d(
  "WAWebHatchVmFetcher",
  ["WALogger", "WAWebODS", "err"],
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
      f = 4294967295,
      g = "hatch_vm",
      h = "invalid",
      y = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
    function C(t) {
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
    function b(e) {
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
    function v(e) {
      return e instanceof SyntaxError ? "not_json" : "transport";
    }
    function S(e, t) {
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
    function R(e) {
      var t = e.trim();
      return y.test(t) ? t : null;
    }
    function L(e) {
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
      return R(o);
    }
    function E(e) {
      if (typeof e != "string") return null;
      var t = e.trim();
      return t === "" ? null : t;
    }
    function k(e) {
      return e == null || e === g;
    }
    function I(e, t) {
      if (!Array.isArray(e))
        return (
          C("vm_list"),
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
        var l = $(i, t);
        l.kind === "ok"
          ? n.push(l.entry)
          : (r.push(l.detail), o.add(l.field), a || (a = D(i)));
      }
      for (var s of o) C(s);
      return T({ droppedDecisiveEntry: a, entries: n, invalidDetails: r });
    }
    function T(e) {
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
    function D(e) {
      return e == null || typeof e != "object" || Array.isArray(e)
        ? !1
        : e.default === !0 || (e.vm_type != null && !k(e.vm_type));
    }
    function x(e) {
      return e == null ? null : typeof e == "string" ? e : h;
    }
    function $(e, t) {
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
        l = x(n.vm_type),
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
      if (typeof c != "number" || !Number.isFinite(c) || c < 0 || c > f)
        return {
          detail: "VM entry had an invalid notary expiration",
          field: "notary_token_expiration_ts",
          kind: "failure",
        };
      var p = typeof a == "string" ? a.trim() : "",
        _ = p !== "",
        g = _ ? R(p) : L(d),
        h = E(u["/v1/noise"]),
        y = h != null ? h : E(u["/"]),
        C = c * 1e3;
      return g == null
        ? {
            detail: _
              ? "VM entry had an invalid VM id"
              : "VM entry had an invalid gateway host",
            field: _ ? "vm_id" : "vm_ws_url",
            kind: "failure",
          }
        : y == null
          ? {
              detail: "VM entry omitted its Noise notary token",
              field: "vm_notary_tokens",
              kind: "failure",
            }
          : C <= t
            ? {
                detail: "VM entry had an expired notary token",
                field: "notary_token_expiration_ts",
                kind: "failure",
              }
            : {
                entry: {
                  gatewayUrl: d,
                  isDefault: o,
                  noiseNotaryToken: h,
                  notaryExpiresAtMs: C,
                  notaryToken: y,
                  state: i,
                  vmAuthToken: m,
                  vmId: g,
                  vmType: l,
                },
                kind: "ok",
              };
    }
    var P = (function () {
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
            o = self.setTimeout(function () {
              return e.abort();
            }, c);
          try {
            var a;
            try {
              a = await this.$1(d, {
                headers: {
                  Accept: "application/json",
                  Authorization: "Bearer " + t,
                },
                method: "GET",
                signal: e.signal,
              });
            } catch (t) {
              var i = e.signal.aborted;
              return (
                b({
                  phase: n,
                  reason: i ? "timeout" : "transport",
                  stage: "headers",
                }),
                {
                  cause: i ? "timeout" : "network",
                  detail: i
                    ? "VM credential request timed out"
                    : "VM credential request failed",
                  kind: "failure",
                }
              );
            }
            if (a.status === 401)
              return (
                r("WAWebODS").incr("web.hatch.vm.fetch_vms.failure.http_401"),
                { detail: "ABRA token was refused", kind: "unauthorized" }
              );
            if (a.status === 403)
              return (
                r("WAWebODS").incr("web.hatch.vm.fetch_vms.failure.http_403"),
                {
                  cause: "forbidden",
                  detail:
                    "ABRA token is stale or not scoped for Hatch VM discovery",
                  kind: "failure",
                }
              );
            if (!a.ok)
              return (
                r("WAWebODS").incr("web.hatch.vm.fetch_vms.failure.http_other"),
                {
                  cause: "http",
                  detail: "VM credential request returned HTTP " + a.status,
                  kind: "failure",
                }
              );
            var l;
            try {
              l = await a.json();
            } catch (t) {
              var s = e.signal.aborted;
              return (
                b({
                  phase: n,
                  reason: s ? "timeout" : v(t),
                  stage: "body",
                  status: a.status,
                }),
                {
                  cause: s ? "timeout" : "malformed",
                  detail: s
                    ? "VM credential request timed out"
                    : "VM credential response was not JSON",
                  kind: "failure",
                }
              );
            }
            if (l == null || typeof l != "object" || Array.isArray(l))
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
            var u = I(l.vm_list, this.$2());
            return (
              u.kind === "failure" &&
                r("WAWebODS").incr(
                  "web.hatch.vm.fetch_vms.failure.invalid_response",
                ),
              u
            );
          } finally {
            self.clearTimeout(o);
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
        (t.wake = function (t, n) {
          return this.$4({
            abraToken: t,
            body: { retry_count: 0, vm_id: n },
            label: "wake",
            url: _,
          });
        }),
        (t.$4 = async function (t) {
          var e = t.abraToken,
            n = t.body,
            r = t.label,
            o = t.url,
            a = e.trim();
          if (a === "")
            return {
              cause: "empty_token",
              detail: "ABRA token is empty",
              kind: "failure",
            };
          var i = new AbortController(),
            l = self.setTimeout(function () {
              return i.abort();
            }, c),
            s;
          try {
            s = await this.$1(o, {
              body: JSON.stringify(n),
              headers: {
                Accept: "application/json",
                Authorization: "Bearer " + a,
                "Content-Type": "application/json",
              },
              method: "POST",
              signal: i.signal,
            });
          } catch (e) {
            var u = i.signal.aborted;
            return (
              S(r, u ? "timeout" : "transport"),
              {
                cause: u ? "timeout" : "network",
                detail: u
                  ? "VM " + r + " request timed out"
                  : "VM " + r + " request failed",
                kind: "failure",
              }
            );
          } finally {
            self.clearTimeout(l);
          }
          if (s.status === 401)
            return {
              detail: "ABRA token was refused for the VM " + r,
              kind: "unauthorized",
            };
          if (!s.ok) {
            var d = "VM " + r + " request returned HTTP " + s.status;
            return s.status === 404
              ? { detail: d, kind: "not_found" }
              : {
                  cause: s.status === 403 ? "forbidden" : "http",
                  detail: d,
                  kind: "failure",
                };
          }
          return { kind: "ok" };
        }),
        e
      );
    })();
    ((l.extractVmId = L),
      (l.isStandardVmType = k),
      (l.WAWebHatchVmFetcher = P));
  },
  98,
);
