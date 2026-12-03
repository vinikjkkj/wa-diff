__d(
  "WAWebCustomerManagerImportSaveAction",
  [
    "WALogger",
    "WAPromiseDelays",
    "WAPromiseQueue",
    "WATimeUtils",
    "WAWebApiContact",
    "WAWebBackendErrors",
    "WAWebContactImportFileProcessor",
    "WAWebContactManagerCustomerProfileQuery",
    "WAWebCustomerDataFieldSaver",
    "WAWebCustomerManagerContactTypeQuery",
    "WAWebCustomerManagerCreateCustomerRecord",
    "WAWebCustomerManagerImportExistingCustomerDetector",
    "WAWebCustomerManagerImportLeadMerge",
    "WAWebCustomerManagerImportNoteMerge",
    "WAWebCustomerManagerImportPhoneIdentity",
    "WAWebCustomerManagerImportPhoneRowMerge",
    "WAWebCustomerManagerImportProfileMerge",
    "WAWebCustomerManagerImportProgress",
    "WAWebCustomerManagerImportRateLimiter",
    "WAWebCustomerManagerImportRecordInput",
    "WAWebJidToWid",
    "WAWebSaveContactAction",
    "WAWebSyncContactJob",
    "WAWebWidFactory",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v = 10,
      S = 50,
      R = 20,
      L = 60,
      E = 60 * 1e3,
      k = T(L);
    function I(e, t) {
      return k(e, t);
    }
    function T(e, t) {
      var n;
      t === void 0 && (t = {});
      var r = new (o("WAPromiseQueue").PromiseQueue)(),
        a = o("WAWebCustomerManagerImportRateLimiter").createImportRateLimiter(
          e,
          t,
        ),
        i = o("WATimeUtils").monotonicTime(),
        l = o(
          "WAWebCustomerManagerImportRateLimiter",
        ).createContactSaveRetryBudget(
          R,
          (n = t.now) != null
            ? n
            : function () {
                return o("WATimeUtils").monotonicTimeSince(i);
              },
        );
      return function (e, n) {
        var i = o(
          "WAWebCustomerManagerImportProgress",
        ).createImportProgressReporter(e.length, a, n, t.now);
        return r.enqueue(function () {
          return D(e, a, i, l);
        });
      };
    }
    async function D(t, n, a, i) {
      a.beginChecking();
      var l = o(
          "WAWebCustomerManagerImportPhoneRowMerge",
        ).mergeImportedPhoneRows(t),
        u = l.contacts,
        c = l.sourceRowCounts,
        d,
        m;
      try {
        ((d = x(u)),
          (m = await N(d)),
          (d = d.filter(function (e) {
            return m.has(e);
          })));
      } catch (n) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] save stopped before writing contacts",
                ])),
            )
            .catching(r("getErrorSafe")(n))
            .sendLogs("cm-import-save-preflight-failed"),
          a.stopBeforeSave(),
          {
            failureCount: t.length,
            preflightFailed: !0,
            savedContacts: [],
            successCount: 0,
          }
        );
      }
      a.ready(d.length, de(d, c));
      var p = B(d, m),
        _ = p.batchable,
        f = p.individual,
        g = { rateLimited: !1, retries: i },
        h = function (t) {
          return g.rateLimited
            ? Promise.resolve(
                o("WAWebCustomerManagerImportProgress").failImportBatch(
                  t,
                  c,
                  a,
                  r("err")("[cm:import] contact save rate-limited"),
                ),
              )
            : null;
        },
        y = await F(_, n.batchSize(S), function (e) {
          var t;
          return (t = h(
            e.map(function (e) {
              var t = e.contact;
              return t;
            }),
          )) != null
            ? t
            : o("WAWebCustomerManagerImportProgress").runImportBatch(
                e.map(function (e) {
                  var t = e.contact;
                  return t;
                }),
                c,
                a,
                function () {
                  return ce(e, function (e, t) {
                    return W(e, t, function (e) {
                      return q(e, t, g);
                    });
                  });
                },
              );
        }),
        C = await F(f, n.batchSize(v), function (e) {
          var t;
          return (t = h(e)) != null
            ? t
            : o("WAWebCustomerManagerImportProgress").runImportBatch(
                e,
                c,
                a,
                function () {
                  return Promise.allSettled(
                    e.map(function (e) {
                      return $(e, m.get(e), g);
                    }),
                  );
                },
              );
        }),
        b = A(
          f,
          C,
          m,
          c,
          A(
            _.map(function (e) {
              var t = e.contact;
              return t;
            }),
            y,
            m,
            c,
            {
              failureCount: t.length - de(d, c),
              savedContacts: [],
              successCount: 0,
            },
          ),
        );
      return (
        o("WALogger")
          .LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[cm:import] save complete: ",
                " ok, ",
                " failed",
              ])),
            b.successCount,
            b.failureCount,
          )
          .sendLogs("cm-import-save-complete"),
        babelHelpers.extends({}, b, {
          savedContacts: [].concat(b.savedContacts).sort(function (e, t) {
            return e.rowIndex - t.rowIndex;
          }),
        })
      );
    }
    function x(e) {
      var t = new Map(),
        n = 0;
      return (
        e.forEach(function (e) {
          var r,
            a = e.lid;
          if (
            a == null ||
            o("WAWebContactImportFileProcessor").normalizePhoneNumber(
              e.phone,
            ) === ""
          ) {
            n++;
            return;
          }
          var i = (r = t.get(a)) != null ? r : [];
          (i.push(e), t.set(a, i));
        }),
        n > 0 &&
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] skipping ",
                  " reviewed rows without a resolvable account or phone",
                ])),
              n,
            )
            .sendLogs("cm-import-reviewed-row-dropped"),
        Array.from(t.values()).flatMap(function (e) {
          return e.length === 1
            ? e
            : (e.forEach(function (e) {
                var t = e.rowIndex;
                o("WALogger")
                  .WARN(
                    c ||
                      (c = babelHelpers.taggedTemplateLiteralLoose([
                        "[cm:import] conflicting reviewed account for row ",
                        "",
                      ])),
                    t,
                  )
                  .sendLogs("cm-import-reviewed-account-conflict");
              }),
              []);
        })
      );
    }
    async function $(e, t, n) {
      var r = P(e, t),
        o = await ce([r], function (e, t) {
          return j(e, t, n);
        }),
        a = o[0];
      if (a.status === "rejected") throw a.reason;
      return a.value;
    }
    function P(e, t) {
      var n,
        r,
        a,
        i = o("WAWebCustomerManagerImportRecordInput").buildCustomerRecordInput(
          e,
        );
      return {
        contact: e,
        input: i,
        profileName:
          (n = t == null ? void 0 : t.savedContactName) != null
            ? n
            : o(
                "WAWebCustomerManagerImportRecordInput",
              ).getImportedCustomerName(e),
        savedContactName: t == null ? void 0 : t.savedContactName,
        wasNewContact:
          (r = t == null ? void 0 : t.wasNewContact) != null ? r : !0,
        wasNewProfile:
          (a = t == null ? void 0 : t.wasNewProfile) != null ? a : !0,
      };
    }
    async function N(e) {
      var t = await w(e);
      if (t == null)
        throw r("err")(
          "Imported customer profile existence lookup unavailable",
        );
      var n = await F(e, S, async function (e) {
          try {
            await o("WAWebSyncContactJob").syncContactListJob(
              e.map(function (e) {
                return o("WAWebWidFactory").createUserWidOrThrow(
                  o(
                    "WAWebCustomerManagerImportRecordInput",
                  ).getImportedInternationalPhoneNumber(e) + "@c.us",
                );
              }),
              !1,
              "query",
            );
          } catch (t) {
            return e.map(function () {
              return { status: "rejected", reason: t };
            });
          }
          return Promise.allSettled(
            e.map(async function (e) {
              var t = e.lid;
              return t != null
                ? M(o("WAWebJidToWid").lidUserJidToUserLid(t))
                : { savedContactName: null, wasNewContact: !1 };
            }),
          );
        }),
        a = new Map();
      return (
        e.forEach(function (e, i) {
          var l = n[i];
          if (l.status === "rejected") {
            o("WALogger")
              .WARN(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "[cm:import] saved contact state unavailable for row ",
                    "",
                  ])),
                e.rowIndex,
              )
              .catching(r("getErrorSafe")(l.reason))
              .sendLogs("cm-import-contact-state-unavailable");
            return;
          }
          var s = e.lid;
          s != null &&
            a.set(e, {
              chatJid: s,
              savedContactName: l.value.savedContactName,
              wasNewContact: l.value.wasNewContact,
              wasNewProfile: !t.has(s),
            });
        }),
        a
      );
    }
    async function M(e) {
      var t,
        n,
        a = await o("WAWebApiContact").getContactRecord(e);
      if (a == null)
        throw r("err")("[cm:import] saved contact state unavailable");
      return o("WAWebCustomerManagerContactTypeQuery").isSavedContact(a)
        ? {
            savedContactName:
              ((t = a.name) == null ? void 0 : t.trim()) ||
              ((n = a.shortName) == null ? void 0 : n.trim()) ||
              null,
            wasNewContact: !1,
          }
        : { savedContactName: null, wasNewContact: !0 };
    }
    async function w(e) {
      var t = new Set(
        e.flatMap(function (e) {
          var t = e.lid;
          return t == null ? [] : [t];
        }),
      );
      if (t.size === 0) return new Set();
      try {
        var n = await o(
          "WAWebCustomerManagerImportExistingCustomerDetector",
        ).fetchExistingProfileLids(Array.from(t));
        if (n == null)
          throw r("err")(
            "Imported customer profile existence lookup incomplete",
          );
        return n;
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] profile existence lookup failed for ",
                  " candidates; saving stopped",
                ])),
              t.size,
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("cm-import-profile-existence-lookup-failed"),
          null
        );
      }
    }
    function A(e, t, n, a, i) {
      var l = [],
        s = i.failureCount,
        u = i.successCount;
      return (
        t.forEach(function (t, i) {
          var c,
            d = e[i],
            m = d.rowIndex,
            _ = (c = a.get(m)) != null ? c : 1;
          if (t.status === "fulfilled") {
            var f = n.get(d);
            (f != null &&
              (t.value.wasNewContact ||
                (f.wasNewProfile && t.value.profileResult === "written")) &&
              l.push({
                chatJid: f.chatJid,
                rowIndex: m,
                wasNewContact: t.value.wasNewContact,
                wasNewProfile:
                  f.wasNewProfile && t.value.profileResult === "written",
              }),
              (u += _));
            return;
          }
          (o("WALogger")
            .ERROR(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] save failed for row ",
                  "",
                ])),
              m,
            )
            .catching(r("getErrorSafe")(t.reason))
            .sendLogs("cm-import-save-row-failed"),
            (s += _));
        }),
        {
          failureCount: s,
          savedContacts: [].concat(i.savedContacts, l),
          successCount: u,
        }
      );
    }
    async function F(e, t, n, r, o) {
      if ((r === void 0 && (r = 0), o === void 0 && (o = []), r >= e.length))
        return o;
      var a = e.slice(r, r + t),
        i = await n(a);
      return F(e, t, n, r + t, [].concat(o, i));
    }
    function O(e, t, n) {
      return F(e, t, function (e) {
        return Promise.allSettled(e.map(n));
      });
    }
    function B(e, t) {
      var n = [],
        r = [];
      return (
        e.forEach(function (e) {
          try {
            n.push(P(e, t.get(e)));
          } catch (t) {
            r.push(e);
          }
        }),
        { batchable: n, individual: r }
      );
    }
    async function W(e, t, n) {
      var r = await Y(e),
        o = await O(
          e.map(function (e, t) {
            return t;
          }),
          v,
          async function (n) {
            if (!(await X(e[n], t))) return !1;
            var o = r[n];
            if (o.status === "rejected") throw o.reason;
            return !0;
          },
        ),
        a = e.filter(function (e, t) {
          var n = o[t];
          return n.status === "fulfilled" && n.value;
        }),
        i = await n(a, t),
        l = 0;
      return o.map(function (e) {
        return e.status === "rejected"
          ? e
          : e.value
            ? i[l++]
            : { status: "fulfilled", value: void 0 };
      });
    }
    async function q(e, t, n) {
      if (e.length === 0) return [];
      var r = await U(e, t, n);
      return ue(r, function (t) {
        return Y(
          t.map(function (t) {
            return e[t];
          }),
        );
      });
    }
    async function U(e, t, n, r) {
      if ((r === void 0 && (r = !1), e.length === 0)) return [];
      if (n.rateLimited) return V(e, "[cm:import] contact save rate-limited");
      var a = r ? n.retries.take() : null;
      if (r && a == null) return H(e);
      try {
        return (
          await o("WAWebSaveContactAction").saveContactBatchAction(
            e.map(function (e) {
              var t,
                n,
                r,
                o = e.input;
              return {
                firstName: (t = o.firstName) != null ? t : "",
                lastName: (n = o.lastName) != null ? n : "",
                phoneNumber: (r = o.phoneNumber) != null ? r : "",
                syncToAddressbook: !1,
              };
            }),
          ),
          e.map(function () {
            return { status: "fulfilled", value: void 0 };
          })
        );
      } catch (t) {
        var i = G(t, e, n, a);
        if (i != null) return i;
        var l = r || n.rateLimited ? 0 : Q(t);
        l > 0 && (await o("WAPromiseDelays").delayMs(l));
      }
      return z(e, t, n);
    }
    function V(e, t) {
      return e.map(function () {
        return { status: "rejected", reason: r("err")(t) };
      });
    }
    function H(e) {
      return (
        o("WALogger")
          .WARN(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "[cm:import] contact save retries exhausted; failing ",
                " rows",
              ])),
            e.length,
          )
          .sendLogs("cm-import-save-retries-exhausted"),
        V(e, "[cm:import] contact save retries exhausted")
      );
    }
    function G(e, t, n, a) {
      return o("WAWebCustomerManagerImportRateLimiter").isUsyncRateLimit(e)
        ? ((n.rateLimited = !0),
          o("WALogger")
            .ERROR(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] contact save rate-limited for ",
                  " rows; skipping the import's remaining contact saves",
                ])),
              t.length,
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("cm-import-save-batch-rate-limited"),
          V(t, "[cm:import] contact save rate-limited"))
        : e instanceof o("WAWebSaveContactAction").NetworkUnavailable
          ? (a != null && n.retries.refund(a),
            o("WALogger")
              .WARN(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "[cm:import] contact save failed offline for ",
                    " rows",
                  ])),
                t.length,
              )
              .sendLogs("cm-import-save-batch-offline"),
            V(t, "[cm:import] contact save failed offline"))
          : t.length === 1
            ? (o("WALogger")
                .ERROR(
                  h ||
                    (h = babelHelpers.taggedTemplateLiteralLoose([
                      "[cm:import] contact save failed for 1 row",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("cm-import-save-row-contact-failed"),
              V(t, "[cm:import] contact save failed"))
            : (o("WALogger")
                .ERROR(
                  y ||
                    (y = babelHelpers.taggedTemplateLiteralLoose([
                      "[cm:import] batched contact save failed for ",
                      " rows; retrying them in halves",
                    ])),
                  t.length,
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("cm-import-save-batch-fallback"),
              null);
    }
    async function z(e, t, n) {
      var o = await O(e, v, function (e) {
          return X(e, t);
        }),
        a = e.flatMap(function (e, t) {
          var n = o[t];
          return n.status === "fulfilled" && n.value ? [t] : [];
        }),
        i = Math.ceil(a.length / 2),
        l = a.slice(0, i),
        s = a.slice(i),
        u = await U(
          l.map(function (t) {
            return e[t];
          }),
          t,
          n,
          !0,
        ),
        c = await U(
          s.map(function (t) {
            return e[t];
          }),
          t,
          n,
          !0,
        ),
        d = new Map(
          [].concat(
            l.map(function (e, t) {
              return [e, u[t]];
            }),
            s.map(function (e, t) {
              return [e, c[t]];
            }),
          ),
        );
      return e.map(function (e, t) {
        var n,
          a = o[t];
        return a.status === "rejected"
          ? a
          : (n = d.get(t)) != null
            ? n
            : {
                status: "rejected",
                reason: r("err")(
                  "[cm:import] batched contact save outcome uncertain",
                ),
              };
      });
    }
    function j(e, t, n) {
      return W(e, t, async function (e) {
        var t = await se(e, function (e) {
          return K(e, n);
        });
        return ue(t, function (t) {
          return Y(
            t.map(function (t) {
              return e[t];
            }),
          );
        });
      });
    }
    async function K(e, t) {
      if (t.rateLimited)
        throw r("err")("[cm:import] contact save rate-limited");
      try {
        await o("WAWebCustomerManagerCreateCustomerRecord").saveCustomerContact(
          e,
        );
      } catch (e) {
        throw (
          o("WAWebCustomerManagerImportRateLimiter").isUsyncRateLimit(e) &&
            (t.rateLimited = !0),
          e
        );
      }
    }
    function Q(e) {
      return e instanceof o("WAWebBackendErrors").MexServerStatusCodeError &&
        e.backoffMs != null
        ? Math.min(e.backoffMs, E)
        : 0;
    }
    async function X(e, t) {
      if (!e.wasNewContact) return !1;
      var n = await M(e.input.profileWid);
      return n.wasNewContact
        ? !0
        : (t.set(e.contact, J(e, n.savedContactName)), !1);
    }
    async function Y(e) {
      try {
        var t = await o(
            "WAWebCustomerManagerImportPhoneIdentity",
          ).resolveImportedPhoneContacts(
            e
              .filter(function (e) {
                var t = e.wasNewContact;
                return t;
              })
              .map(function (e) {
                var t = e.contact;
                return t;
              }),
          ),
          n = new Map(
            t.map(function (e) {
              return [
                o("WAWebContactImportFileProcessor").normalizePhoneNumber(
                  e.phone,
                ),
                e.lid,
              ];
            }),
          );
        return e.map(function (e) {
          var t = e.contact,
            a = e.input,
            i = e.wasNewContact;
          return !i ||
            n.get(
              o("WAWebContactImportFileProcessor").normalizePhoneNumber(
                t.phone,
              ),
            ) === a.profileWid.toString()
            ? { status: "fulfilled", value: void 0 }
            : {
                status: "rejected",
                reason: r("err")(
                  "[cm:import] phone no longer matches reviewed customer",
                ),
              };
        });
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] phone identity check failed for ",
                  " rows; rejecting them",
                ])),
              e.length,
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("cm-import-identity-check-failed"),
          e.map(function () {
            return {
              status: "rejected",
              reason: r("err")("[cm:import] phone identity check failed"),
            };
          })
        );
      }
    }
    function J(e, t) {
      return babelHelpers.extends({}, e, {
        profileName: t != null ? t : e.profileName,
        savedContactName: t,
        wasNewContact: !1,
      });
    }
    async function Z(e) {
      if (e.length === 0) return [];
      try {
        var t = await o("WAWebCustomerDataFieldSaver").createCustomersIfAbsent(
          e,
          { skipLeadArtifacts: !0 },
        );
        return t.map(ee);
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] batched profile create failed for ",
                  " rows",
                ])),
              e.length,
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("cm-import-save-profile-batch-failed"),
          e.map(function () {
            return {
              status: "rejected",
              reason: r("err")("[cm:import] batched profile create failed"),
            };
          })
        );
      }
    }
    function ee(e) {
      return e === "unresolved"
        ? {
            status: "rejected",
            reason: r("err")(
              "[cm:import] customer profile LID could not resolve",
            ),
          }
        : { status: "fulfilled", value: e };
    }
    async function te(e, t) {
      var n,
        r,
        a =
          e.input.leadStage != null
            ? await o(
                "WAWebCustomerManagerImportLeadMerge",
              ).readImportedLeadState(e.input.chatJid)
            : null;
      return (
        await o(
          "WAWebCustomerManagerImportProfileMerge",
        ).fillMissingImportedProfileFields(e.input, t, {
          canBackfillLeadStage: (a == null ? void 0 : a.isMember) === !0,
          leadStageToBackfill:
            (n = a == null ? void 0 : a.stage) != null ? n : e.input.leadStage,
          profileName:
            (r = e.savedContactName) != null
              ? r
              : o(
                  "WAWebCustomerManagerImportRecordInput",
                ).getImportedCustomerName(e.contact),
        }),
        "existing"
      );
    }
    async function ne(e, t) {
      var n = e.input.leadStage;
      if (
        n != null &&
        (await o(
          "WAWebCustomerManagerImportLeadMerge",
        ).isImportedLeadStageEligible(e.input.chatJid))
      ) {
        var a = t && e.wasNewContact && e.wasNewProfile,
          i = await o(
            "WAWebContactManagerCustomerProfileQuery",
          ).fetchCustomerProfile(e.input.chatJid);
        if (i == null)
          throw r("err")(
            "[cm:import] customer profile disappeared before Lead update",
          );
        await o(
          "WAWebCustomerManagerImportLeadMerge",
        ).reconcileImportedLeadArtifacts(e.input.chatJid, i.leadStage, a);
      }
    }
    async function re(e, t) {
      var n = e.map(function (e, t) {
          return t;
        }),
        a = t.map(function (e) {
          return e.status === "fulfilled" ? e.value : null;
        }),
        i = n.filter(function (e) {
          return a[e] == null;
        }),
        l = n.filter(function (e) {
          return a[e] != null;
        }),
        s = await oe(e, i, t),
        u = i.filter(function (e) {
          var t = s.get(e);
          return (
            (t == null ? void 0 : t.status) === "fulfilled" &&
            t.value === "existing"
          );
        }),
        c = [].concat(l, u),
        d = await O(c, v, async function (t) {
          var n;
          return te(
            e[t],
            (n = a[t]) != null
              ? n
              : await o(
                  "WAWebContactManagerCustomerProfileQuery",
                ).fetchCustomerProfile(e[t].input.chatJid),
          );
        });
      return (
        c.forEach(function (e, t) {
          s.set(e, d[t]);
        }),
        n.map(function (e) {
          var t = s.get(e);
          return t != null
            ? t
            : {
                status: "rejected",
                reason: r("err")("Missing profile result"),
              };
        })
      );
    }
    async function oe(e, t, n) {
      var r = await O(t, v, function (t) {
          return ie(e[t], n[t]);
        }),
        o = await Z(
          r.flatMap(function (e) {
            return e.status === "fulfilled" ? [e.value] : [];
          }),
        ),
        a = new Map(),
        i = 0;
      return (
        t.forEach(function (e, t) {
          var n = r[t];
          a.set(e, n.status === "fulfilled" ? o[i++] : n);
        }),
        a
      );
    }
    function ae(e) {
      return O(e, v, async function (e) {
        var t = e.input,
          n = e.wasNewProfile,
          r = await o(
            "WAWebCustomerManagerCreateCustomerRecord",
          ).readProfileForGuardedBirthday(t);
        return r != null || n
          ? r
          : o("WAWebContactManagerCustomerProfileQuery").fetchCustomerProfile(
              t.chatJid,
            );
      });
    }
    async function ie(e, t) {
      var n =
          e.input.leadStage != null
            ? await o(
                "WAWebCustomerManagerImportLeadMerge",
              ).readImportedLeadState(e.input.chatJid)
            : null,
        r = null;
      if (n != null)
        if (n.isMember) {
          var a;
          r = (a = n.stage) != null ? a : e.input.leadStage;
        } else e.wasNewContact && e.wasNewProfile && (r = e.input.leadStage);
      return {
        chatJid: e.input.chatJid,
        extraFields: babelHelpers.extends(
          {},
          o(
            "WAWebCustomerManagerCreateCustomerRecord",
          ).buildCustomerProfileFields(
            e.input,
            t.status === "fulfilled" ? t.value : null,
          ),
          { name: e.profileName },
        ),
        leadStage: r,
      };
    }
    function le(e) {
      return e.flatMap(function (e, t) {
        return e.status === "fulfilled" ? [t] : [];
      });
    }
    function se(e, t) {
      return O(e, v, async function (e) {
        await t(e.input);
      });
    }
    async function ue(e, t) {
      var n = le(e),
        r = await t(n),
        o = [].concat(e);
      return (
        n.forEach(function (e, t) {
          var n = r[t];
          n.status === "rejected" && (o[e] = n);
        }),
        o
      );
    }
    async function ce(e, t) {
      var n = await ae(e),
        r = n.map(function (e) {
          return e.status === "fulfilled"
            ? { status: "fulfilled", value: "written" }
            : e;
        }),
        a = new Map();
      r = await ue(r, function (n) {
        return t(
          n.map(function (t) {
            return e[t];
          }),
          a,
        );
      });
      var i = e.map(function (e) {
        var t;
        return (t = a.get(e.contact)) != null ? t : e;
      });
      r = await ue(r, function (e) {
        return se(
          e.map(function (e) {
            return i[e];
          }),
          o("WAWebCustomerManagerCreateCustomerRecord").createCustomerChat,
        );
      });
      var l = le(r),
        s = await re(
          l.map(function (e) {
            return i[e];
          }),
          l.map(function (e) {
            return n[e];
          }),
        );
      return (
        l.forEach(function (e, t) {
          r[e] = s[t];
        }),
        (r = await ue(r, function (e) {
          return O(e, v, async function (e) {
            var t = r[e],
              n = t.status === "fulfilled" && t.value === "written";
            return ne(i[e], n);
          });
        })),
        (r = await ue(r, function (e) {
          return se(
            e.map(function (e) {
              return i[e];
            }),
            o("WAWebCustomerManagerImportNoteMerge").writeMissingImportedNote,
          );
        })),
        r.map(function (e, t) {
          return e.status === "fulfilled"
            ? {
                status: "fulfilled",
                value: {
                  profileResult: e.value,
                  wasNewContact: i[t].wasNewContact,
                },
              }
            : e;
        })
      );
    }
    function de(e, t) {
      return e.reduce(function (e, n) {
        var r;
        return e + ((r = t.get(n.rowIndex)) != null ? r : 1);
      }, 0);
    }
    ((l.IMPORT_ROWS_PER_MINUTE = L),
      (l.saveImportedContacts = I),
      (l.createCustomerManagerImporter = T));
  },
  98,
);
