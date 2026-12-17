__d(
  "WAWebMembershipApprovalRequestAction",
  [
    "WACustomError",
    "WALogger",
    "WAWebApiMembershipApprovalRequestStore",
    "WAWebBackendErrors",
    "WAWebBackendRuntime",
    "WAWebCreateOrReplaceDisplayNamesAndLidPnMappingsJob",
    "WAWebGroupCancelMembershipRequestJob",
    "WAWebGroupJoinRequestMetricUtils",
    "WAWebGroupMembershipApprovalRequestModel",
    "WAWebGroupMembershipRequestsActionJob",
    "WAWebGroupMembershipRequestsService",
    "WAWebGroupMutationParticipantUtils",
    "WAWebGroupRootKeyEntryPoints",
    "WAWebIncompatibleAgentRequestsRejectTriggers",
    "WAWebLidMappingService",
    "WAWebMiscErrors",
    "WAWebSentGroupAgentRequests",
    "WAWebSetUsernameJob",
    "WAWebStateUtils",
    "WAWebUserUtils",
    "WAWebUsernameGatingUtils",
    "WAWebUsernameTypes",
    "WAWebWidFactory",
    "getErrorSafe",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = 400,
      d = "invalid-participant",
      m = "missing-participant-result",
      p = 0,
      _ = -1,
      f = -2,
      g = (function (e) {
        function t(t, n) {
          var r;
          return (
            (r = e.call(this, n != null ? n : "GroupError") || this),
            (r.name = "GroupError"),
            (r.status = t),
            r
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WACustomError").CustomError),
      h = (function (e) {
        function t(t, n) {
          var r;
          return (
            (r = e.call(this, n != null ? n : "RequestError") || this),
            (r.name = "RequestError"),
            (r.status = t),
            r
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WACustomError").CustomError);
    function y(e) {
      return e instanceof o("WAWebMiscErrors").ActionError
        ? _
        : e instanceof h
          ? e.message === d
            ? _
            : e.message === m
              ? f
              : e.status
          : e instanceof g
            ? e.status
            : p;
    }
    async function C(e) {
      var t = o("WAWebStateUtils").unproxy(e),
        n = (
          await (
            o("WAWebBackendRuntime").isWebDiBackendEnabled()
              ? o("WAWebBackendRuntime").runtime(
                  o("WAWebGroupMembershipRequestsService")
                    .GroupMembershipRequestsService,
                ).getMembershipApprovalRequests
              : o("WAWebApiMembershipApprovalRequestStore")
                  .getMembershipApprovalRequests
          )(t.id)
        ).map(function (e) {
          return new (r("WAWebGroupMembershipApprovalRequestModel"))(e);
        });
      r("nullthrows")(t.groupMetadata).membershipApprovalRequests.add(n, {
        merge: !0,
      });
    }
    var b = async function (t, n, r) {
        var e = o("WAWebStateUtils").unproxy(t);
        try {
          var a = await (
              o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebGroupMembershipRequestsService")
                      .GroupMembershipRequestsService,
                  ).membershipApprovalRequestAction
                : o("WAWebGroupMembershipRequestsActionJob")
                    .membershipApprovalRequestAction
            )(e.id, [R(e, n)], r),
            i = a[0],
            l = i.error,
            s = i.phoneNumber,
            u = i.username,
            c = i.wid;
          if (l != null) {
            var d = l.name,
              m = l.value;
            throw new h(Number(m.error), d);
          }
          var p = o(
            "WAWebUsernameGatingUtils",
          ).lidGroupMigrationNonMemberIQEnabled();
          if (p) {
            var _ = [
              {
                id: o("WAWebWidFactory").asUserWidOrThrow(c),
                lid: c.isLid() ? c : null,
                phoneNumber: s
                  ? o("WAWebWidFactory").asUserWidOrThrow(s)
                  : null,
              },
            ];
            await (
              o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebLidMappingService").LidMappingService,
                  ).createOrReplaceDisplayNamesAndLidPnMappingsInBatches
                : o("WAWebCreateOrReplaceDisplayNamesAndLidPnMappingsJob")
                    .createOrReplaceDisplayNamesAndLidPnMappingsInBatches
            )(_, !0);
          }
          o("WAWebUsernameGatingUtils").usernameDisplayedEnabled() &&
            u != null &&
            (await (
              o("WAWebBackendRuntime").isWebDiBackendEnabled()
                ? o("WAWebBackendRuntime").runtime(
                    o("WAWebLidMappingService").LidMappingService,
                  ).setUsernamesJob
                : o("WAWebSetUsernameJob").setUsernamesJob
            )([
              {
                userId: o("WAWebWidFactory").asUserWidOrThrow(c),
                username: o("WAWebUsernameTypes").asUsername(u),
              },
            ]));
        } catch (e) {
          throw e instanceof o("WAWebBackendErrors").ServerStatusCodeError
            ? new g(e.status, e.message)
            : e;
        }
      },
      v = async function (n, a, i) {
        var t = o("WAWebStateUtils").unproxy(n);
        try {
          var l = a.map(function (e) {
              return S(t, e);
            }),
            s = l.filter(Boolean),
            u =
              s.length > 0
                ? await (
                    o("WAWebBackendRuntime").isWebDiBackendEnabled()
                      ? o("WAWebBackendRuntime").runtime(
                          o("WAWebGroupMembershipRequestsService")
                            .GroupMembershipRequestsService,
                        ).membershipApprovalRequestAction
                      : o("WAWebGroupMembershipRequestsActionJob")
                          .membershipApprovalRequestAction
                  )(t.id, s, i)
                : [],
            m = new Map();
          u.forEach(function (e) {
            (m.set(e.wid.toString(), e),
              e.phoneNumber != null && m.set(e.phoneNumber.toString(), e));
          });
          var p = a.map(function (e, t) {
            var n = l[t];
            if (n == null)
              return { error: new h(c, d), request: e, response: null };
            var r = u.length === 1 && a.length === 1 ? u[0] : k(m, n);
            return { error: E(r), request: e, response: r };
          });
          return (
            await L(
              p
                .map(function (e) {
                  var t = e.error,
                    n = e.response;
                  return t == null ? n : null;
                })
                .filter(Boolean),
            ).catch(function (t) {
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "membershipApprovalRequestsActionProxy: could not store the requesters' identities",
                    ])),
                )
                .catching(r("getErrorSafe")(t));
            }),
            p.map(function (e) {
              var t = e.error,
                n = e.request,
                r = e.response;
              return { error: t, request: n, wid: r == null ? void 0 : r.wid };
            })
          );
        } catch (e) {
          throw e instanceof o("WAWebBackendErrors").ServerStatusCodeError
            ? new g(e.status, e.message)
            : e;
        }
      };
    function S(e, t) {
      try {
        return R(e, t);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "membershipApprovalRequestsActionProxy: skipped a requester without a usable id",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    function R(e, t) {
      var n,
        r = o("WAWebWidFactory").asUserWidOrThrow(t.id);
      if (r.isFbidBot()) return { phoneNumber: r };
      var a = o(
        "WAWebGroupMutationParticipantUtils",
      ).lookUpGroupMutationParticipant(
        t.contact,
        ((n = e.groupMetadata) == null ? void 0 : n.isLidAddressingMode) === !0,
      );
      return a.type === "found"
        ? a.participant
        : (o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "membershipApprovalRequest: sending the requester's id alone, no ",
                "",
              ])),
            a.identifier,
          ),
          r.isLid() ? { lid: r } : { phoneNumber: r });
    }
    async function L(e) {
      if (e.length !== 0) {
        if (
          o("WAWebUsernameGatingUtils").lidGroupMigrationNonMemberIQEnabled()
        ) {
          var t = e.map(function (e) {
            var t = e.phoneNumber,
              n = e.wid;
            return {
              id: o("WAWebWidFactory").asUserWidOrThrow(n),
              lid: n.isLid() ? n : null,
              phoneNumber: t ? o("WAWebWidFactory").asUserWidOrThrow(t) : null,
            };
          });
          await (
            o("WAWebBackendRuntime").isWebDiBackendEnabled()
              ? o("WAWebBackendRuntime").runtime(
                  o("WAWebLidMappingService").LidMappingService,
                ).createOrReplaceDisplayNamesAndLidPnMappingsInBatches
              : o("WAWebCreateOrReplaceDisplayNamesAndLidPnMappingsJob")
                  .createOrReplaceDisplayNamesAndLidPnMappingsInBatches
          )(t, !0);
        }
        o("WAWebUsernameGatingUtils").usernameDisplayedEnabled() &&
          e.some(function (e) {
            var t = e.username;
            return t != null;
          }) &&
          (await (
            o("WAWebBackendRuntime").isWebDiBackendEnabled()
              ? o("WAWebBackendRuntime").runtime(
                  o("WAWebLidMappingService").LidMappingService,
                ).setUsernamesJob
              : o("WAWebSetUsernameJob").setUsernamesJob
          )(
            e.flatMap(function (e) {
              var t = e.username,
                n = e.wid;
              return t != null
                ? [
                    {
                      userId: o("WAWebWidFactory").asUserWidOrThrow(n),
                      username: o("WAWebUsernameTypes").asUsername(t),
                    },
                  ]
                : [];
            }),
          ));
      }
    }
    function E(e) {
      if (e == null) return new h(0, m);
      var t = e.error;
      return t != null ? new h(Number(t.value.error), t.name) : null;
    }
    function k(e, t) {
      var n,
        r = t.lid,
        o = t.phoneNumber;
      return (n = r != null ? e.get(r.toString()) : null) != null
        ? n
        : o != null
          ? e.get(o.toString())
          : null;
    }
    async function I(e, t, n, r) {
      var a = await o(
          "WAWebSentGroupAgentRequests",
        ).recordSentGroupAgentRequests(e.id, [t.id], "approval"),
        i = self.performance.now(),
        l = !0;
      try {
        await b(
          e,
          t,
          o("WAWebGroupMembershipRequestsActionJob")
            .MembershipApprovalRequestAction.Approve,
        );
      } catch (n) {
        throw ((l = !1), $(e, a, [t.id], n), n);
      } finally {
        var s = self.performance.now() - i;
        o("WAWebGroupJoinRequestMetricUtils").logMembershipRequestApprove({
          entrypoint: r,
          groupId: e.id,
          isSuccessful: l,
          responseTime: s,
          groupsInCommon: n,
        });
      }
      (o("WAWebGroupRootKeyEntryPoints").distributeCurrentRootKey(
        e.id,
        [t.id],
        "group_join",
      ),
        o(
          "WAWebIncompatibleAgentRequestsRejectTriggers",
        ).startIncompatibleAgentRequestRejectsAfterAnswer(
          e.id,
          a,
          [t.id],
          [t.id],
        ));
    }
    async function T(e, t, n, r, a) {
      var i = t.map(function (e) {
          var t = e.id;
          return t;
        }),
        l = await o("WAWebSentGroupAgentRequests").recordSentGroupAgentRequests(
          e.id,
          i,
          "approval",
        ),
        s = self.performance.now(),
        u = null;
      try {
        u = await v(
          e,
          t,
          o("WAWebGroupMembershipRequestsActionJob")
            .MembershipApprovalRequestAction.Approve,
        );
        var c = u
          .filter(function (e) {
            var t = e.error;
            return t == null;
          })
          .map(function (e) {
            var t = e.request;
            return t.id;
          });
        return (
          c.length > 0 &&
            o("WAWebGroupRootKeyEntryPoints").distributeCurrentRootKey(
              e.id,
              c,
              "group_join",
            ),
          o(
            "WAWebIncompatibleAgentRequestsRejectTriggers",
          ).startIncompatibleAgentRequestRejectsAfterAnswer(e.id, l, i, c),
          u
        );
      } catch (t) {
        throw ($(e, l, i, t), t);
      } finally {
        var d = self.performance.now() - s,
          m = u,
          p = t.map(function (t, a) {
            return function () {
              o("WAWebGroupJoinRequestMetricUtils").logMembershipRequestApprove(
                {
                  entrypoint: r,
                  groupId: e.id,
                  isSuccessful: m != null && m[a].error == null,
                  responseTime: d,
                  groupsInCommon: n(t),
                },
              );
            };
          });
        a != null
          ? p.forEach(function (e) {
              return a(e);
            })
          : p.forEach(function (e) {
              return e();
            });
      }
    }
    async function D(e, t, n, r) {
      var a = self.performance.now(),
        i = !0;
      try {
        await b(
          e,
          t,
          o("WAWebGroupMembershipRequestsActionJob")
            .MembershipApprovalRequestAction.Reject,
        );
      } catch (e) {
        throw ((i = !1), e);
      } finally {
        var l = self.performance.now() - a;
        o("WAWebGroupJoinRequestMetricUtils").logMembershipRequestReject({
          entrypoint: r,
          groupId: e.id,
          isSuccessful: i,
          responseTime: l,
          groupsInCommon: n,
        });
      }
    }
    async function x(e, t, n, r, a) {
      var i = self.performance.now(),
        l = null;
      try {
        return (
          (l = await v(
            e,
            t,
            o("WAWebGroupMembershipRequestsActionJob")
              .MembershipApprovalRequestAction.Reject,
          )),
          l
        );
      } finally {
        var s = self.performance.now() - i,
          u = l,
          c = t.map(function (t, a) {
            return function () {
              var i = u == null ? void 0 : u[a];
              o("WAWebGroupJoinRequestMetricUtils").logMembershipRequestReject({
                entrypoint: r,
                groupId: e.id,
                isSuccessful: i != null && i.error == null,
                responseTime: s,
                groupsInCommon: n(t),
              });
            };
          });
        a != null
          ? c.forEach(function (e) {
              return a(e);
            })
          : c.forEach(function (e) {
              return e();
            });
      }
    }
    function $(e, t, n, r) {
      (r instanceof g || r instanceof h) &&
        o(
          "WAWebIncompatibleAgentRequestsRejectTriggers",
        ).startIncompatibleAgentRequestRejectsAfterAnswer(e.id, t, n, []);
    }
    async function P(e) {
      var t = self.performance.now(),
        n = !0,
        r = o("WAWebUsernameGatingUtils").lidGroupMigrationNonMemberIQEnabled(),
        a = r
          ? o("WAWebUserUtils").getMeLidUserOrThrow()
          : o("WAWebUserUtils").getMeUserOrThrow();
      try {
        var i = await (
            o("WAWebBackendRuntime").isWebDiBackendEnabled()
              ? o("WAWebBackendRuntime").runtime(
                  o("WAWebGroupMembershipRequestsService")
                    .GroupMembershipRequestsService,
                ).cancelMembershipApprovalRequestJob
              : o("WAWebGroupCancelMembershipRequestJob")
                  .cancelMembershipApprovalRequestJob
          )(e, [a]),
          l = i[0],
          s = l.error;
        if (s != null) {
          var u = s.name,
            c = s.value;
          throw new h(Number(c.error), u);
        }
      } catch (e) {
        throw (
          (n = !1),
          e instanceof o("WAWebBackendErrors").ServerStatusCodeError
            ? new g(e.status, e.message)
            : e
        );
      } finally {
        var d = self.performance.now() - t;
        o("WAWebGroupJoinRequestMetricUtils").logMembershipRequestCancel({
          groupId: e,
          isSuccessful: n,
          responseTime: d,
        });
      }
    }
    ((l.GroupError = g),
      (l.RequestError = h),
      (l.getJoinRequestDecisionErrorCode = y),
      (l.readMembershipApprovalRequestsFromDB = C),
      (l.approveMembershipApprovalRequest = I),
      (l.approveMembershipApprovalRequests = T),
      (l.rejectMembershipApprovalRequest = D),
      (l.rejectMembershipApprovalRequests = x),
      (l.cancelMembershipApprovalRequest = P));
  },
  98,
);
