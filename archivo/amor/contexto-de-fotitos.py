from pathlib import Path

from flask import Flask, abort, render_template, send_from_directory

app = Flask(__name__)

BASE_DIR = Path(__file__).resolve().parent
PHOTO_DIR = BASE_DIR / "fotitos"

COLLAGE_SOURCE = [
    {
        "filename": "besoen8bits.jpeg",
        "title": "Besito en 8 bits",
        "message": "Hasta en pixeles se nota lo mucho que me encanta estar contigo.",
    },
    {
        "filename": "brillaseestababañando.jpeg",
        "title": "Brillas sin esfuerzo",
        "message": "Hasta en un instante cotidiano consigues verte preciosa.",
    },
    {
        "filename": "conelositoqueleregale.jpeg",
        "title": "Tú y el osito",
        "message": "Verte abrazando algo que te di me derrite completito.",
    },
    {
        "filename": "conpijama.jpeg",
        "title": "Pijamita linda",
        "message": "Tu versión más cómoda también es una de mis favoritas.",
    },
    {
        "filename": "consulenguitafueralaamo.jpeg",
        "title": "Esa carita traviesa",
        "message": "Tu lado juguetón siempre me roba una sonrisa inmediata.",
    },
    {
        "filename": "consuslenteshermosos.jpeg",
        "title": "Con tus lentes",
        "message": "Te ves tan bonita que hasta el tiempo se detiene un ratito.",
    },
    {
        "filename": "cuandoleregaleflores.jpeg",
        "title": "Tus flores",
        "message": "Ese momento se quedó guardado en mi corazón como un tesoro.",
    },
    {
        "filename": "CuandoMatamosAlDragon.jpg",
        "title": "Nuestro dragón vencido",
        "message": "Hasta las aventuras más locas se sienten mejor a tu lado.",
    },
    {
        "filename": "decaminoaltrabajo.jpeg",
        "title": "Camino al trabajo",
        "message": "Incluso en plena rutina consigues verte increíblemente especial.",
    },
    {
        "filename": "ellabrillaconesecabello.jpeg",
        "title": "Ese cabello hermoso",
        "message": "Hay días en que brillas tanto que pareces hecha de luz.",
    },
    {
        "filename": "elladebebeconsushermanos.jpg",
        "title": "Tu versión pequeñita",
        "message": "Hasta de bebé ya tenías esa ternura que enamora.",
    },
    {
        "filename": "EllaDePequeñita.jpg",
        "title": "Pequeñita y preciosa",
        "message": "Me encanta imaginar que esa niñita crecería para volverse mi persona favorita.",
    },
    {
        "filename": "Elladeunpoquitomasgrandeysufamilia.jpg",
        "title": "Creciendo con amor",
        "message": "Se nota en tu sonrisa la bonita historia que llevas contigo.",
    },
    {
        "filename": "Ellafoto.jpg",
        "title": "Solo tú",
        "message": "No hace falta nada más cuando la foto eres tú.",
    },
    {
        "filename": "ellarecienmaquillada.jpeg",
        "title": "Recién maquillada",
        "message": "Te arregles o no, siempre terminas viéndote bellísima.",
    },
    {
        "filename": "enlacamita.jpeg",
        "title": "Descansando bonita",
        "message": "Hasta en calma tienes una ternura que me desarma por completo.",
    },
    {
        "filename": "enlacamitasulindacarita.jpeg",
        "title": "Tu carita linda",
        "message": "Podría pasar horas enteras viendo esa carita tan hermosa.",
    },
    {
        "filename": "esacaritapreciosa.jpeg",
        "title": "Carita preciosa",
        "message": "Hay fotos tuyas que parecen hechas solo para enamorarme más.",
    },
    {
        "filename": "esbellisima.jpeg",
        "title": "Bellísima",
        "message": "Esta foto confirma exactamente lo que pienso de ti cada día.",
    },
    {
        "filename": "esunangelsucarita.jpeg",
        "title": "Carita de ángel",
        "message": "Tienes una dulzura que de verdad se siente como un regalo.",
    },
    {
        "filename": "Fotomia.jpg",
        "title": "Yo pensando en ti",
        "message": "Porque en este collage también va quien se enamora de ti a diario.",
    },
    {
        "filename": "juntosen8bit.jpeg",
        "title": "Nosotros en 8 bits",
        "message": "Hasta en versión pixelada me sigue encantando este nosotros.",
    },
    {
        "filename": "laprimeravesquelediflores.jpeg",
        "title": "La primera vez",
        "message": "Ese recuerdo tiene un lugar especial porque también lo tienes tú.",
    },
    {
        "filename": "listaparaeltrabajouniforme.jpeg",
        "title": "Lista para salir",
        "message": "Me fascina verte tan decidida, tan linda y tan tú.",
    },
    {
        "filename": "Nosotros.png",
        "title": "Nosotros",
        "message": "Esta imagen resume muy bien una de mis cosas favoritas: estar contigo.",
    },
    {
        "filename": "NosotrosAbrazados.jpg",
        "title": "Abrazaditos",
        "message": "Tus abrazos tienen algo que siempre logra hacerme sentir en casa.",
    },
    {
        "filename": "NosotrosConCalabazas.jpg",
        "title": "Con calabazas",
        "message": "Contigo hasta los momentos más curiosos terminan siendo recuerdos hermosos.",
    },
    {
        "filename": "NosotrosTomadosmanosky.jpg",
        "title": "Tomados de la mano",
        "message": "Hay gestos pequeñitos que significan muchísimo, y este es uno de ellos.",
    },
    {
        "filename": "nuestrasmanos.jpg",
        "title": "Nuestras manos",
        "message": "Me gusta pensar que nuestras manos encontraron justo dónde pertenecer.",
    },
    {
        "filename": "NuestrosPersonajes Minecraft.jpg",
        "title": "Minecraft también sabe",
        "message": "Hasta en otros mundos me sigue gustando construir contigo.",
    },
    {
        "filename": "pijamayflashellabrilla.jpeg",
        "title": "Pijama y destello",
        "message": "Ni el flash compite con lo mucho que tú brillas.",
    },
    {
        "filename": "selficonfiltroablancoynegro.jpeg",
        "title": "Selfie en blanco y negro",
        "message": "Aunque falten colores, contigo la foto igual se siente llena de vida.",
    },
    {
        "filename": "sucaritaprecisisima.jpeg",
        "title": "Carita precisísima",
        "message": "No sé cómo haces para salir tan linda de formas tan distintas.",
    },
    {
        "filename": "tanlindacomounemoji.jpeg",
        "title": "Más linda que un emoji",
        "message": "Eres de esas personas que vuelven tierna hasta la pantalla.",
    },
    {
        "filename": "tanlindaquepareceunmarcodecancion.jpeg",
        "title": "Como marco de canción",
        "message": "Pareces una escena bonita de esas que uno no quiere saltarse jamás.",
    },
    {
        "filename": "Undiaunniñoseperdio.jpg",
        "title": "Un niño se perdió",
        "message": "Y menos mal, porque así terminó encontrando una historia preciosa contigo.",
    },
    {
        "filename": "uniformecompleto.jpeg",
        "title": "Uniforme completo",
        "message": "Te ves hermosa incluso cuando solo estás yendo a cumplir tu día.",
    },
    {
        "filename": "vestiditonegrobriila.jpeg",
        "title": "Vestidito negro",
        "message": "Elegante, preciosa y capaz de dejarme sin palabras en un segundo.",
    },
]


def build_collage_items():
    layout_cycle = ["wide", "standard", "tall", "standard", "standard", "wide", "standard", "tall"]
    rotation_cycle = [-3, 2, -2, 3, -1, 1, -2, 2]
    collage_items = []

    for index, item in enumerate(COLLAGE_SOURCE, start=1):
        photo_path = PHOTO_DIR / item["filename"]
        if not photo_path.is_file():
            continue

        collage_items.append(
            {
                **item,
                "layout": layout_cycle[(index - 1) % len(layout_cycle)],
                "rotation": rotation_cycle[(index - 1) % len(rotation_cycle)],
            }
        )

    return collage_items


@app.route("/")
def home():
    love_reasons = [
        {
            "title": "Tu forma de iluminar todo",
            "text": "Hay personas que llegan bonito, pero tú llegaste y volviste más cálidos mis días, más suaves mis noches y más reales mis sueños.",
            "icon": "✨",
            "secret": "Gracias por hacer que hasta los días simples se sientan especiales conmigo.",
        },
        {
            "title": "La paz que me das",
            "text": "Contigo siento hogar. No solo amor: calma, confianza, refugio y esas ganas sinceras de construir algo precioso juntos.",
            "icon": "🤍",
            "secret": "Cuando estoy contigo, mi corazón descansa y sonríe al mismo tiempo.",
        },
        {
            "title": "Tu sonrisa",
            "text": "Hay sonrisas que se ven lindas. La tuya, además, se queda conmigo. Me acompaña incluso cuando no te estoy mirando.",
            "icon": "🌙",
            "secret": "Tu sonrisa tiene el poder de arreglarme el día en un segundo.",
        },
        {
            "title": "Lo mucho que te admiro",
            "text": "Admiro tu fuerza, tu ternura, tu manera de seguir adelante y hasta esos pequeños detalles tuyos que me enamoran sin pedir permiso.",
            "icon": "🌷",
            "secret": "No solo te quiero muchísimo, también me inspiras de una manera muy bonita.",
        },
    ]

    final_message = [
        "Hice este pequeño rincón para ti porque quería regalarte algo más que un mensaje. Quería regalarte un momento.",
        "Quería que al abrirlo sintieras lo importante que eres para mí, lo mucho que te pienso y lo bonito que es quererte.",
        "Elegí esta canción porque me recuerda a esa sensación hermosa de mirar a alguien y sentir que todo tiene más luz.",
        "Gracias por existir en mi vida. Gracias por ser tú. Y gracias por hacer que mi corazón te elija una y otra vez.",
        "Con todo mi cariño, esta sorpresa es para ti.",
    ]

    return render_template(
        "index.html",
        love_reasons=love_reasons,
        final_message=final_message,
        collage_items=build_collage_items(),
        page_title="Para Ti, Mi Amor",
        song_title="Veo en ti la luz",
        song_subtitle="Una pequeña sorpresa hecha con muchísimo cariño",
    )


@app.route("/fotitos/<path:filename>")
def photo_file(filename):
    requested_file = PHOTO_DIR / filename
    if not requested_file.is_file():
        abort(404)

    return send_from_directory(PHOTO_DIR, filename)


@app.route("/health")
def health():
    return {"status": "ok", "message": "romantic site running"}


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
