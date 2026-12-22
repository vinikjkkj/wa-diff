__d(
  "WAWebWorkBranding",
  [
    "WAWebMobilePlatforms",
    "WAWebWorkMobilePlatforms",
    "WAWebWorkProductName",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e =
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADBklEQVR42r2Xa4hNURTH73BvZohxaWTSlPKO1FAeTZLkkWaa0nBJfPAsEb4oplB8EEYxXxA1NB4NX4QPpkaTrkciakyRR0IZeSVhzHCv/9J/a7Xb555zzxk+/O5Me++19v+cs9baa8dGta2N/WP6g4vgOmkEvcx87D8ImAzu8q/QAYrzFZAA80EdaAUvwEfwHjwCl0AtKFc2Q7nhQnBHCXgFKvh/0m/jAWAHVWcD0kzBnwKsbc+1eY1j4+8gDU6A/eAgOAseggzXPAF9A4p959q4NzhkLbwJUnTsJXgY2MpPFFqAbH5aLejgm8gn6OJRBNSpSYnc0pCRH0pApZq4BwZGSL04s8RPQJsxKAIvOSipVeZIw0SeIkrARB+KzeLNStUKy9Fq8IMZMCLkG9kEWsgYPSc/BeCZeSW6THJxlxJ3IKSAkeAnfRy2BUxRG6yzDHdZ30w+T2FIEVfo4w0f+q+AbZyQQjLEMjrmCJyakAJWKR8TtIAmDj52GG23Nn8bITXHKj/LtYDbHLzsMBoNfinDygipmVC+arWAdg42ehg2KAFHIh7NX+hnrxbwgINNHkZJVSMkTpZEENBJP7u1gGYOpnMYTlfGnR6BmGJx8fIxWL3JjVpAPQc/8zDycrBY5XKGdoM4t4hjGTYnUx32s5WAOVrAUjVR4fMKU+pNGNESI18d6TrTst3H8W67JUuy1GaZ937fcRp4HuCgGW9lwGuOt9iVUDinOp6yACL6gZ2sjK7Nz1vr16i5ZS4Bk1RLdTKPqC5kbJxh43kVrLTOkxIWMPH91D5VtaNvXFTfgy15nKLM01fba1wRWtVDmydY3IzfBtc6O0K7eJOJunkpg003tUW5BJhq2MoUqea5LWX6Pligj1CfXnCL1Y6lc7V35gaTUXnd7RHZcgPaA+aB4RQqhWgc68NxRx941K9/iPFodG0oQXkNfMjjVpRVndXcIJ9Lfk6pCnWLTzkL9FHXsw3ghirFLuSku8AjuyBovJiOqIobBbkrzmDjKgfKetaB8hBd8x9+A84u0DI+1QvhAAAAAElFTkSuQmCC";
    function s() {
      return c() ? o("WAWebWorkProductName").getWorkProductName() : null;
    }
    function u() {
      return c() ? e : null;
    }
    function c() {
      return (
        o("WAWebWorkMobilePlatforms").isWorkPlatform(
          o("WAWebMobilePlatforms").getMaybeMobilePlatform(),
        ) || r("gkx")("20495")
      );
    }
    ((l.getTitle = s), (l.getFaviconUrl = u), (l.isWorkBranded = c));
  },
  98,
);
