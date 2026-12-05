__d(
  "ConstUriUtils",
  [
    "CometLruCache",
    "ExecutionEnvironment",
    "FBLogger",
    "PHPQuerySerializer",
    "PHPQuerySerializerNoEncoding",
    "URIRFC3986",
    "URISchemes",
    "UriNeedRawQuerySVConfig",
    "isSameOrigin",
    "nullthrows",
    "structuredClone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d = {
        decodeComponent: (s || (s = o("PHPQuerySerializer"))).decodeComponent,
        deserialize: s.deserialize,
        encodeComponent: s.encodeComponent,
        serialize: s.serialize,
      },
      m = o("CometLruCache").create(5e3),
      p = new RegExp("(^|\\.)facebook\\.com$", "i"),
      _ = new RegExp("(^|\\.)messenger\\.com$", "i"),
      f = new RegExp("(^|\\.)instagram\\.com$", "i"),
      g = new RegExp("(^|\\\\.)meta\\\\.(com|ai)$", "i"),
      h = new RegExp("(^|\\.)threads\\.com$", "i"),
      y = new RegExp("^(?:[^/]*:|[\\x00-\\x1f]*/[\\x00-\\x1f]*/)"),
      C = new RegExp(
        "[\\x00-\\x2c\\x2f\\x3b-\\x40\\x5c\\x5e\\x60\\x7b-\\x7f\\uFDD0-\\uFDEF\\uFFF0-\\uFFFF\\u2047\\u2048\\uFE56\\uFE5F\\uFF03\\uFF0F\\uFF1F]",
      ),
      b = r("UriNeedRawQuerySVConfig").uris.map(function (e) {
        return { domain: e, valid: I(e) };
      }),
      v = [],
      S = [];
    function R(e, t) {
      var n = {};
      if (e != null) for (var o of e.entries()) n[o[0]] = o[1];
      else
        r("FBLogger")("ConstUriUtils").warn(
          "Passed a null query map in, this means poor client side flow coverage or client/server boundary type issue.",
        );
      return t.serialize(n);
    }
    function L(e, t, n) {
      var o = d;
      if (["http", "https"].includes(t) && E(e)) {
        if (e.includes("doubleclick.net") && n != null && !n.startsWith("http"))
          return o;
        o = r("PHPQuerySerializerNoEncoding");
      }
      return o;
    }
    function E(e) {
      return (
        e != null &&
        b.some(function (t) {
          return t.valid && k(e, t.domain);
        })
      );
    }
    function k(e, t) {
      if (t === "" || e === "") return !1;
      if (e.endsWith(t)) {
        var n = e.length - t.length - 1;
        if (n === -1 || e[n] === ".") return !0;
      }
      return !1;
    }
    function I(e) {
      return !C.test(e);
    }
    function T(e, t) {
      var n =
          t.protocol != null && t.protocol !== ""
            ? t.protocol
            : e.getProtocol(),
        r = t.domain != null ? L(t.domain, n) : e.getSerializer(),
        o = {
          domain: e.getDomain(),
          fragment: e.getFragment(),
          fragmentSeparator: e.hasFragmentSeparator(),
          isGeneric: e.isGeneric(),
          originalRawQuery: e.getOriginalRawQuery(),
          path: e.getPath(),
          port: e.getPort(),
          protocol: e.getProtocol(),
          queryParams: e.getQueryParams(),
          serializer: r,
          subdomain: e.getSubdomain(),
          userInfo: "",
        },
        a = babelHelpers.extends({}, o, t),
        i = t.queryParams != null && t.queryParams.size !== 0;
      return N.getUribyObject(a, i);
    }
    function D(e, t, n, r) {
      n === void 0 && (n = !1);
      var o =
          e.protocol !== "" ? e.protocol + ":" + (e.isGeneric ? "" : "//") : "",
        a = e.domain !== "" ? e.domain : "",
        i = e.port !== "" ? ":" + e.port : "",
        l =
          e.path !== ""
            ? e.path
            : (o !== "" && o !== "mailto:") || a !== "" || i !== ""
              ? "/"
              : "",
        s = x(
          a,
          e.originalRawQuery,
          e.queryParams,
          t,
          n,
          r != null ? r : e.serializer,
        ),
        u = s.length > 0 ? "?" : "",
        c = e.fragment !== "" ? "#" + e.fragment : "",
        d = e.fragment === "" && e.fragmentSeparator ? "#" : "";
      return "" + o + a + i + l + u + s + d + c;
    }
    function x(e, t, n, r, o, a) {
      return (
        o === void 0 && (o = !1),
        !r && (o || E(e)) ? (t != null ? t : "") : R(n, a)
      );
    }
    function $(e) {
      var t,
        n = e.trim(),
        r = (u || (u = o("URIRFC3986"))).parse(n) || {
          fragment: null,
          host: null,
          isGenericURI: !1,
          query: null,
          scheme: null,
          userinfo: null,
        },
        a = r.host || "",
        i = a.split("."),
        l = i.length >= 3 ? i[0] : "",
        s = L(a, r.scheme || "", r.query),
        c = s.deserialize(r.query || "") || {},
        d = new Map(Object.entries(c)),
        m = P(
          {
            domain: a,
            fragment: r.fragment || "",
            fragmentSeparator: r.fragment === "",
            isGeneric: r.isGenericURI,
            originalRawQuery: r.query,
            path: r.path || "",
            port: r.port != null ? String(r.port) : "",
            protocol: (r.scheme || "").toLowerCase(),
            queryParams: d,
            serializer: s,
            subdomain: l,
            userInfo: (t = r == null ? void 0 : r.userinfo) != null ? t : "",
          },
          e,
        );
      return m;
    }
    function P(e, t, n, a) {
      n === void 0 &&
        (n = (c || (c = o("URISchemes"))).Options.INCLUDE_DEFAULTS);
      var i = { components: babelHelpers.extends({}, e), error: "", valid: !0 },
        l = i.components;
      if (!(c || (c = o("URISchemes"))).isAllowed(e.protocol, n, a))
        return (
          (i.valid = !1),
          (i.error =
            'The URI protocol "' + String(e.protocol) + '" is not allowed.'),
          i
        );
      if (!I(e.domain || ""))
        return (
          (i.valid = !1),
          (i.error = "This is an unsafe domain " + String(e.domain)),
          i
        );
      if (((l.port = (e.port != null && String(e.port)) || ""), e.userInfo))
        return (
          (i.valid = !1),
          (i.error =
            "Invalid URI: (userinfo is not allowed in a URI " +
            String(e.userInfo) +
            ")"),
          i
        );
      var s = t != null && t !== "" ? t : D(l, !1);
      return l.domain === "" && l.path.indexOf("\\") !== -1
        ? ((i.valid = !1),
          (i.error =
            "Invalid URI: (no domain but multiple back-slashes " + s + ")"),
          i)
        : !l.protocol && y.test(s)
          ? ((i.valid = !1),
            (i.error = "Invalid URI: (unsafe protocol-relative URI " + s + ")"),
            i)
          : l.domain !== "" && l.path !== "" && !l.path.startsWith("/")
            ? ((i.valid = !1),
              (i.error =
                "Invalid URI: (domain and pathwhere path lacks leading slash " +
                s +
                ")"),
              i)
            : (l.protocol !== "" &&
                l.protocol !== "file" &&
                !l.isGeneric &&
                !l.domain &&
                l.path !== "" &&
                (r("FBLogger")("ConstUriUtils").warn(
                  'invalid URI (protocol "' + l.protocol + '" with no domain)',
                ),
                (i.valid = !1),
                (i.error =
                  "Invalid URI: (protocol " + l.protocol + " with no domain)")),
              i);
    }
    var N = (function () {
      function t(e) {
        ((this.queryParams = new Map()),
          (this.domain = e.domain),
          (this.fragment = e.fragment),
          (this.fragmentSeparator = !!e.fragmentSeparator),
          (this.isGenericProtocol = !!e.isGeneric),
          (this.path = e.path),
          (this.originalRawQuery = e.originalRawQuery),
          (this.port = e.port),
          (this.protocol = e.protocol),
          (this.queryParams = e.queryParams),
          (this.serializer = e.serializer),
          (this.subdomain = e.subdomain));
      }
      var n = t.prototype;
      return (
        (n.addQueryParam = function (t, n) {
          if (t) {
            var e = this.getQueryParams();
            return (e.set(t, n), T(this, { queryParams: e }));
          }
          return this;
        }),
        (n.addQueryParams = function (t) {
          if (t.size > 0) {
            var e = this.getQueryParams();
            return (
              t.forEach(function (t, n) {
                e.set(n, t);
              }),
              T(this, { queryParams: e })
            );
          }
          return this;
        }),
        (n.addQueryParamString = function (t) {
          if (t) {
            var e = t.startsWith("?") ? t.slice(1) : t,
              n = this.getQueryParams();
            return (
              e.split("&").map(function (e) {
                var t = e.split("="),
                  r = t[0],
                  o = t[1];
                n.set(r, o);
              }),
              T(this, { queryParams: n })
            );
          }
          return this;
        }),
        (n.addTrailingSlash = function () {
          var e = this.getPath();
          return e.length > 0 && e[e.length - 1] !== "/"
            ? this.setPath(e + "/")
            : this;
        }),
        (n.getDomain = function () {
          return this.domain;
        }),
        (n.getFragment = function () {
          return this.fragment;
        }),
        (n.getOrigin = function () {
          var e = this.getPort();
          return (
            this.getProtocol() + "://" + this.getDomain() + (e ? ":" + e : "")
          );
        }),
        (n.getOriginalRawQuery = function () {
          return this.originalRawQuery;
        }),
        (n.getPath = function () {
          return this.path;
        }),
        (n.getPort = function () {
          return this.port;
        }),
        (n.getProtocol = function () {
          return this.protocol.toLowerCase();
        }),
        (n.getQualifiedUri = function () {
          if (!this.getDomain()) {
            var n,
              o =
                (n = typeof window != "undefined" ? window : self) == null ||
                (n = n.location) == null
                  ? void 0
                  : n.href;
            if (o == null)
              return (
                r("FBLogger")("ConstUriUtils")
                  .blameToPreviousFile()
                  .warn(
                    "Cannot get qualified URI for current URI as there is no current location",
                  ),
                null
              );
            (e || (e = r("ExecutionEnvironment"))).isInWorker &&
              o.startsWith("blob:") &&
              (o = o.substring(5, o.length));
            var a = o.slice(0, o.indexOf("/", o.indexOf(":") + 3));
            return t.getUri(a + this.toString());
          }
          return this;
        }),
        (n.getQueryParam = function (t) {
          var e = this.queryParams.get(t);
          if (typeof e == "string") return e;
          var n = JSON.stringify(e);
          return n == null ? n : JSON.parse(n);
        }),
        (n.getQueryData = function () {
          return Object.fromEntries(this.getQueryParams());
        }),
        (n.getQueryParams = function () {
          if (r("structuredClone") != null)
            return r("structuredClone")(this.queryParams);
          var e = JSON.stringify(Array.from(this.queryParams), function (e, t) {
              return Array.isArray(t)
                ? { __CUUArr: !0, value: babelHelpers.extends({}, t) }
                : t;
            }),
            t = JSON.parse(e, function (e, t) {
              return t != null && typeof t == "object" && t.__CUUArr
                ? Object.keys(t.value).reduce(function (e, n) {
                    return ((e[n] = t.value[n]), e);
                  }, [])
                : t;
            });
          return new Map(t);
        }),
        (n.getQueryString = function (t) {
          return (
            t === void 0 && (t = !1),
            x(
              this.domain,
              this.originalRawQuery,
              this.queryParams,
              !1,
              t,
              this.serializer,
            )
          );
        }),
        (n.getRegisteredDomain = function () {
          if (!this.getDomain()) return "";
          if (!this.isFacebookUri()) return null;
          var e = this.getDomain().split("."),
            t = e.indexOf("facebook");
          return (
            t === -1 && (t = e.indexOf("workplace")),
            e.slice(t).join(".")
          );
        }),
        (n.getSerializer = function () {
          return this.serializer;
        }),
        (n.getSubdomain = function () {
          return this.subdomain;
        }),
        (n.getUnqualifiedUri = function () {
          if (this.getDomain()) {
            var e = this.toString();
            return t.getUri(e.slice(e.indexOf("/", e.indexOf(":") + 3)));
          }
          return this;
        }),
        (t.getUri = function (n) {
          var e = n.trim(),
            o = m.get(e);
          if (o == null) {
            var a = $(e);
            if (a.valid) ((o = new t(a.components)), m.set(e, o));
            else
              return (
                r("FBLogger")("ConstUriUtils")
                  .blameToPreviousFrame()
                  .warn(a.error),
                null
              );
          }
          return o;
        }),
        (t.getUriOrThrow = function (n) {
          return r("nullthrows")(t.getUri(n));
        }),
        (t.getUribyObject = function (n, o) {
          var e = D(n, o),
            a = m.get(e);
          if (a == null) {
            o && (n.originalRawQuery = R(n.queryParams, n.serializer));
            var i = P(n);
            if (i.valid) ((a = new t(i.components)), m.set(e, a));
            else return (r("FBLogger")("ConstUri").mustfix(i.error), null);
          }
          return a;
        }),
        (n.hasFragmentSeparator = function () {
          return this.fragmentSeparator;
        }),
        (n.isEmpty = function () {
          return !(
            this.getPath() ||
            this.getProtocol() ||
            this.getDomain() ||
            this.getPort() ||
            this.queryParams.size > 0 ||
            this.getFragment()
          );
        }),
        (n.isFacebookUri = function () {
          var e = this.toString();
          return e === ""
            ? !1
            : !this.getDomain() && !this.getProtocol()
              ? !0
              : (["https", "http"].indexOf(this.getProtocol()) !== -1 &&
                  (p.test(this.getDomain()) ||
                    _.test(this.getDomain()) ||
                    f.test(this.getDomain()) ||
                    g.test(this.getDomain()))) ||
                h.test(this.getDomain());
        }),
        (n.isGeneric = function () {
          return this.isGenericProtocol;
        }),
        (n.isSameOrigin = function (t) {
          return r("isSameOrigin")(this, t);
        }),
        (n.isSubdomainOfDomain = function (n) {
          var e = t.getUri(n);
          return e != null && k(this.domain, n);
        }),
        (n.isSecure = function () {
          return this.getProtocol() === "https";
        }),
        (n.removeQueryParams = function (t) {
          if (Array.isArray(t) && t.length > 0) {
            var e = this.getQueryParams();
            return (
              t.map(function (t) {
                return e.delete(t);
              }),
              T(this, { queryParams: e })
            );
          }
          return this;
        }),
        (n.removeQueryParam = function (t) {
          if (t) {
            var e = this.getQueryParams();
            return (e.delete(t), T(this, { queryParams: e }));
          }
          return this;
        }),
        (n.removeSubdomain = function () {
          var e = this.getQualifiedUri();
          if (e == null) return null;
          var t = e.getDomain(),
            n = t.split(".");
          return (
            n.length >= 3 && (n = n.slice(-2)),
            T(e, { domain: n.join("."), subdomain: "" })
          );
        }),
        (n.replaceQueryParam = function (t, n) {
          if (t) {
            var e = this.getQueryParams();
            return (e.set(t, n), T(this, { queryParams: e }));
          }
          return this;
        }),
        (n.replaceQueryParams = function (t) {
          return T(this, { queryParams: t });
        }),
        (n.replaceQueryParamString = function (t) {
          if (t != null) {
            var e = t.startsWith("?") ? t.slice(1) : t,
              n = this.getQueryParams();
            return (
              e.split("&").map(function (e) {
                var t = e.split("="),
                  r = t[0],
                  o = t[1];
                n.set(r, o);
              }),
              T(this, { queryParams: n })
            );
          }
          return this;
        }),
        (n.setDomain = function (t) {
          if (t) {
            var e = t.split("."),
              n = e.length >= 3 ? e[0] : "";
            return T(this, { domain: t, subdomain: n });
          }
          return this;
        }),
        (n.setFragment = function (t) {
          return t === "#"
            ? T(this, { fragment: "", fragmentSeparator: !0 })
            : T(this, { fragment: t, fragmentSeparator: t !== "" });
        }),
        (n.setPath = function (t) {
          return t != null ? T(this, { path: t }) : this;
        }),
        (n.setPort = function (t) {
          return t ? T(this, { port: t }) : this;
        }),
        (n.setProtocol = function (t) {
          return t ? T(this, { protocol: t }) : this;
        }),
        (n.setSecure = function (t) {
          return this.setProtocol(t ? "https" : "http");
        }),
        (n.setSubDomain = function (t) {
          if (t) {
            var e = this.getQualifiedUri();
            if (e == null) return null;
            var n = e.getDomain(),
              r = n.split(".");
            return (
              r.length >= 3 ? (r[0] = t) : r.unshift(t),
              T(e, { domain: r.join("."), subdomain: t })
            );
          }
          return this;
        }),
        (n.stripTrailingSlash = function () {
          return this.setPath(this.getPath().replace(/\/$/, ""));
        }),
        (n.qualifyDomain = function (t) {
          if (!this.getDomain()) {
            var e = t;
            return (
              e == null && (e = this.getQualifiedUri()),
              e == null
                ? this
                : T(this, { domain: e.getDomain(), protocol: e.getProtocol() })
            );
          }
          return this;
        }),
        (t.$1 = function (t) {
          var e = t;
          for (var n of v) e = n(e);
          return e;
        }),
        (t.$2 = function (t, n) {
          var e = n;
          for (var r of S) e = r(t, e);
          return e;
        }),
        (n.$3 = function (n, r) {
          return (
            r === void 0 && (r = !1),
            D(
              {
                domain: t.$1(this.domain),
                fragment: this.fragment,
                fragmentSeparator: this.fragmentSeparator,
                isGeneric: this.isGenericProtocol,
                originalRawQuery: this.originalRawQuery,
                path: this.path,
                port: this.port,
                protocol: this.protocol,
                queryParams: t.$2(this.domain, this.queryParams),
                serializer: n,
                subdomain: this.subdomain,
                userInfo: "",
              },
              !1,
              r,
            )
          );
        }),
        (n.toStringRawQuery = function () {
          return (
            this.rawStringValue == null &&
              (this.rawStringValue = this.$3(
                r("PHPQuerySerializerNoEncoding"),
              )),
            this.rawStringValue
          );
        }),
        (n.toString = function () {
          return (
            this.stringValue == null &&
              (this.stringValue = this.$3(this.serializer)),
            this.stringValue
          );
        }),
        (n.toStringPreserveQuery = function () {
          return this.$3(this.serializer, !0);
        }),
        (t.isValidUri = function (n) {
          var e = m.get(n);
          if (e != null) return !0;
          var r = $(n);
          return r.valid ? (m.set(n, new t(r.components)), !0) : !1;
        }),
        t
      );
    })();
    function M(e) {
      return e instanceof N ? e : null;
    }
    function w(e) {
      v.push(e);
    }
    function A(e) {
      S.push(e);
    }
    var F = N.getUri,
      O = N.getUriOrThrow,
      B = N.isValidUri;
    ((l.isSubdomainOfDomain = k),
      (l.isConstUri = M),
      (l.registerDomainFilter = w),
      (l.registerQueryParamsFilter = A),
      (l.getUri = F),
      (l.getUriOrThrow = O),
      (l.isValidUri = B));
  },
  98,
);
