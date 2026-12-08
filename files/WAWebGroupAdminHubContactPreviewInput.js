__d(
  "WAWebGroupAdminHubContactPreviewInput",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAPhoneFindCC",
    "WAWebContactImportValidationUtils",
    "WAWebFileUtils",
    "WAWebLinkDevicePhoneNumberEntryInputFormatUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 16384,
      u = 50;
    function c(e) {
      return e.length > s || new TextEncoder().encode(e).length > s;
    }
    async function d(e, t) {
      if (typeof e != "string" && e.size > s) return { kind: "tooLarge" };
      var n =
        typeof e == "string"
          ? e
          : new TextDecoder("utf-8", { fatal: !0 }).decode(
              await o("WAWebFileUtils").blobToArrayBuffer(e),
            );
      if (c(n)) return { kind: "tooLarge" };
      if (t.aborted) return null;
      var a;
      try {
        a = await r("JSResourceForInteraction")("papaparse")
          .__setRef("WAWebGroupAdminHubContactPreviewInput")
          .load();
      } catch (e) {
        return t.aborted ? null : { kind: "parserUnavailable" };
      }
      if (t.aborted) return null;
      var i = a.parse(n, { delimiter: ",", skipEmptyLines: "greedy" }),
        l = i.data,
        u = i.errors;
      return u.length > 0 ? { kind: "invalid" } : m(l);
    }
    function m(e) {
      var t = p(e[0]) ? e.slice(1) : e;
      if (t.length > u) return { kind: "tooManyRows" };
      var n = [],
        r = new Set();
      return (
        t.forEach(function (e, t) {
          var o = f(e, t + 1);
          o != null && !r.has(o.phone) && (r.add(o.phone), n.push(o));
        }),
        { kind: "preview", rows: n, skipped: t.length - n.length }
      );
    }
    function p(e) {
      if (e == null || e.length !== 2) return !1;
      var t = e.map(function (e) {
          return e.trim().toLowerCase();
        }),
        n = t[0],
        r = t[1];
      return n === "name" && (r === "phone" || r === "phone number");
    }
    var _ = 120;
    function f(e, t) {
      if (e.length !== 2) return null;
      var n = g(e[0]),
        r = e[1].trim();
      if (n == null || !/^\+[\d(). -]+$/.test(r)) return null;
      var o = r.replace(/[(). -]/g, "");
      return h(o) ? { line: t, name: n, phone: o } : null;
    }
    function g(e) {
      var t = e.trim();
      if (t === "" || t.length > _ || /[@\r\n]/.test(t)) return null;
      var n = o("WAWebContactImportValidationUtils").sanitizeName(t);
      if (
        n.status !==
          o("WAWebContactImportValidationUtils").ValidationStatus.VALID ||
        n.value == null
      )
        return null;
      var r = n.value.trim();
      return r !== "" ? r : null;
    }
    function h(t) {
      if (!/^\+[1-9]\d{6,14}$/.test(t)) return !1;
      try {
        var n = o(
            "WAWebLinkDevicePhoneNumberEntryInputFormatUtils",
          ).cleanPhoneNumberInputValue(t),
          a = n.countryCodeIso,
          i = n.fullRawPhoneNumber,
          l = n.phoneNumberWithoutCountryCode;
        if (a == null || l.length === 0) return !1;
        var s = o("WAPhoneFindCC").findCC(i);
        return s === ""
          ? !1
          : o(
              "WAWebLinkDevicePhoneNumberEntryInputFormatUtils",
            ).isPhoneNumberValid(Number(s), l);
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-admin-hub] Contact preview phone validation failed",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          !1
        );
      }
    }
    ((l.MAX_PREVIEW_BYTES = s),
      (l.MAX_PREVIEW_ROWS = u),
      (l.exceedsContactPreviewLimit = c),
      (l.readContactPreview = d));
  },
  98,
);
