__d(
  "WAWebE2EInfoModalOpen",
  [
    "WAWebE2EInfoModal.react",
    "WAWebModalManager",
    "WAWebPathfinderHeldBackSurface",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      o("WAWebPathfinderHeldBackSurface").openHeldBack(
        o("WAWebPathfinderHeldBackSurface").HeldBackSurface.VERIFICATION,
        function () {
          return o("WAWebModalManager").ModalManager.open(
            s.jsx(r("WAWebE2EInfoModal.react"), babelHelpers.extends({}, e)),
          );
        },
      );
    }
    l.openHeldBackE2EInfoModal = u;
  },
  98,
);
