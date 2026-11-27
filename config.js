// ============================================================
//  CONTENIDO DE LAS CARTAS — este es el único archivo que hay
//  que editar para personalizarlas. Cada carta es un sobre.
//
//  Campos de cada carta:
//   id        → identificador corto (sirve para ?carta=id)
//   de        → quién la firma (sale en el sobre y en la firma)
//   lacre     → color del sello: "rojo" o "azul"
//   saludo, despedida, posdata ("" = no sale)
//   texto     → cada salto de línea (\n) es un párrafo; **así** sale en negrita
//   formato   → "tarjetas" (foto + enlace a la tienda) o "lista" (lista numerada)
//   regalos   → { nombre, nota, foto, enlace, destacado } (todo opcional menos nombre)
//                 nota   → aclaración en pequeño (talla, color, tienda…)
//                 foto   → "assets/x.jpg" o URL de la imagen ("" = 🎁), solo en "tarjetas"
//                 enlace → URL de la tienda ("" = sin enlace), solo en "tarjetas"
//   Grupo plegable (solo en "tarjetas"): { grupo: "Relojes", icono: "⌚", regalos: [ ...regalos... ] }
//                 sale como una fila con miniaturas que al tocarla despliega sus tarjetas
// ============================================================

window.CONFIG = {
  cartas: [
    {
      id: "adrian",
      de: "Adrián",
      lacre: "rojo",
      saludo: "Queridos Reyes Magos:",
      texto:
        "Me consta que cierta persona os ha mandado ya una carta con **13** peticiones (sí, trece), " +
        "así que vengo a equilibrar un poco la balanza.\n" +
        "Este año me he portado bien. Bueno, bastante bien. Vale, he hecho lo que he podido, que también cuenta.\n" +
        "Como sé que el presupuesto no es infinito y que una buena parte ya está comprometida con cierta " +
        "lista de trece deseos, os lo pongo fácil: cada regalo lleva su enlace, para que no tengáis que " +
        "dar vueltas por las tiendas con los camellos en doble fila.\n" +
        "Y si esta carta cae en manos de alguien muy especial (sabe perfectamente quién es), que sepa " +
        "que es una lista **ORIENTATIVA**, pero cualquier detalle será bienvenido.",
      despedida: "Con mucho cariño,",
      posdata:
        "P. D.: Os dejaré turrón y agua para los camellos. Si sobra presupuesto después de la lista de Andrea, ya sabéis dónde estoy.",
      formato: "tarjetas",
      regalos: [
        {
          grupo: "Perfumes",
          icono: "🧴",
          regalos: [
            {
              nombre: "Stronger With You Intensely",
              nota: "Armani · eau de parfum",
              foto: "assets/stronger-with-you-intensely.jpg",
              enlace: "https://www.druni.es/stronger-with-you-intensely-armani-eau-parfum-hombre",
            },
            {
              nombre: "1 Million Black",
              nota: "Rabanne · eau de parfum",
              foto: "assets/one-million-black.png",
              enlace: "https://www.druni.es/one-million-black-rabanne-eau-parfum-hombre",
            },
          ],
        },
        {
          grupo: "Relojes",
          icono: "⌚",
          regalos: [
            {
              nombre: "Casio Edifice EFR-S108DE-2AV",
              nota: "Edifice · esfera azul hielo, zafiro",
              foto: "assets/casio-edifice-efr-s108de-2av.png",
              enlace: "https://www.casio.com/es/watches/edifice/product.EFR-S108DE-2AV/",
            },
            {
              nombre: "Casio Edifice EFR-S108D-7AV",
              nota: "Edifice · esfera blanca, zafiro",
              foto: "assets/casio-edifice-efr-s108d-7av.png",
              enlace: "https://www.casio.com/es/watches/edifice/product.EFR-S108D-7AV/",
            },
            {
              nombre: "Casio Edifice EFV-160D-2BV",
              nota: "Edifice · esfera azul claro",
              foto: "assets/casio-edifice-efv-160d-2bv.png",
              enlace: "https://www.casio.com/es/watches/edifice/product.EFV-160D-2BV/",
            },
            {
              nombre: "Casio Edifice EFV-160D-7AV",
              nota: "Edifice · esfera blanca texturizada",
              foto: "assets/casio-edifice-efv-160d-7av.png",
              enlace: "https://www.casio.com/es/watches/edifice/product.EFV-160D-7AV/",
            },
          ],
        },
        {
          grupo: "Otros",
          icono: "🎁",
          regalos: [
            {
              nombre: "Estación de carga DualSense",
              nota: "Sony · para los mandos de la PS5",
              foto: "assets/estacion-carga-dualsense.png",
              enlace: "https://www.mediamarkt.es/es/product/_base-de-carga-sony-dualsense-charging-station-para-mando-inal%C3%A1mbrico-dualsense-ps5-blanco-1487822.html",
            },
            {
              nombre: "Philips OneBlade 360",
              nota: "Philips · QP4631/65, recorta, perfila y afeita",
              foto: "assets/philips-oneblade-360.png",
              enlace: "https://www.amazon.es/dp/B0CQHW6YD8",
            },
          ],
        },
      ],
    },

    {
      id: "andrea",
      de: "Andrea",
      lacre: "azul",
      saludo: "Queridos Reyes Magos:",
      texto:
        "Hay algunas personas que han pedido ya con gran insistencia que escriba esta carta.\n" +
        "Así que, un año más, y ya van **28**, me pongo en contacto con ustedes, sus Majestades. " +
        "Espero que estéis bien y que tengáis pasada la ITV a los camellos. " +
        "También espero que tengáis buen presupuesto, porque es directamente proporcional " +
        "a la ilusión y exigencias que tengo.\n" +
        "Sin más rodeos, aquí van todos mis deseos. Si esta carta cae en manos de alguien, " +
        "también les servirá para el 19 de diciembre.",
      despedida: "",
      posdata: "",
      formato: "lista",
      regalos: [
        { nombre: "¡Mucha salud para los míos!", destacado: true },
        { nombre: "New Balance 204L", nota: "colores marrones" },
        { nombre: "Chándal Adidas de cuadros" },
        { nombre: "Abrigo negro por encima de la rodilla", nota: "¡SIN CINTURÓN!" },
        { nombre: "New Balance 5030 negras" },
        { nombre: "Adidas XLG 2.0", nota: "negras o marrones" },
        { nombre: "Forro polar Adidas" },
        { nombre: "Pantalón barrel de felpa con cintura vuelta", nota: "Bershka · burdeos" },
        { nombre: "Perfume" },
        { nombre: "Gafas de sol", nota: "Hawkers" },
        { nombre: "Boina Kangol" },
        { nombre: "Bata manta" },
        { nombre: "Albornoz" },
      ],
    },
  ],
};
