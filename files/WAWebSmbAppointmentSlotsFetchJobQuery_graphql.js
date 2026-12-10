__d(
  "WAWebSmbAppointmentSlotsFetchJobQuery.graphql",
  ["WAWebSmbAppointmentSlotsFetchJobQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = { defaultValue: null, kind: "LocalArgument", name: "days" },
        t = { defaultValue: null, kind: "LocalArgument", name: "service_id" },
        r = { defaultValue: null, kind: "LocalArgument", name: "start_date" },
        o = [
          {
            alias: null,
            args: [
              { kind: "Variable", name: "days", variableName: "days" },
              {
                kind: "Variable",
                name: "service_id",
                variableName: "service_id",
              },
              {
                kind: "Variable",
                name: "start_date",
                variableName: "start_date",
              },
            ],
            concreteType: "XFBWAAppointmentSlotsResponse",
            kind: "LinkedField",
            name: "xfb_wa_appointment_slots",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                concreteType: "XFBWAAppointmentSlotsOfDate",
                kind: "LinkedField",
                name: "slots_by_date",
                plural: !0,
                selections: [
                  {
                    alias: null,
                    args: null,
                    concreteType: "XFBWAAppointmentSlot",
                    kind: "LinkedField",
                    name: "slots",
                    plural: !0,
                    selections: [
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "start",
                        storageKey: null,
                      },
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "end",
                        storageKey: null,
                      },
                    ],
                    storageKey: null,
                  },
                ],
                storageKey: null,
              },
            ],
            storageKey: null,
          },
        ];
      return {
        fragment: {
          argumentDefinitions: [e, t, r],
          kind: "Fragment",
          metadata: null,
          name: "WAWebSmbAppointmentSlotsFetchJobQuery",
          selections: o,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [t, r, e],
          kind: "Operation",
          name: "WAWebSmbAppointmentSlotsFetchJobQuery",
          selections: o,
        },
        params: {
          id: n("WAWebSmbAppointmentSlotsFetchJobQuery_facebookRelayOperation"),
          metadata: {},
          name: "WAWebSmbAppointmentSlotsFetchJobQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
