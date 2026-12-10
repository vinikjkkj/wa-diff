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
    "WAWebCustomerManagerGating",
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
      v = ["queue"],
      S = 10,
      R = 50,
      L = {
        rowsPerMinute: 250,
        contactSaveBatchSize: 250,
        maxContactSaveRetriesPerWindow: 32,
      },
      E = {
        rowsPerMinute: 60,
        contactSaveBatchSize: 50,
        maxContactSaveRetriesPerWindow: 20,
      },
      k = 60 * 1e3,
      I = new (o("WAPromiseQueue").PromiseQueue)(),
      T = null;
    function D() {
      return o(
        "WAWebCustomerManagerGating",
      ).customerManagerImportExportEnabled()
        ? L
        : E;
    }
    function x(e, t) {
      var n = D(),
        r =
          T != null && T.pacing === n
            ? T
            : { pacing: n, importer: $(n, { queue: I }) };
      return ((T = r), r.importer(e, t));
    }
    function $(e, t) {
      var n;
      t === void 0 && (t = {});
      var r = t,
        a = r.queue,
        i = a === void 0 ? new (o("WAPromiseQueue").PromiseQueue)() : a,
        l = babelHelpers.objectWithoutPropertiesLoose(r, v),
        s = o("WAWebCustomerManagerImportRateLimiter").createImportRateLimiter(
          e.rowsPerMinute,
          l,
        ),
        u = o("WATimeUtils").monotonicTime(),
        c = o(
          "WAWebCustomerManagerImportRateLimiter",
        ).createContactSaveRetryBudget(
          e.maxContactSaveRetriesPerWindow,
          (n = t.now) != null
            ? n
            : function () {
                return o("WATimeUtils").monotonicTimeSince(u);
              },
        );
      return function (n, r) {
        var a = o(
          "WAWebCustomerManagerImportProgress",
        ).createImportProgressReporter(
          n.length,
          s,
          e.contactSaveBatchSize,
          r,
          t.now,
        );
        return i.enqueue(function () {
          return P(n, s, a, c, e.contactSaveBatchSize);
        });
      };
    }
    async function P(t, n, a, i, l) {
      a.beginChecking();
      var u = o(
          "WAWebCustomerManagerImportPhoneRowMerge",
        ).mergeImportedPhoneRows(t),
        c = u.contacts,
        d = u.sourceRowCounts,
        m,
        p;
      try {
        ((m = N(c)),
          (p = await A(m, l)),
          (m = m.filter(function (e) {
            return p.has(e);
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
      a.ready(m.length, fe(m, d));
      var _ = U(m, p),
        f = _.batchable,
        g = _.individual,
        h = { rateLimited: !1, retries: i },
        y = function (t) {
          return h.rateLimited
            ? Promise.resolve(
                o("WAWebCustomerManagerImportProgress").failImportBatch(
                  t,
                  d,
                  a,
                  r("err")("[cm:import] contact save rate-limited"),
                ),
              )
            : null;
        },
        C = await W(f, n.batchSize(l), function (e) {
          var t;
          return (t = y(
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
                d,
                a,
                function () {
                  return _e(e, function (e, t) {
                    return V(e, t, function (e) {
                      return H(e, t, h);
                    });
                  });
                },
              );
        }),
        b = await W(g, n.batchSize(S), function (e) {
          var t;
          return (t = y(e)) != null
            ? t
            : o("WAWebCustomerManagerImportProgress").runImportBatch(
                e,
                d,
                a,
                function () {
                  return Promise.allSettled(
                    e.map(function (e) {
                      return M(e, p.get(e), h);
                    }),
                  );
                },
              );
        }),
        v = B(
          g,
          b,
          p,
          d,
          B(
            f.map(function (e) {
              var t = e.contact;
              return t;
            }),
            C,
            p,
            d,
            {
              failureCount: t.length - fe(m, d),
              savedContacts: [],
              savedRows: [],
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
            v.successCount,
            v.failureCount,
          )
          .sendLogs("cm-import-save-complete"),
        babelHelpers.extends({}, v, {
          savedContacts: [].concat(v.savedContacts).sort(function (e, t) {
            return e.rowIndex - t.rowIndex;
          }),
        })
      );
    }
    function N(e) {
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
    async function M(e, t, n) {
      var r = w(e, t),
        o = await _e([r], function (e, t) {
          return X(e, t, n);
        }),
        a = o[0];
      if (a.status === "rejected") throw a.reason;
      return a.value;
    }
    function w(e, t) {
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
    async function A(e, t) {
      var n = await O(e);
      if (n == null)
        throw r("err")(
          "Imported customer profile existence lookup unavailable",
        );
      var a = await W(e, t, async function (e) {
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
                ? F(o("WAWebJidToWid").lidUserJidToUserLid(t))
                : { savedContactName: null, wasNewContact: !1 };
            }),
          );
        }),
        i = new Map();
      return (
        e.forEach(function (e, t) {
          var l = a[t];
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
            i.set(e, {
              chatJid: s,
              savedContactName: l.value.savedContactName,
              wasNewContact: l.value.wasNewContact,
              wasNewProfile: !n.has(s),
            });
        }),
        i
      );
    }
    async function F(e) {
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
    async function O(e) {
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
    function B(e, t, n, a, i) {
      var l,
        s = [],
        u = [],
        c = i.failureCount,
        d = i.successCount;
      return (
        t.forEach(function (t, i) {
          var l,
            m = e[i],
            _ = m.rowIndex,
            f = (l = a.get(_)) != null ? l : 1;
          if (t.status === "fulfilled") {
            var g = n.get(m);
            if (g != null) {
              var h = {
                chatJid: g.chatJid,
                rowIndex: _,
                wasNewContact: t.value.wasNewContact,
                wasNewProfile:
                  g.wasNewProfile && t.value.profileResult === "written",
              };
              (u.push(h), (h.wasNewContact || h.wasNewProfile) && s.push(h));
            }
            d += f;
            return;
          }
          (o("WALogger")
            .ERROR(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[cm:import] save failed for row ",
                  "",
                ])),
              _,
            )
            .catching(r("getErrorSafe")(t.reason))
            .sendLogs("cm-import-save-row-failed"),
            (c += f));
        }),
        {
          failureCount: c,
          savedContacts: [].concat(i.savedContacts, s),
          savedRows: [].concat((l = i.savedRows) != null ? l : [], u),
          successCount: d,
        }
      );
    }
    async function W(e, t, n, r, o) {
      if ((r === void 0 && (r = 0), o === void 0 && (o = []), r >= e.length))
        return o;
      var a = e.slice(r, r + t),
        i = await n(a);
      return W(e, t, n, r + t, [].concat(o, i));
    }
    function q(e, t, n) {
      return W(e, t, function (e) {
        return Promise.allSettled(e.map(n));
      });
    }
    function U(e, t) {
      var n = [],
        r = [];
      return (
        e.forEach(function (e) {
          try {
            n.push(w(e, t.get(e)));
          } catch (t) {
            r.push(e);
          }
        }),
        { batchable: n, individual: r }
      );
    }
    async function V(e, t, n) {
      var r = await ee(e),
        o = await q(
          e.map(function (e, t) {
            return t;
          }),
          S,
          async function (n) {
            if (!(await Z(e[n], t))) return !1;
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
    async function H(e, t, n) {
      if (e.length === 0) return [];
      var r = await G(e, t, n);
      return pe(r, function (t) {
        return ee(
          t.map(function (t) {
            return e[t];
          }),
        );
      });
    }
    async function G(e, t, n, r) {
      if ((r === void 0 && (r = !1), e.length === 0)) return [];
      if (n.rateLimited) return z(e, "[cm:import] contact save rate-limited");
      var a = r ? n.retries.take() : null;
      if (r && a == null) return j(e);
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
        var i = K(t, e, n, a);
        if (i != null) return i;
        var l = r || n.rateLimited ? 0 : J(t);
        l > 0 && (await o("WAPromiseDelays").delayMs(l));
      }
      return Q(e, t, n);
    }
    function z(e, t) {
      return e.map(function () {
        return { status: "rejected", reason: r("err")(t) };
      });
    }
    function j(e) {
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
        z(e, "[cm:import] contact save retries exhausted")
      );
    }
    function K(e, t, n, a) {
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
          z(t, "[cm:import] contact save rate-limited"))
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
            z(t, "[cm:import] contact save failed offline"))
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
              z(t, "[cm:import] contact save failed"))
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
    async function Q(e, t, n) {
      var o = await q(e, S, function (e) {
          return Z(e, t);
        }),
        a = e.flatMap(function (e, t) {
          var n = o[t];
          return n.status === "fulfilled" && n.value ? [t] : [];
        }),
        i = Math.ceil(a.length / 2),
        l = a.slice(0, i),
        s = a.slice(i),
        u = await G(
          l.map(function (t) {
            return e[t];
          }),
          t,
          n,
          !0,
        ),
        c = await G(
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
    function X(e, t, n) {
      return V(e, t, async function (e) {
        var t = await me(e, function (e) {
          return Y(e, n);
        });
        return pe(t, function (t) {
          return ee(
            t.map(function (t) {
              return e[t];
            }),
          );
        });
      });
    }
    async function Y(e, t) {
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
    function J(e) {
      return e instanceof o("WAWebBackendErrors").MexServerStatusCodeError &&
        e.backoffMs != null
        ? Math.min(e.backoffMs, k)
        : 0;
    }
    async function Z(e, t) {
      if (!e.wasNewContact) return !1;
      var n = await F(e.input.profileWid);
      return n.wasNewContact
        ? !0
        : (t.set(e.contact, te(e, n.savedContactName)), !1);
    }
    async function ee(e) {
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
    function te(e, t) {
      return babelHelpers.extends({}, e, {
        profileName: t != null ? t : e.profileName,
        savedContactName: t,
        wasNewContact: !1,
      });
    }
    function ne(e) {
      return W(e, R, re);
    }
    async function re(e) {
      try {
        var t = await o("WAWebCustomerDataFieldSaver").createCustomersIfAbsent(
          e,
          { skipLeadArtifacts: !0 },
        );
        return t.map(oe);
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
    function oe(e) {
      return e === "unresolved"
        ? {
            status: "rejected",
            reason: r("err")(
              "[cm:import] customer profile LID could not resolve",
            ),
          }
        : { status: "fulfilled", value: e };
    }
    async function ae(e, t) {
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
    async function ie(e, t) {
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
    async function le(e, t) {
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
        s = await se(e, i, t),
        u = i.filter(function (e) {
          var t = s.get(e);
          return (
            (t == null ? void 0 : t.status) === "fulfilled" &&
            t.value === "existing"
          );
        }),
        c = [].concat(l, u),
        d = await q(c, S, async function (t) {
          var n;
          return ae(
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
    async function se(e, t, n) {
      var r = await q(t, S, function (t) {
          return ce(e[t], n[t]);
        }),
        o = await ne(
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
    function ue(e) {
      return q(e, S, async function (e) {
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
    async function ce(e, t) {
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
    function de(e) {
      return e.flatMap(function (e, t) {
        return e.status === "fulfilled" ? [t] : [];
      });
    }
    function me(e, t) {
      return q(e, S, async function (e) {
        await t(e.input);
      });
    }
    async function pe(e, t) {
      var n = de(e),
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
    async function _e(e, t) {
      var n = await ue(e),
        r = n.map(function (e) {
          return e.status === "fulfilled"
            ? { status: "fulfilled", value: "written" }
            : e;
        }),
        a = new Map();
      r = await pe(r, function (n) {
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
      r = await pe(r, function (e) {
        return me(
          e.map(function (e) {
            return i[e];
          }),
          o("WAWebCustomerManagerCreateCustomerRecord").createCustomerChat,
        );
      });
      var l = de(r),
        s = await le(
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
        (r = await pe(r, function (e) {
          return q(e, S, async function (e) {
            var t = r[e],
              n = t.status === "fulfilled" && t.value === "written";
            return ie(i[e], n);
          });
        })),
        (r = await pe(r, function (e) {
          return me(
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
    function fe(e, t) {
      return e.reduce(function (e, n) {
        var r;
        return e + ((r = t.get(n.rowIndex)) != null ? r : 1);
      }, 0);
    }
    ((l.LARGE_IMPORT_PACING = L),
      (l.getImportPacing = D),
      (l.saveImportedContacts = x),
      (l.createCustomerManagerImporter = $));
  },
  98,
);
