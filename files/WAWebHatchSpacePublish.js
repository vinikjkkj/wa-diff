__d(
  "WAWebHatchSpacePublish",
  [
    "WALogger",
    "WAPromiseDelays",
    "WAWebHatchJsonReaders",
    "WAWebHatchShareStatusDecoder",
    "WAWebHatchVmApi",
    "WAWebHatchVmConnection",
    "WAWebHatchVmTransport",
    "WAWebNullFunc",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = 6e4,
      c = 500,
      d = 6e3,
      m = 2e3,
      p = 75e3,
      _ = [
        "contains_personal_information",
        "contains_chat_history",
        "contains_user_shared_media",
        "contains_secrets_or_credentials",
      ],
      f = new Set([
        "artifact_external_storage_policy_denied",
        "artifact_external_storage_unsupported",
        "artifact_inline_script_unsupported",
        "artifact_sharing_disabled",
        "share_content_review_refused",
      ]),
      g = `

Issues found:`;
    async function h(t, n, r) {
      var a = await o("WAWebHatchVmConnection")
        .connectHatchVmApi()
        .catch(o("WAWebNullFunc").returnNull);
      if (r.aborted) return null;
      var i =
          a == null
            ? T("no_session")
            : await y(
                a,
                o("WAWebHatchVmTransport").JarvisPaths.SPACE_SHARE(t),
                n,
                r,
              ),
        l = i == null ? null : k(i);
      return (
        (l == null ? void 0 : l.kind) === "failed" &&
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-space-publish: failed reason=",
                  "",
                ])),
              l.reason,
            )
            .sendLogs("hatch-space-publish-failed"),
        l
      );
    }
    function y(e, t, n, r) {
      var o = new b(),
        a = { isSettled: !1 };
      return new Promise(function (i) {
        function l(e) {
          ((a.isSettled = !0), r.removeEventListener("abort", s), i(e));
        }
        function s() {
          l(null);
        }
        function c(e) {
          if (!a.isSettled) {
            var t = o.settle(e);
            t != null && l(t);
          }
        }
        (r.addEventListener("abort", s),
          e
            .request("POST", t, {
              body: E(n),
              responseShape: "flat-or-envelope",
              timeoutMs: u,
            })
            .then(function (e) {
              return c({ call: e, kind: "posted" });
            }),
          C(
            function () {
              return e.request("GET", t);
            },
            a,
            c,
            self.performance.now(),
          ));
      });
    }
    async function C(e, t, n, r) {
      var a = self.performance.now() - r;
      if (a >= p) {
        n({ kind: "poll_exhausted" });
        return;
      }
      if ((await o("WAPromiseDelays").delayMs(a < d ? c : m), !t.isSettled)) {
        var i = await e();
        (n({ call: i, kind: "polled" }), await C(e, t, n, r));
      }
    }
    var b = (function () {
      function e() {
        ((this.$1 = null), (this.$2 = null), (this.$3 = !1));
      }
      var t = e.prototype;
      return (
        (t.settle = function (t) {
          var e = this;
          return (function (t) {
            if (
              ((typeof t == "object" && t !== null) ||
                typeof t == "function") &&
              t.kind === "posted" &&
              "call" in t
            ) {
              var n = t.call;
              return e.$4(n);
            }
            if (
              ((typeof t == "object" && t !== null) ||
                typeof t == "function") &&
              t.kind === "polled" &&
              "call" in t
            ) {
              var r = t.call;
              return e.$5(r);
            }
            if (
              ((typeof t == "object" && t !== null) ||
                typeof t == "function") &&
              t.kind === "poll_exhausted"
            )
              return e.$6();
            throw Error(
              "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                t,
            );
          })(t);
        }),
        (t.$4 = function (t) {
          var e = v(t);
          return e.kind !== "failed"
            ? e
            : ((this.$2 = e.reason),
              this.$1 == null || this.$3 ? this.$7() : null);
        }),
        (t.$5 = function (t) {
          var e,
            n =
              t.kind === "Ok"
                ? o("WAWebHatchShareStatusDecoder").decodeHatchShareStatus(
                    t.value,
                  )
                : null,
            r = n == null ? void 0 : n.publishedUrl;
          return n == null || r == null
            ? null
            : (this.$1 == null && (this.$1 = r),
              ((e = n.shareType) != null ? e : "") === ""
                ? null
                : { kind: "published", url: r });
        }),
        (t.$6 = function () {
          return ((this.$3 = !0), this.$2 == null ? null : this.$7());
        }),
        (t.$7 = function () {
          var e,
            t = this.$1;
          return t == null
            ? T((e = this.$2) != null ? e : "not_confirmed")
            : { kind: "published", url: t };
        }),
        e
      );
    })();
    function v(e) {
      if (e.kind !== "Ok") {
        var t;
        return (t = S(e)) != null ? t : T(I(e));
      }
      var n = o("WAWebHatchShareStatusDecoder").decodeHatchShareStatus(e.value);
      if (n == null) return T("malformed");
      var r = L(e.value);
      return r != null
        ? { kind: "needs_confirmation", token: r }
        : n.publishedUrl == null
          ? T("not_confirmed")
          : { kind: "published", url: n.publishedUrl };
    }
    function S(e) {
      var t, n;
      if (e.kind !== "Rejected") return null;
      var r = ((t = e.errorCode) != null ? t : "").trim().toLowerCase(),
        a = (n = R(e.value, e.detail)) != null ? n : "",
        i = a.includes(g);
      return !i && !f.has(r)
        ? null
        : (o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-space-publish: refused code=",
                  " privacy=",
                  "",
                ])),
              r,
              String(i),
            )
            .sendLogs("hatch-space-publish-refused"),
          {
            kind: "refused",
            message: o("WAWebHatchJsonReaders").trimToNull(a.split(g)[0]),
          });
    }
    function R(e, t) {
      var n,
        r = o("WAWebHatchJsonReaders").readField(e, "error"),
        a = [
          o("WAWebHatchVmApi").isVmPlaceholderDetail(t) ? null : t,
          o("WAWebHatchJsonReaders").readString(r, "message"),
          o("WAWebHatchJsonReaders").readString(e, "message"),
          typeof r == "string" ? r : null,
        ]
          .map(function (e) {
            return o("WAWebHatchJsonReaders").nonBlank(e);
          })
          .filter(Boolean);
      return (n = a.find(function (e) {
        return e.includes(g);
      })) != null
        ? n
        : a.at(0);
    }
    function L(e) {
      var t = o("WAWebHatchJsonReaders").readObject(
          e,
          "disclosure_confirmation",
        ),
        n = o("WAWebHatchJsonReaders").readObject(t, "disclosure");
      return _.some(function (e) {
        return o("WAWebHatchJsonReaders").readBool(n, e) === !0;
      })
        ? o("WAWebHatchJsonReaders").readNonEmptyString(t, "token")
        : null;
    }
    function E(e) {
      var t =
        e == null
          ? { require_disclosure_confirmation: !0 }
          : { disclosure_confirmation: e, require_disclosure_confirmation: !0 };
      return new TextEncoder().encode(JSON.stringify(t));
    }
    function k(e) {
      if (e.kind !== "published") return e;
      var t = o("WAWebHatchShareStatusDecoder").toHatchShareableUrl(e.url);
      return t == null ? T("invalid_url") : { kind: "published", url: t };
    }
    function I(e) {
      var t;
      return e.kind === "Rejected"
        ? "rejected." + ((t = e.statusCode) != null ? t : "none")
        : e.kind.toLowerCase();
    }
    function T(e) {
      return { kind: "failed", reason: e };
    }
    l.publishHatchSpace = h;
  },
  98,
);
