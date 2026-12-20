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
    "WAWebCustomerManagerExportColumns",
    "WAWebCustomerManagerImportTargets",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 3,
      u = 5,
      c = 20;
    function d(e) {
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
    function m(e) {
      return o("WAWebCustomerManagerImportTargets").getImportTarget(e)
        .canonicalHeader;
    }
    function p(e) {
      return e === "fullName"
        ? ["firstName", "lastName"]
        : e === "firstName" || e === "lastName"
          ? ["fullName"]
          : [];
    }
    function _() {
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
    function f(e, t) {
      var n, r, a, i, l, s, u, c, d, m, p;
      t === void 0 && (t = []);
      var _ = {};
      for (var f of e)
        if (f.trim() !== "") {
          for (var h of o("WAWebCustomerManagerImportTargets")
            .MATCH_TARGET_ORDER)
            if (
              _[h] == null &&
              o("WAWebContactImportSmartColumnDetection").matchHeaderToAliases(
                f,
                o("WAWebCustomerManagerImportTargets").getImportTarget(h)
                  .aliases,
              )
            ) {
              _[h] = f;
              break;
            }
        }
      var y = _.firstName != null || _.lastName != null,
        C = new Set(
          Object.keys(_)
            .filter(function (e) {
              return !(y && e === "fullName");
            })
            .map(function (e) {
              return _[e];
            }),
        ),
        b = new Map();
      for (var v of t) {
        var S = g(
          e.filter(function (e) {
            return (
              e.trim() !== "" &&
              !C.has(e) &&
              !Array.from(b.values()).includes(e)
            );
          }),
          v,
        );
        S != null && b.set(v.id, S);
      }
      return babelHelpers.extends({}, b.size > 0 ? { customFields: b } : {}, {
        acquisitionSource: (n = _.acquisitionSource) != null ? n : null,
        address: (r = _.address) != null ? r : null,
        birthday: (a = _.birthday) != null ? a : null,
        email: (i = _.email) != null ? i : null,
        firstName: (l = _.firstName) != null ? l : null,
        fullName: y ? null : (s = _.fullName) != null ? s : null,
        lastName: (u = _.lastName) != null ? u : null,
        leadStage: (c = _.leadStage) != null ? c : null,
        notes: (d = _.notes) != null ? d : null,
        phone: (m = _.phone) != null ? m : null,
        lastOrder: (p = _.lastOrder) != null ? p : null,
      });
    }
    function g(e, t) {
      var n,
        r = new Set(
          o("WAWebCustomerManagerExportColumns")
            .getCustomFieldExportHeaders(t.name, t.currency)
            .map(o("WAWebContactImportSmartColumnDetection").normalizeHeader),
        ),
        a = new Set(
          [
            t.name,
            o(
              "WAWebCustomerManagerCustomFieldLabels",
            ).getCustomFieldColumnLabel(t),
          ].map(o("WAWebContactImportSmartColumnDetection").normalizeHeader),
        ),
        i = o("WAWebCustomerManagerCustomFieldTypes").customFieldKey(t.id),
        l = e.filter(function (e) {
          return !o("WAWebCustomerManagerExportColumns").isBuiltInColumnHeader(
            e,
          );
        });
      return (n = l.find(function (e) {
        return r.has(
          o("WAWebContactImportSmartColumnDetection").normalizeHeader(e),
        );
      })) != null
        ? n
        : l.find(function (e) {
            return (
              e === i ||
              a.has(
                o("WAWebContactImportSmartColumnDetection").normalizeHeader(e),
              )
            );
          });
    }
    function h(e) {
      return e.phone != null && e.phone.trim() !== "";
    }
    function y(e) {
      return e != null && String(e).trim() !== "";
    }
    function C(e) {
      return Array.isArray(e)
        ? e.map(function (e) {
            return e != null ? String(e) : "";
          })
        : null;
    }
    function b(e, t) {
      for (var n = [], r = t + 1; r < e.length && n.length < s; r++) {
        var o = C(e[r]);
        o != null && o.some(y) && n.push(o);
      }
      return n;
    }
    function v(e, t) {
      for (var n = 0, r = t + 1; r < e.length; r++) {
        var o = C(e[r]);
        o != null && o.some(y) && (n += 1);
      }
      return n;
    }
    function S(e) {
      for (var t = L(e), n = 0; n < e.length; n++) {
        var r = C(e[n]);
        if (r != null && R(t, e, n, r))
          return {
            headerIndex: n,
            headers: r,
            rowCount: v(e, n),
            sampleRows: b(e, n),
          };
      }
      if (t != null)
        return {
          headerIndex: t.index,
          headers: t.headers,
          rowCount: v(e, t.index),
          sampleRows: b(e, t.index),
        };
      for (var o = 0; o < e.length; o++) {
        var a = C(e[o]);
        if (a != null && a.some(y))
          return {
            headerIndex: o,
            headers: a,
            rowCount: v(e, o),
            sampleRows: b(e, o),
          };
      }
      return null;
    }
    function R(e, t, n, r) {
      var a = r.flatMap(function (e, t) {
        return o("WAWebContactImportTemplateParsingUtils").isPhoneFieldName(e)
          ? [t]
          : [];
      });
      return a.length === 0 ||
        r.some(o("WAWebContactImportSmartColumnDetection").looksLikePhoneValue)
        ? !1
        : e == null || n <= e.index
          ? !0
          : !e.phoneColumns.some(function (e) {
              return (
                e < r.length &&
                o("WAWebContactImportSmartColumnDetection").looksLikePhoneValue(
                  r[e],
                )
              );
            }) && E(t, n, a) != null;
    }
    function L(e) {
      for (
        var t = o("WAWebCustomerManagerImportTargets").getImportTarget(
            "phone",
          ).aliases,
          n = null,
          r = 0;
        r < Math.min(e.length, u) && !(n != null && r >= n.firstDataRow);
        r++
      ) {
        var a = C(e[r]);
        if (a != null) {
          var i = a.flatMap(function (e, n) {
              return o(
                "WAWebContactImportSmartColumnDetection",
              ).matchHeaderToAliases(e, t)
                ? [n]
                : [];
            }),
            l = i.length > 0 ? E(e, r, i) : null;
          if (l != null) {
            var s = {
              firstDataRow: l,
              headers: a,
              index: r,
              knownColumns: a.filter(N).length,
              phoneColumns: i,
            };
            (n == null || s.knownColumns >= n.knownColumns) && (n = s);
          }
        }
      }
      return n;
    }
    function E(e, t, n) {
      for (
        var r = 0,
          a = function () {
            var t = C(e[l]);
            if (t == null || !t.some(y)) return 0;
            if (
              ((r += 1),
              n.some(function (e) {
                return (
                  e < t.length &&
                  o(
                    "WAWebContactImportSmartColumnDetection",
                  ).looksLikePhoneValue(t[e])
                );
              }))
            )
              return { v: l };
          },
          i,
          l = t + 1;
        l < e.length && r < c;
        l++
      )
        if (((i = a()), i !== 0 && i)) return i.v;
      return null;
    }
    var k = 2;
    function I(e, t, n) {
      for (var r = 0; r < e.length; r++) {
        var o = C(e[r]);
        if (o != null) {
          var a = f(o);
          if (
            o.length >= k &&
            a.phone != null &&
            (D(o) ||
              (t != null &&
                n !== !0 &&
                T({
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
    function T(e) {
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
    function D(e) {
      var t = f(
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
    async function x(t) {
      try {
        if (d(t) === o("WAWebContactImportFileTypeValidator").FileType.EXCEL) {
          var n = await t.arrayBuffer(),
            a = await r("JSResourceForInteraction")("xlsx")
              .__setRef("WAWebCustomerManagerImportMappingUtils")
              .load(),
            i = a.read(n, { type: "array" }),
            l = i.Sheets[i.SheetNames[0]],
            s = a.utils
              .sheet_to_json(
                O(l, function (e) {
                  return a.SSF.format(0, e);
                }),
                { header: 1, raw: !1 },
              )
              .map(function (e) {
                return e.map(function (e) {
                  return e != null ? String(e) : "";
                });
              });
          return S(s);
        }
        var u = await t.text(),
          c = await o("WAWebContactImportCSVParsingUtils").loadPapaParse(u),
          m = await o(
            "WAWebContactImportCSVValidation",
          ).recoverUndetectableCSVDelimiter(u, c, I, { fullFileProbe: !0 }),
          p = m.result;
        o("WAWebContactImportCSVValidation").validateCSVParseResult(u, p);
        var _ = S(p.data);
        return (
          _ != null &&
            o("WAWebContactImportCSVValidation").validateCSVColumnCounts(
              u,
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
    function $(e, t) {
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
    function P(e, t) {
      var n,
        r = new Map();
      for (var a of o("WAWebCustomerManagerImportTargets").TARGET_ORDER) {
        var i = t[a];
        i != null && i !== "" && r.set(i, m(a));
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
                    N(e) ||
                    e.startsWith(
                      o("WAWebCustomerManagerCustomFieldTypes")
                        .CUSTOM_FIELD_KEY_PREFIX,
                    )
                  ? ""
                  : e;
            })
      );
    }
    function N(e) {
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
    function M(e) {
      return /[\",\n\r]/.test(e) ? '"' + e.replace(/\"/g, '""') + '"' : e;
    }
    async function w(e, t) {
      var n = await e.text(),
        r = await o("WAWebContactImportCSVParsingUtils").loadPapaParse(n),
        a = await o(
          "WAWebContactImportCSVValidation",
        ).recoverUndetectableCSVDelimiter(n, r, I, { fullFileProbe: !0 }),
        i = a.result;
      o("WAWebContactImportCSVValidation").validateCSVParseResult(n, i);
      var l = i.data.map(function (e) {
          return e.map(function (e) {
            return e != null ? String(e) : "";
          });
        }),
        s = S(l);
      if (s == null) return e;
      (o("WAWebContactImportCSVValidation").validateCSVColumnCounts(
        n,
        i,
        s.headerIndex,
        a.separator,
      ),
        (l[s.headerIndex] = [].concat(P(l[s.headerIndex], t))));
      var u = l.map(function (e) {
        return e.map(M).join(",");
      }).join(`
`);
      return new File([u], e.name, { type: "text/csv" });
    }
    async function A(e, t) {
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
            O(l, function (e) {
              return o.SSF.format(0, e);
            }),
            { header: 1, raw: !1 },
          )
          .map(function (e) {
            return e.map(function (e) {
              return e != null ? String(e) : "";
            });
          }),
        d = S(c);
      if (d == null) return e;
      (F(l, function (e) {
        return o.SSF.format(0, e);
      }),
        o.utils.sheet_add_aoa(l, [[].concat(P(c[d.headerIndex], t))], {
          origin: { c: u.c, r: u.r + d.headerIndex },
        }));
      var m = o.write(a, { bookType: "xlsx", type: "array" });
      return new File([m], e.name, {
        type:
          e.type ||
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
    }
    function F(e, t) {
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
    function O(e, t) {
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
    async function B(e, t) {
      return d(e) === o("WAWebContactImportFileTypeValidator").FileType.EXCEL
        ? A(e, t)
        : w(e, t);
    }
    ((l.TARGET_ORDER = o("WAWebCustomerManagerImportTargets").TARGET_ORDER),
      (l.getCustomerManagerImportFileType = d),
      (l.canonicalHeaderFor = m),
      (l.conflictingNameTargets = p),
      (l.emptyMapping = _),
      (l.suggestImportMapping = f),
      (l.isMappingComplete = h),
      (l.findHeaderRowInMatrix = S),
      (l.findCustomerManagerHeaderRowForDelimiterRecovery = I),
      (l.extractImportHeaders = x),
      (l.withUsableCustomFields = $),
      (l.renameHeaderRow = P),
      (l.applyMappingToFile = B));
  },
  98,
);
