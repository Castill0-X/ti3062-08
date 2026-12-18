export async function onRequest() {
  return Response.json({
    application: "SGAIR-08",
    course: "TI3062 - Evaluacion 4 - Lista 08",
    status: "static-project-portal",
    note: "Este endpoint no consulta AWS ni expone credenciales."
  }, { headers: { "Cache-Control": "no-store" } });
}
