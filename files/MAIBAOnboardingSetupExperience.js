__d(
  "MAIBAOnboardingSetupExperience",
  [
    "fbt",
    "GeoIcon.react",
    "MAIBAOnboardingSetupPanel.react",
    "MAIBAOnboardingSetupTasks",
    "MAIBAWorkspaceTypes",
    "meta-brand-checkmark-circle-filled-20",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    function c(e) {
      return o("MAIBAOnboardingSetupTasks").parseMAIBAOnboardingSetupTasks(
        o("MAIBAWorkspaceTypes").parseAttributesJSON(e.attributes_json)
          .tasks_json,
      );
    }
    var d = {
        getPillDescriptor: function (t) {
          var e = c(t);
          return {
            iconElement: u.jsx(r("GeoIcon.react"), {
              icon: o("meta-brand-checkmark-circle-filled-20")
                .metaBrandCheckmarkCircleFilled20,
            }),
            subtitle: {
              kind: "plain",
              text: String(
                s._(/*BTDS*/ "", [
                  s._param(
                    "done",
                    o(
                      "MAIBAOnboardingSetupTasks",
                    ).countDoneMAIBAOnboardingSetupTasks(e),
                  ),
                  s._param("total", e.length),
                ]),
              ),
            },
          };
        },
        loadExperienceEntryPoint: function (t, n) {
          return c(n).length === 0
            ? null
            : {
                dispose: function () {},
                render: function (t) {
                  var e = t.entity;
                  return u.jsx(r("MAIBAOnboardingSetupPanel.react"), {
                    goalTitle: e.subtitle,
                    tasks: c(e),
                    title: e.title,
                  });
                },
              };
        },
      },
      m = d;
    l.default = m;
  },
  226,
);
