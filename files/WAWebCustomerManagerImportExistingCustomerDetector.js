__d(
  "WAWebCustomerManagerImportExistingCustomerDetector",
  [
    "WAJids",
    "WALogger",
    "WAWebContactImportFileProcessor",
    "WAWebCustomerManagerImportContactClassifier",
    "WAWebCustomerManagerImportErrorMessage",
    "WAWebCustomerManagerImportSavedDataLookup",
    "WAWebDBCustomerDataDatabaseApi",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d;
    async function m(t) {
      var n = new Set(),
        r = new Set(),
        a = new Set(),
        i = new Map(),
        l = [],
        u = [],
        c = 0,
        d = 0;
      if (
        (t.forEach(function (e) {
          var t = e.lid,
            s = o("WAWebContactImportFileProcessor").normalizePhoneNumber(
              e.phone,
            );
          if (t != null && s !== "") {
            var m = o("WAJids").interpretAndValidateJid(
                o("WAJids").toPhoneUserJid(s),
              ),
              p = e.verifiedPhoneJid;
            if (m.jidType !== "phoneUser") {
              (c++,
                u.push(
                  o(
                    "WAWebCustomerManagerImportErrorMessage",
                  ).toCustomerManagerImportErrorItem(
                    e,
                    o("WAWebCustomerManagerImportErrorMessage")
                      .CustomerManagerImportConflictError
                      .PHONE_DATA_OWNER_UNVERIFIED,
                  ),
                ));
              return;
            }
            if (p == null) {
              (d++,
                u.push(
                  o(
                    "WAWebCustomerManagerImportErrorMessage",
                  ).toCustomerManagerImportErrorItem(
                    e,
                    o("WAWebCustomerManagerImportErrorMessage")
                      .CustomerManagerImportConflictError
                      .CUSTOMER_DATA_LOOKUP_FAILED,
                  ),
                ));
              return;
            }
            (i.set(e, [m.userJid, p]), r.add(s), a.add(p));
          }
          (l.push(e), t != null && n.add(t));
        }),
        c > 0 &&
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] verified phone identity malformed for ",
                  " rows; held for review",
                ])),
              c,
            )
            .sendLogs("cm-import-verified-phone-identity-malformed"),
        d > 0 &&
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] server-verified phone missing for ",
                  " rows; held for retry",
                ])),
              d,
            )
            .sendLogs("cm-import-verified-phone-identity-missing"),
        l.length === 0)
      )
        return {
          errorList: u.sort(function (e, t) {
            return e.rowIndex - t.rowIndex;
          }),
          validContacts: [],
        };
      var m =
          n.size > 0
            ? await o(
                "WAWebCustomerManagerImportSavedDataLookup",
              ).loadCustomerLookup(Array.from(n), Array.from(r), Array.from(a))
            : {
                complete: !1,
                leadStagesByLid: new Map(),
                legacyByLid: new Map(),
                physicalNamesByPhoneJid: new Map(),
                profiles: new Map(),
                savedNamesByContactRowId: new Map(),
              },
        _ = await o(
          "WAWebCustomerManagerImportContactClassifier",
        ).classifyContacts(l, m),
        f = await p(_.validContacts, i);
      return {
        errorList: [].concat(u, _.errorList, f.errorList).sort(function (e, t) {
          return e.rowIndex - t.rowIndex;
        }),
        validContacts: f.validContacts,
      };
    }
    async function p(e, t) {
      var n = new Set(),
        a = 0;
      if (
        (e.forEach(function (e) {
          var r = t.get(e);
          r != null &&
            (a++,
            r.forEach(function (e) {
              return n.add(e);
            }));
        }),
        n.size === 0)
      )
        return { errorList: [], validContacts: e };
      var i = Array.from(n),
        l;
      try {
        l = await o("WAWebDBCustomerDataDatabaseApi").getCustomerDataByChatJids(
          i,
        );
      } catch (n) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] phone customer data lookup failed for ",
                  " rows; held for retry",
                ])),
              a,
            )
            .catching(r("getErrorSafe")(n))
            .sendLogs("cm-import-pn-customer-data-lookup-failed"),
          _({
            aliasesByContact: t,
            contacts: e,
            errorType: o("WAWebCustomerManagerImportErrorMessage")
              .CustomerManagerImportConflictError.CUSTOMER_DATA_LOOKUP_FAILED,
            populatedAliases: null,
          })
        );
      }
      if (l.length !== i.length)
        return (
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] phone customer data lookup incomplete for ",
                  " rows; held for retry",
                ])),
              a,
            )
            .sendLogs("cm-import-pn-customer-data-lookup-incomplete"),
          _({
            aliasesByContact: t,
            contacts: e,
            errorType: o("WAWebCustomerManagerImportErrorMessage")
              .CustomerManagerImportConflictError.CUSTOMER_DATA_LOOKUP_FAILED,
            populatedAliases: null,
          })
        );
      var s = new Set();
      l.forEach(function (e, t) {
        e != null && s.add(i[t]);
      });
      var m = _({
        aliasesByContact: t,
        contacts: e,
        errorType: o("WAWebCustomerManagerImportErrorMessage")
          .CustomerManagerImportConflictError.PHONE_DATA_OWNER_UNVERIFIED,
        populatedAliases: s,
      });
      return (
        m.errorList.length > 0 &&
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] saved phone customer data owner unverified for ",
                  " rows; held for review",
                ])),
              m.errorList.length,
            )
            .sendLogs("cm-import-pn-customer-data-owner-unverified"),
        m
      );
    }
    function _(e) {
      var t = e.aliasesByContact,
        n = e.contacts,
        r = e.errorType,
        a = e.populatedAliases,
        i = [],
        l = [];
      return (
        n.forEach(function (e) {
          var n = t.get(e);
          n != null &&
          (a == null ||
            n.some(function (e) {
              return a.has(e);
            }))
            ? i.push(
                o(
                  "WAWebCustomerManagerImportErrorMessage",
                ).toCustomerManagerImportErrorItem(e, r),
              )
            : l.push(e);
        }),
        { errorList: i, validContacts: l }
      );
    }
    async function f(e) {
      var t = await o(
        "WAWebCustomerManagerImportSavedDataLookup",
      ).fetchCompleteProfileRecordsInBatches(e);
      return t != null
        ? new Set(
            t.map(function (e) {
              return e.chatJid;
            }),
          )
        : null;
    }
    ((l.detectExistingCustomers = m), (l.fetchExistingProfileLids = f));
  },
  98,
);
