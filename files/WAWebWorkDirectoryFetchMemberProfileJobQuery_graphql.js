__d(
  "WAWebWorkDirectoryFetchMemberProfileJobQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [{ defaultValue: null, kind: "LocalArgument", name: "lid" }],
        t = [{ kind: "Variable", name: "lid", variableName: "lid" }],
        n = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "company_name",
          storageKey: null,
        },
        r = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "designation",
          storageKey: null,
        },
        o = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "team",
          storageKey: null,
        },
        a = {
          alias: null,
          args: null,
          concreteType: "XWAWhatsAppForWorkWorkHours",
          kind: "LinkedField",
          name: "work_hours",
          plural: !1,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "timezone",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              concreteType: "XWAWhatsAppForWorkWorkHoursInterval",
              kind: "LinkedField",
              name: "intervals",
              plural: !0,
              selections: [
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "day_of_week",
                  storageKey: null,
                },
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "start_minute",
                  storageKey: null,
                },
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "end_minute",
                  storageKey: null,
                },
              ],
              storageKey: null,
            },
          ],
          storageKey: null,
        },
        i = {
          alias: null,
          args: null,
          concreteType: "XWAWhatsAppForWorkSilenceOutsideWorkHours",
          kind: "LinkedField",
          name: "silence_outside_work_hours",
          plural: !1,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "messages",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "calls",
              storageKey: null,
            },
          ],
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "WAWebWorkDirectoryFetchMemberProfileJobQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: "XWAWhatsAppForWorkMember",
              kind: "LinkedField",
              name: "xwa_whatsapp_for_work_employee_directory_member",
              plural: !1,
              selections: [n, r, o, a, i],
              storageKey: null,
            },
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "WAWebWorkDirectoryFetchMemberProfileJobQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: "XWAWhatsAppForWorkMember",
              kind: "LinkedField",
              name: "xwa_whatsapp_for_work_employee_directory_member",
              plural: !1,
              selections: [
                n,
                r,
                o,
                a,
                i,
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "id",
                  storageKey: null,
                },
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: "30081847048087776",
          metadata: {},
          name: "WAWebWorkDirectoryFetchMemberProfileJobQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
