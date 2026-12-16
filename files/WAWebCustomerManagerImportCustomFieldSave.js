__d(
  "WAWebCustomerManagerImportCustomFieldSave",
  [
    "WALogger",
    "WAWebContactManagerCustomerProfileQuery",
    "WAWebContactManagerCustomerProfileUpsertMutation",
    "WAWebContactManagerCustomerProfilesQuery",
    "WAWebCustomerManagerImportCustomFieldValues",
    "WAWebCustomerManagerImportPhoneRowMerge",
    "WAWebCustomerManagerLocalSearch",
    "WAWebCustomerProfileChangeNotifier",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 50,
      d = 10,
      m = 3;
    async function p(e, t, n) {
      var r = y(e, t, n);
      return _(r, 0);
    }
    async function _(e, t) {
      if (t >= e.length) return 0;
      var n = e.slice(t, t + c),
        r = await b(
          n
            .filter(function (e) {
              var t = e.saved;
              return !t.wasNewProfile;
            })
            .map(function (e) {
              var t = e.saved;
              return t.chatJid;
            }),
          0,
        ),
        o = n.filter(function (e) {
          var t = e.saved;
          return !t.wasNewProfile && !r.has(t.chatJid);
        }).length,
        a = n.flatMap(function (e) {
          var t = e.saved,
            n = e.values;
          if (t.wasNewProfile) return [{ saved: t, values: n }];
          var o = r.get(t.chatJid);
          if (o == null) return [];
          var a = n.filter(function (e) {
            return !o.has(e.custom_field_id);
          });
          return a.length > 0 ? [{ saved: t, values: a }] : [];
        }),
        i = o + (await f(a, 1));
      return i + (await _(e, t + c));
    }
    async function f(e, t) {
      var n = e.filter(function (e) {
          var t = e.saved;
          return !t.wasNewProfile;
        }),
        r = await h(
          n.map(function (e) {
            var t = e.saved;
            return t.chatJid;
          }),
          0,
        ),
        o = e
          .filter(function (e) {
            var t = e.saved;
            return t.wasNewProfile;
          })
          .map(function (e) {
            var t = e.saved,
              n = e.values;
            return { chatJid: t.chatJid, values: n };
          }),
        a = 0;
      n.forEach(function (e, t) {
        var n = r[t];
        n.status === "fulfilled" ? o.push.apply(o, g(e, n.value)) : a++;
      });
      var i = await C(o),
        l = i.conflicted,
        s = i.failed,
        u = e.filter(function (e) {
          var t = e.saved;
          return l.has(t.chatJid);
        });
      return u.length === 0 || t >= m
        ? a + s + u.length
        : a + s + (await f(u, t + 1));
    }
    function g(e, t) {
      var n,
        r,
        o = e.saved,
        a = e.values,
        i = new Set(
          ((n = t == null ? void 0 : t.customFieldValues) != null ? n : []).map(
            function (e) {
              return e.fieldId;
            },
          ),
        ),
        l = a.filter(function (e) {
          return !i.has(e.custom_field_id);
        });
      return l.length > 0
        ? [
            {
              chatJid: o.chatJid,
              ifMatch: (r = t == null ? void 0 : t.etag) != null ? r : "",
              values: l,
            },
          ]
        : [];
    }
    async function h(e, t) {
      if (t >= e.length) return [];
      var n = await Promise.allSettled(
        e.slice(t, t + d).map(function (e) {
          return o(
            "WAWebContactManagerCustomerProfileQuery",
          ).fetchCustomerProfile(e, void 0, { includeCustomFields: !0 });
        }),
      );
      return [].concat(n, await h(e, t + d));
    }
    function y(e, t, n) {
      if (n.length === 0) return [];
      var r = o(
          "WAWebCustomerManagerImportCustomFieldValues",
        ).createImportedCustomFieldReader(n),
        a = new Map(
          o("WAWebCustomerManagerImportPhoneRowMerge")
            .mergeImportedPhoneRows(e)
            .contacts.map(function (e) {
              return [e.rowIndex, e];
            }),
        );
      return t.flatMap(function (e) {
        var t = a.get(e.rowIndex),
          n = t != null ? r(t).values : [];
        return n.length > 0 ? [{ saved: e, values: n }] : [];
      });
    }
    async function C(t) {
      if (t.length === 0) return { conflicted: new Set(), failed: 0 };
      try {
        var n = new Set(
          await o(
            "WAWebContactManagerCustomerProfileUpsertMutation",
          ).upsertCustomFieldValuesToServer(t),
        );
        return (
          t
            .filter(function (e) {
              var t = e.chatJid;
              return !n.has(t);
            })
            .forEach(function (e) {
              var t = e.chatJid;
              return o(
                "WAWebCustomerProfileChangeNotifier",
              ).notifyCustomerProfileChanged(t);
            }),
          { conflicted: n, failed: 0 }
        );
      } catch (n) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] custom field values not saved for ",
                  " rows",
                ])),
              t.length,
            )
            .catching(r("getErrorSafe")(n))
            .sendLogs("cm-import-custom-fields-write-failed"),
          { conflicted: new Set(), failed: t.length }
        );
      }
    }
    async function b(e, t) {
      var n;
      if (t >= e.length) return new Map();
      var a = e.slice(t, t + c),
        i =
          (n = o("WAWebCustomerManagerLocalSearch").toCandidateLids(
            a.map(String),
          )) != null
            ? n
            : [];
      i.length < a.length &&
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[cm:import] custom field values not saved to ",
                " existing profiles: no LID to read their stored values by",
              ])),
            a.length - i.length,
          )
          .sendLogs("cm-import-custom-fields-read-skipped");
      var l = [],
        d = new Set();
      try {
        ((l =
          i.length > 0
            ? await o(
                "WAWebContactManagerCustomerProfilesQuery",
              ).fetchCustomerProfileRecords({
                candidateLids: i,
                includeCustomFields: !0,
              })
            : []),
          (d = new Set(i.map(String))));
      } catch (e) {
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[cm:import] custom field values not saved to ",
                " existing profiles: stored values unread",
              ])),
            a.length,
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("cm-import-custom-fields-read-failed");
      }
      var m = await b(e, t + c);
      for (var p of a) d.has(String(p)) && m.set(p, new Set());
      for (var _ of l) {
        var f;
        m.set(
          _.chatJid,
          new Set(
            ((f = _.customFieldValues) != null ? f : []).map(function (e) {
              return e.fieldId;
            }),
          ),
        );
      }
      return m;
    }
    ((l.saveImportedCustomFieldValues = p),
      (l.savedRowsWithCustomFieldValues = y));
  },
  98,
);
