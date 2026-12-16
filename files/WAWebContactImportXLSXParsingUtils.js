__d(
  "WAWebContactImportXLSXParsingUtils",
  ["JSResourceForInteraction", "WALogger"],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c;
    async function d(t) {
      var n;
      try {
        ((n = await r("JSResourceForInteraction")("xlsx")
          .__setRef("WAWebContactImportXLSXParsingUtils")
          .load()),
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "XLSX loaded \u2713, processing file (",
                " bytes)",
              ])),
            t.byteLength,
          ));
      } catch (e) {
        throw (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "XLSX library loading failed: ",
                  "",
                ])),
              e,
            )
            .verbose()
            .sendLogs("contact-import-xlsx-library-loading-failed", {
              sampling: 1,
            }),
          e
        );
      }
      try {
        var a = n.read(t, { cellNF: !0, type: "array" }),
          i = a.SheetNames[0],
          l = a.Sheets[i];
        p(l);
        var d = l["!ref"],
          m = typeof d == "string" ? n.utils.decode_range(d).s.r : 0,
          _ = n.utils
            .sheet_to_json(l, { header: 1, raw: !1 })
            .map(function (e) {
              return e.map(function (e) {
                return e != null ? String(e) : "";
              });
            });
        return (
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "Excel parsed \u2713: ",
                ' rows from sheet "',
                '"',
              ])),
            _.length,
            i,
          ),
          { data: _, rowOffset: m }
        );
      } catch (e) {
        throw (
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "XLSX file parsing failed: ",
                  "",
                ])),
              e,
            )
            .verbose()
            .sendLogs("contact-import-xlsx-file-parsing-failed", {
              sampling: 1,
            }),
          e
        );
      }
    }
    var m = new Set(["General", "@"]);
    function p(e) {
      var t = Object.keys(e);
      for (var n of t) {
        var r = e[n];
        r != null &&
          typeof r == "object" &&
          r.t === "n" &&
          typeof r.z == "string" &&
          m.has(r.z) &&
          typeof r.v == "number" &&
          Number.isSafeInteger(r.v) &&
          (e[n] = { t: "n", v: r.v, w: String(r.v), z: r.z });
      }
    }
    l.loadXLSX = d;
  },
  98,
);
