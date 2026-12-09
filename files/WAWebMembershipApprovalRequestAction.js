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
      u = 400,
      c = "invalid-participant",
      d = "missing-participant-result",
      m = 0,
      p = -1,
      _ = -2,
      f = (function (e) {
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
      g = (function (e) {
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
    function h(e) {
      return e instanceof o("WAWebMiscErrors").ActionError
        ? p
        : e instanceof g
          ? e.message === c
            ? p
            : e.message === d
              ? _
              : e.status
          : e instanceof f
            ? e.status
            : m;
    }
    async function y(e) {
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
    var C = async function (t, n, r) {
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
            )(e.id, [S(e, n)], r),
            i = a[0],
            l = i.error,
            s = i.phoneNumber,
            u = i.username,
            c = i.wid;
          if (l != null) {
            var d = l.name,
              m = l.value;
            throw new g(Number(m.error), d);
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
            ? new f(e.status, e.message)
            : e;
        }
      },
      b = async function (n, a, i) {
        var t = o("WAWebStateUtils").unproxy(n);
        try {
          var l = a.map(function (e) {
              return v(t, e);
            }),
            s = l.filter(Boolean),
            d =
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
          d.forEach(function (e) {
            (m.set(e.wid.toString(), e),
              e.phoneNumber != null && m.set(e.phoneNumber.toString(), e));
          });
          var p = a.map(function (e, t) {
            var n = l[t];
            if (n == null)
              return { error: new g(u, c), request: e, response: null };
            var r = d.length === 1 && a.length === 1 ? d[0] : E(m, n);
            return { error: L(r), request: e, response: r };
          });
          return (
            await R(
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
            ? new f(e.status, e.message)
            : e;
        }
      };
    function v(e, t) {
      try {
        return S(e, t);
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
    function S(e, t) {
      var n,
        r = o("WAWebWidFactory").asUserWidOrThrow(t.id);
      return r.isFbidBot()
        ? { phoneNumber: r }
        : o("WAWebGroupMutationParticipantUtils").getGroupMutationParticipant(
            t.contact,
            ((n = e.groupMetadata) == null ? void 0 : n.isLidAddressingMode) ===
              !0,
            "membershipApprovalRequest",
          );
    }
    async function R(e) {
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
    function L(e) {
      if (e == null) return new g(0, d);
      var t = e.error;
      return t != null ? new g(Number(t.value.error), t.name) : null;
    }
    function E(e, t) {
      var n,
        r = t.lid,
        o = t.phoneNumber;
      return (n = r != null ? e.get(r.toString()) : null) != null
        ? n
        : o != null
          ? e.get(o.toString())
          : null;
    }
    async function k(e, t, n, r) {
      var a = await o(
          "WAWebSentGroupAgentRequests",
        ).recordSentGroupAgentRequests(e.id, [t.id], "approval"),
        i = self.performance.now(),
        l = !0;
      try {
        await C(
          e,
          t,
          o("WAWebGroupMembershipRequestsActionJob")
            .MembershipApprovalRequestAction.Approve,
        );
      } catch (n) {
        throw ((l = !1), x(e, a, [t.id], n), n);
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
      o(
        "WAWebIncompatibleAgentRequestsRejectTriggers",
      ).startIncompatibleAgentRequestRejectsAfterAnswer(
        e.id,
        a,
        [t.id],
        [t.id],
      );
    }
    async function I(e, t, n, r, a) {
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
        return (
          (u = await b(
            e,
            t,
            o("WAWebGroupMembershipRequestsActionJob")
              .MembershipApprovalRequestAction.Approve,
          )),
          o(
            "WAWebIncompatibleAgentRequestsRejectTriggers",
          ).startIncompatibleAgentRequestRejectsAfterAnswer(
            e.id,
            l,
            i,
            u
              .filter(function (e) {
                var t = e.error;
                return t == null;
              })
              .map(function (e) {
                var t = e.request;
                return t.id;
              }),
          ),
          u
        );
      } catch (t) {
        throw (x(e, l, i, t), t);
      } finally {
        var c = self.performance.now() - s,
          d = u,
          m = t.map(function (t, a) {
            return function () {
              o("WAWebGroupJoinRequestMetricUtils").logMembershipRequestApprove(
                {
                  entrypoint: r,
                  groupId: e.id,
                  isSuccessful: d != null && d[a].error == null,
                  responseTime: c,
                  groupsInCommon: n(t),
                },
              );
            };
          });
        a != null
          ? m.forEach(function (e) {
              return a(e);
            })
          : m.forEach(function (e) {
              return e();
            });
      }
    }
    async function T(e, t, n, r) {
      var a = self.performance.now(),
        i = !0;
      try {
        await C(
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
    async function D(e, t, n, r, a) {
      var i = self.performance.now(),
        l = null;
      try {
        return (
          (l = await b(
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
    function x(e, t, n, r) {
      (r instanceof f || r instanceof g) &&
        o(
          "WAWebIncompatibleAgentRequestsRejectTriggers",
        ).startIncompatibleAgentRequestRejectsAfterAnswer(e.id, t, n, []);
    }
    async function $(e) {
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
          throw new g(Number(c.error), u);
        }
      } catch (e) {
        throw (
          (n = !1),
          e instanceof o("WAWebBackendErrors").ServerStatusCodeError
            ? new f(e.status, e.message)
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
    ((l.GroupError = f),
      (l.RequestError = g),
      (l.getJoinRequestDecisionErrorCode = h),
      (l.readMembershipApprovalRequestsFromDB = y),
      (l.approveMembershipApprovalRequest = k),
      (l.approveMembershipApprovalRequests = I),
      (l.rejectMembershipApprovalRequest = T),
      (l.rejectMembershipApprovalRequests = D),
      (l.cancelMembershipApprovalRequest = $));
  },
  98,
);
