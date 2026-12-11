__d(
  "WAWebFrontendVcardUtils",
  [
    "WALogger",
    "WAWebApiContact",
    "WAWebContactGetters",
    "WAWebEmoji",
    "WAWebFrontendContactGetters",
    "WAWebUserUtils",
    "WAWebUsernameTypes",
    "WAWebWid",
    "WAWebWidFactory",
    "WAWebWidFormat",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 100,
      u = 256,
      c = 17,
      d = "\uFE0F",
      m = /[\uFE00-\uFE0F]$/,
      p = /[\t\n\v\f\r\u0085\u2028\u2029]+/g,
      _ = /[\0-\x1F\\\x7F-\x9F]/g,
      f =
        /^[\t-\r \x85\xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]+|[\t-\r \x85\xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]+$/g,
      g =
        /(?:[\0-\x08\x0E-\x1F!-\x84\x86-\x9F\xA1-\xAC\xAE-\u05FF\u0606-\u061B\u061D-\u06DC\u06DE-\u070E\u0710-\u088F\u0892-\u08E1\u08E3-\u167F\u1681-\u180D\u180F-\u1FFF\u2010-\u2027\u2030-\u205E\u2065\u2070-\u2FFF\u3001-\uD7FF\uE000-\uFEFE\uFF00-\uFFF8\uFFFC-\uFFFF]|[\uD800-\uD803\uD805-\uD80C\uD80E-\uD82E\uD830-\uD833\uD835-\uDB3F\uDB41-\uDBFF][\uDC00-\uDFFF]|\uD804[\uDC00-\uDCBC\uDCBE-\uDCCC\uDCCE-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC40-\uDFFF]|\uD82F[\uDC00-\uDC9F\uDCA4-\uDFFF]|\uD834[\uDC00-\uDD72\uDD7B-\uDFFF]|\uDB40[\uDC00\uDC02-\uDC1F\uDC80-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/;
    function h(e) {
      return r("isStringNullOrEmpty")(e)
        ? ""
        : e.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,");
    }
    function y(e) {
      var t, n;
      if (o("WAWebUserUtils").isMeAccount(e.id))
        t =
          o("WAWebContactGetters").getName(e) ||
          o("WAWebFrontendContactGetters").getContactDisplayName(e);
      else {
        var a = o("WAWebFrontendContactGetters")
          .getContactFormattedName(e)
          .split(
            o("WAWebFrontendContactGetters").getContactFormattedShortName(e),
          )
          .filter(Boolean);
        ((n = a.length ? a[0].trim() : void 0),
          (t = r("isStringNullOrEmpty")(n)
            ? o("WAWebFrontendContactGetters").getContactFormattedName(e)
            : o("WAWebFrontendContactGetters").getContactFormattedShortName(
                e,
              )));
      }
      return h(n) + ";" + h(t) + ";;;";
    }
    function C(t, n) {
      var a,
        i,
        l,
        s,
        u = b(t),
        c = h(u),
        d = v(n == null ? void 0 : n.editedName, u),
        m = o("WAWebFrontendContactGetters").getUsername(t),
        p = o("WAWebContactGetters").getId(t),
        _ = (a = n == null ? void 0 : n.includePhoneNumber) != null ? a : !0,
        f = (i = n == null ? void 0 : n.includeUsername) != null ? i : !0,
        g = [];
      if (_) {
        var y = p.isRegularUserPn()
          ? p
          : o("WAWebApiContact").getPhoneNumber(
              o("WAWebWidFactory").asUserLidOrThrow(p),
            );
        y &&
          (g = [
            "TEL;type=CELL;waid=" +
              String(r("WAWebWid").user(y)) +
              ":" +
              o("WAWebWidFormat").widToFormattedUser(y),
          ]);
      }
      if (g.length === 0 && f && o("WAWebUsernameTypes").isPresentUsername(m)) {
        var C = p.isLid()
          ? p
          : o("WAWebApiContact").getCurrentLid(
              o("WAWebWidFactory").asUserWidOrThrow(p),
            );
        C && (g = ["X-WA-LID:" + String(r("WAWebWid").user(C))]);
      }
      g.length === 0 &&
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "vcardFromContactModel: no phone number or username",
              ])),
          )
          .sendLogs("vcard-no-phone-number-or-username", { sampling: 0.01 });
      var S = (l = t.businessProfile) == null ? void 0 : l.automatedType,
        R = ["BEGIN:VCARD", "VERSION:3.0"]
          .concat(k(t, c, d), g, [
            t.isBusiness ? "X-WA-BIZ-NAME:" + c : null,
            r("isStringNullOrEmpty")(
              (s = t.businessProfile) == null ? void 0 : s.description,
            )
              ? null
              : "X-WA-BIZ-DESCRIPTION:" + h(t.businessProfile.description),
            S ? "X-WA-BIZ-AUTOMATED-TYPE:" + h(String(S)) : null,
            "END:VCARD",
          ])
          .filter(Boolean);
      return {
        displayName: d != null ? d : c,
        vcard: R.join("\n"),
        isMultiVcard: !1,
      };
    }
    function b(e) {
      return (
        (o("WAWebUserUtils").isMeAccount(e.id) &&
          o("WAWebContactGetters").getName(e)) ||
        o("WAWebFrontendContactGetters").getContactDisplayName(e)
      );
    }
    function v(e, t) {
      if (e == null || !S(e)) return null;
      var n = I(e);
      return n === I(t) ? null : n;
    }
    function S(e) {
      var t = I(e);
      return g.test(t) && R(t);
    }
    function R(e) {
      return T(e) <= u && D(e) <= s;
    }
    function L(e, t) {
      var n = T(e),
        r = D(e);
      return (n <= u || n <= T(t)) && (r <= s || r <= D(t));
    }
    function E(e, t, n, r) {
      var o = s - D(e) + D(e.slice(t, n)),
        a = o > 0 ? x(r, o) : "",
        i = "" + e.slice(0, t) + a + e.slice(n);
      return T(i) <= u ? a : "";
    }
    function k(e, t, n) {
      if (n == null) return ["N:" + y(e), "FN:" + t];
      var r = n.replace(/;/g, "\\;");
      return ["N:;" + r + ";;;", "FN:" + r];
    }
    function I(e) {
      return e.replace(p, " ").replace(_, "").replace(f, "");
    }
    function T(e) {
      var t = e.split(";").length - 1;
      return e.length + t * (c - 1);
    }
    function D(e) {
      return $(e).length;
    }
    function x(e, t) {
      var n = $(e);
      return t < n.length ? e.slice(0, n[t - 1]) : e;
    }
    function $(e) {
      var t = [],
        n = 0,
        r = !1;
      for (var a of e.matchAll(o("WAWebEmoji").EmojiUtil.emojiRegex())) {
        var i = a[0],
          l = a.index + i.length;
        (r && a.index === n && i === d
          ? ((t[t.length - 1] = l), (r = !1))
          : (P(t, e, n, a.index), t.push(l), (r = !m.test(i))),
          (n = l));
      }
      return (P(t, e, n, e.length), t);
    }
    function P(e, t, n, r) {
      var o = n;
      for (var a of Array.from(t.slice(n, r))) ((o += a.length), e.push(o));
    }
    ((l.vcardFromContactModel = C),
      (l.getVcardDefaultName = b),
      (l.getVcardEditedName = v),
      (l.isValidVcardName = S),
      (l.fitsVcardNameLimits = R),
      (l.isEachVcardNameCountWithinItsLimitOrNoLarger = L),
      (l.fitVcardNameInsertionToLimits = E),
      (l.normalizeVcardName = I));
  },
  98,
);
