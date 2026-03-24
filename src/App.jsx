import { useState, useEffect, useCallback, useRef } from "react";
import * as Tone from "tone";

// Sound effects
const playFlipSound = null;

const playKnowSound = async () => {
  await Tone.start();
  const synth = new Tone.Synth({
    oscillator: { type: "sine" },
    envelope: { attack: 0.01, decay: 0.15, sustain: 0, release: 0.1 },
    volume: -18,
  }).toDestination();
  synth.triggerAttackRelease("E5", "0.1");
  setTimeout(() => {
    const synth2 = new Tone.Synth({
      oscillator: { type: "sine" },
      envelope: { attack: 0.01, decay: 0.2, sustain: 0, release: 0.1 },
      volume: -18,
    }).toDestination();
    synth2.triggerAttackRelease("G5", "0.12");
    setTimeout(() => synth2.dispose(), 300);
  }, 80);
  setTimeout(() => synth.dispose(), 300);
};

const playStudyingSound = async () => {
  await Tone.start();
  const synth = new Tone.Synth({
    oscillator: { type: "sine" },
    envelope: { attack: 0.01, decay: 0.15, sustain: 0, release: 0.1 },
    volume: -20,
  }).toDestination();
  synth.triggerAttackRelease("D4", "0.1");
  setTimeout(() => synth.dispose(), 300);
};

const playCompleteSound = async () => {
  await Tone.start();
  const notes = ["C5", "E5", "G5", "C6"];
  notes.forEach((note, i) => {
    setTimeout(() => {
      const synth = new Tone.Synth({
        oscillator: { type: "sine" },
        envelope: { attack: 0.01, decay: 0.3, sustain: 0.05, release: 0.2 },
        volume: -16,
      }).toDestination();
      synth.triggerAttackRelease(note, "0.2");
      setTimeout(() => synth.dispose(), 500);
    }, i * 120);
  });
};

const DECKS = {
  "everyday": {
    title: "Everyday Conversations",
    emoji: "💬",
    color: "#E8794F",
    cards: [
      ["buenos tardes", "good afternoon"],
      ["buenas", "hey / hi (casual, used any time of day)"],
      ["qué onda", "what's up (Mexican)"],
      ["qué tal", "how's it going"],
      ["cómo estás", "how are you"],
      ["cómo te llamas", "what's your name"],
      ["me llamo", "my name is"],
      ["mucho gusto", "nice to meet you"],
      ["igualmente", "likewise"],
      ["nos vemos", "see you later"],
      ["cuídate", "take care"],
      ["hasta luego", "see you later"],
      ["hasta mañana", "see you tomorrow"],
      ["bienvenido / bienvenida", "welcome"],
      ["disculpe", "excuse me (formal)"],
      ["lo siento", "I'm sorry"],
      ["con permiso", "excuse me (passing by)"],
      ["claro", "of course"],
      ["por supuesto", "of course (formal)"],
      ["está bien", "it's okay / alright"],
      ["no hay problema", "no problem"],
      ["cómo no", "of course / sure"],
      ["de verdad", "really / for real"],
      ["a ver", "let's see"],
      ["oye", "hey / listen"],
      ["mira", "look"],
      ["espera", "wait"],
      ["vamos", "let's go"],
      ["ándale", "come on / go ahead"],
      ["sale", "okay / deal (Mexican)"],
      ["uno", "one"],
      ["dos", "two"],
      ["tres", "three"],
      ["cuatro", "four"],
      ["cinco", "five"],
      ["seis", "six"],
      ["siete", "seven"],
      ["ocho", "eight"],
      ["nueve", "nine"],
      ["diez", "ten"],
      ["veinte", "twenty"],
      ["treinta", "thirty"],
      ["cuarenta", "forty"],
      ["cincuenta", "fifty"],
      ["cien", "one hundred"],
      ["mil", "one thousand"],
      ["lunes", "Monday"],
      ["martes", "Tuesday"],
      ["miércoles", "Wednesday"],
      ["jueves", "Thursday"],
      ["viernes", "Friday"],
      ["sábado", "Saturday"],
      ["domingo", "Sunday"],
      ["hoy", "today"],
      ["mañana", "tomorrow"],
      ["ayer", "yesterday"],
      ["semana", "week"],
      ["mes", "month"],
      ["año", "year"],
      ["ahora", "now"],
      ["después", "after / later"],
      ["antes", "before"],
      ["temprano", "early"],
      ["tarde", "late / afternoon"],
      ["casi", "almost"],
      ["nunca", "never"],
      ["a veces", "sometimes"],
      ["todavía", "still / yet"],
      ["ya", "already / now"],
      ["pronto", "soon"],
      ["rojo", "red"],
      ["azul", "blue"],
      ["verde", "green"],
      ["amarillo", "yellow"],
      ["blanco", "white"],
      ["negro", "black"],
      ["la hora", "the time"],
      ["qué hora es", "what time is it"],
      ["en la mañana", "in the morning"],
      ["en la tarde", "in the afternoon"],
      ["en la noche", "at night"],
      ["medianoche", "midnight"],
      ["mediodía", "noon"],
      ["minuto", "minute"],
      ["segundo", "second"],
      ["madre", "mother"],
      ["padre", "father"],
      ["hermano / hermana", "brother / sister"],
      ["hijo / hija", "son / daughter"],
      ["esposo / esposa", "husband / wife"],
      ["novio / novia", "boyfriend / girlfriend"],
      ["niño / niña", "boy / girl"],
      ["hombre", "man"],
      ["mujer", "woman"],
      ["persona", "person"],
      ["gente", "people"],
      ["señor", "sir / Mr."],
      ["señora", "ma'am / Mrs."],
      ["joven", "young person"],
      ["nombre", "name"],
      ["teléfono", "phone"],
      ["mensaje", "message"],
      ["foto", "photo"],
      ["carro / coche", "car"],
      ["boleto", "ticket"],
      ["llave", "key"],
      ["bolsa", "bag / purse"],
      ["ropa", "clothes"],
      ["zapatos", "shoes"],
      ["mesa", "table"],
      ["silla", "chair"],
      ["puerta", "door"],
      ["ventana", "window"],
      ["cama", "bed"],
      ["cosa", "thing"],
      ["problema", "problem"],
      ["pregunta", "question"],
      ["respuesta", "answer"],
      ["ejemplo", "example"],
      ["idea", "idea"],
      ["manera", "way / manner"],
      ["razón", "reason"],
      ["verdad", "truth"],
      ["mentira", "lie"],
      ["error", "mistake"],
      ["ayuda", "help"],
      ["favor", "favor"],
      ["fiesta", "party"],
      ["regalo", "gift"],
      ["cumpleaños", "birthday"],
      ["vacaciones", "vacation"],
      ["ciudad", "city"],
      ["país", "country"],
      ["escuela", "school"],
      ["iglesia", "church"],
      ["hospital", "hospital"],
      ["restaurante", "restaurant"],
      ["parque", "park"],
      ["playa", "beach"],
      ["mercado", "market"],
      ["farmacia", "pharmacy"],
      ["banco", "bank"],
      ["correo", "mail / post office"],
      ["primer / primero", "first"],
      ["último", "last"],
      ["siguiente", "next"],
      ["mismo", "same"],
      ["diferente", "different"],
      ["bonito / bonita", "pretty"],
      ["feo / fea", "ugly"],
      ["fácil", "easy"],
      ["difícil", "difficult"],
      ["rápido", "fast"],
      ["lento", "slow"],
      ["caliente", "hot"],
      ["frío", "cold"],
      ["cerca", "near"],
      ["lejos", "far"],
    ]
  },
  "verbs": {
    title: "Verbs That Run Your Life",
    emoji: "⚡",
    color: "#6B8E4E",
    cards: [
      ["dormir", "to sleep"],
      ["despertar", "to wake up"],
      ["levantar", "to get up / to lift"],
      ["bañar", "to bathe / to shower"],
      ["vestir", "to dress"],
      ["comprar", "to buy"],
      ["vender", "to sell"],
      ["pagar", "to pay"],
      ["cobrar", "to charge / to collect payment"],
      ["gastar", "to spend (money)"],
      ["ahorrar", "to save (money)"],
      ["trabajar", "to work"],
      ["ganar", "to earn / to win"],
      ["buscar", "to look for / to search"],
      ["encontrar", "to find"],
      ["perder", "to lose"],
      ["llegar", "to arrive"],
      ["salir", "to leave / to go out"],
      ["regresar", "to return / to come back"],
      ["volver", "to return / to come back"],
      ["caminar", "to walk"],
      ["correr", "to run"],
      ["manejar", "to drive (Mexican)"],
      ["viajar", "to travel"],
      ["pasar", "to pass / to happen"],
      ["cruzar", "to cross"],
      ["subir", "to go up / to get on"],
      ["bajar", "to go down / to get off"],
      ["entrar", "to enter"],
      ["abrir", "to open"],
      ["cerrar", "to close"],
      ["poner", "to put / to place"],
      ["quitar", "to remove / to take off"],
      ["llevar", "to carry / to wear / to take"],
      ["traer", "to bring"],
      ["dejar", "to leave (behind) / to let"],
      ["tomar", "to take / to drink"],
      ["agarrar", "to grab (Mexican)"],
      ["jalar", "to pull (Mexican)"],
      ["empujar", "to push"],
      ["tirar", "to throw / to pull"],
      ["guardar", "to keep / to save / to put away"],
      ["usar", "to use / to wear"],
      ["desayunar", "to have breakfast"],
      ["cocinar", "to cook"],
      ["preparar", "to prepare"],
      ["probar", "to try / to taste"],
      ["pedir", "to ask for / to order (food)"],
      ["servir", "to serve"],
      ["compartir", "to share"],
      ["vivir", "to live"],
      ["morir", "to die"],
      ["nacer", "to be born"],
      ["crecer", "to grow"],
      ["cambiar", "to change"],
      ["mejorar", "to improve"],
      ["empezar", "to start / to begin"],
      ["comenzar", "to begin"],
      ["terminar", "to finish"],
      ["acabar", "to finish / to run out of"],
      ["seguir", "to follow / to continue"],
      ["parar", "to stop"],
      ["esperar", "to wait / to hope"],
      ["intentar", "to try / to attempt"],
      ["lograr", "to achieve"],
      ["faltar", "to be missing / to lack"],
      ["sobrar", "to be left over"],
      ["avisar", "to let know / to warn"],
      ["decir", "to say / to tell"],
      ["preguntar", "to ask (a question)"],
      ["responder", "to answer / to respond"],
      ["contestar", "to answer (phone, question)"],
      ["explicar", "to explain"],
      ["contar", "to count / to tell (a story)"],
      ["llamar", "to call"],
      ["gritar", "to yell / to shout"],
      ["platicar", "to chat (Mexican)"],
      ["leer", "to read"],
      ["escribir", "to write"],
      ["estudiar", "to study"],
      ["aprender", "to learn"],
      ["enseñar", "to teach"],
      ["entender", "to understand"],
      ["pensar", "to think"],
      ["creer", "to believe"],
      ["recordar", "to remember"],
      ["olvidar", "to forget"],
      ["imaginar", "to imagine"],
      ["decidir", "to decide"],
      ["elegir", "to choose"],
      ["preferir", "to prefer"],
      ["significar", "to mean"],
      ["parecer", "to seem / to look like"],
      ["sentir", "to feel"],
      ["querer", "to want / to love"],
      ["amar", "to love"],
      ["odiar", "to hate"],
      ["interesar", "to interest"],
      ["encantar", "to love (something)"],
      ["importar", "to matter / to care"],
      ["preocupar", "to worry"],
      ["molestar", "to bother / to annoy"],
      ["enojar", "to make angry"],
      ["alegrar", "to make happy"],
      ["asustar", "to scare"],
      ["aburrir", "to bore"],
      ["cansar", "to tire"],
      ["doler", "to hurt / to ache"],
      ["enfermar", "to get sick"],
      ["curar", "to cure / to heal"],
      ["cuidar", "to take care of"],
      ["ayudar", "to help"],
      ["alcanzar", "to reach / to be enough"],
      ["deber", "to owe / should / must"],
      ["permitir", "to allow / to permit"],
      ["conseguir", "to get / to obtain"],
      ["prestar", "to lend"],
      ["recibir", "to receive"],
      ["mandar", "to send / to order (someone)"],
      ["enviar", "to send"],
      ["mostrar", "to show"],
      ["esconder", "to hide"],
      ["ver", "to see"],
      ["mirar", "to look at / to watch"],
      ["oír", "to hear"],
      ["escuchar", "to listen"],
      ["tocar", "to touch / to play (instrument)"],
      ["oler", "to smell"],
      ["sentar", "to sit"],
      ["colgar", "to hang / to hang up (phone)"],
      ["caer", "to fall"],
      ["romper", "to break"],
      ["arreglar", "to fix / to arrange"],
      ["limpiar", "to clean"],
      ["lavar", "to wash"],
      ["secar", "to dry"],
      ["barrer", "to sweep"],
      ["calentar", "to heat up / to warm"],
      ["prender", "to turn on (Mexican)"],
      ["apagar", "to turn off"],
      ["funcionar", "to work / to function"],
      ["fallar", "to fail / to malfunction"],
      ["reconocer", "to recognize"],
      ["adivinar", "to guess"],
      ["quedar", "to stay / to remain / to be located"],
      ["pertenecer", "to belong"],
      ["jugar", "to play (games/sports)"],
      ["bailar", "to dance"],
      ["cantar", "to sing"],
      ["descansar", "to rest"],
      ["disfrutar", "to enjoy"],
      ["celebrar", "to celebrate"],
      ["invitar", "to invite"],
      ["visitar", "to visit"],
      ["extrañar", "to miss (someone)"],
    ]
  },
  "food": {
    title: "Food, Restaurants & Market",
    emoji: "🌮",
    color: "#C4532E",
    cards: [
      ["desayuno", "breakfast"],
      ["comida", "lunch (in Mexico, the main meal)"],
      ["cena", "dinner"],
      ["antojo", "craving / street snack"],
      ["botana", "snack / appetizer (Mexican)"],
      ["taco", "taco"],
      ["torta", "Mexican sandwich"],
      ["quesadilla", "quesadilla"],
      ["tamales", "tamales"],
      ["pozole", "pozole (hominy soup)"],
      ["chilaquiles", "chilaquiles (fried tortilla in salsa)"],
      ["elote", "corn on the cob"],
      ["esquites", "corn in a cup (Mexican street food)"],
      ["enchiladas", "enchiladas"],
      ["burrito", "burrito"],
      ["sope", "sope (thick tortilla with toppings)"],
      ["gordita", "gordita (stuffed thick tortilla)"],
      ["tostada", "tostada (crispy flat tortilla)"],
      ["mole", "mole (rich Mexican sauce)"],
      ["salsa", "sauce / salsa"],
      ["guacamole", "guacamole"],
      ["tortilla", "tortilla"],
      ["carne", "meat"],
      ["pollo", "chicken"],
      ["res", "beef"],
      ["cerdo", "pork"],
      ["pescado", "fish"],
      ["camarón", "shrimp"],
      ["chorizo", "chorizo (Mexican sausage)"],
      ["bistec", "steak"],
      ["chicharrón", "pork rind"],
      ["arroz", "rice"],
      ["frijoles", "beans"],
      ["huevo", "egg"],
      ["queso", "cheese"],
      ["crema", "cream / sour cream"],
      ["aguacate", "avocado"],
      ["cebolla", "onion"],
      ["tomate", "tomato"],
      ["jitomate", "red tomato (central Mexico)"],
      ["chile", "chili pepper"],
      ["jalapeño", "jalapeño pepper"],
      ["habanero", "habanero pepper"],
      ["limón", "lime (in Mexico, means lime)"],
      ["cilantro", "cilantro"],
      ["ajo", "garlic"],
      ["sal", "salt"],
      ["pimienta", "pepper (spice)"],
      ["azúcar", "sugar"],
      ["aceite", "oil"],
      ["pan", "bread"],
      ["sopa", "soup"],
      ["caldo", "broth / soup"],
      ["ensalada", "salad"],
      ["fruta", "fruit"],
      ["verdura", "vegetable"],
      ["mango", "mango"],
      ["papaya", "papaya"],
      ["piña", "pineapple"],
      ["fresa", "strawberry (the fruit)"],
      ["plátano", "banana"],
      ["naranja", "orange"],
      ["sandía", "watermelon"],
      ["agua fresca", "fresh fruit water (Mexican drink)"],
      ["horchata", "horchata (rice cinnamon drink)"],
      ["jamaica", "hibiscus water"],
      ["jugo", "juice"],
      ["refresco", "soda"],
      ["cerveza", "beer"],
      ["michelada", "michelada (beer cocktail)"],
      ["mezcal", "mezcal"],
      ["tequila", "tequila"],
      ["café", "coffee"],
      ["leche", "milk"],
      ["hielo", "ice"],
      ["propina", "tip"],
      ["menú / carta", "menu"],
      ["mesero / mesera", "waiter / waitress"],
      ["la cuenta", "the check / the bill"],
      ["para llevar", "to go"],
      ["para aquí", "for here"],
      ["ordenar", "to order"],
      ["me da", "can I get (Mexican ordering)"],
      ["me trae", "can you bring me"],
      ["qué me recomienda", "what do you recommend"],
      ["cuánto cuesta", "how much does it cost"],
      ["cuánto es", "how much is it"],
      ["está picoso", "it's spicy"],
      ["sin picante", "without spice"],
      ["bien cocido", "well done"],
      ["término medio", "medium"],
      ["crudo", "raw / rare"],
      ["rico / rica", "delicious / tasty"],
      ["sabroso / sabrosa", "tasty / flavorful"],
      ["picante", "spicy"],
      ["dulce", "sweet"],
      ["amargo", "bitter"],
      ["agrio", "sour"],
      ["salado", "salty"],
      ["fresco", "fresh / cool"],
      ["casero", "homemade"],
      ["el mercado", "the market"],
      ["la fonda", "small family restaurant"],
      ["el puesto", "the stand / food stall"],
      ["la cocina", "the kitchen"],
      ["el plato", "the plate / dish"],
      ["el vaso", "the glass"],
      ["la cuchara", "the spoon"],
      ["el tenedor", "the fork"],
      ["el cuchillo", "the knife"],
      ["la servilleta", "the napkin"],
      ["buen provecho", "enjoy your meal"],
    ]
  },
  "travel": {
    title: "Travel & Getting Around",
    emoji: "✈️",
    color: "#3D7CB5",
    cards: [
      ["aeropuerto", "airport"],
      ["vuelo", "flight"],
      ["avión", "airplane"],
      ["equipaje", "luggage"],
      ["maleta", "suitcase"],
      ["mochila", "backpack"],
      ["pasaporte", "passport"],
      ["visa", "visa"],
      ["aduana", "customs"],
      ["migración", "immigration"],
      ["llegadas", "arrivals"],
      ["salidas", "departures"],
      ["puerta", "gate"],
      ["asiento", "seat"],
      ["ventanilla", "window seat / small window"],
      ["pasillo", "aisle"],
      ["pase de abordar", "boarding pass"],
      ["reservación", "reservation"],
      ["hotel", "hotel"],
      ["hostal", "hostel"],
      ["Airbnb", "Airbnb"],
      ["habitación", "room"],
      ["cuarto", "room (Mexican, casual)"],
      ["tarjeta de acceso", "key card"],
      ["toalla", "towel"],
      ["recepción", "front desk"],
      ["check-in", "check-in"],
      ["piso", "floor / level"],
      ["elevador", "elevator (Mexican)"],
      ["escaleras", "stairs"],
      ["aire acondicionado", "air conditioning"],
      ["camión", "bus (in Mexico, city bus)"],
      ["autobús", "bus (long distance)"],
      ["ADO", "ADO (major Mexican bus line)"],
      ["terminal", "bus terminal / terminal"],
      ["parada", "stop (bus stop)"],
      ["estación", "station"],
      ["metro", "metro / subway"],
      ["taxi", "taxi"],
      ["Uber", "Uber"],
      ["chofer", "driver"],
      ["pasaje", "fare / ticket price"],
      ["ruta", "route"],
      ["tráfico", "traffic"],
      ["semáforo", "traffic light"],
      ["esquina", "corner"],
      ["cuadra", "block (city block)"],
      ["derecha", "right"],
      ["izquierda", "left"],
      ["derecho", "straight ahead"],
      ["norte", "north"],
      ["sur", "south"],
      ["este", "east"],
      ["oeste", "west"],
      ["cómo llego a", "how do I get to"],
      ["dónde está", "where is"],
      ["está lejos", "it's far"],
      ["está cerca", "it's close"],
      ["a cuánto queda", "how far is it"],
      ["me puede llevar a", "can you take me to"],
      ["aquí está bien", "here is fine (to a driver)"],
      ["en la esquina", "on the corner"],
      ["la siguiente", "the next one"],
      ["me bajo aquí", "I get off here"],
      ["centro", "downtown / center"],
      ["colonia", "neighborhood (Mexican)"],
      ["zona", "zone / area"],
      ["afuera", "outside"],
      ["adentro", "inside"],
      ["entrada", "entrance"],
      ["salida", "exit"],
      ["mapa", "map"],
      ["dirección", "address / direction"],
      ["crucero", "intersection / cruise"],
      ["tope", "speed bump (very Mexican)"],
      ["caseta", "toll booth"],
      ["autopista", "highway"],
      ["carretera", "road / highway"],
      ["gasolina", "gasoline"],
      ["gasolinera", "gas station"],
      ["estacionamiento", "parking lot"],
      ["cajero", "ATM / cashier"],
      ["cambio", "change (money) / exchange"],
      ["tipo de cambio", "exchange rate"],
      ["efectivo", "cash"],
      ["tarjeta", "card"],
      ["pesos", "pesos"],
      ["dólares", "dollars"],
      ["recibo", "receipt"],
      ["factura", "invoice (Mexican tax)"],
      ["credencial", "ID card"],
      ["INE", "Mexican national ID"],
      ["clínica", "clinic"],
      ["doctor", "doctor"],
      ["emergencia", "emergency"],
      ["policía", "police"],
      ["seguro", "insurance / safe"],
      ["peligroso", "dangerous"],
      ["seguridad", "security / safety"],
      ["cuidado", "careful / watch out"],
      ["auxilio", "help! (emergency)"],
      ["robo", "robbery / theft"],
      ["perdido / perdida", "lost"],
      ["turista", "tourist"],
      ["viaje", "trip"],
      ["escapada", "getaway / short trip"],
      ["clima", "weather / climate"],
      ["lluvia", "rain"],
      ["sol", "sun"],
      ["calor", "heat / hot weather"],
      ["temporada", "season"],
    ]
  },
  "slang": {
    title: "Mexican Slang & Street Spanish",
    emoji: "🔥",
    color: "#8B5CF6",
    cards: [
      ["güey", "dude / bro"],
      ["neta", "truth / for real"],
      ["órale", "alright / wow / let's go"],
      ["ahorita", "right now (but could mean anytime)"],
      ["mande", "yes? / pardon? (Mexican)"],
      ["chido", "cool / awesome"],
      ["padre", "cool / awesome (Mexican)"],
      ["naco / naca", "tacky / low class"],
      ["fresa", "preppy / snobby / stuck up"],
      ["chavo / chava", "guy / girl (young)"],
      ["cuate", "buddy / pal"],
      ["carnal", "close friend / bro"],
      ["compa", "buddy / pal"],
      ["ese", "dude / that guy"],
      ["morro / morra", "kid / young guy or girl"],
      ["vato", "dude / guy"],
      ["viejo / vieja", "my man / my woman (partner)"],
      ["jefe / jefa", "boss / mom or dad (slang)"],
      ["no manches", "no way / you're kidding"],
      ["no mames", "no way / are you serious (vulgar)"],
      ["qué tranza", "what's up (Mexican slang)"],
      ["qué pedo", "what's up / what's the deal (vulgar)"],
      ["qué rollo", "what's up / what's happening"],
      ["qué poca", "that's messed up"],
      ["qué hueva", "how lazy / how boring"],
      ["qué chido", "how cool"],
      ["qué naco", "how tacky"],
      ["qué cura", "how funny"],
      ["a poco", "really? / no way"],
      ["a huevo", "hell yeah (vulgar)"],
      ["nel", "nah / no"],
      ["simón", "yeah / yep"],
      ["va que va", "alright / let's do it"],
      ["sale y vale", "okay deal"],
      ["ya estuvo", "it's done / that's it"],
      ["ya ni la chingas", "you've gone too far (vulgar)"],
      ["no hay pedo", "no problem (vulgar)"],
      ["ni modo", "oh well / nothing you can do"],
      ["ni pedo", "oh well (vulgar)"],
      ["me vale", "I don't care"],
      ["no hay bronca", "no problem"],
      ["qué bronca", "what a mess / what a problem"],
      ["chale", "dang / aw man"],
      ["chin", "dang / shoot (mild)"],
      ["híjole", "wow / oh man"],
      ["ándale pues", "alright then"],
      ["pues", "well / then / so (filler word)"],
      ["o sea", "I mean / like (filler)"],
      ["la neta", "the truth / honestly"],
      ["de volada", "quickly / right away"],
      ["al tiro", "alert / on it"],
      ["a toda madre", "awesome / great (vulgar)"],
      ["de huevos", "awesome / badass (vulgar)"],
      ["está cañón", "it's tough / intense"],
      ["está grueso", "it's heavy / serious"],
      ["la regué", "I messed up"],
      ["echar relajo", "to goof around / joke around"],
      ["echar la hueva", "to be lazy / laze around"],
      ["echar un ojo", "to take a look"],
      ["echar porras", "to cheer someone on"],
      ["ponerse las pilas", "to get your act together"],
      ["darle vuelo", "to go all out / go wild"],
      ["no la armas", "you can't handle it"],
      ["te la rifaste", "you killed it / great job"],
      ["me sacó de onda", "it threw me off / confused me"],
      ["ando crudo", "I'm hungover"],
      ["traer feria", "to have cash on you"],
      ["lana", "money (slang)"],
      ["varo", "money (slang)"],
      ["feria", "money / coins (slang)"],
      ["chamba", "job / work (slang)"],
      ["chambear", "to work (slang)"],
      ["jale", "job / gig (slang)"],
      ["transa", "shady / scammer"],
      ["codo", "cheap / stingy"],
      ["rajarse", "to back out / chicken out"],
      ["cotorrear", "to hang out / to chat"],
      ["pistear", "to drink (alcohol, slang)"],
      ["peda", "party / getting drunk"],
      ["cruda", "hangover"],
      ["echarse unas", "to have some drinks"],
      ["chela", "beer (slang)"],
      ["pisto", "booze / drinks (slang)"],
      ["la previa", "pre-game / pre-drinks"],
      ["mota", "weed (slang)"],
      ["paro", "favor (Mexican slang)"],
      ["hacerme un paro", "do me a favor"],
      ["bronca", "problem / fight"],
      ["desmadre", "mess / chaos"],
      ["relajo", "goofing around / mess"],
      ["mitote", "gossip / drama"],
      ["chisme", "gossip"],
      ["chismoso / chismosa", "gossip (person)"],
      ["metiche", "nosy"],
      ["sangrón / sangrona", "annoying / stuck up"],
      ["mamón / mamona", "cocky / annoying"],
      ["payaso", "clown / someone acting dumb"],
      ["gandalla", "someone who takes advantage"],
      ["gacho", "mean / unfair / ugly"],
      ["rifar", "to be awesome / to rock"],
      ["perrear", "to dance reggaeton"],
      ["reventón", "party / big bash"],
      ["tirar la onda", "to flirt"],
      ["ligar", "to flirt / to pick someone up"],
    ]
  },
  "emotions": {
    title: "Emotions & Describing People",
    emoji: "💭",
    color: "#D97706",
    cards: [
      ["feliz", "happy"],
      ["contento / contenta", "happy / pleased"],
      ["alegre", "cheerful / joyful"],
      ["emocionado / emocionada", "excited"],
      ["orgulloso / orgullosa", "proud"],
      ["agradecido / agradecida", "grateful"],
      ["tranquilo / tranquila", "calm / relaxed"],
      ["cómodo / cómoda", "comfortable"],
      ["seguro / segura", "sure / confident / safe"],
      ["satisfecho / satisfecha", "satisfied"],
      ["triste", "sad"],
      ["deprimido / deprimida", "depressed"],
      ["solo / sola", "alone / lonely"],
      ["enojado / enojada", "angry / mad"],
      ["furioso / furiosa", "furious"],
      ["frustrado / frustrada", "frustrated"],
      ["molesto / molesta", "annoyed / bothered"],
      ["harto / harta", "fed up / sick of"],
      ["celoso / celosa", "jealous"],
      ["envidioso / envidiosa", "envious"],
      ["nervioso / nerviosa", "nervous"],
      ["preocupado / preocupada", "worried"],
      ["ansioso / ansiosa", "anxious"],
      ["estresado / estresada", "stressed"],
      ["asustado / asustada", "scared"],
      ["confundido / confundida", "confused"],
      ["sorprendido / sorprendida", "surprised"],
      ["avergonzado / avergonzada", "embarrassed / ashamed"],
      ["aburrido / aburrida", "bored"],
      ["cansado / cansada", "tired"],
      ["enfermo / enferma", "sick"],
      ["borracho / borracha", "drunk"],
      ["crudo / cruda", "hungover (Mexican)"],
      ["dormido / dormida", "asleep / sleepy"],
      ["ocupado / ocupada", "busy"],
      ["flojo / floja", "lazy"],
      ["motivado / motivada", "motivated"],
      ["me siento", "I feel"],
      ["estoy bien", "I'm fine"],
      ["estoy mal", "I'm not doing well"],
      ["no me siento bien", "I don't feel well"],
      ["me da pena", "I'm embarrassed / shy (Mexican)"],
      ["me da flojera", "I feel lazy / can't be bothered"],
      ["me da gusto", "I'm glad / it makes me happy"],
      ["me da igual", "I don't care / same to me"],
      ["me cae bien", "I like him/her (as a person)"],
      ["me cae mal", "I don't like him/her (as a person)"],
      ["me cae gordo", "he/she annoys me (Mexican)"],
      ["me da risa", "it makes me laugh"],
      ["me da miedo", "it scares me"],
      ["me da asco", "it disgusts me"],
      ["me da coraje", "it makes me angry (Mexican)"],
      ["me da tristeza", "it makes me sad"],
      ["qué padre", "how cool (Mexican)"],
      ["qué feo", "how ugly / how awful"],
      ["qué lástima", "what a shame"],
      ["qué bonito", "how nice / how pretty"],
      ["qué raro", "how weird"],
      ["yo creo que", "I think that"],
      ["en mi opinión", "in my opinion"],
      ["para mí", "for me / in my view"],
      ["la verdad es que", "the truth is that"],
      ["no estoy de acuerdo", "I disagree"],
      ["estoy de acuerdo", "I agree"],
      ["tienes razón", "you're right"],
      ["depende", "it depends"],
      ["más o menos", "more or less / so-so"],
      ["quién sabe", "who knows"],
      ["no sé", "I don't know"],
      ["creo que sí", "I think so"],
      ["creo que no", "I don't think so"],
      ["ojalá", "hopefully / I wish"],
      ["alto / alta", "tall"],
      ["bajo / baja", "short (height)"],
      ["gordo / gorda", "fat"],
      ["flaco / flaca", "skinny"],
      ["guapo / guapa", "handsome / good looking"],
      ["chaparro / chaparra", "short (height, Mexican)"],
      ["maduro / madura", "mature"],
      ["viejo / vieja", "old"],
      ["fuerte", "strong"],
      ["débil", "weak"],
      ["inteligente", "intelligent"],
      ["tonto / tonta", "dumb / silly"],
      ["amable", "kind / friendly"],
      ["grosero / grosera", "rude"],
      ["simpático / simpática", "likeable / nice"],
      ["antipático / antipática", "unlikeable / unpleasant"],
      ["serio / seria", "serious"],
      ["gracioso / graciosa", "funny"],
      ["chistoso / chistosa", "funny (Mexican, casual)"],
      ["tímido / tímida", "shy"],
      ["atrevido / atrevida", "bold / daring"],
      ["honesto / honesta", "honest"],
      ["mentiroso / mentirosa", "liar / dishonest"],
      ["confiable", "trustworthy / reliable"],
      ["irresponsable", "irresponsible"],
      ["trabajador / trabajadora", "hardworking"],
      ["buena onda", "good vibes / cool person (Mexican)"],
      ["mala onda", "bad vibes / not cool (Mexican)"],
      ["pesado / pesada", "annoying / heavy (personality)"],
      ["sencillo / sencilla", "humble / simple"],
      ["creído / creída", "conceited / full of themselves"],
    ]
  },
  "work": {
    title: "Work, Money & Daily Life",
    emoji: "💼",
    color: "#1E6B5C",
    cards: [
      ["oficina", "office"],
      ["empresa", "company / business"],
      ["negocio", "business / deal"],
      ["jefe / jefa", "boss"],
      ["empleado / empleada", "employee"],
      ["compañero / compañera", "coworker / colleague"],
      ["cliente", "client / customer"],
      ["reunión", "meeting"],
      ["junta", "meeting (Mexican, more common)"],
      ["proyecto", "project"],
      ["tarea", "task / homework"],
      ["plazo", "deadline / term"],
      ["horario", "schedule"],
      ["turno", "shift"],
      ["sueldo", "salary"],
      ["nómina", "payroll"],
      ["quincena", "biweekly pay (very Mexican)"],
      ["aguinaldo", "Christmas bonus (Mexican law)"],
      ["vacaciones", "vacation / time off"],
      ["día de descanso", "day off"],
      ["permiso", "permission / time off request"],
      ["renunciar", "to quit (a job)"],
      ["despedir", "to fire"],
      ["contratar", "to hire"],
      ["entrevista", "interview"],
      ["currículum", "résumé / CV"],
      ["solicitud", "application"],
      ["experiencia", "experience"],
      ["computadora", "computer (Mexican)"],
      ["correo", "email / mail"],
      ["archivo", "file"],
      ["carpeta", "folder"],
      ["imprimir", "to print"],
      ["firmar", "to sign"],
      ["documento", "document"],
      ["contrato", "contract"],
      ["estado de cuenta", "bank statement"],
      ["facturar", "to invoice / to bill (Mexican tax)"],
      ["ticket", "receipt (casual Mexican)"],
      ["impuestos", "taxes"],
      ["SAT", "SAT (Mexico's tax authority)"],
      ["RFC", "RFC (Mexican tax ID number)"],
      ["CURP", "CURP (Mexican personal ID number)"],
      ["trámite", "paperwork / bureaucratic process"],
      ["hacer fila", "to stand in line"],
      ["ventanilla", "service window / counter"],
      ["cita", "appointment"],
      ["formato", "form (to fill out)"],
      ["copia", "copy"],
      ["comprobante", "proof / voucher"],
      ["billete", "bill (money) / ticket"],
      ["en efectivo", "in cash (when paying)"],
      ["moneda", "coin"],
      ["tarjeta de crédito", "credit card"],
      ["tarjeta de débito", "debit card"],
      ["transferencia", "bank transfer"],
      ["depósito", "deposit"],
      ["retiro", "withdrawal"],
      ["préstamo", "loan"],
      ["deuda", "debt"],
      ["ahorro", "savings"],
      ["presupuesto", "budget"],
      ["liquidar", "to pay off / to settle"],
      ["invertir", "to invest"],
      ["pagar a plazos", "to pay in installments"],
      ["meses sin intereses", "months without interest (Mexican)"],
      ["OXXO", "OXXO (Mexican convenience store)"],
      ["tianguis", "street market (Mexican)"],
      ["supermercado", "supermarket"],
      ["mandado", "groceries / errands (Mexican)"],
      ["hacer el mandado", "to do the grocery shopping"],
      ["receta", "prescription / recipe"],
      ["cita médica", "doctor's appointment"],
      ["seguro social", "social security / public health"],
      ["IMSS", "IMSS (Mexico's public health system)"],
      ["consultorio", "doctor's office"],
      ["urgencias", "emergency room"],
      ["pastilla", "pill / tablet"],
      ["luz", "electricity bill / light"],
      ["servicios", "utilities (bills)"],
      ["gas", "gas bill / gas"],
      ["renta", "rent"],
      ["hipoteca", "mortgage"],
      ["dueño / dueña", "owner / landlord"],
      ["inquilino / inquilina", "tenant"],
      ["vecino / vecina", "neighbor"],
      ["mudanza", "move (changing homes)"],
      ["fraccionamiento", "housing development"],
      ["código postal", "zip code"],
      ["celular", "cell phone (Mexican)"],
      ["plan", "phone plan"],
      ["datos", "data (phone)"],
      ["WiFi", "WiFi"],
      ["contraseña", "password"],
      ["aplicación", "app"],
      ["cargar", "to charge (phone/device)"],
      ["pila", "battery (Mexican, informal)"],
      ["descompuesto / descompuesta", "broken / out of order"],
      ["taller", "workshop / repair shop"],
      ["mecánico", "mechanic"],
      ["plomero", "plumber"],
      ["electricista", "electrician"],
      ["quehacer", "chore / housework"],
      ["basura", "trash / garbage"],
      ["lavandería", "laundromat / laundry"],
      ["tintorería", "dry cleaner"],
      ["madrugar", "to wake up very early"],
      ["hora pico", "rush hour"],
      ["madrugada", "early morning / dawn"],
      ["desvelarse", "to stay up late"],
      ["día festivo", "holiday (official day off)"],
      ["paquetería", "shipping / package delivery"],
    ]
  }
};

const shuffleArray = (arr) => {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const FlashCard = ({ front, back, isFlipped, onFlip }) => {
  return (
    <div
      onClick={onFlip}
      style={{
        perspective: "1200px",
        width: "100%",
        maxWidth: 520,
        height: 300,
        cursor: "pointer",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backfaceVisibility: "hidden",
            borderRadius: 20,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "32px 40px",
            background: "linear-gradient(145deg, #1a1a2e 0%, #16213e 50%, #1a1a2e 100%)",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
            boxSizing: "border-box",
          }}
        >
          <span style={{
            fontSize: 11,
            textTransform: "uppercase",
            letterSpacing: 3,
            color: "rgba(255,255,255,0.35)",
            marginBottom: 16,
            fontFamily: "'DM Sans', sans-serif",
          }}>
            Español
          </span>
          <span style={{
            fontSize: front.length > 25 ? 26 : 34,
            fontWeight: 700,
            color: "#fff",
            textAlign: "center",
            fontFamily: "'DM Sans', sans-serif",
            lineHeight: 1.3,
          }}>
            {front}
          </span>
          <span style={{
            fontSize: 12,
            color: "rgba(255,255,255,0.25)",
            marginTop: 24,
            fontFamily: "'DM Sans', sans-serif",
          }}>
            tap to flip
          </span>
        </div>
        {/* Back */}
        <div
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            borderRadius: 20,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "32px 40px",
            background: "linear-gradient(145deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)",
            boxSizing: "border-box",
          }}
        >
          <span style={{
            fontSize: 11,
            textTransform: "uppercase",
            letterSpacing: 3,
            color: "rgba(255,255,255,0.35)",
            marginBottom: 16,
            fontFamily: "'DM Sans', sans-serif",
          }}>
            English
          </span>
          <span style={{
            fontSize: back.length > 30 ? 22 : 28,
            fontWeight: 600,
            color: "#E8F0FE",
            textAlign: "center",
            fontFamily: "'DM Sans', sans-serif",
            lineHeight: 1.4,
          }}>
            {back}
          </span>
          <span style={{
            fontSize: 12,
            color: "rgba(255,255,255,0.25)",
            marginTop: 24,
            fontFamily: "'DM Sans', sans-serif",
          }}>
            tap to flip back
          </span>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownCards, setKnownCards] = useState(new Set());
  const [studyingCards, setStudyingCards] = useState(new Set());
  const [shuffledCards, setShuffledCards] = useState([]);
  const [showComplete, setShowComplete] = useState(false);
  const [history, setHistory] = useState([]);
  const [directDeck, setDirectDeck] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const startDeck = useCallback((deckKey) => {
    const deck = DECKS[deckKey];
    setSelectedDeck(deckKey);
    setShuffledCards(shuffleArray(deck.cards));
    setCurrentIndex(0);
    setIsFlipped(false);
    setKnownCards(new Set());
    setStudyingCards(new Set());
    setShowComplete(false);
    setHistory([]);
  }, []);

  // Read URL parameter on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const deckParam = params.get("deck");
    if (deckParam && DECKS[deckParam]) {
      setDirectDeck(deckParam);
      startDeck(deckParam);
    }
  }, [startDeck]);

  const reviewMissed = () => {
    const missedCards = [];
    studyingCards.forEach((idx) => {
      missedCards.push(shuffledCards[idx]);
    });
    setShuffledCards(shuffleArray(missedCards));
    setCurrentIndex(0);
    setIsFlipped(false);
    setKnownCards(new Set());
    setStudyingCards(new Set());
    setShowComplete(false);
    setHistory([]);
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  // Keyboard shortcuts
  const handleFlipRef = useRef();
  const handleKnowRef = useRef();
  const handleStudyingRef = useRef();
  const showCompleteRef = useRef();
  const goBackRef = useRef();
  
  handleFlipRef.current = handleFlip;
  showCompleteRef.current = showComplete;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedDeck) return;
      if (e.code === "ArrowDown") {
        e.preventDefault();
        goBackRef.current?.();
        return;
      }
      if (showCompleteRef.current) return;
      if (e.code === "Space") {
        e.preventDefault();
        handleFlipRef.current();
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        handleKnowRef.current?.();
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        handleStudyingRef.current?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedDeck]);

  const handleKnow = () => {
    playKnowSound();
    setHistory(prev => [...prev, { index: currentIndex, type: "known", prevKnown: new Set(knownCards), prevStudying: new Set(studyingCards) }]);
    const newKnown = new Set(knownCards);
    newKnown.add(currentIndex);
    setKnownCards(newKnown);
    goNext(newKnown, studyingCards);
  };
  handleKnowRef.current = handleKnow;

  const handleStudying = () => {
    playStudyingSound();
    setHistory(prev => [...prev, { index: currentIndex, type: "studying", prevKnown: new Set(knownCards), prevStudying: new Set(studyingCards) }]);
    const newStudying = new Set(studyingCards);
    newStudying.add(currentIndex);
    setStudyingCards(newStudying);
    goNext(knownCards, newStudying);
  };
  handleStudyingRef.current = handleStudying;

  const goBack = () => {
    if (history.length === 0) return;
    const lastAction = history[history.length - 1];
    setHistory(prev => prev.slice(0, -1));
    setCurrentIndex(lastAction.index);
    setKnownCards(lastAction.prevKnown);
    setStudyingCards(lastAction.prevStudying);
    setIsFlipped(false);
    setShowComplete(false);
  };
  goBackRef.current = goBack;

  const goNext = (known, studying) => {
    if (known.size + studying.size >= shuffledCards.length) {
      playCompleteSound();
      setShowComplete(true);
      return;
    }
    let next = currentIndex + 1;
    while (next < shuffledCards.length && known.has(next)) {
      next++;
    }
    if (next >= shuffledCards.length) {
      next = 0;
      while (next < shuffledCards.length && known.has(next)) {
        next++;
      }
    }
    if (isFlipped) {
      setIsTransitioning(true);
      setIsFlipped(false);
      setTimeout(() => {
        setCurrentIndex(next);
        setIsTransitioning(false);
      }, 250);
    } else {
      setCurrentIndex(next);
    }
  };

  // Deck selection screen
  if (!selectedDeck) {
    return (
      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #0a0a0f 0%, #111827 100%)",
        fontFamily: "'DM Sans', sans-serif",
        padding: "40px 20px",
      }}>
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700;800&display=swap" rel="stylesheet" />
        
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{
              fontSize: 13,
              textTransform: "uppercase",
              letterSpacing: 4,
              color: "rgba(255,255,255,0.4)",
              display: "block",
              marginBottom: 12,
            }}>
              Español con Ali
            </span>
            <h1 style={{
              fontSize: 42,
              fontFamily: "'Playfair Display', serif",
              fontWeight: 800,
              color: "#fff",
              margin: "0 0 12px 0",
              lineHeight: 1.1,
            }}>
              Flashcard Mastery
            </h1>
            <p style={{
              fontSize: 16,
              color: "rgba(255,255,255,0.45)",
              margin: 0,
              fontWeight: 400,
            }}>
              900+ words of real Mexican Spanish
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(230, 1fr))",
            gap: 16,
          }}>
            {Object.entries(DECKS).map(([key, deck]) => (
              <div
                key={key}
                onClick={() => startDeck(key)}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 16,
                  padding: "28px 24px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.borderColor = deck.color;
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 3,
                  background: deck.color,
                  opacity: 0.8,
                }} />
                <span style={{ fontSize: 28, display: "block", marginBottom: 12 }}>
                  {deck.emoji}
                </span>
                <h3 style={{
                  fontSize: 17,
                  fontWeight: 700,
                  color: "#fff",
                  margin: "0 0 8px 0",
                  lineHeight: 1.3,
                }}>
                  {deck.title}
                </h3>
                <span style={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.35)",
                  fontWeight: 500,
                }}>
                  {deck.cards.length} cards
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const deck = DECKS[selectedDeck];
  const totalCards = shuffledCards.length;
  const reviewed = knownCards.size + studyingCards.size;
  const progress = totalCards > 0 ? (reviewed / totalCards) * 100 : 0;

  // Completion screen
  if (showComplete) {
    return (
      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #0a0a0f 0%, #111827 100%)",
        fontFamily: "'DM Sans', sans-serif",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}>
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700;800&display=swap" rel="stylesheet" />
        <div style={{ textAlign: "center", maxWidth: 480 }}>
          <div style={{ fontSize: 64, marginBottom: 24 }}>🎉</div>
          <h2 style={{
            fontSize: 32,
            fontFamily: "'Playfair Display', serif",
            fontWeight: 800,
            color: "#fff",
            margin: "0 0 16px 0",
          }}>
            ¡Muy bien!
          </h2>
          <p style={{
            fontSize: 17,
            color: "rgba(255,255,255,0.5)",
            margin: "0 0 8px 0",
            lineHeight: 1.6,
          }}>
            {studyingCards.size === 0 
              ? `You nailed all ${totalCards} cards! You're ready for the next deck.`
              : `You've gone through all ${totalCards} cards. Review the ones you're still learning to lock them in.`
            }
          </p>
          <div style={{
            display: "flex",
            gap: 24,
            justifyContent: "center",
            margin: "32px 0",
          }}>
            <div style={{
              background: "rgba(74, 222, 128, 0.1)",
              border: "1px solid rgba(74, 222, 128, 0.2)",
              borderRadius: 12,
              padding: "16px 24px",
            }}>
              <div style={{ fontSize: 28, fontWeight: 700, color: "#4ade80" }}>
                {knownCards.size}
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>
                Know it
              </div>
            </div>
            <div style={{
              background: "rgba(251, 191, 36, 0.1)",
              border: "1px solid rgba(251, 191, 36, 0.2)",
              borderRadius: 12,
              padding: "16px 24px",
            }}>
              <div style={{ fontSize: 28, fontWeight: 700, color: "#fbbf24" }}>
                {studyingCards.size}
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>
                Still learning
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            {studyingCards.size > 0 && (
              <button
                onClick={reviewMissed}
                style={{
                  padding: "14px 28px",
                  borderRadius: 12,
                  border: "none",
                  background: "#fbbf24",
                  color: "#1a1a2e",
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                Practice These Again ({studyingCards.size})
              </button>
            )}
            <button
              onClick={() => startDeck(selectedDeck)}
              style={{
                padding: "14px 28px",
                borderRadius: 12,
                border: "none",
                background: deck.color,
                color: "#fff",
                fontSize: 15,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Study All Again
            </button>
            <button
              onClick={() => {
                setSelectedDeck(null);
                setShowComplete(false);
              }}
              style={{
                padding: "14px 28px",
                borderRadius: 12,
                border: "1px solid rgba(255,255,255,0.15)",
                background: "transparent",
                color: "rgba(255,255,255,0.7)",
                fontSize: 15,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              All Decks
            </button>
          </div>
        </div>
      </div>
    );
  }

  const card = shuffledCards[currentIndex];

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(180deg, #0a0a0f 0%, #111827 100%)",
      fontFamily: "'DM Sans', sans-serif",
      padding: "24px 20px",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700;800&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: 560, margin: "0 auto" }}>
        {/* Header */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 32,
        }}>
          <button
            onClick={() => setSelectedDeck(null)}
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 10,
              color: "rgba(255,255,255,0.6)",
              padding: "8px 16px",
              fontSize: 13,
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 500,
            }}
          >
            ← Back
          </button>
          <div style={{ textAlign: "right" }}>
            <span style={{
              fontSize: 14,
              fontWeight: 600,
              color: "rgba(255,255,255,0.7)",
            }}>
              {deck.emoji} {deck.title}
            </span>
          </div>
        </div>

        {/* Progress */}
        <div style={{ marginBottom: 32 }}>
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 8,
          }}>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>
              {reviewed} of {totalCards} reviewed
            </span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>
              {Math.round(progress)}%
            </span>
          </div>
          <div style={{
            height: 4,
            background: "rgba(255,255,255,0.06)",
            borderRadius: 4,
            overflow: "hidden",
          }}>
            <div style={{
              height: "100%",
              width: `${progress}%`,
              background: `linear-gradient(90deg, ${deck.color}, ${deck.color}cc)`,
              borderRadius: 4,
              transition: "width 0.4s ease",
            }} />
          </div>
        </div>

        {/* Card */}
        <div style={{
          opacity: isTransitioning ? 0 : 1,
          transition: "opacity 0.15s ease",
        }}>
          <FlashCard
            front={card[0]}
            back={card[1]}
            isFlipped={isFlipped}
            onFlip={handleFlip}
          />
        </div>

        {/* Actions */}
        <div style={{
          display: "flex",
          gap: 12,
          justifyContent: "center",
          marginTop: 32,
        }}>
          <button
            onClick={handleStudying}
            style={{
              flex: 1,
              maxWidth: 200,
              padding: "14px 20px",
              borderRadius: 12,
              border: "1px solid rgba(251, 191, 36, 0.3)",
              background: "rgba(251, 191, 36, 0.08)",
              color: "#fbbf24",
              fontSize: 15,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(251, 191, 36, 0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(251, 191, 36, 0.08)";
            }}
          >
            Still Learning
          </button>
          <button
            onClick={handleKnow}
            style={{
              flex: 1,
              maxWidth: 200,
              padding: "14px 20px",
              borderRadius: 12,
              border: "1px solid rgba(74, 222, 128, 0.3)",
              background: "rgba(74, 222, 128, 0.08)",
              color: "#4ade80",
              fontSize: 15,
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(74, 222, 128, 0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(74, 222, 128, 0.08)";
            }}
          >
            Know It ✓
          </button>
        </div>

        {/* Undo button */}
        {history.length > 0 && (
          <div style={{ textAlign: "center", marginTop: 16 }}>
            <button
              onClick={goBack}
              style={{
                padding: "8px 20px",
                borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.1)",
                background: "transparent",
                color: "rgba(255,255,255,0.35)",
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "rgba(255,255,255,0.6)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "rgba(255,255,255,0.35)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
              }}
            >
              ↩ Go Back
            </button>
          </div>
        )}

        {/* Card counter */}
        <div style={{
          textAlign: "center",
          marginTop: 24,
          fontSize: 13,
          color: "rgba(255,255,255,0.25)",
        }}>
          Card {currentIndex + 1} of {totalCards}
        </div>

        {/* Keyboard shortcuts hint */}
        <div style={{
          textAlign: "center",
          marginTop: 16,
          display: "flex",
          justifyContent: "center",
          gap: 20,
          flexWrap: "wrap",
        }}>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.2)" }}>
            <kbd style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 4,
              padding: "2px 8px",
              fontSize: 10,
              fontFamily: "'DM Sans', sans-serif",
              color: "rgba(255,255,255,0.4)",
            }}>space</kbd> flip
          </span>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.2)" }}>
            <kbd style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 4,
              padding: "2px 8px",
              fontSize: 10,
              fontFamily: "'DM Sans', sans-serif",
              color: "rgba(255,255,255,0.4)",
            }}>←</kbd> still learning
          </span>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.2)" }}>
            <kbd style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 4,
              padding: "2px 8px",
              fontSize: 10,
              fontFamily: "'DM Sans', sans-serif",
              color: "rgba(255,255,255,0.4)",
            }}>→</kbd> know it
          </span>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.2)" }}>
            <kbd style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 4,
              padding: "2px 8px",
              fontSize: 10,
              fontFamily: "'DM Sans', sans-serif",
              color: "rgba(255,255,255,0.4)",
            }}>↓</kbd> go back
          </span>
        </div>
      </div>
    </div>
  );
}
