__d(
  "WAWebCustomerManagerImportMappingUtils",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebContactImportCSVParsingUtils",
    "WAWebContactImportCSVValidation",
    "WAWebContactImportFileTypeValidator",
    "WAWebContactImportSmartColumnDetection",
    "WAWebContactImportTemplateParsingUtils",
    "WAWebContactImportTypedError",
    "WAWebCustomerManagerCustomFieldLabels",
    "WAWebCustomerManagerCustomFieldTypes",
    "WAWebCustomerManagerImportTargets",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 3;
    function u(e) {
      var t = e.name.toLowerCase();
      return t.endsWith(".csv")
        ? o("WAWebContactImportFileTypeValidator").FileType.CSV
        : t.endsWith(".xls") ||
            t.endsWith(".xlsx") ||
            o("WAWebContactImportFileTypeValidator").isFileOfType(
              e,
              o("WAWebContactImportFileTypeValidator").FileType.EXCEL,
            )
          ? o("WAWebContactImportFileTypeValidator").FileType.EXCEL
          : o("WAWebContactImportFileTypeValidator").FileType.CSV;
    }
    function c(e) {
      return o("WAWebCustomerManagerImportTargets").getImportTarget(e)
        .canonicalHeader;
    }
    function d(e) {
      return e === "fullName"
        ? ["firstName", "lastName"]
        : e === "firstName" || e === "lastName"
          ? ["fullName"]
          : [];
    }
    function m() {
      return {
        acquisitionSource: null,
        address: null,
        birthday: null,
        email: null,
        firstName: null,
        fullName: null,
        lastName: null,
        leadStage: null,
        notes: null,
        phone: null,
        lastOrder: null,
      };
    }
    function p(e, t) {
      var n, r, a, i, l, s, u, c, d, m, p;
      t === void 0 && (t = []);
      var _ = {};
      for (var f of e)
        if (f.trim() !== "") {
          for (var g of o("WAWebCustomerManagerImportTargets")
            .MATCH_TARGET_ORDER)
            if (
              _[g] == null &&
              o("WAWebContactImportSmartColumnDetection").matchHeaderToAliases(
                f,
                o("WAWebCustomerManagerImportTargets").getImportTarget(g)
                  .aliases,
              )
            ) {
              _[g] = f;
              break;
            }
        }
      var h = _.firstName != null || _.lastName != null,
        y = new Set(
          Object.keys(_)
            .filter(function (e) {
              return !(h && e === "fullName");
            })
            .map(function (e) {
              return _[e];
            }),
        ),
        C = new Map(),
        b = function () {
          var t = new Set([
              o("WAWebContactImportSmartColumnDetection").normalizeHeader(
                v.name,
              ),
              o("WAWebContactImportSmartColumnDetection").normalizeHeader(
                o(
                  "WAWebCustomerManagerCustomFieldLabels",
                ).getCustomFieldColumnLabel(v),
              ),
            ]),
            n = o("WAWebCustomerManagerCustomFieldTypes").customFieldKey(v.id),
            r = e.find(function (e) {
              return (
                e.trim() !== "" &&
                !y.has(e) &&
                !Array.from(C.values()).includes(e) &&
                (e === n ||
                  t.has(
                    o("WAWebContactImportSmartColumnDetection").normalizeHeader(
                      e,
                    ),
                  ))
              );
            });
          r != null && C.set(v.id, r);
        };
      for (var v of t) b();
      return babelHelpers.extends({}, C.size > 0 ? { customFields: C } : {}, {
        acquisitionSource: (n = _.acquisitionSource) != null ? n : null,
        address: (r = _.address) != null ? r : null,
        birthday: (a = _.birthday) != null ? a : null,
        email: (i = _.email) != null ? i : null,
        firstName: (l = _.firstName) != null ? l : null,
        fullName: h ? null : (s = _.fullName) != null ? s : null,
        lastName: (u = _.lastName) != null ? u : null,
        leadStage: (c = _.leadStage) != null ? c : null,
        notes: (d = _.notes) != null ? d : null,
        phone: (m = _.phone) != null ? m : null,
        lastOrder: (p = _.lastOrder) != null ? p : null,
      });
    }
    function _(e) {
      return e.phone != null && e.phone.trim() !== "";
    }
    function f(e) {
      return e != null && String(e).trim() !== "";
    }
    function g(e) {
      return Array.isArray(e)
        ? e.map(function (e) {
            return e != null ? String(e) : "";
          })
        : null;
    }
    function h(e, t) {
      for (var n = [], r = t + 1; r < e.length && n.length < s; r++) {
        var o = g(e[r]);
        o != null && o.some(f) && n.push(o);
      }
      return n;
    }
    function y(e, t) {
      for (var n = 0, r = t + 1; r < e.length; r++) {
        var o = g(e[r]);
        o != null && o.some(f) && (n += 1);
      }
      return n;
    }
    function C(e) {
      for (var t = 0; t < e.length; t++) {
        var n = g(e[t]);
        if (
          n != null &&
          n.some(function (e) {
            return o("WAWebContactImportTemplateParsingUtils").isPhoneFieldName(
              e,
            );
          })
        )
          return {
            headerIndex: t,
            headers: n,
            rowCount: y(e, t),
            sampleRows: h(e, t),
          };
      }
      for (var r = 0; r < e.length; r++) {
        var a = g(e[r]);
        if (a != null && a.some(f))
          return {
            headerIndex: r,
            headers: a,
            rowCount: y(e, r),
            sampleRows: h(e, r),
          };
      }
      return null;
    }
    var b = 2;
    function v(e, t, n) {
      for (var r = 0; r < e.length; r++) {
        var o = g(e[r]);
        if (o != null) {
          var a = p(o);
          if (
            o.length >= b &&
            a.phone != null &&
            (R(o) ||
              (t != null &&
                n !== !0 &&
                S({
                  data: e,
                  delimiter: t,
                  headerIndex: r,
                  headerWidth: o.length,
                })))
          )
            return { data: o, index: r };
        }
      }
      return null;
    }
    function S(e) {
      var t = e.data,
        n = e.delimiter,
        r = e.headerIndex,
        o = e.headerWidth;
      return t.slice(r + 1).some(function (e) {
        return (
          e.length === o &&
          e.some(function (e) {
            return e.includes(n);
          })
        );
      });
    }
    function R(e) {
      var t = p(
        e.flatMap(function (e) {
          return e.split(/[;\t]/);
        }),
      );
      return o("WAWebCustomerManagerImportTargets").TARGET_ORDER.some(
        function (e) {
          return e !== "phone" && t[e] != null;
        },
      );
    }
    async function L(t) {
      try {
        if (u(t) === o("WAWebContactImportFileTypeValidator").FileType.EXCEL) {
          var n = await t.arrayBuffer(),
            a = await r("JSResourceForInteraction")("xlsx")
              .__setRef("WAWebCustomerManagerImportMappingUtils")
              .load(),
            i = a.read(n, { type: "array" }),
            l = i.Sheets[i.SheetNames[0]],
            s = a.utils
              .sheet_to_json(
                P(l, function (e) {
                  return a.SSF.format(0, e);
                }),
                { header: 1, raw: !1 },
              )
              .map(function (e) {
                return e.map(function (e) {
                  return e != null ? String(e) : "";
                });
              });
          return C(s);
        }
        var c = await t.text(),
          d = await o("WAWebContactImportCSVParsingUtils").loadPapaParse(c),
          m = await o(
            "WAWebContactImportCSVValidation",
          ).recoverUndetectableCSVDelimiter(c, d, v, { fullFileProbe: !0 }),
          p = m.result;
        o("WAWebContactImportCSVValidation").validateCSVParseResult(c, p);
        var _ = C(p.data);
        return (
          _ != null &&
            o("WAWebContactImportCSVValidation").validateCSVColumnCounts(
              c,
              p,
              _.headerIndex,
              m.separator,
            ),
          _
        );
      } catch (t) {
        if (
          t instanceof
          o("WAWebContactImportTypedError").WAWebContactImportTypedError
        )
          throw t;
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] header extraction failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("cm-import-extract-headers-failed"),
          null
        );
      }
    }
    function E(e, t) {
      var n = e.customFields;
      if (n == null) return e;
      var r = new Set(
          t.map(function (e) {
            return e.id;
          }),
        ),
        a = new Set(
          o("WAWebCustomerManagerImportTargets").TARGET_ORDER.map(function (t) {
            return e[t];
          }),
        ),
        i = new Map();
      return (
        n.forEach(function (e, t) {
          r.has(t) && !a.has(e) && (a.add(e), i.set(t, e));
        }),
        i.size === n.size ? e : babelHelpers.extends({}, e, { customFields: i })
      );
    }
    function k(e, t) {
      var n,
        r = new Map();
      for (var a of o("WAWebCustomerManagerImportTargets").TARGET_ORDER) {
        var i = t[a];
        i != null && i !== "" && r.set(i, c(a));
      }
      return (
        (n = t.customFields) == null ||
          n.forEach(function (e, t) {
            r.has(e) ||
              r.set(
                e,
                o("WAWebCustomerManagerCustomFieldTypes").customFieldKey(t),
              );
          }),
        r.size === 0
          ? [].concat(e)
          : e.map(function (e) {
              var t = r.get(e);
              return t != null
                ? t
                : o(
                      "WAWebContactImportTemplateParsingUtils",
                    ).isParsedNameOrPhoneFieldName(e) ||
                    I(e) ||
                    e.startsWith(
                      o("WAWebCustomerManagerCustomFieldTypes")
                        .CUSTOM_FIELD_KEY_PREFIX,
                    )
                  ? ""
                  : e;
            })
      );
    }
    function I(e) {
      return o("WAWebCustomerManagerImportTargets").MATCH_TARGET_ORDER.some(
        function (t) {
          return o(
            "WAWebContactImportSmartColumnDetection",
          ).matchHeaderToAliases(
            e,
            o("WAWebCustomerManagerImportTargets").getImportTarget(t).aliases,
          );
        },
      );
    }
    function T(e) {
      return /[\",\n\r]/.test(e) ? '"' + e.replace(/\"/g, '""') + '"' : e;
    }
    async function D(e, t) {
      var n = await e.text(),
        r = await o("WAWebContactImportCSVParsingUtils").loadPapaParse(n),
        a = await o(
          "WAWebContactImportCSVValidation",
        ).recoverUndetectableCSVDelimiter(n, r, v, { fullFileProbe: !0 }),
        i = a.result;
      o("WAWebContactImportCSVValidation").validateCSVParseResult(n, i);
      var l = i.data.map(function (e) {
          return e.map(function (e) {
            return e != null ? String(e) : "";
          });
        }),
        s = C(l);
      if (s == null) return e;
      (o("WAWebContactImportCSVValidation").validateCSVColumnCounts(
        n,
        i,
        s.headerIndex,
        a.separator,
      ),
        (l[s.headerIndex] = [].concat(k(l[s.headerIndex], t))));
      var u = l.map(function (e) {
        return e.map(T).join(",");
      }).join(`
`);
      return new File([u], e.name, { type: "text/csv" });
    }
    async function x(e, t) {
      var n = await e.arrayBuffer(),
        o = await r("JSResourceForInteraction")("xlsx")
          .__setRef("WAWebCustomerManagerImportMappingUtils")
          .load(),
        a = o.read(n, { type: "array" }),
        i = a.SheetNames[0],
        l = a.Sheets[i],
        s = l["!ref"],
        u = typeof s == "string" ? o.utils.decode_range(s).s : { c: 0, r: 0 },
        c = o.utils
          .sheet_to_json(
            P(l, function (e) {
              return o.SSF.format(0, e);
            }),
            { header: 1, raw: !1 },
          )
          .map(function (e) {
            return e.map(function (e) {
              return e != null ? String(e) : "";
            });
          }),
        d = C(c);
      if (d == null) return e;
      ($(l, function (e) {
        return o.SSF.format(0, e);
      }),
        o.utils.sheet_add_aoa(l, [[].concat(k(c[d.headerIndex], t))], {
          origin: { c: u.c, r: u.r + d.headerIndex },
        }));
      var m = o.write(a, { bookType: "xlsx", type: "array" });
      return new File([m], e.name, {
        type:
          e.type ||
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
    }
    function $(e, t) {
      var n = Object.keys(e);
      for (var r of n) {
        var o = e[r];
        o != null &&
          typeof o == "object" &&
          o.t === "n" &&
          typeof o.v == "number" &&
          typeof o.w == "string" &&
          o.w !== t(o.v) &&
          (e[r] = { t: "s", v: o.w, w: o.w });
      }
    }
    function P(e, t) {
      var n = babelHelpers.extends({}, e),
        r = Object.keys(e);
      for (var o of r) {
        var a = e[o];
        if (!(a == null || typeof a != "object" || a.t !== "n")) {
          var i = a.v;
          typeof i == "number" &&
            Number.isSafeInteger(i) &&
            a.w === t(i) &&
            (n[o] = { t: "n", v: i, w: String(i) });
        }
      }
      return n;
    }
    async function N(e, t) {
      return u(e) === o("WAWebContactImportFileTypeValidator").FileType.EXCEL
        ? x(e, t)
        : D(e, t);
    }
    ((l.TARGET_ORDER = o("WAWebCustomerManagerImportTargets").TARGET_ORDER),
      (l.getCustomerManagerImportFileType = u),
      (l.canonicalHeaderFor = c),
      (l.conflictingNameTargets = d),
      (l.emptyMapping = m),
      (l.suggestImportMapping = p),
      (l.isMappingComplete = _),
      (l.findHeaderRowInMatrix = C),
      (l.findCustomerManagerHeaderRowForDelimiterRecovery = v),
      (l.extractImportHeaders = L),
      (l.withUsableCustomFields = E),
      (l.renameHeaderRow = k),
      (l.applyMappingToFile = N));
  },
  98,
);
