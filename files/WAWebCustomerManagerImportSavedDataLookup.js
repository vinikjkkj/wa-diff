__d(
  "WAWebCustomerManagerImportSavedDataLookup",
  [
    "WAJids",
    "WALogger",
    "WAWebContactImportFileProcessor",
    "WAWebContactManagerCustomerProfilesQuery",
    "WAWebCustomerManagerImportLeadStageLookup",
    "WAWebDBCustomerDataDatabaseApi",
    "WAWebLidAwareContactsDB",
    "WAWebWidFactory",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p;
    async function _(e, t, n, r) {
      var o, a;
      (n === void 0 && (n = []), r === void 0 && (r = !1));
      var i = f(n),
        l = await g(e, r),
        s =
          l != null
            ? await Promise.all([C(e, t, i), b(e), v(e)])
            : [null, null, null],
        u = s[0],
        c = s[1],
        d = s[2],
        m = new Map(
          (l != null ? l : []).map(function (e) {
            return [e.chatJid, e];
          }),
        );
      return {
        complete: l != null && u != null && c != null && d != null,
        leadStagesByLid: d != null ? d : new Map(),
        legacyByLid: c != null ? c : new Map(),
        physicalNamesByPhoneJid:
          (o = u == null ? void 0 : u.physicalNamesByPhoneJid) != null
            ? o
            : new Map(),
        profiles: m,
        savedNamesByContactRowId:
          (a = u == null ? void 0 : u.savedNamesByContactRowId) != null
            ? a
            : new Map(),
      };
    }
    function f(e) {
      return e.flatMap(function (e) {
        var t = o("WAWebWidFactory").createUserWidOrThrow(e);
        return [t.toJid(), t.toString()];
      });
    }
    async function g(t, n) {
      try {
        var a = await h(t, n);
        return (
          a == null &&
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[cm:import] incomplete existing-customer lookup for ",
                    " candidates; verified rows require a retry",
                  ])),
                t.length,
              )
              .sendLogs("cm-import-saved-data-profile-lookup-incomplete"),
          a
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] existing-customer lookup failed for ",
                  " candidates; verified rows require a retry",
                ])),
              t.length,
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("cm-import-saved-data-profile-lookup-failed"),
          null
        );
      }
    }
    function h(e, t) {
      return (
        t === void 0 && (t = !1),
        y(e, t ? { includeCustomFields: t } : {}, 0, [])
      );
    }
    async function y(e, t, n, r) {
      if (n >= e.length) return r;
      var a =
          n +
          o("WAWebContactManagerCustomerProfilesQuery")
            .MAX_COMPLETE_PROFILE_RECORDS,
        i = await o(
          "WAWebContactManagerCustomerProfilesQuery",
        ).fetchCompleteCustomerProfileRecords(
          babelHelpers.extends({}, t, { candidateLids: e.slice(n, a) }),
        );
      return i == null ? null : (r.push.apply(r, i), y(e, t, a, r));
    }
    async function C(e, t, n) {
      try {
        var a = new Set();
        for (var i of t) {
          var l = o("WAWebContactImportFileProcessor").normalizePhoneNumber(i);
          if (l !== "") {
            var s = o("WAWebWidFactory").createUserWidOrThrow(
              o("WAJids").toPhoneUserJid(l),
            );
            (a.add(s.toJid()), a.add(s.toString()));
          }
        }
        for (var d of n) a.add(d);
        var m = Array.from(a),
          p = await Promise.all([
            r("WAWebLidAwareContactsDB").bulkGet(e),
            r("WAWebLidAwareContactsDB").bulkGetPhysicalPhoneRows(m),
          ]),
          _ = p[0],
          f = p[1];
        if (_.length !== e.length || f.length !== m.length)
          return (
            o("WALogger")
              .WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[cm:import] incomplete saved contact lookup; verified rows require a retry",
                  ])),
              )
              .sendLogs("cm-import-saved-contact-lookup-incomplete"),
            null
          );
        var g = new Map();
        _.forEach(function (t, n) {
          var r,
            o =
              t == null || (r = t.name) == null
                ? void 0
                : r.trim().replace(/\s+/g, " ");
          o != null && o !== "" && g.set(e[n], o);
        });
        var h = new Map();
        return (
          f.forEach(function (e, t) {
            var n,
              r =
                e == null || (n = e.name) == null
                  ? void 0
                  : n.trim().replace(/\s+/g, " ");
            r != null && r !== "" && h.set(m[t], r);
          }),
          { physicalNamesByPhoneJid: h, savedNamesByContactRowId: g }
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] saved contact lookup failed; verified rows require a retry",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("cm-import-saved-contact-lookup-failed"),
          null
        );
      }
    }
    async function b(e) {
      try {
        var t = await o(
          "WAWebDBCustomerDataDatabaseApi",
        ).getCustomerDataByChatJids(e);
        if (t.length !== e.length)
          return (
            o("WALogger")
              .WARN(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "[cm:import] incomplete legacy customer data lookup; verified rows require a retry",
                  ])),
              )
              .sendLogs("cm-import-legacy-data-lookup-incomplete"),
            null
          );
        var n = new Map();
        return (
          t.forEach(function (t, r) {
            t != null && n.set(e[r], t);
          }),
          n
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] legacy customer data lookup failed; verified rows require a retry",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("cm-import-legacy-data-lookup-failed"),
          null
        );
      }
    }
    async function v(e) {
      try {
        return await o(
          "WAWebCustomerManagerImportLeadStageLookup",
        ).readCustomerManagerImportLeadStages(e);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] local Lead stage lookup failed; verified rows require a retry",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("cm-import-lead-stage-lookup-failed"),
          null
        );
      }
    }
    ((l.loadCustomerLookup = _), (l.fetchCompleteProfileRecordsInBatches = h));
  },
  98,
);
