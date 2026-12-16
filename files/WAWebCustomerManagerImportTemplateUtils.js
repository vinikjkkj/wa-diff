__d(
  "WAWebCustomerManagerImportTemplateUtils",
  [
    "fbt",
    "WAWebContactImportTemplateParsingUtils",
    "WAWebCustomerManagerExportCsvUtils",
    "WAWebCustomerManagerImportDateParsingUtils",
    "WAWebCustomerProfileAcquisitionSource",
    "WAWebCustomerProfileAcquisitionSourceNames",
    "WAWebFbtIntlList",
    "WAWebLeadStage",
    "WAWebLeadStageNames",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = s._(/*BTDS*/ "").toString(),
      d = s._(/*BTDS*/ "").toString(),
      m = s._(/*BTDS*/ "").toString(),
      p = s._(/*BTDS*/ "").toString(),
      _ = s._(/*BTDS*/ "").toString(),
      f = s._(/*BTDS*/ "").toString(),
      g = s._(/*BTDS*/ "").toString(),
      h = s._(/*BTDS*/ "").toString(),
      y = {
        acquisitionSource: ["Source", _, "Acquisition source"],
        address: ["Address", m],
        birthday: ["Birthday", g],
        email: ["Email", d],
        lastOrder: ["Last order", h],
        leadStage: ["Lead stage", p],
        note: ["Notes", f],
        username: ["Username", c],
      };
    function C(e, t) {
      return b(e.rawRow, t);
    }
    function b(e, t) {
      return o("WAWebContactImportTemplateParsingUtils").readRawRowColumn(
        e,
        y[t],
      );
    }
    function v(e) {
      var t = e.firstName,
        n = e.lastName,
        r = e.rawRow,
        a = babelHelpers.extends({}, e);
      return (
        t != null &&
          (a.firstName = o(
            "WAWebCustomerManagerExportCsvUtils",
          ).removeCustomerManagerCsvFormulaGuard(t)),
        n != null &&
          (a.lastName = o(
            "WAWebCustomerManagerExportCsvUtils",
          ).removeCustomerManagerCsvFormulaGuard(n)),
        r != null ? babelHelpers.extends({}, a, { rawRow: S(r) }) : a
      );
    }
    function S(e) {
      var t = {};
      for (var n of Object.keys(e)) {
        var r = e[n];
        t[n] =
          typeof r == "string"
            ? o(
                "WAWebCustomerManagerExportCsvUtils",
              ).removeCustomerManagerCsvFormulaGuard(r)
            : r;
      }
      return t;
    }
    function R(e, t) {
      var n,
        r = {};
      for (var o of Object.entries(e)) {
        var a = o[0],
          i = o[1];
        typeof i == "string" && (r[a] = i);
      }
      return (n = b(r, t)) != null ? n : "";
    }
    function L() {
      return s
        ._(/*BTDS*/ "", [
          s._param("Birthday column header", g),
          s._param(
            "recommended date format",
            o("WAWebCustomerManagerImportDateParsingUtils")
              .CUSTOMER_MANAGER_IMPORT_DATE_FORMATS.iso,
          ),
          s._param(
            "month-first date format",
            o("WAWebCustomerManagerImportDateParsingUtils")
              .CUSTOMER_MANAGER_IMPORT_DATE_FORMATS.monthFirst,
          ),
          s._param(
            "day-first date format",
            o("WAWebCustomerManagerImportDateParsingUtils")
              .CUSTOMER_MANAGER_IMPORT_DATE_FORMATS.dayFirst,
          ),
        ])
        .toString();
    }
    function E() {
      return s
        ._(/*BTDS*/ "", [
          s._param("Birthday column header", g),
          s._param(
            "slash month-day format",
            o("WAWebCustomerManagerImportDateParsingUtils")
              .CUSTOMER_MANAGER_IMPORT_DATE_FORMATS.birthdayMonthDay,
          ),
          s._param(
            "hyphen month-day format",
            o("WAWebCustomerManagerImportDateParsingUtils")
              .CUSTOMER_MANAGER_IMPORT_DATE_FORMATS.birthdayIsoMonthDay,
          ),
        ])
        .toString();
    }
    var k = [
      s._(/*BTDS*/ "").toString(),
      s._(/*BTDS*/ "").toString(),
      s._(/*BTDS*/ "").toString(),
      s._(/*BTDS*/ "").toString(),
      s._(/*BTDS*/ "").toString(),
      s._(/*BTDS*/ "", [s._param("lead stage values", P())]).toString(),
      s._(/*BTDS*/ "", [s._param("source values", N())]).toString(),
      s._(/*BTDS*/ "").toString(),
      s._(/*BTDS*/ "").toString(),
      L(),
      E(),
      s._(/*BTDS*/ "").toString(),
      s._(/*BTDS*/ "").toString(),
    ];
    function I(e) {
      return '"' + e.replace(/\"/g, '""') + '"';
    }
    var T = [
        "Ada Lovelace",
        "4155550123",
        "ada",
        "ada@example.com",
        I("12 Baker St, London"),
        I(
          o("WAWebLeadStageNames")
            .getLeadStageName(o("WAWebLeadStage").LeadStage.QUALIFIED)
            .toString(),
        ),
        I(
          (e =
            (u = o(
              "WAWebCustomerProfileAcquisitionSourceNames",
            ).getProfileAcquisitionSourceLabel(
              o("WAWebCustomerProfileAcquisitionSource")
                .PROFILE_ACQUISITION_SOURCE_REFERRAL,
            )) == null
              ? void 0
              : u.toString()) != null
            ? e
            : "",
        ),
        "Met at the trade show",
        "04/15/1990",
        "Two pizzas on Oct 3",
      ].join(","),
      D = [
        o("WAWebContactImportTemplateParsingUtils").FBT_NAME,
        o("WAWebContactImportTemplateParsingUtils").FBT_PHONE,
        c,
        d,
        m,
        p,
        _,
        f,
        g,
        h,
      ]
        .map(I)
        .join(","),
      x = "\uFEFF" + k.map(I).join("\n") + "\n" + T + "\n\n" + D + "\n";
    function $() {
      return {
        download: "customer_manager_import_template.csv",
        href: "data:text/csv;charset=utf-8," + encodeURI(x),
      };
    }
    function P() {
      return r("WAWebFbtIntlList")(
        o("WAWebLeadStage").ALL_LEAD_STAGES.map(function (e) {
          return o("WAWebLeadStageNames").getLeadStageName(e).toString();
        }),
        "NONE",
        "COMMA",
      );
    }
    function N() {
      return r("WAWebFbtIntlList")(
        o("WAWebCustomerProfileAcquisitionSource")
          .PROFILE_ACQUISITION_SOURCE_ORDER.map(function (e) {
            var t;
            return (t = o(
              "WAWebCustomerProfileAcquisitionSourceNames",
            ).getProfileAcquisitionSourceLabel(e)) == null
              ? void 0
              : t.toString();
          })
          .filter(function (e) {
            return e != null;
          }),
        "NONE",
        "COMMA",
      );
    }
    ((l.FBT_USERNAME = c),
      (l.FBT_EMAIL = d),
      (l.FBT_ADDRESS = m),
      (l.FBT_LEAD_STAGE = p),
      (l.FBT_ACQUISITION_SOURCE = _),
      (l.FBT_NOTES = f),
      (l.FBT_BIRTHDAY = g),
      (l.FBT_LAST_ORDER = h),
      (l.readCustomerManagerImportColumn = C),
      (l.readCustomerManagerImportRawRowColumn = b),
      (l.withoutCustomerManagerCsvFormulaGuards = v),
      (l.withoutCustomerManagerCsvFormulaGuardsInRow = S),
      (l.readCustomerManagerImportDisplayColumn = R),
      (l.getCustomerManagerImportDateFormatInstruction = L),
      (l.getCustomerManagerImportBirthdayFormatInstruction = E),
      (l.getTemplateLinkProps = $));
  },
  226,
);
