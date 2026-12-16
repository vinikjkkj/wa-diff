__d(
  "WAWebCustomerManagerExportAction",
  [
    "WALogger",
    "WAWebContactManagerCustomerProfilesQuery",
    "WAWebCustomerManagerCustomFieldDisplay",
    "WAWebCustomerManagerCustomerProfileCustomFieldsQuery",
    "WAWebCustomerManagerExportColumns",
    "WAWebCustomerManagerExportCsvUtils",
    "WAWebCustomerManagerExportData",
    "WAWebCustomerManagerGating",
    "WAWebCustomerManagerLocalSearch",
    "WAWebCustomerManagerSearchNoteContents",
    "WAWebCustomerManagerUserPrefs",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t, n) {
      n === void 0 && (n = "all");
      try {
        var r =
            n === "visible"
              ? {
                  columnOrder: o(
                    "WAWebCustomerManagerUserPrefs",
                  ).getColumnOrder(),
                  hiddenColumnKeys: new Set(
                    o("WAWebCustomerManagerUserPrefs").getHiddenColumns(),
                  ),
                  visibleColumnKeys: o(
                    "WAWebCustomerManagerUserPrefs",
                  ).getVisibleColumns(),
                }
              : null,
          a =
            r == null
              ? o("WAWebCustomerManagerExportColumns").EXPORT_COLUMNS
              : o("WAWebCustomerManagerExportColumns").getVisibleExportColumns(
                  r.columnOrder,
                  r.visibleColumnKeys,
                ),
          i = a.some(function (e) {
            return e.id === "notes";
          })
            ? await o(
                "WAWebCustomerManagerSearchNoteContents",
              ).loadCustomerSearchNoteContents(
                t.map(function (e) {
                  return String(e.chatJid);
                }),
              )
            : o("WAWebCustomerManagerSearchNoteContents")
                .EMPTY_SEARCH_NOTE_CONTENTS,
          l = await d(t),
          s = l.definitions,
          u = l.valuesByChatJid,
          c = o("WAWebCustomerManagerExportData").buildCustomerExportRecords(
            t,
            i,
            u,
          ),
          m =
            r == null
              ? [].concat(
                  a,
                  o(
                    "WAWebCustomerManagerExportColumns",
                  ).getCustomFieldExportColumns(c, s),
                )
              : o(
                  "WAWebCustomerManagerExportColumns",
                ).getVisibleExportColumnsWithCustomFields(
                  r.columnOrder,
                  r.visibleColumnKeys,
                  c,
                  function (e) {
                    return r.hiddenColumnKeys.has(e);
                  },
                  s,
                ),
          p = o("WAWebCustomerManagerExportColumns").getExportHeaders(m),
          _ = c.map(function (e) {
            return o("WAWebCustomerManagerExportColumns").getExportRow(e, m);
          }),
          f = await o(
            "WAWebCustomerManagerExportCsvUtils",
          ).buildCustomerManagerCsv(p, _);
        await o(
          "WAWebCustomerManagerExportCsvUtils",
        ).downloadCustomerManagerCsv(f, "customer_manager_export");
      } catch (t) {
        throw (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Failed to export customers to CSV: ",
                  "",
                ])),
              t,
            )
            .verbose()
            .sendLogs("customer-manager-export-failed", { sampling: 1 }),
          t
        );
      }
    }
    var c = 1e3;
    async function d(e) {
      if (!o("WAWebCustomerManagerGating").customerManagerCustomFieldsEnabled())
        return { definitions: [], valuesByChatJid: new Map() };
      var t = await Promise.all([
          o("WAWebCustomerManagerCustomerProfileCustomFieldsQuery")
            .fetchCustomerProfileCustomFields()
            .catch(function (e) {
              return (
                o("WALogger")
                  .WARN(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "[cm:export] custom field definitions not read",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .sendLogs("cm-export-custom-field-definitions-failed"),
                []
              );
            }),
          m(e, 0),
        ]),
        n = t[0],
        a = t[1];
      return {
        definitions: n,
        valuesByChatJid: new Map(
          a.map(function (e) {
            var t = e[0],
              r = e[1];
            return [
              t,
              o("WAWebCustomerManagerCustomFieldDisplay").withRequiredDefaults(
                r,
                n,
              ),
            ];
          }),
        ),
      };
    }
    async function m(e, t) {
      if (t >= e.length) return [];
      var n = await p(e.slice(t, t + c));
      return [].concat(n, await m(e, t + c));
    }
    async function p(e) {
      var t,
        n =
          (t = o("WAWebCustomerManagerLocalSearch").toCandidateLids(
            e.map(function (e) {
              return String(e.chatJid);
            }),
          )) != null
            ? t
            : [];
      if (n.length === 0) return [];
      var r = await o(
        "WAWebContactManagerCustomerProfilesQuery",
      ).fetchCustomerProfileRecords({
        candidateLids: n,
        includeCustomFields: !0,
      });
      return r.map(function (e) {
        var t;
        return [String(e.chatJid), (t = e.customFieldValues) != null ? t : []];
      });
    }
    l.exportCustomers = u;
  },
  98,
);
