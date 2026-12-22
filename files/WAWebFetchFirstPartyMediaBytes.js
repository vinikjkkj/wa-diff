__d(
  "WAWebFetchFirstPartyMediaBytes",
  [
    "WACustomError",
    "WALogger",
    "WARaceSignal",
    "WAWebMediaUrlAllowlist",
    "WAWebNoop",
    "WAWebPonyfillsFetch",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = 3e4,
      p = (function (e) {
        function t(t, n) {
          var r;
          return (
            (r = e.call(this, t) || this),
            (r.name = "RichResponseCdnFetchError"),
            (r.reason = t),
            (r.status = n),
            r
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WACustomError").CustomError);
    async function _(e, t) {
      try {
        if (!o("WAWebMediaUrlAllowlist").isStrictFirstPartyMediaUrl(e))
          throw new p("not_first_party");
        return await h(e, t, f);
      } catch (e) {
        throw C(e);
      }
    }
    async function f(e) {
      if (
        !o("WAWebMediaUrlAllowlist").isStrictFirstPartyMediaUrl(e.url) &&
        !o("WAWebMediaUrlAllowlist").isMetaCdnMediaUrl(e.url)
      )
        throw (g(e), new p("redirected_off_first_party"));
      if (!e.ok) throw (g(e), new p("not_ok", e.status));
      return {
        buffer: await e.arrayBuffer(),
        contentType: e.headers.get("content-type"),
      };
    }
    function g(e) {
      var t;
      (t = e.body) == null || t.cancel().catch(r("WAWebNoop"));
    }
    async function h(e, t, n) {
      var o = new AbortController(),
        a = self.setTimeout(function () {
          return o.abort();
        }, m);
      try {
        return await r("WARaceSignal")([t, o.signal], async function (t) {
          return n(
            await r("WAWebPonyfillsFetch")(e, {
              redirect: "follow",
              signal: t,
            }),
          );
        });
      } catch (e) {
        throw e instanceof p ? e : new p(y(t, o.signal));
      } finally {
        self.clearTimeout(a);
      }
    }
    function y(e, t) {
      return e.aborted ? "aborted" : t.aborted ? "timeout" : "failed";
    }
    function C(e) {
      var t = e instanceof p ? e : new p("failed");
      return (b(t), t);
    }
    function b(t) {
      var n = t.reason,
        r = t.status;
      e: {
        if (n === "aborted") return;
        if (n === "not_first_party") {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "rich response: cdn media url is not first-party",
                ])),
            )
            .sendLogs("rich-response-cdn-fetch-non-1p");
          break e;
        }
        if (n === "redirected_off_first_party") {
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "rich response: cdn media fetch redirected off first-party",
                ])),
            )
            .sendLogs("rich-response-cdn-fetch-redirect-non-1p");
          break e;
        }
        if (n === "not_ok") {
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "rich response: cdn media fetch responded ",
                  "",
                ])),
              String(r),
            )
            .sendLogs("rich-response-cdn-fetch-not-ok");
          break e;
        }
        if (n === "timeout") {
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "rich response: cdn media fetch timed out",
                ])),
            )
            .sendLogs("rich-response-cdn-fetch-timeout");
          break e;
        }
        if (n === "failed") {
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "rich response: cdn media fetch failed",
                ])),
            )
            .sendLogs("rich-response-cdn-fetch-failed");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            n,
        );
      }
    }
    ((l.RichResponseCdnFetchError = p), (l.fetchFirstPartyMediaBytes = _));
  },
  98,
);
