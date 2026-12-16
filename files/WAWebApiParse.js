__d(
  "WAWebApiParse",
  [
    "WAArrayBufferUtils",
    "WABase64",
    "WABinary",
    "WALogger",
    "WAWebABProps",
    "WAWebApi",
    "WAWebApiParseUtils",
    "WAWebBroadcastApiParse",
    "WAWebExternalCtxConfig",
    "WAWebNewsletterApiParse",
    "WAWebNewsletterStatusApiParse",
    "WAWebOrgInviteLinkApiParse",
    "WAWebPaymentLinkUrlMetaData",
    "WAWebPhoneNumberSearch",
    "WAWebRegistrationCampaignConstants",
    "WAWebSharableEventLinkApiParse",
    "WAWebStatusApiParse",
    "WAWebUsernameGatingUtils",
    "WAWebUsernameTypes",
    "WAWebVoipGroupCallAccentColors",
    "WAWebWamEnumDeepLinkType",
    "getErrorSafe",
    "gkx",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["phone"],
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f = new RegExp(
        "^" +
          (_ = o("WAWebApiParseUtils")).ORIGIN +
          _.OPTIONAL_PATH_PART +
          "/accept/?\\?code=(\\w+)(?:&.*)?$",
        "i",
      ),
      g = /^https?:\/\/chat\.whatsapp\.com\/invite\/(\w+)(?:\?.*)?$/i,
      h = /^https?:\/\/chat\.whatsapp\.com\/(\w+)(?:\?.*)?$/i,
      y = /^whatsapp:\/\/chat\/?\?code=(\w+)(?:&.*)?$/i;
    function C(e) {
      var t = ft(e),
        n = e.match(f);
      if (n)
        return babelHelpers.extends(
          { code: n[2], url: n[1] || "/" },
          t != null && { utm: t },
        );
      if (((n = e.match(g)), n))
        return babelHelpers.extends({ code: n[1] }, t != null && { utm: t });
      if (((n = e.match(h)), n))
        return babelHelpers.extends({ code: n[1] }, t != null && { utm: t });
      if (((n = e.match(y)), n))
        return babelHelpers.extends({ code: n[1] }, t != null && { utm: t });
    }
    var b = "utm_source",
      v = "utm_campaign",
      S = [
        "utm_source",
        "utm_campaign",
        "text",
        "phone",
        "source",
        "context",
        "icebreaker",
        "source_url",
        "type",
        "token",
        "attachment_uris",
        "username",
        "jid",
        "lid",
        "signup_id",
        "dp",
      ];
    function R(e) {
      return S.find(function (t) {
        return t === e;
      });
    }
    var L = /^\d{1,20}$/,
      E = 32;
    function k(e) {
      if (!(!e || typeof e != "string")) {
        var t = o("WABinary").Binary.build(e);
        if (
          !(
            t.size() >
            o("WAWebABProps").getABPropConfigValue("ctwa_data_max_length")
          )
        )
          return t.readBuffer();
      }
    }
    function I(e, t) {
      var n = e,
        r = o("WABinary").numUtf8Bytes(n);
      r > E ||
        (t.conversionTuple == null
          ? (t.conversionTuple = { conversionSource: n })
          : (t.conversionTuple.conversionSource = n));
    }
    function T(e, t, n) {
      e: {
        if (e === "source_url") {
          n.ctwaContextLinkData != null
            ? (n.ctwaContextLinkData.sourceUrl = t)
            : (n.ctwaContextLinkData = { sourceUrl: t });
          break e;
        }
        if (e === "context") {
          n.ctwaContextLinkData != null
            ? (n.ctwaContextLinkData.context = t)
            : (n.ctwaContextLinkData = { context: t });
          break e;
        }
        if (e === "icebreaker") {
          n.ctwaContextLinkData != null
            ? (n.ctwaContextLinkData.icebreaker = t)
            : (n.ctwaContextLinkData = { icebreaker: t });
          break e;
        }
        break e;
      }
    }
    function D(e) {
      if (e != null && e.split(".").length === 3) {
        var t = e.split(".")[1].replace(/\s/g, "");
        try {
          var n = o("WABase64").decodeB64UrlSafe(t);
          return JSON.parse(o("WAArrayBufferUtils").arrayBufferToString(n));
        } catch (e) {
          return (
            o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "parseCTWADeeplinkToken: failed to parse token",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("ctwa-deeplink-token-parse-error")
              .tags("ctwa-error"),
            {}
          );
        }
      }
      return {};
    }
    function x(e) {
      var t = {};
      return (
        Object.keys(e).forEach(function (n) {
          var r = e[n];
          if (r != null)
            switch (n) {
              case "source": {
                I(r, t);
                break;
              }
              case "source_url":
              case "context":
              case "icebreaker": {
                T(n, r, t);
                break;
              }
              default:
                (n === "phone" || n === "text" || n === "type") && (t[n] = r);
            }
        }),
        t
      );
    }
    function $(e, t) {
      var n = {},
        a = !1;
      if (
        (new URLSearchParams(e).forEach(function (e, t) {
          var r = R(t.toLowerCase());
          if (r != null)
            switch (r) {
              case "source": {
                I(e, n);
                break;
              }
              case "source_url":
              case "context":
              case "icebreaker":
                T(r, e, n);
                break;
              case "utm_campaign":
                n.utm != null
                  ? (n.utm.campaign = e)
                  : (n.utm = { campaign: e });
                break;
              case "utm_source":
                n.utm != null ? (n.utm.source = e) : (n.utm = { source: e });
                break;
              case "token": {
                var i = D(e),
                  l = x(i);
                ((n = babelHelpers.extends({}, n, l)), (a = !0));
                break;
              }
              case "attachment_uris":
                n.attachmentUris = e.split(",");
                break;
              case "jid":
                n.jid = e;
                break;
              case "lid":
                n.lid = e;
                break;
              case "username":
                {
                  var s = e.split(":"),
                    u = s[0],
                    c = s[1];
                  ((n.username = u),
                    c != null &&
                      (o("WAWebUsernameTypes").isUsernameKey(c)
                        ? (n.usernameKey = c)
                        : (n.invalidUsernameKey = !0)));
                }
                break;
              case "signup_id":
                L.test(e) && (n.signupId = e);
                break;
              case "dp":
                e === "1" && (n.fromDefaultProtocol = !0);
                break;
              default:
                n[r] = e;
            }
        }),
        a &&
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "parseMsgSendParams:parsed values",
              ])),
          ),
        n.phone != null &&
          n.phone !== "" &&
          ((n.phone = ut(n.phone)),
          n.ctwaContextLinkData && (n.ctwaContextLinkData.phone = n.phone)),
        n.ctwaContextLinkData == null)
      ) {
        var i = dt(t);
        i != null && (n.partnertoken = i);
      }
      if (
        !r("isStringNullOrEmpty")(n.phone) ||
        !r("isStringNullOrEmpty")(n.text) ||
        (n.attachmentUris != null && n.attachmentUris.length > 0) ||
        !r("isStringNullOrEmpty")(n.username)
      )
        return n;
    }
    var P = /^whatsapp:\/\/newchat\/?$/i,
      N = /^whatsapp:\/\/newgroup\/?$/i,
      M = /^whatsapp:\/\/chatOpen\/?(\?.*)?$/i,
      w = /^whatsapp:\/\/callActive\/?(\?.*)?$/i,
      A = /^whatsapp:\/\/appOpen\/?(\?.*)?$/i,
      F = /^whatsapp:\/\/oidc_callback\/?(\?.*)?$/i,
      O = /^whatsapp-smb:\/\/biz_ai_oauth_callback\/?(\?.*)?$/i,
      B = "https://b.whatsapp.com/oauth/biz_ai_redirect",
      W = "access_denied",
      q = "zoho_bookings_no_account";
    function U(e) {
      var t = e.match(M);
      if (!t) return null;
      var n = new URLSearchParams(t[1]),
        a = n.get("lid");
      if (r("isStringNullOrEmpty")(a))
        return { resultType: o("WAWebApi").APICmd.INVALID };
      var i = a.includes("@") ? a : a + "@lid",
        l = n.get("session"),
        s = { lid: i };
      return (
        r("isStringNullOrEmpty")(l) || (s.session = l),
        n.get("dp") === "1" && (s.fromDefaultProtocol = !0),
        { resultType: o("WAWebApi").APICmd.CHAT_OPEN, data: s }
      );
    }
    function V(e) {
      return w.test(e)
        ? { resultType: o("WAWebApi").APICmd.CALL_ACTIVE }
        : null;
    }
    function H(e) {
      var t = e.match(A);
      if (!t) return null;
      var n = new URLSearchParams(t[1]),
        a = n.get("session");
      return babelHelpers.extends(
        { resultType: o("WAWebApi").APICmd.APP_OPEN },
        !r("isStringNullOrEmpty")(a) && { data: { session: a } },
      );
    }
    function G(e) {
      var t = e.match(F);
      if (!t) return null;
      var n = new URLSearchParams(t[1]),
        a = n.get("code"),
        i = n.get("state");
      return r("isStringNullOrEmpty")(a) || r("isStringNullOrEmpty")(i)
        ? { resultType: o("WAWebApi").APICmd.INVALID }
        : {
            resultType: o("WAWebApi").APICmd.OIDC_CALLBACK,
            data: { code: a, state: i },
          };
    }
    function z(e) {
      var t = e.match(O);
      if (!t) return null;
      var n = new URLSearchParams(t[1]),
        a = n.get("code"),
        i = n.get("error"),
        l = n.get("state");
      if (r("isStringNullOrEmpty")(l))
        return { resultType: o("WAWebApi").APICmd.INVALID };
      var s = j(n, l);
      return s != null
        ? {
            resultType: o("WAWebApi").APICmd.BIZ_AI_OAUTH_CALLBACK,
            data: { callbackUrl: s, code: null, error: null, state: l },
          }
        : r("isStringNullOrEmpty")(i)
          ? r("isStringNullOrEmpty")(a)
            ? r("isStringNullOrEmpty")(n.get("plugin_id"))
              ? { resultType: o("WAWebApi").APICmd.INVALID }
              : {
                  resultType: o("WAWebApi").APICmd.BIZ_AI_OAUTH_CALLBACK,
                  data: {
                    code: null,
                    error: "brokered_callback_incomplete",
                    state: l,
                  },
                }
            : {
                resultType: o("WAWebApi").APICmd.BIZ_AI_OAUTH_CALLBACK,
                data: { code: a, error: null, state: l },
              }
          : {
              resultType: o("WAWebApi").APICmd.BIZ_AI_OAUTH_CALLBACK,
              data: { code: null, error: i, state: l },
            };
    }
    function j(e, t) {
      var n = e.get("plugin_id"),
        o = e.get("bizai_nonce"),
        a = e.get("connection_id"),
        i = e.get("error");
      if (r("isStringNullOrEmpty")(n) || r("isStringNullOrEmpty")(a))
        return null;
      var l = !r("isStringNullOrEmpty")(i);
      if (
        (r("isStringNullOrEmpty")(o) && !l) ||
        (i === W && K(e.get("error_data")) !== q)
      )
        return null;
      var s = new URL(B);
      if (
        (s.searchParams.set("state", t),
        s.searchParams.set("plugin_id", n),
        r("isStringNullOrEmpty")(o) || s.searchParams.set("bizai_nonce", o),
        s.searchParams.set("connectionId", a),
        !r("isStringNullOrEmpty")(i))
      ) {
        s.searchParams.set("error", i);
        var u = e.get("error_data");
        r("isStringNullOrEmpty")(u) || s.searchParams.set("errorData", u);
      }
      return s.toString();
    }
    function K(e) {
      if (r("isStringNullOrEmpty")(e)) return null;
      try {
        var t = JSON.parse(e);
        return t != null && typeof t == "object" && typeof t.key == "string"
          ? t.key
          : null;
      } catch (e) {
        return null;
      }
    }
    var Q = /^whatsapp:\/\/newcall\/?(\?.*)?$/i,
      X = new RegExp(
        "^" + _.ORIGIN + _.OPTIONAL_PATH_PART + "/forward/?\\?(.+)$",
        "i",
      ),
      Y = new RegExp(
        "^" + _.ORIGIN + _.OPTIONAL_PATH_PART + "/send/?\\?(.+)$",
        "i",
      ),
      J = /^https?:\/\/api\.whatsapp\.com\/send\/?\?(.+)$/i,
      Z = /^whatsapp:\/\/send\/?\?(.*)$/i,
      ee =
        /^https?:\/\/wa\.me\/([0-9.]{1,20})\/signup\/([^/?]+)\/?(?:\?(.+))?$/i,
      te = /^https?:\/\/wa\.me\/?(?:([0-9.]{0,20}))\/?\??(.+)?$/i,
      ne = /^https?:\/\/wa\.me\/?(?:([0-9a-z.]{5,35}))?\/?\??(.+)?$/i,
      re =
        /^https?:\/\/wa\.me\/?@?(?:([0-9a-z._]{3,30}))(?::([^?/]+))?(\/?\?(.*))?$/i,
      oe = /^https?:\/\/wa\.me\/settings\/?(?:\?.*)?$/i,
      ae = /^https?:\/\/wa\.me\/p\/([0-9]{0,20})\/([0-9]{0,20})$/i,
      ie = /^whatsapp:\/\/product\/([0-9]{0,20})\/([0-9]{0,20})$/i,
      le = new RegExp(
        "^" +
          _.ORIGIN +
          _.OPTIONAL_NON_CAPTURING_PATH_PART +
          "/product/([0-9]{0,20})/([0-9]{0,20})$",
        "i",
      ),
      se = /^https?:\/\/wa\.me\/p\/([0-9]{0,20})\/([0-9]{0,20})(\/?\?.*)$/i,
      ue = /^whatsapp:\/\/product\/([0-9]{0,20})\/([0-9]{0,20})(\/?\?.*)$/i,
      ce = new RegExp(
        "^" +
          _.ORIGIN +
          _.OPTIONAL_NON_CAPTURING_PATH_PART +
          "/product/([0-9]{0,20})/([0-9]{0,20})(/?.*)$",
        "i",
      ),
      de = /^https?:\/\/wa\.me\/p\/([^\/]{0,200})\/([0-9]{0,20})$/i,
      me = /^whatsapp:\/\/product\/([^\/]{0,200})\/([0-9]{0,20})$/i,
      pe = new RegExp(
        "^" +
          _.ORIGIN +
          _.OPTIONAL_NON_CAPTURING_PATH_PART +
          "/product/([^/]{0,200})/([0-9]{0,20})$",
        "i",
      ),
      _e = /^https?:\/\/wa\.me\/p\/([^\/]{0,200})\/([0-9]{0,20})(\/?\?.*)$/i,
      fe = /^whatsapp:\/\/product\/([^\/]{0,200})\/([0-9]{0,20})(\/?\?.*)$/i,
      ge = new RegExp(
        "^" +
          _.ORIGIN +
          _.OPTIONAL_NON_CAPTURING_PATH_PART +
          "/product/([^/]{0,200})/([0-9]{0,20})(/?.*)$",
        "i",
      ),
      he = /^https?:\/\/wa\.me\/biz-add-product\/?(.+)$/i,
      ye = /^whatsapp-smb:\/\/advertise\/?(.+)$/i,
      Ce = /^whatsapp-smb:\/\/manage-ads\/?(?:\?.*)?$/,
      be = /^whatsapp-smb:\/\/pix\/?(?:\?.*)?$/i,
      ve = /^https?:\/\/wa\.me\/pay\/br\/merchant\/pix\/add\/?(.+)$/i,
      Se = /^https?:\/\/faq\.whatsapp\.com\/1013401987232838\/?(.+)$/i,
      Re = new RegExp(
        "^" +
          _.ORIGIN +
          _.OPTIONAL_PATH_PART +
          "/pay/br/merchant/pix/add/?(.+)$",
        "i",
      ),
      Le = new RegExp(
        "^" +
          _.ORIGIN +
          _.OPTIONAL_NON_CAPTURING_PATH_PART +
          "/pay/br/add-pix-key/?(?:[?#].*)?$",
        "i",
      ),
      Ee = /^whatsapp:\/\/pay\/br\/add-pix-key\/?(?:[?#].*)?$/i,
      ke = new RegExp(
        "^" +
          _.ORIGIN +
          _.OPTIONAL_NON_CAPTURING_PATH_PART +
          "/pay/br/add-pix-key/([A-Za-z0-9_-]{1,64})/?(?:[?#].*)?$",
        "i",
      ),
      Ie =
        /^whatsapp:\/\/pay\/br\/add-pix-key\/([A-Za-z0-9_-]{1,64})\/?(?:[?#].*)?$/i,
      Te = new RegExp(
        "^(?:" +
          _.ORIGIN +
          _.OPTIONAL_NON_CAPTURING_PATH_PART +
          "|whatsapp://)/?pay/br/add-pix-key/[^?#]+(?:[?#].*)?$",
        "i",
      ),
      De = /^whatsapp-smb:\/\/biztab\/manage-data-sharing\/?(?:\?.*)?$/i,
      xe = /^whatsapp-smb:\/\/biz-agents-onboarding\/?(?:\?.*)?$/i,
      $e = /^whatsapp-smb:\/\/biz-broadcast-audience-modal\/?(?:\?.*)?$/i,
      Pe = /^whatsapp-smb:\/\/biz-broadcast-home\/?(?:\?.*)?$/i,
      Ne = new RegExp("^" + _.ORIGIN + "/biz-broadcast-home/?(?:\\?.*)?$", "i"),
      Me = /^[a-z0-9_]{1,64}$/i;
    function we(e) {
      return e != null && Me.test(e);
    }
    var Ae = /^whatsapp-smb:\/\/business-broadcast\/?(?:\?.*)?$/i,
      Fe = new RegExp("^" + _.ORIGIN + "/business-broadcast/?(?:\\?.*)?$", "i"),
      Oe = /^whatsapp-smb:\/\/marketingmessages\/?(?:\?.*)?$/i,
      Be = new RegExp("^" + _.ORIGIN + "/marketingmessages/?(?:\\?.*)?$", "i"),
      We = /^https?:\/\/wa\.me\/biz-catalog-settings\/?(.+)$/i,
      qe = /^https?:\/\/wa\.me\/biz-catalog-boost\/?(.+)$/i,
      Ue = /^whatsapp:\/\/message_yourself\/?(?:\?.*)?$/i,
      Ve = /^https?:\/\/wa\.me\/message_yourself\/?(?:\?.*)?$/i,
      He = new RegExp(
        "^" + _.ORIGIN + _.OPTIONAL_PATH_PART + "/calluser/?\\?(.+)$",
        "i",
      ),
      Ge = /^https?:\/\/wa\.me\/call\/([^/?]+)\/?(?:\?.*)?$/i,
      ze = new RegExp(
        "^" +
          _.ORIGIN +
          _.OPTIONAL_NON_CAPTURING_PATH_PART +
          "/reg/wacom[/\\?]{0,2}(.*)$",
        "i",
      ),
      je = [ae, ie, de, me],
      Ke = [le, pe],
      Qe = [ce, ge],
      Xe = [se, ue, _e, fe],
      Ye = [].concat(je, Ke, Qe, Xe);
    function Je(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = e.match(t[n]);
        if (r) return r;
      }
    }
    function Ze(e) {
      return Je(e, Ye) != null;
    }
    var et = new RegExp(
        "^" + _.ORIGIN + _.OPTIONAL_NON_CAPTURING_PATH_PART + "/push/",
        "i",
      ),
      tt = /^https?:\/\/wa\.me\/c\/([0-9]{0,20})(?:\?.*)?$/i,
      nt = /^whatsapp:\/\/catalog\/([0-9]{0,20})(?:\?.*)?$/i,
      rt = new RegExp(
        "^" +
          _.ORIGIN +
          _.OPTIONAL_NON_CAPTURING_PATH_PART +
          "/catalog/([0-9]{0,20})?$",
        "i",
      ),
      ot = new RegExp(
        "^" +
          _.ORIGIN +
          _.OPTIONAL_NON_CAPTURING_PATH_PART +
          "/catalog/([0-9]{0,20})(/?.*)?$",
        "i",
      );
    function at(e) {
      return [tt, nt, rt, ot].some(function (t) {
        return e.match(t);
      });
    }
    var it = /^https?:\/\/wa\.me\/favorites\/?(?:\\?.*)?$/i,
      lt = new RegExp(
        "^" +
          _.ORIGIN +
          _.OPTIONAL_NON_CAPTURING_PATH_PART +
          "/favorites/?(?:\\?.*)?$",
        "i",
      );
    function st(e) {
      if (o("WAWebUsernameGatingUtils").usernameSearchEnabled()) {
        var t = e.match(re);
        if (t) {
          var n = null;
          t[1] && (n = { username: t[1] });
          var r = t[2];
          if (
            (r != null &&
              (o("WAWebUsernameTypes").isUsernameKey(r)
                ? (n = babelHelpers.extends({}, n, { usernameKey: r }))
                : (n = babelHelpers.extends({}, n, {
                    invalidUsernameKey: !0,
                  }))),
            t[3])
          ) {
            var a = $(t[3], e);
            a != null && (n = babelHelpers.extends({}, n, a));
          }
          if (n != null) {
            var i = dt(e);
            i != null && (n = babelHelpers.extends({}, n, { partnertoken: i }));
          }
          return n;
        }
      }
    }
    function ut(e) {
      return e.replace(/\D/g, "") + "@c.us";
    }
    function ct(t) {
      var n = t.match(Y);
      if (n) {
        var r = $(n[2], t);
        if (r) return ((r.url = n[1] || "/"), r);
      }
      if (((n = t.match(J)), n || ((n = t.match(Z)), n))) return $(n[1], t);
      if (((n = t.match(ee)), n)) {
        var a = { phone: ut(n[1]) },
          i = n[2];
        if ((L.test(i) && (a.signupId = i), n[3])) {
          var l = $(n[3], t);
          if (l) {
            var s = l.phone,
              u = babelHelpers.objectWithoutPropertiesLoose(l, e);
            a = babelHelpers.extends({}, a, u);
          }
        }
        var c = dt(t);
        return (c != null && (a.partnertoken = c), a);
      }
      if (((n = t.match(te)), n)) {
        var d,
          m = t.match(ne);
        if (
          (n[1]
            ? (d = { phone: ut(n[1]) })
            : m &&
              m[1] &&
              !m[2] &&
              ((d = { url: t, customUrl: m[1] }),
              (d = babelHelpers.extends({}, d, st(t)))),
          n[2])
        ) {
          var p = $(n[2], t);
          p && (d = babelHelpers.extends({}, d, p));
        }
        if (d) {
          var _ = dt(t);
          _ != null && (d.partnertoken = _);
        }
        if (d != null || !o("WAWebUsernameGatingUtils").usernameSearchEnabled())
          return d;
      }
      return st(t);
    }
    function dt(e) {
      var t = o("WAWebExternalCtxConfig").getExternalCtxUrlParamNames(),
        n = new URL(e);
      for (var r of t) {
        var a = n.searchParams.get(r);
        if (a != null) return a;
      }
      return null;
    }
    var mt = /^https?:\/\/wa\.me\/community\/create\/?(\?(.*))?$/i;
    function pt(e) {
      var t = e.match(mt);
      if (t) {
        var n = new URLSearchParams(t[1]).get("entrypoint");
        return { url: "/", entrypointType: n };
      }
    }
    function _t(e, t) {
      var n = { catalogOwnerJid: e[1] + "@s.whatsapp.net" },
        r = dt(t);
      return (r != null && (n.partnertoken = r), n);
    }
    function ft(e) {
      var t = new URLSearchParams(e),
        n = t.get(b),
        r = t.get(v);
      if (r == null && n == null) return null;
      var o = {};
      return (n != null && (o.source = n), r != null && (o.campaign = r), o);
    }
    function gt(e) {
      var t = e.match(tt) || e.match(nt);
      if (t) return _t(t, e);
      if (((t = e.match(rt)), t))
        return babelHelpers.extends({}, _t(t, e), { url: "/" });
      if (((t = e.match(ot)), t)) {
        var n = ft(t[2]);
        return babelHelpers.extends({}, _t(t, e), n != null && { utm: n }, {
          url: "/",
        });
      }
    }
    function ht(e, t) {
      var n = { productId: e[1], businessOwnerJid: e[2] + "@s.whatsapp.net" },
        r = dt(t);
      return (r != null && (n.partnertoken = r), n);
    }
    function yt(e) {
      var t = Je(e, je);
      if (t) return ht(t, e);
      if (((t = Je(e, Ke)), t))
        return babelHelpers.extends({}, ht(t, e), { url: "/" });
      if (((t = Je(e, Qe)), t)) {
        var n = ft(t[3]);
        return babelHelpers.extends({}, ht(t, e), n != null && { utm: n }, {
          url: "/",
        });
      }
      if (((t = Je(e, Xe)), t)) {
        var r = ft(t[3]);
        return babelHelpers.extends({}, ht(t, e), r != null && { utm: r });
      }
    }
    function Ct(e) {
      var t = e.match(et);
      if (t) return { url: "/" };
    }
    function bt(e) {
      var t = new URLSearchParams(e),
        n = t.get("wa_campaign_id");
      if (!(n == null || n === "")) {
        var r = t.get("wa_campaign_type");
        return r == null || r === ""
          ? null
          : { campaignId: n, campaignType: r };
      }
    }
    function vt(e) {
      var t = e.match(ye);
      if (t) return bt(t[1]);
    }
    function St(e) {
      var t = e.match(he);
      if (t) return bt(t[1]);
    }
    function Rt(e) {
      var t = e.match(ve),
        n = null;
      if ((t ? (n = t[1]) : ((t = e.match(Re)), t && (n = t[2])), n != null)) {
        var r = bt(n);
        if (r)
          return {
            resultType: "BRAZIL_PAYMENTS",
            data: babelHelpers.extends({}, r, {
              subType: o("WAWebApi").BrazilPaymentResultSubtype.PIX_ONBOARDING,
            }),
          };
      }
      if (((t = e.match(Se)), t)) {
        var a = bt(t[1]);
        if (a)
          return {
            resultType: "BRAZIL_PAYMENTS",
            data: babelHelpers.extends({}, a, {
              subType: o("WAWebApi").BrazilPaymentResultSubtype.PIX_FAQ,
            }),
          };
      }
      return null;
    }
    function Lt(e) {
      var t,
        n = (t = e.match(ke)) != null ? t : e.match(Ie);
      return n
        ? Et(n[1])
        : Te.test(e) || Le.test(e) || Ee.test(e)
          ? Et(null)
          : null;
    }
    function Et(e) {
      return {
        resultType: "BRAZIL_ADD_PIX_KEY",
        data: babelHelpers.extends({}, e != null ? { code: e } : {}, {
          url: "/",
        }),
      };
    }
    function kt(e) {
      var t = e.match(We);
      if (t) {
        var n = bt(t[1]);
        if ((n == null ? void 0 : n.campaignType) === "chat_psa")
          return {
            deepLinkType: o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE
              .DEEP_LINK_CATALOG_SETTINGS,
          };
      }
      var r = e.match(qe);
      if (r) {
        var a = bt(r[1]);
        if ((a == null ? void 0 : a.campaignType) === "chat_psa")
          return {
            deepLinkType: o("WAWebWamEnumDeepLinkType").DEEP_LINK_TYPE
              .DEEP_LINK_BOOST_CATALOG,
          };
      }
    }
    function It(e) {
      return o("WAWebPaymentLinkUrlMetaData").getPaymentLinkUrlMetaData(e);
    }
    var Tt = /^https?:\/\/wa\.me\/stickerpack\/meta-avatar$/i,
      Dt = /^https?:\/\/wa\.me\/edit-profile-picture$/i,
      xt =
        /^(?:https?:\/\/wa\.me\/set-about|whatsapp:\/\/set-about)\/?(?:\?.*)?$/i,
      $t =
        /^(?:https?:\/\/wa\.me\/profile\/username|whatsapp:\/\/profile\/username)(?:\?.*)?$/i,
      Pt = /^https?:\/\/wa\.me\/stickerpack\/(?!meta-avatar)/i;
    function Nt(e) {
      var t = e.match(Pt);
      return t != null;
    }
    function Mt(e) {
      var t = e.match(Tt);
      return !!t;
    }
    var wt = /^https?:\/\/wa\.me\/ais\/(\d{14,20})\/?(\?.*)?$/i,
      At = new RegExp(
        "^" +
          _.ORIGIN +
          _.OPTIONAL_NON_CAPTURING_PATH_PART +
          "/ais/(\\d{14,20})/?(\\?.*)?$",
        "i",
      );
    function Ft(e) {
      var t,
        n,
        r = (
          (t = (n = e.match(wt)) != null ? n : e.match(At)) != null ? t : []
        )[1];
      return r
        ? { resultType: o("WAWebApi").APICmd.UGC_BOT, data: { fbid: r } }
        : null;
    }
    var Ot = /^https?:\/\/wa\.me\/(?:hatch|muse)\/link(?:\?(.*))?$/i,
      Bt = new RegExp(
        "^" +
          _.ORIGIN +
          _.OPTIONAL_NON_CAPTURING_PATH_PART +
          "/(?:hatch|muse)/link(?:\\?(.*))?$",
        "i",
      );
    function Wt(e) {
      var t,
        n = (t = e.match(Ot)) != null ? t : e.match(Bt);
      if (n != null) {
        var r = null;
        if (n[1] != null) {
          var a = new URLSearchParams(n[1]);
          r = a.get("token");
        }
        return {
          resultType: o("WAWebApi").APICmd.HATCH_LINK,
          data: { token: r },
        };
      }
      return null;
    }
    function qt(e) {
      if (Nt(e)) {
        var t = new URL(e),
          n = t.pathname.split("/"),
          r = n[0],
          o = n[1],
          a = n[2];
        return a;
      }
    }
    function Ut(e) {
      var t = e.match(Pt);
      if (t) {
        var n = qt(e);
        return { resultType: "STICKER_PACK", data: { url: n } };
      }
    }
    var Vt = /^https:\/\/call\.whatsapp\.com\/(video|voice)\/(\w+)(?:\?.*)?$/i,
      Ht = /^whatsapp:\/\/call\/(video|voice)\/(\w+)(?:\?.*)?$/i,
      Gt = new RegExp(
        "^" + _.ORIGIN + "/call/(video|voice)/(\\w+)(?:\\?.*)?$",
        "i",
      ),
      zt =
        /^https:\/\/web\.whatsapp\.com\/call\/(video|voice)\/(\w+)(?:\?.*)?$/i,
      jt =
        /^https:\/\/dev-web\.whatsapp\.com\/call\/(video|voice)\/(\w+)(?:\?.*)?$/i,
      Kt =
        /^https:\/\/call\.[^/]+\.whatsapp\.com\/(video|voice)\/(\w+)(?:\?.*)?$/i,
      Qt =
        /^https:\/\/dev-web\.[^/]+\.whatsapp\.com\/call\/(video|voice)\/(\w+)(?:\?.*)?$/i;
    function Xt(e) {
      var t = e.get("audio_device"),
        n = e.get("speaker_device"),
        r = e.get("video_device"),
        a = e.get("color_index"),
        i = a != null && a !== "" ? parseInt(a, 10) : null,
        l =
          o("WAWebVoipGroupCallAccentColors").GROUP_CALL_DARK_COLORS.length - 1;
      return {
        audioDeviceId: t != null && t !== "" ? t : null,
        autoJoin: e.get("auto_join") === "1",
        colorIndex: i != null && !isNaN(i) && i >= 1 && i <= l ? i : null,
        speakerDeviceId: n != null && n !== "" ? n : null,
        videoDeviceId: r != null && r !== "" ? r : null,
        videoMuted: e.get("video_muted") === "1",
        audioMuted: e.get("audio_muted") === "1",
      };
    }
    function Yt(e) {
      var t;
      try {
        t = new URL(e);
      } catch (e) {
        return null;
      }
      var n = t.hostname.toLowerCase();
      if (n !== "whatsapp.com" && !n.endsWith(".whatsapp.com")) return null;
      var r = t.searchParams;
      if (r.get("cmd") !== "call_link") return null;
      var a = r.get("call_type"),
        i = r.get("call_token");
      if ((a !== "video" && a !== "voice") || i == null || i === "")
        return null;
      o("WALogger").LOG(
        c ||
          (c = babelHelpers.taggedTemplateLiteralLoose([
            "Successfully parsed call link from query params: ",
            "",
          ])),
        e,
      );
      var l = Xt(r);
      return {
        resultType: "CALL_LINK",
        data: babelHelpers.extends({ token: i, callType: a }, l),
      };
    }
    function Jt(e) {
      var t = e.match(Vt) || e.match(Ht) || e.match(Gt) || e.match(zt);
      if ((t == null && r("gkx")("9092") && (t = e.match(jt)), t))
        return (
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "Successfully parsed call link: ",
                "",
              ])),
            e,
          ),
          { resultType: "CALL_LINK", data: { token: t[2], callType: t[1] } }
        );
      var n = Yt(e);
      if (n != null) return n;
    }
    function Zt(e) {
      return Jt(e) != null;
    }
    function en(e) {
      var t = e.match(ze);
      if (t && t[0]) {
        var n = new URL(e),
          r = new URLSearchParams(n.search),
          a = r.get("g"),
          i = r.get("pn"),
          l = r.get("prov_num"),
          s = null;
        return (
          a === "0"
            ? (s = o(
                "WAWebRegistrationCampaignConstants",
              ).WHATSAPP_DOT_COM_REG_EXP_CONTROL)
            : a === "1"
              ? (s = o(
                  "WAWebRegistrationCampaignConstants",
                ).WHATSAPP_DOT_COM_REG_EXP_FLOW_1)
              : a === "2" &&
                (s = o(
                  "WAWebRegistrationCampaignConstants",
                ).WHATSAPP_DOT_COM_REG_EXP_FLOW_2),
          i != null && i.length > 0 && /^\d{10}$/.test(i)
            ? babelHelpers.extends(
                {
                  referrer: "wacom",
                  url: "/",
                  phoneNumberWithoutCountryCode: i,
                },
                l != null && { providerNumber: l },
                { group: s },
              )
            : babelHelpers.extends(
                { referrer: "wacom", url: "/" },
                l != null && { providerNumber: l },
                { group: s },
              )
        );
      }
    }
    function tn() {
      var e = new URLSearchParams(window.location.search),
        t = e.get("work_contact_sync_data");
      return t != null && t !== "" ? { compressedData: t } : null;
    }
    function nn(e) {
      var t = e.match(X);
      if (!t) return null;
      var n = new URLSearchParams(t[2]);
      if (!n.has("session_id")) return null;
      var r = n.get("session_id");
      if (r == null || r.trim() === "")
        return (
          o("WALogger")
            .LOG(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "parseSendFile: invalid or missing session_id",
                ])),
            )
            .sendLogs("send-file-invalid-session-id"),
          null
        );
      var a = n.get("utm_campaign");
      return {
        sessionId: r != null ? r : void 0,
        utmCampaign: a != null ? a : void 0,
      };
    }
    function rn(e) {
      var t;
      if (
        !o("WAWebABProps").getABPropConfigValue(
          "wa_web_calling_deep_link_error",
        )
      )
        return null;
      var n = e.match(Ge);
      if (n == null && !He.test(e)) return null;
      var r = new URL(e),
        a =
          n == null
            ? (t = r.searchParams.get("phone")) != null
              ? t
              : ""
            : on(n[1]),
        i = o("WAWebPhoneNumberSearch").numberSearch(a) || void 0,
        l =
          r.searchParams.get("call_type") === "video" &&
          o("WAWebABProps").getABPropConfigValue(
            "enable_calluser_video_deeplink",
          );
      return {
        resultType: o("WAWebApi").APICmd.CALL_USER,
        data: { url: "/", phone: i, video: l },
      };
    }
    function on(e) {
      try {
        return decodeURIComponent(e);
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "parseCallUser: phone path segment is not decodable: ",
                  "",
                ])),
              t,
            )
            .sendLogs("calling-deep-link-undecodable-phone", {
              sampling: 0.01,
            }),
          e
        );
      }
    }
    function an(e, t) {
      if (typeof e != "string")
        return { resultType: o("WAWebApi").APICmd.INVALID };
      var n = C(e);
      if (n) return { resultType: o("WAWebApi").APICmd.GROUP_INVITE, data: n };
      var a = gt(e);
      if (a) return { resultType: o("WAWebApi").APICmd.CATALOG, data: a };
      var i = yt(e);
      if (i) return { resultType: o("WAWebApi").APICmd.PRODUCT, data: i };
      var l = pt(e);
      if (l)
        return { resultType: o("WAWebApi").APICmd.CREATE_COMMUNITY, data: l };
      var s = Mt(e);
      if (s) return { resultType: o("WAWebApi").APICmd.AVATAR_STICKERPACK };
      var u = o("WAWebNewsletterStatusApiParse").parseNewsletterStatusDeeplink(
        e,
      );
      if (u)
        return {
          resultType: o("WAWebApi").APICmd.NEWSLETTER_STATUS_DEEPLINK,
          data: u,
        };
      var c = o("WAWebStatusApiParse").parseStatusPostFeatureLink(e);
      if (c) return { resultType: o("WAWebApi").APICmd.STATUS_POST, data: c };
      var d = o("WAWebBroadcastApiParse").parseBroadcastFeatureLink(e);
      if (d) return { resultType: o("WAWebApi").APICmd.BROADCAST, data: d };
      var m = o("WAWebNewsletterApiParse").parseNewsletter(e, t);
      if (m) return { resultType: o("WAWebApi").APICmd.NEWSLETTER, data: m };
      if (
        [Ue, Ve].some(function (t) {
          return e.match(t);
        })
      )
        return { resultType: o("WAWebApi").APICmd.MESSAGE_YOURSELF };
      if (
        [it, lt].some(function (t) {
          return e.match(t);
        })
      )
        return {
          resultType: o("WAWebApi").APICmd.FAVORITES,
          data: { url: "/" },
        };
      var p = St(e);
      if (p != null)
        return { resultType: o("WAWebApi").APICmd.OPEN_CATALOG, data: p };
      var _ = kt(e);
      if (_ != null)
        return {
          resultType: o("WAWebApi").APICmd.CATALOG_LINKING_CHAT_PSA,
          data: _,
        };
      var f = Ut(e);
      if (f) {
        var g;
        return {
          resultType: o("WAWebApi").APICmd.STICKER_PACK,
          data: { url: (g = f.data.url) != null ? g : "" },
        };
      }
      var h = Ct(e);
      if (h)
        return { resultType: o("WAWebApi").APICmd.PUSH_NOTIFICATION, data: h };
      var y = vt(e);
      if (y != null)
        return { resultType: o("WAWebApi").APICmd.ADVERTISE, data: y };
      var b = Jt(e);
      if (b) return b;
      var v = o("WAWebSharableEventLinkApiParse").parseSharableEventLink(e);
      if (v != null)
        return {
          resultType: o("WAWebApi").APICmd.SHARABLE_EVENT_LINK,
          data: v,
        };
      var S = o("WAWebOrgInviteLinkApiParse").parseOrgInviteLink(e);
      if (S != null)
        return { resultType: o("WAWebApi").APICmd.ORG_INVITE, data: S };
      if (e.match(Ce))
        return {
          resultType: o("WAWebApi").APICmd.MANAGE_ADS,
          trigger: "chatListBanner",
        };
      if (e.match(De)) {
        var R = new URL(e),
          L = R.searchParams.get("source");
        return {
          resultType: o("WAWebApi").APICmd.CTWA_ADS_DATA_SHARING,
          source: L != null ? L : "unknown",
        };
      }
      if (e.match(xe))
        return { resultType: o("WAWebApi").APICmd.BIZ_AGENTS_ONBOARDING };
      if (e.match($e))
        return {
          resultType: o("WAWebApi").APICmd.BIZ_BROADCAST_AUDIENCE_MODAL,
        };
      if (
        e.match(Pe) ||
        e.match(Ne) ||
        e.match(Ae) ||
        e.match(Fe) ||
        e.match(Oe) ||
        e.match(Be)
      ) {
        var E = new URL(e),
          k = E.searchParams.get("source"),
          I = E.searchParams.get("moment");
        return {
          resultType: o("WAWebApi").APICmd.BIZ_BROADCAST_HOME,
          data: {
            source: k != null ? k : "unknown",
            moment: we(I) ? I : void 0,
            url: "/",
          },
        };
      }
      var T = z(e);
      if (T != null) return T;
      var D = Lt(e);
      if (D) return D;
      var x = Rt(e);
      if (x) return x;
      if (be.test(e))
        return {
          resultType: o("WAWebApi").APICmd.BRAZIL_PIX_HOME,
          data: { url: "/" },
        };
      if (e.match(Dt))
        return { resultType: o("WAWebApi").APICmd.EDIT_PROFILE_PICTURE };
      if (e.match(xt)) return { resultType: o("WAWebApi").APICmd.SET_ABOUT };
      var $ = e.match($t);
      if ($) {
        var M,
          w = new URL(e.replace("whatsapp://", "https://")),
          A = (M = w.searchParams.get("entry_point")) != null ? M : void 0;
        return {
          resultType: o("WAWebApi").APICmd.PROFILE_USERNAME,
          data: { entryPoint: A },
        };
      }
      var F = rn(e);
      if (F != null) return F;
      var O = It(e);
      if (O != null)
        return { resultType: o("WAWebApi").APICmd.PAYMENT_LINK, data: O };
      var B = Wt(e);
      if (B != null) return B;
      var W = Ft(e);
      if (W) return W;
      if (oe.test(e)) return { resultType: o("WAWebApi").APICmd.INVALID };
      var q = ct(e);
      if (q) return { resultType: o("WAWebApi").APICmd.MSG_SEND, data: q };
      var j = en(e);
      if (j != null)
        return {
          resultType: o("WAWebApi").APICmd.WEB_REGISTRATION_CAMPAIGN,
          data: j,
        };
      var K = U(e);
      if (K != null) return K;
      var X = V(e);
      if (X != null) return X;
      var Y = H(e);
      if (Y != null) return Y;
      var J = G(e);
      if (J != null) return J;
      if (e.match(P)) return { resultType: o("WAWebApi").APICmd.NEW_CHAT };
      if (N.test(e)) return { resultType: o("WAWebApi").APICmd.NEW_GROUP };
      var Z = e.match(Q);
      if (Z) {
        var ee = new URLSearchParams(Z[1]),
          te = ee.get("phone"),
          ne = ee.get("lid"),
          re = ee.get("video") === "true",
          ae = ee.get("dp") === "1",
          ie = {};
        (r("isStringNullOrEmpty")(te) || (ie.phone = te),
          r("isStringNullOrEmpty")(ne) || (ie.lid = ne),
          re && (ie.video = re),
          ae && (ie.fromDefaultProtocol = !0));
        var le =
          !r("isStringNullOrEmpty")(te) || !r("isStringNullOrEmpty")(ne) || re;
        return babelHelpers.extends(
          { resultType: o("WAWebApi").APICmd.NEW_CALL },
          le && { data: ie },
        );
      }
      var se = r("gkx")("26258") ? null : tn();
      if (se)
        return { resultType: o("WAWebApi").APICmd.WORK_CONTACT_SYNC, data: se };
      var ue = nn(e);
      return ue
        ? { resultType: o("WAWebApi").APICmd.SEND_FILE, data: ue }
        : { resultType: o("WAWebApi").APICmd.INVALID };
    }
    ((l.parseConversionData = k),
      (l.parseCTWADeeplinkToken = D),
      (l.matchProductUrl = Ze),
      (l.matchCatalogUrl = at),
      (l.isStickerPackURL = Nt),
      (l.parseCallLinkDevicePrefs = Xt),
      (l.parseCallLink = Jt),
      (l.isValidCallLink = Zt),
      (l.parseAPICmd = an));
  },
  98,
);
