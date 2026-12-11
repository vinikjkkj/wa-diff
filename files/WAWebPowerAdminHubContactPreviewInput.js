__d(
  "WAWebPowerAdminHubContactPreviewInput",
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
      var t = [],
        n = new Set();
      return (
        e.forEach(function (e) {
          return e.forEach(function (e) {
            n.has(e.phone) ||
              (n.add(e.phone),
              t.push(babelHelpers.extends({}, e, { line: t.length + 1 })));
          });
        }),
        t
      );
    }
    function d(e) {
      return e.length > s || new TextEncoder().encode(e).length > s;
    }
    async function m(e, t) {
      if (typeof e != "string" && e.size > s) return { kind: "tooLarge" };
      var n =
        typeof e == "string"
          ? e
          : new TextDecoder("utf-8", { fatal: !0 }).decode(
              await o("WAWebFileUtils").blobToArrayBuffer(e),
            );
      if (d(n)) return { kind: "tooLarge" };
      if (t.aborted) return null;
      var a;
      try {
        a = await r("JSResourceForInteraction")("papaparse")
          .__setRef("WAWebPowerAdminHubContactPreviewInput")
          .load();
      } catch (e) {
        return t.aborted ? null : { kind: "parserUnavailable" };
      }
      if (t.aborted) return null;
      var i = a.parse(n, { delimiter: ",", skipEmptyLines: !1 }),
        l = i.data,
        u = i.errors;
      return u.length > 0 ? { kind: "invalid" } : g(l);
    }
    function p(e, t, n) {
      var r = R(e),
        o = v(t);
      return r != null && o != null ? { line: n, name: r, phone: o } : null;
    }
    function _(e) {
      return R(e) != null;
    }
    function f(e) {
      return v(e) != null;
    }
    function g(e) {
      var t,
        n = e
          .map(function (e, t) {
            return { cells: e, line: t + 1 };
          })
          .filter(function (e) {
            var t = e.cells;
            return t.some(function (e) {
              return e.trim() !== "";
            });
          }),
        r = h((t = n[0]) == null ? void 0 : t.cells) ? n.slice(1) : n;
      if (r.length > u) return { kind: "tooManyRows" };
      var o = [],
        a = [],
        i = new Set();
      return (
        r.forEach(function (e) {
          var t = e.cells,
            n = e.line,
            r = C(t, n);
          (r == null ? void 0 : r.kind) === "fix"
            ? a.push(r.fix)
            : r != null &&
              !i.has(r.row.phone) &&
              (i.add(r.row.phone), o.push(r.row));
        }),
        {
          fixes: a,
          kind: "preview",
          rows: o,
          skipped: r.length - o.length - a.length,
        }
      );
    }
    function h(e) {
      return e == null || e.length !== 2
        ? !1
        : e.every(function (e) {
            return (
              e.trim() !== "" &&
              !/(?:[\+0-9@\u0660-\u0669\u06F0-\u06F9\u07C0-\u07C9\u0966-\u096F\u09E6-\u09EF\u0A66-\u0A6F\u0AE6-\u0AEF\u0B66-\u0B6F\u0BE6-\u0BEF\u0C66-\u0C6F\u0CE6-\u0CEF\u0D66-\u0D6F\u0DE6-\u0DEF\u0E50-\u0E59\u0ED0-\u0ED9\u0F20-\u0F29\u1040-\u1049\u1090-\u1099\u17E0-\u17E9\u1810-\u1819\u1946-\u194F\u19D0-\u19D9\u1A80-\u1A89\u1A90-\u1A99\u1B50-\u1B59\u1BB0-\u1BB9\u1C40-\u1C49\u1C50-\u1C59\uA620-\uA629\uA8D0-\uA8D9\uA900-\uA909\uA9D0-\uA9D9\uA9F0-\uA9F9\uAA50-\uAA59\uABF0-\uABF9\uFF0B\uFF10-\uFF19]|\uD801[\uDCA0-\uDCA9]|[\uD803\uD818][\uDD30-\uDD39\uDD40-\uDD49]|\uD804[\uDC66-\uDC6F\uDCF0-\uDCF9\uDD36-\uDD3F\uDDD0-\uDDD9\uDEF0-\uDEF9]|\uD805[\uDC50-\uDC59\uDCD0-\uDCD9\uDE50-\uDE59\uDEC0-\uDEC9\uDED0-\uDEE3\uDF30-\uDF39]|\uD806[\uDCE0-\uDCE9\uDD50-\uDD59\uDFF0-\uDFF9]|\uD807[\uDC50-\uDC59\uDD50-\uDD59\uDDA0-\uDDA9\uDDE0-\uDDE9\uDF50-\uDF59]|\uD81A[\uDE60-\uDE69\uDEC0-\uDEC9\uDF50-\uDF59]|\uD81B[\uDD70-\uDD79]|\uD833[\uDCF0-\uDCF9]|\uD835[\uDFCE-\uDFFF]|\uD838[\uDD40-\uDD49\uDEF0-\uDEF9]|\uD839[\uDCF0-\uDCF9\uDDF1-\uDDFA]|\uD83A[\uDD50-\uDD59]|\uD83E[\uDFF0-\uDFF9])/.test(
                e,
              )
            );
          });
    }
    var y = 120;
    function C(e, t) {
      var n;
      if (e.length > 2) return null;
      var r = e.length === 2 ? e : b((n = e[0]) != null ? n : ""),
        o = r[0],
        a = r[1],
        i = R(o),
        l = v(a);
      return i != null && l != null
        ? { kind: "row", row: { line: t, name: i, phone: l } }
        : {
            fix: babelHelpers.extends(
              {
                line: t,
                name: S(o).slice(0, y),
                needsName: i == null,
                needsPhone: l == null,
                phone: S(a),
                sourceName: S(o),
              },
              e.length < 2 ? { singleCell: !0 } : null,
            ),
            kind: "fix",
          };
    }
    function b(e) {
      return /^\+?[\d(). -]+$/.test(S(e)) ? ["", e] : [e, ""];
    }
    function v(e) {
      var t = S(e);
      if (!/^\+[\d(). -]+$/.test(t)) return null;
      var n = t.replace(/[(). -]/g, "");
      return L(n) ? n : null;
    }
    function S(e) {
      return e
        .trim()
        .replace(/^\'(?=[\t\r\+\x2D=@])/, "")
        .trim();
    }
    function R(e) {
      var t = S(e);
      if (t === "" || t.length > y || /[@\r\n]/.test(t)) return null;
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
    function L(t) {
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
                  "[power-admin-hub] Contact preview phone validation failed",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          !1
        );
      }
    }
    ((l.MAX_PREVIEW_BYTES = s),
      (l.MAX_PREVIEW_ROWS = u),
      (l.mergeContactPreviewRows = c),
      (l.exceedsContactPreviewLimit = d),
      (l.readContactPreview = m),
      (l.readContactPreviewRow = p),
      (l.isContactPreviewNameValid = _),
      (l.isContactPreviewPhoneValid = f));
  },
  98,
);
