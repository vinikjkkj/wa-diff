__d(
  "WAWebCustomerManagerImportContactClassifier",
  [
    "WALogger",
    "WAWebContactImportTypedError",
    "WAWebContactManagerCustomerProfileQuery",
    "WAWebCustomerManagerImportConflictDetector",
    "WAWebCustomerManagerImportCustomFieldValues",
    "WAWebCustomerManagerImportErrorMessage",
    "WAWebCustomerManagerImportProfileMerge",
    "WAWebCustomerManagerImportRecordInput",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = 10;
    async function m(e, t, n) {
      n === void 0 && (n = []);
      var r = [],
        a = [],
        i = [],
        l = new Map(t.savedNamesByContactRowId);
      for (var s of t.physicalNamesByPhoneJid) {
        var u = s[0],
          c = s[1];
        l.set(u, c);
      }
      await f(
        e,
        t,
        l,
        o(
          "WAWebCustomerManagerImportCustomFieldValues",
        ).createImportedCustomFieldReader(n),
        0,
        i,
      );
      for (var d of i) d.kind === "valid" ? r.push(d.contact) : a.push(d.error);
      return (p(i), { errorList: a, validContacts: r });
    }
    function p(e) {
      var t = new Map(),
        n = null;
      for (var r of e) {
        var o;
        if (!(r.kind !== "error" || r.diagnostic == null)) {
          var a = r.diagnostic;
          (t.set(a.reason, ((o = t.get(a.reason)) != null ? o : 0) + 1),
            a.reason === "saved-data-lookup-failed" &&
              n == null &&
              (n = a.error));
        }
      }
      _(t, n);
    }
    function _(t, n) {
      var r = function (n) {
          var e;
          return (e = t.get(n)) != null ? e : 0;
        },
        a = r("unowned-phone-note"),
        i = r("unresolved-lead-stage-owner"),
        l = r("missing-lead-stage-result"),
        d = r("saved-data-lookup-failed");
      (a > 0 &&
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[cm:import] saved phone data owner unverified for ",
                " rows; held for review",
              ])),
            a,
          )
          .sendLogs("cm-import-pn-data-owner-unverified"),
        i > 0 &&
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] saved Lead stage owner unverified for ",
                  " rows; held for review",
                ])),
              i,
            )
            .sendLogs("cm-import-lead-stage-owner-unverified"),
        l > 0 &&
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] saved Lead stage result missing for ",
                  " rows; held for retry",
                ])),
              l,
            )
            .sendLogs("cm-import-lead-stage-result-missing"),
        n != null &&
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] saved customer data lookup failed for ",
                  " rows; held for retry",
                ])),
              d,
            )
            .catching(n)
            .sendLogs("cm-import-saved-data-lookup-failed"));
    }
    async function f(e, t, n, r, o, a) {
      if (!(o >= e.length)) {
        var i = await Promise.all(
          e.slice(o, o + d).map(function (e) {
            return g({
              contact: e,
              lookup: t,
              readCustomFields: r,
              savedNames: n,
            });
          }),
        );
        (a.push.apply(a, i), await f(e, t, n, r, o + d, a));
      }
    }
    async function g(e) {
      var t = e.contact,
        n = e.lookup,
        a = e.readCustomFields,
        i = e.savedNames,
        l = t.lid;
      if (l == null) return { kind: "valid", contact: t };
      if (!n.complete)
        return {
          kind: "error",
          error: o(
            "WAWebCustomerManagerImportErrorMessage",
          ).toCustomerManagerImportErrorItem(
            t,
            o("WAWebCustomerManagerImportErrorMessage")
              .CustomerManagerImportConflictError.CUSTOMER_DATA_LOOKUP_FAILED,
          ),
        };
      var s = n.leadStagesByLid.get(l);
      if (s == null)
        return {
          kind: "error",
          error: o(
            "WAWebCustomerManagerImportErrorMessage",
          ).toCustomerManagerImportErrorItem(
            t,
            o("WAWebCustomerManagerImportErrorMessage")
              .CustomerManagerImportConflictError.CUSTOMER_DATA_LOOKUP_FAILED,
          ),
          diagnostic: { reason: "missing-lead-stage-result" },
        };
      try {
        var u = n.profiles.get(l),
          c = await o(
            "WAWebCustomerManagerImportConflictDetector",
          ).readImportedCustomerMergeState(t, l, {
            complete: n.complete,
            legacy: n.legacyByLid.get(l),
            localLeadStage: s,
            profile: u,
            savedNames: i,
          }),
          d = c.conflictingFields,
          m = c.hasMissingNote,
          p =
            u != null && d.length === 0
              ? await h(
                  t,
                  u,
                  n.legacyByLid.get(l),
                  s.stage,
                  i.get(l),
                  m,
                  y(t, u, a),
                )
              : { conflictingFields: d, hasMissingData: u == null };
        return p.conflictingFields.length === 0 && p.hasMissingData
          ? { kind: "valid", contact: t }
          : {
              kind: "error",
              error: o(
                "WAWebCustomerManagerImportErrorMessage",
              ).toCustomerManagerImportErrorItem(
                t,
                p.conflictingFields.length > 0
                  ? o("WAWebCustomerManagerImportErrorMessage")
                      .CustomerManagerImportConflictError.MERGE_CONFLICT
                  : o("WAWebContactImportTypedError").ExistingContactError
                      .ALREADY_EXISTS,
                p.conflictingFields,
              ),
            };
      } catch (e) {
        return e instanceof
          o("WAWebCustomerManagerImportConflictDetector")
            .CustomerManagerImportPhoneDataOwnershipError
          ? {
              kind: "error",
              error: o(
                "WAWebCustomerManagerImportErrorMessage",
              ).toCustomerManagerImportErrorItem(
                t,
                o("WAWebCustomerManagerImportErrorMessage")
                  .CustomerManagerImportConflictError
                  .PHONE_DATA_OWNER_UNVERIFIED,
              ),
              diagnostic: { reason: e.reason },
            }
          : {
              kind: "error",
              error: o(
                "WAWebCustomerManagerImportErrorMessage",
              ).toCustomerManagerImportErrorItem(
                t,
                o("WAWebCustomerManagerImportErrorMessage")
                  .CustomerManagerImportConflictError
                  .CUSTOMER_DATA_LOOKUP_FAILED,
              ),
              diagnostic: {
                reason: "saved-data-lookup-failed",
                error: r("getErrorSafe")(e),
              },
            };
      }
    }
    async function h(e, t, n, a, i, l, s) {
      var u = o(
          "WAWebCustomerManagerImportRecordInput",
        ).buildCustomerRecordInput(e),
        c = {
          canBackfillLeadStage: u.leadStage != null && a != null,
          leadStageToBackfill: a != null ? a : u.leadStage,
          profileName:
            i != null
              ? i
              : o(
                  "WAWebCustomerManagerImportRecordInput",
                ).getImportedCustomerName(e),
        };
      if (
        !l &&
        !o(
          "WAWebCustomerManagerImportProfileMerge",
        ).hasPotentialImportedProfileFields(u, t, c)
      )
        return { conflictingFields: [], hasMissingData: s };
      var d = await o(
        "WAWebContactManagerCustomerProfileQuery",
      ).fetchCustomerProfile(u.chatJid);
      if (d == null)
        throw r("err")("[cm:import] existing customer profile unavailable");
      var m = o(
        "WAWebCustomerManagerImportConflictDetector",
      ).getConflictingCustomerFieldsByValue(e, d, n, a);
      if (m.length > 0) return { conflictingFields: m, hasMissingData: !1 };
      var p = o(
        "WAWebCustomerManagerImportProfileMerge",
      ).getMissingImportedProfileFields(u, d, c);
      return {
        conflictingFields: m,
        hasMissingData:
          l ||
          s ||
          Object.values(p).some(function (e) {
            return e != null;
          }),
      };
    }
    function y(e, t, n) {
      var r,
        o = new Set(
          ((r = t.customFieldValues) != null ? r : []).map(function (e) {
            return e.fieldId;
          }),
        );
      return n(e).values.some(function (e) {
        return !o.has(e.custom_field_id);
      });
    }
    l.classifyContacts = m;
  },
  98,
);
