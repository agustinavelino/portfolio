export const personalInfo = {
  name: "Agustín Avelino Pineda",
  title: "Estudiante de Ingeniería en Mecatrónica",
  
  bio: "Diseño el hardware y escribo el firmware que lo mueve. Sistemas embebidos, electrónica de potencia e instrumentación analógica: lideré el área de electrónica de un kart de 51.2 V/300 A y desarrollé el firmware completo de un AGV autónomo.",
  // Dos párrafos: es la voz de entrada al sitio, no el CV. El detalle de cada
  // trabajo vive en Projects y Experience.
  about: [
    "Estudiante de Ingeniería en Mecatrónica con una base sólida en software desde mi formación técnica en el IPN. Trabajo donde se cruzan el código, la electrónica y el diseño mecánico. En Omega Lightning, la escudería estudiantil del Tec de Monterrey, pasé de co-líder a líder del área de electrónica y me hice responsable del sistema eléctrico de 51.2 V/300 A del kart, coordinando a cuatro personas bajo plazos de competencia.",
    "Mi trabajo más reciente fue la instrumentación de un deshidratador híbrido, resuelta sin microcontroladores: dos cadenas de sensores con amplificación de instrumentación y una PCB de dos caras trazada en KiCad. Me interesan la automatización, los sistemas automotrices y la robótica móvil, y busco prácticas donde pueda llevar un sistema desde el esquemático hasta el prototipo funcionando.",
  ],
  email: "avelino.pineda.agustin@gmail.com",
  github: "https://github.com/agustinavelino",
  linkedin: "https://www.linkedin.com/in/agustin-avelino",
  photo: "/images/imagen1.webp",
  cv: "CV_Agustin_Avelino_Pineda_ES.pdf",
};

// Cada entrada se verifica de una de dos formas: `badgeId` (insignia pública en
// Credly) o `file` (PDF propio servido desde /public). Nunca las dos.
export const certifications = [
  {
    name: "Global Student Experience — Supply Chain",
    issuer: "Schneider Electric",
    date: "Octubre 2026",
    file: "/Certificado_Schneider_Supply_Chain.pdf",
  },
  {
    name: "NX Associate",
    issuer: "Siemens",
    platform: "Credly",
    badgeId: "3566df32-6716-4967-8da1-751c5f123116",
  },
];

export const skills = {
  programacion: ["C++", "Python", "Git / GitHub", "Linux"],
  electronica: ["Diseño de PCB en KiCad", "Acondicionamiento de señal", "Electrónica de potencia", "Arduino", "I2C / PWM"],
  control: ["Control PD / PID", "Filtro de Kalman", "Instrumentación (PT100, AD620)", "Depuración y sintonización de firmware"],
  disenio: ["SolidWorks", "NX Siemens"],
  laboratorio: ["Soldadura", "Integración de sistemas electrónicos", "Diagnóstico con multímetro y osciloscopio"],
  idiomas: ["Español", "Inglés (avanzado)"],
};

export const projects = [
  {
    title: "DASH: cronómetro inalámbrico de 40 yardas con ESP32",
    category: "Sistemas embebidos inalámbricos",
    details: [
      "Sistema para cronometrar el dash de 40 yardas en una liga juvenil de futbol americano de la CDMX, desarrollado junto con el coach del equipo. Abarca la electrónica, el firmware, la app web, el gabinete impreso en 3D y las pruebas. Hoy el dash se toma con cronómetro de mano, que suele dar entre 0.2 y 0.3 s menos que el tiempo real y cambia según quién lo tome, y los sistemas comerciales cuestan miles de dólares. Los requisitos eran tiempos a centésimas con un error medido y documentado, splits a 10 y 40 yd, el resultado en el teléfono del coach en menos de 2 s, y operar con batería en una cancha sin internet.",
      "Son tres estaciones idénticas en tripié: salida, puerta intermedia y meta. Cada una lleva un ESP32 WROOM-32U con antena SMA externa, un sensor láser de distancia VL53L1X y una celda 18650 con cargador TP4056 y elevador MT3608. Todas usan el mismo firmware y el rol se elige con un DIP. La decisión central es el timestamp distribuido: cada estación marca el cruce con su propio reloj dentro de la interrupción, así que la latencia del radio no entra en la medición. La meta sincroniza los relojes cada 30 s con ráfagas de 7 ping-pongs por ESP-NOW y se queda con el de menor tiempo de ida y vuelta en lugar de promediarlos, con lo que la cota de asimetría del enlace baja de ±10 ms a ±75 µs. La meta funciona también como hub, así que no hace falta un cuarto equipo: levanta su propia red WiFi y sirve por WebSocket una app de 15.4 KB sin dependencias externas. En paralelo se diseñó en KiCad una PCB de 4 capas de 50×80 mm con el módulo soldado (76 piezas, DRC sin errores). La cotización salió en ~4,100 MXN, por lo que la primera entrega se armó en placa perforada, con ~455 MXN en materiales para las tres placas. El gabinete es de ASA, modelado en SolidWorks con scripts paramétricos en Python, y lleva cuñas intercambiables de 0° a 25° para inclinar el sensor.",
      "Cada término del presupuesto de error se validó en banco, con la predicción escrita antes de medir. Con un mismo pulso cableado a dos placas, cuyo valor real es cero, la sincronización dio σ = 168 µs en 200 eventos, 30 veces por debajo del requisito de 5 ms. Con la meta sirviendo la app a tres teléfonos que recargaban cada segundo, subió a σ ≤ 488 µs sin pérdidas, aunque las ráfagas de sincronización lentas pasaron del 14 % al 30 %. Con dos sensores viendo el mismo cruce se midió σ = 10.93 ms entre ambos (7.73 ms por sensor), frente a una predicción de 10.7 ms. El número coincide, pero el mecanismo con el que se construyó la predicción no es el que muestran los datos, y quedan ~3.8 ms por sensor sin atribuir. Lo que sí queda claro es que el error lo domina el muestreo del sensor, no el radio. Durante el desarrollo se corrigieron un desfase de exactamente 4 pulsos (el nodo contaba flancos mientras el hub arrancaba, y se resolvió con un handshake antes de activar las interrupciones), cuelgues por el pin INT latcheado del sensor, un bus I2C que en protoboard solo funcionó al bajarlo de 400 a 100 kHz, y brownouts del ESP32 alimentado por el USB de la PC. En diciembre de 2026 el sistema completo se probó en cancha, con batería y midiendo de verdad: corridas de 4.75 y 5.23 s con split de 1.74 s a 10 yd. Falta comparar su exactitud en campo contra una referencia independiente. Para una siguiente versión, conviene salir antes de la protoboard y usar desde el inicio un LED de referencia en las pruebas de banco.",
    ],
    highlights: [
      "Sincronización de relojes por radio: σ = 168 µs contra un requisito de 5 ms",
      "Con WiFi y tres teléfonos cargando la app: σ ≤ 488 µs y 0 pérdidas",
      "Error por sensor de σ = 7.73 ms; entre dos sensores, 10.93 ms medidos contra 10.7 ms predichos",
      "Prueba real en cancha: 40 yd en 5.23 s con split de 1.74 s, en vivo en el teléfono",
      "App web de 15.4 KB servida por la propia estación, sin internet, por WebSocket",
      "110 pruebas unitarias de la lógica de medición con g++",
    ],
    tags: ["ESP32 / C++", "KiCad", "Sistemas embebidos", "SolidWorks"],
    github: "",
    image: "/images/dash/estacion-tripie.webp",
    gallery: [
      { video: "/videos/dash/corrida-cancha.mp4", poster: "/videos/dash/corrida-cancha.webp" },
      { video: "/videos/dash/resultado-telefono.mp4", poster: "/videos/dash/resultado-telefono.webp" },
      "/images/dash/estacion-interior.webp",
      "/images/dash/render-gabinete.webp",
      "/images/dash/pcb-3d.webp",
      "/images/dash/pcb-ruteo.webp",
      "/images/dash/exp0-sincronizacion.webp",
      "/images/dash/exp1-sensores.webp",
    ],
  },
  {
    title: "Sistema eléctrico y de control de una grúa viajera de 2 ejes",
    category: "Electrónica de potencia y control",
    details: [
      "Prototipo académico de una grúa viajera que eleva, traslada y baja un garrafón de agua de 20 L (unos 20 kg), pensado para la logística de bancos de alimentos. El reto pedía elevar al menos 50 cm, trasladar entre 0.9 y 1.1 m en un solo grado de libertad, una estructura metálica de 1.25 m por lado como máximo, electrónica final sin protoboard, modos manual y automático, paro de emergencia e indicadores de modo, etapa, conteo y mediciones, todo sin comprar mecanismos ya hechos. Mi parte fue la electrónica: la arquitectura de alimentación y aislamiento, el diseño y soldado de las placas de interfaz, el cableado del tablero y la integración con el ESP32 y la Raspberry Pi.",
      "El sistema se divide en tres dominios que nunca comparten tierra: potencia, con una fuente conmutada de 24 V y 14.6 A; control, con un ESP32 alimentado por un cargador aislado de 5 V y 2 A, porque un buck desde los 24 V habría unido las tierras; e interfaz, con una Raspberry Pi 5 y una pantalla táctil de 7\". Cada eje lleva un NEMA23 de 1.8 N·m a 1600 pulsos por vuelta, lo que da 40 pulsos/mm en X con polea GT2 y 16 pulsos/mm en Z con un tambor de 100 mm por vuelta. Las señales cruzan entre dominios por placas de interfaz hechas para cada función. STEP, DIR y ENA usan un 2N2222 por señal, porque un traductor TXS0108E no entrega los 7 a 16 mA que piden las entradas ópticas del driver. Ocho canales PC817 manejan los finales de carrera, el sensado del paro y las tres luces piloto de 24 V; los finales son normalmente cerrados, así que un cable roto se lee como tope activo. El enlace UART entre la Pi y el ESP32 usa dos 6N137, ya que a 115 200 baudios un bit dura unos 8.7 µs y el PC817 es demasiado lento para eso. Aislar la comunicación se decidió después de que un puerto USB de una laptop se dañó en las pruebas. Un multiplexor TCA9548A permite leer por I²C dos encoders AS5600 de 12 bits que comparten dirección. La protección combina un fusible retardado general de 10 A, uno de 4 A por driver y uno de 1 A para finales y pilotos, un paro tipo hongo normalmente cerrado que corta los 24 V por hardware y un relevador que el ESP32 abre ante una falla. Todas las decisiones de seguridad las toma el ESP32; la Pi solo envía órdenes y muestra la telemetría.",
      "El prototipo quedó ensamblado en su gabinete, con la HMI táctil, las luces piloto encendiendo según el estado del sistema y el eje Z elevando una caja de prueba. La falla más importante de la integración fue que la HMI marcaba «SIN ENLACE», y tenía tres causas. El GPIO del sensado del paro estaba al aire y disparaba la interrupción sin parar. La tarea de control de 10 ms no cedía el CPU cuando fallaban las lecturas I²C de los encoders, lo que se corrigió cediendo al menos 1 ms en cada ciclo y bajando el timeout de 10 a 5 ms. Y un valor NaN rompía el JSON de la telemetría, que ahora se envía como 0. Después se agregó un segundo camino de comunicación por USB.",
    ],
    highlights: [
      "Tres dominios de tierra aislados (24 V, ESP32 y Pi) unidos solo por 10 optoacopladores: 8 PC817 y 2 6N137",
      "Fuente de 24 V/14.6 A con 4 fusibles retardados (10 A, 2 × 4 A y 1 A) y paro de hongo que corta la potencia por hardware",
      "Enlace UART aislado a 115 200 baudios, con telemetría JSON cada 100 ms y detección de pérdida de enlace a los 1.5 s",
      "Lazo cerrado con encoders de 12 bits cada 10 ms; marca falla si el error supera 400 pasos",
      "Resolución de 40 pulsos/mm en X sobre 1000 mm de recorrido y de 16 pulsos/mm en Z sobre 550 mm",
      "Tres causas de pérdida de comunicación identificadas y corregidas: GPIO flotante, tarea que no cedía el CPU y JSON inválido",
    ],
    tags: ["ESP32", "Aislamiento galvánico", "Motores a pasos", "Raspberry Pi"],
    github: "",
    image: "/images/grua/portada-grua.jpeg",
    gallery: [
      { video: "/videos/grua/grua-cerca.mp4", poster: "/videos/grua/grua-cerca.webp" },
      "/images/grua/gabinete-abierto.webp",
      "/images/grua/placa-optoacopladores.webp",
    ],
  },
  {
    title: "Instrumentación analógica de deshidratador híbrido",
    category: "Electrónica e instrumentación",
    details: [
      "Deshidratador de alimentos con dos fuentes de calor (colector solar y resistencia eléctrica de 127 VAC), para el que diseñé la electrónica de medición, indicación y control. El objetivo era monitorear y regular el secado sin microcontroladores ni ningún dispositivo programable: el requisito obligaba a resolver con electrónica analógica discreta lo que normalmente se haría con un ADC y firmware. Había que medir al menos dos variables con sensores no digitales, mostrarlas al operador y regular un actuador de forma continua, no por encendido y apagado, con el sistema operando de día y de noche.",
      "El canal de temperatura es un PT100 clase B en la rama superior de un puente de Wheatstone a 5.00 V, con AD620 a ganancia 29.6 y filtro pasivo de 1.69 Hz: 1.00 a 4.60 V para 20 a 100 °C. Va arriba porque con el sensor abajo los nodos quedan en 0.49 V y el amplificador se satura. La humedad la mide un HIH-4030 capacitivo. Todo es ratiométrico: puente, referencias y extremos de escala cuelgan del mismo riel de 5 V, así que la descarga de la batería no corre la lectura. Dos LM3914 indican en barras de 10 LEDs, un comparador con histéresis conmuta la resistencia por un SSR y un NE555 a 151 Hz con un IRLZ44N regula el extractor por PWM.",
      "Ambas cadenas quedaron validadas en protoboard, con ajuste de cero y span contra termómetro patrón y verificación sustituyendo el PT100 por resistencias de 110 a 138.5 Ω. Depuré tres fallas: el seguidor de la referencia de 0.80 V clavado por los 250 µA que le inyecta el divisor interno del LM3914, un pin RLO flotante que cerraba la ventana de escala, y lecturas de resistencia falseadas por caminos paralelos al medir en circuito. El esquemático y la PCB quedaron trazados en KiCad; la fabricación no entró en el periodo porque consulté las capacidades del proveedor después de rutear. Las reglas del fabricante son dato de entrada, no verificación final.",
    ],
    highlights: [
      "Escala de 45 mV/°C con AD620 a ganancia 29.6 y resolución de 8 °C por LED",
      "PWM a 151 Hz sobre extractor de 302 mA: el MOSFET disipa 2 mW en lugar de 1.8 W",
      "Pack 3S de 4000 mAh con 15 h de autonomía; sigue midiendo y ventilando sin red",
      "Una resistencia de 1 kΩ a tierra corrigió el hundimiento de corriente del LM324 a 0.80 V",
      "PCB de dos caras, 150×100 mm y 74 componentes THT trazada en KiCad",
    ],
    tags: ["KiCad", "Acondicionamiento de señal", "PT100 / AD620", "PWM analógico"],
    github: "",
    image: "/images/portada-deshidratador.webp",
    gallery: ["/images/visor3d-deshidratador.webp", "/images/esquema-pcb-deshidratador.webp"],
  },
  {
    title: "Sistema eléctrico de kart de competencia 51.2 V/300 A",
    category: "Electrónica de potencia",
    details: [
      "Omega Lightning es la escudería estudiantil del Tec de Monterrey que compite en el Electratón, una carrera de karts eléctricos. Dirigí el área de electrónica, un equipo de cuatro personas, y fui responsable del sistema eléctrico completo: un motor de imán permanente Motenergy ME0708 de 6.3 kW nominales y 16.2 kW pico, gobernado por un controlador ALLTRAX SR48400 y un contactor hermético Tyco LEV200 de 500 A continuos, alimentado por dos packs LiFePO4 Tronix de 51.2 V en paralelo (180 A continuos y 190 A de pulso cada uno), que sostienen los picos de 300 A del sistema. A esa potencia el cableado y el orden de los elementos de corte dejan de ser detalles de armado: son la diferencia entre un kart que termina la carrera y uno que se apaga en pista o que pone en riesgo al piloto. El trabajo fue especificar, armar y validar ese sistema dentro del reglamento de la competencia y contra la fecha de la carrera.",
      "Antes de montar nada en el chasis armamos el sistema de potencia completo sobre una mesa (motor, controlador, contactor, fusible y baterías) siguiendo el diagrama de conexión del fabricante, para probarlo fuera del kart. La decisión de cableado salió de ahí, y salió al revés de como la había planteado: mi idea inicial era subir todo a 3/0 para darle margen al sistema. Lo que me hizo cambiar de opinión fue mirar de dónde sale la corriente. Los packs vienen de fábrica con 6 AWG en sus propias terminales, así que el cuello de botella ya está puesto ahí: engrosar el resto del lazo no sube el límite del sistema ni un ampere, solo agrega peso y un cable que no se deja rutear. El 3/0 con poliflex que teníamos era de pocos hilos muy gruesos y costaba muchísimo doblarlo; el 6 AWG de silicona, de muchos hilos finos, se instala sin pelearse con él. A igual sección, la cantidad de hilos no cambia la corriente que aguanta el cable, pero sí cambia por completo lo manejable que es. El amperímetro apuntaba en la misma dirección: en las pruebas que alcanzamos a hacer, el consumo se quedaba muy por debajo de lo que justificaría un 3/0, y los 300 A aparecían solo como picos. Nunca llegué a medirlo con el piloto arriba y el kart rodando, así que lo tomo como indicio a favor de la decisión y no como su validación. Unificar en 6 AWG dejó todo el lazo en un mismo calibre, que es además el que usan las demás escuderías de la competencia. En paralelo diseñé en SolidWorks y fabriqué una carcasa hermética para proteger los componentes, implementé el sistema Safe-to-Touch para aislar eléctricamente el chasis, y monté un sistema secundario independiente del de tracción: paneles de 12 V y 3 W (250 mA) en paralelo cargando una batería LiFePO4 de 12 V y 6 Ah que alimenta la iluminación, el audio y las protecciones.",
      "El cambio que más me enseñó vino del reglamento. Teníamos el switch de llave y el botón de paro del lado del KSI del contactor, es decir, sobre la bobina: cortaban la señal que mantiene el contactor cerrado, no la corriente de potencia. La organización exigió que el paro cortara directo desde las baterías, así que reordené la rama de potencia. Quedó fusible → botón de paro, y la resistencia shunt del amperímetro analógico se movió al negativo de la batería. El razonamiento es que el shunt está en serie y mide la misma corriente sin importar en qué punto del lazo esté, así que se puede reubicar sin costo; el paro no. Ese tiene que abrir el positivo: si cortas el negativo, la carga queda internamente conectada al positivo y basta un contacto con el chasis para que el circuito se cierre por otro camino. Es el tipo de detalle que no salta en el esquemático hasta que piensas qué pasa cuando alguien aprieta el paro de verdad. Con ese sistema el equipo quedó en tercer lugar en el Electratón del 23 de agosto de 2025, en el kartódromo de Cuautla.",
    ],
    highlights: [
      "Tercer lugar en el Electratón 2025, kartódromo de Cuautla",
      "Motor Motenergy ME0708 de 16.2 kW pico con controlador ALLTRAX SR48400 y contactor LEV200 de 500 A",
      "Dos packs LiFePO4 de 51.2 V en paralelo: 180 A continuos y 190 A de pulso cada uno",
      "Paro de emergencia recableado para abrir el positivo desde batería, no la bobina del contactor",
      "Cableado unificado en 6 AWG de silicona, el mismo calibre con el que salen de fábrica los packs",
      "Sistema secundario autónomo: paneles de 12 V/3 W en paralelo sobre batería LiFePO4 de 12 V/6 Ah",
    ],
    tags: ["Electrónica de potencia", "Cableado de alta corriente", "Seguridad eléctrica", "SolidWorks"],
    github: "",
    image: "/images/escuderia/kart-en-pista.webp",
    gallery: [
      "/images/escuderia/cableado-alta-potencia.webp",
      "/images/escuderia/equipo-competencia.webp",
    ],
  },
  {
    title: "AGV sigue-líneas con sistema de carga/descarga",
    category: "Robótica autónoma",
    description: "Diseño y construcción de un AGV autónomo basado en Arduino Uno, capaz de seguir una ruta predefinida, detectar estaciones de carga/descarga y operar un mecanismo de elevación para transportar materiales sin intervención humana.",
    details: [
      "Este proyecto consistió en el diseño y construcción de un AGV (Automated Guided Vehicle) basado en Arduino Uno, capaz de seguir una ruta predefinida de forma autónoma, detectar estaciones de carga/descarga a lo largo del recorrido y operar un mecanismo de elevación para transportar materiales sin intervención humana. El objetivo era integrar control de movimiento, sensórica y mecanismos en una sola plataforma funcional, replicando a pequeña escala el funcionamiento de un AGV industrial.",
      "La navegación se logró mediante un par de sensores ópticos analógicos y un controlador PD con zona muerta y un filtro de suavizado exponencial sobre la señal PWM, lo que redujo significativamente la vibración mecánica al corregir el rumbo. La tracción diferencial se maneja con drivers BTS7960, y dos encoders de cuadratura permiten monitorear las RPM de cada motor en tiempo real. Para la carga y descarga, un motor a pasos acciona un mecanismo de elevación que se activa al detectar las marcas de estación, mientras una celda de carga con filtro de Kalman mide el peso transportado. Toda la electrónica se comunica por I2C (expansor PCF8574 y pantalla OLED), y el sistema incluye una interfaz serial para ajustar parámetros de control (velocidades, ganancias PD, zonas muertas) en tiempo real sin recompilar.",
      "El resultado es un AGV funcional que recorre la ruta de forma estable, identifica estaciones de carga/descarga y ejecuta el ciclo completo de levantar, transportar y depositar material, ajustando su comportamiento dinámicamente según el peso detectado. Más allá del resultado final, el proyecto representó un ejercicio iterativo de depuración y sintonización de un sistema de control real, identificando y corrigiendo problemas típicos de sistemas embebidos: ruido de sensores, saturación de actuadores, condiciones de carrera lógicas y calibración de hardware.",
    ],
    highlights: [
      "Controlador PD con zona muerta y filtro de suavizado exponencial sobre la señal PWM",
      "Celda de carga HX711 con filtro de Kalman y encoders de cuadratura de 494 PPR",
      "Motor a pasos TMC2209 para el mecanismo de elevación automatizado",
      "Arquitectura I2C a 400 kHz con expansor PCF8574 y pantalla OLED sobre el mismo bus",
      "Más de 20 versiones de firmware hasta lograr navegación estable y recuperación ante pérdida de trayectoria",
    ],
    tags: ["C++", "Control PD", "SolidWorks", "I2C"],
    github: "",
    image: "/images/robot.jpeg",
    // Imágenes adicionales del proyecto. Se ven como miniaturas dentro del panel
    // abierto; la de arriba (`image`) sigue siendo la portada de la tarjeta.
    // Copia los archivos a `public/images/` y referencia la ruta: "/images/mi-foto.jpg"
    gallery: [],
  },
  {
    title: "Tablero de reacción para receptores de fútbol americano",
    category: "Electrónica y firmware",
    description: "Tablero interactivo con matriz de LEDs controlada por Arduino para entrenar receptores de un equipo de fútbol americano, midiendo y mejorando su tiempo de reacción en campo.",
    details: [
      "El equipo de fútbol americano necesitaba una herramienta de entrenamiento para trabajar el tiempo de reacción y la toma de decisiones de sus receptores. Diseñé y construí un tablero con 16 paneles LED que se iluminan en secuencias aleatorias; el jugador debe tocar el panel correcto lo más rápido posible.",
      "El sistema combina hardware propio (circuito de LEDs, botoneras y cableado soldado en stripboard) con programación en Arduino para la lógica de juego y registro de tiempos mediante una pantalla.",
      "El principal reto fue la robustez ante el uso físico intensivo: los falsos contactos del prototipado rápido me obligaron a migrar a soldadura permanente e implementar resistencias en serie para estabilizar la alimentación de la batería. El resultado es un sistema portátil, ordenado y sin fallos en campo.",
    ],
    highlights: [
      "Circuito soldado en stripboard con gestión de alimentación para 16 botones LED",
      "Lógica de secuencias aleatorias y registro de tiempos en Arduino",
      "Interfaz Python con métricas de rendimiento por sesión",
    ],
    tags: ["Arduino", "C++"],
    github: "https://github.com/agustinavelino/tablero_receptores",
    image: "/images/tablero.jpeg",
    gallery: [],
  },
  {
    title: "Chatbot de voz con análisis de conversaciones",
    category: "Software e IA",
    description: "Aplicación web de chatbot con interacción completamente por voz, construida para explorar la integración de modelos de lenguaje con procesamiento de audio en tiempo real. El objetivo fue un sistema end-to-end que captura la voz del usuario, genera una respuesta inteligente y la devuelve como audio.",
    details: [
      "Aplicación web de chatbot con interacción completamente por voz, construida para explorar la integración de modelos de lenguaje con procesamiento de audio en tiempo real. El objetivo fue un sistema end-to-end que captura la voz del usuario,genera una respuesta inteligente y la devuelve como audio.",
      " Desarrollado con Flask como servidor, integra la API de OpenAI para generación de respuestas, SpeechRecognition para transcripción voz-a-texto y gTTS con Pygame para síntesis de voz. Los mensajes se persisten en SQLite y la interfaz usa Bootstrap y Tailwind CSS. La comunicación en tiempo real entre cliente y servidor se implementó con Server-Sent Events (SSE).",
      "El resultado es una aplicación funcional que permite conversaciones fluidas por voz, complementada con un módulo de análisis de conversaciones con Pandas y Matplotlib que genera reportes automáticos en PDF descargables.",
    ],
    highlights: [
      "Ciclo completo voz → texto → IA → voz usando STT, OpenAI API y TTS",
      "Módulo de análisis de datos con generación automática de reportes en PDF",
    ],
    tags: ["Flask", "SQLite", "OpenAI API"],
    github: "https://github.com/agustinavelino/chatbott",
    image: "/images/chatbot.webp",
    gallery: [],
  },
 
];

export const education = [
  {
    degree: "Ingeniería en Mecatrónica",
    institution: "Tecnológico de Monterrey, Campus Santa Fe",
    period: "2024 — 2028",
    description: [
      "Enfoque técnico: sistemas embebidos, control automático, electrónica de potencia, instrumentación analógica y diseño mecánico.",
      "Proyectos: sistema eléctrico de un kart de competencia de 51.2 V/300 A, firmware completo de un AGV autónomo e instrumentación analógica de un deshidratador híbrido con socio formador.",
      "Herramientas: programación de microcontroladores en C++ (Arduino), diseño de esquemático y PCB en KiCad, modelado y simulación de ensambles en SolidWorks y NX.",
      "Graduación esperada: agosto de 2028.",
    ],
  },
  {
    degree: "Técnico en Programación",
    institution: "CECyT 9 «Juan de Dios Bátiz» — IPN",
    period: "2021 — 2025",
    description: [
      "Bases de software: lógica de programación, estructuras de datos y programación orientada a objetos.",
      "Lenguajes: desarrollo de aplicaciones y gestión de bases de datos con Java y Python.",
      "Título obtenido en marzo de 2025.",
    ],
  },
];

export const experience = [
  {
    role: "Líder, Área de Electrónica",
    institution: "Omega Lightning · Escudería estudiantil, Tecnológico de Monterrey",
    period: "Feb 2026 — Ago 2026",
    description: [
      "Lideré el desarrollo del sistema eléctrico de un kart de competencia de 51.2 V/300 A, tomando las decisiones de especificación de componentes y coordinando a 4 personas bajo plazos de competencia.",
      "Rediseñé el cableado del kart (calibre 3/0 a 6 AWG de silicona) tras un análisis de componentes, reduciendo peso con la selección correcta de especificaciones.",
      "Diseñé en SolidWorks y fabriqué una carcasa hermética para proteger componentes, e implementé el sistema Safe-to-Touch para aislar eléctricamente el chasis en alta potencia (51.2 V/300 A pico).",
      "Integré paneles solares para la carga autónoma del sistema eléctrico secundario, que alimenta iluminación, audio y protección de forma independiente del sistema de potencia del motor, y desarrollé un sistema de audio adaptativo a la velocidad que mejora la seguridad peatonal en pits.",    ],
  },
  {
    role: "Co-líder, Área de Electrónica",
    institution: "Omega Lightning · Escudería estudiantil, Tecnológico de Monterrey",
    period: "Ago 2025 — Dic 2025",
    description: [
      "Apoyé el diseño e integración del sistema eléctrico del kart, sentando las bases del proyecto que después dirigí.",
            "Instalé el sistema de iluminación completo, con luces delanteras, traseras y de freno en arreglo paralelo, garantizando 100% de redundancia lumínica ante fallas.",
      "Colaboré en la integración de motor y baterías y en el desarrollo técnico general bajo plazos de competencia.",
    ],
  },
];

export const ui = {
  hero: {
    greeting: 'Hola, soy',
    viewProjects: 'Ver proyectos',
    contact: 'Contacto',
    downloadCV: 'Descargar CV',
  },
  nav: {
    toggleLanguage: 'Cambiar idioma',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    skipToContent: 'Saltar al contenido',
  },
  projects: {
    viewMore: 'Ver más',
    prev: 'Proyecto anterior',
    next: 'Proyecto siguiente',
    close: 'Cerrar',
    image: 'Imagen {n}',
    video: 'Video {n}',
    viewOnGitHub: 'Ver en GitHub →',
    highlights: 'Highlights',
  },
  skills: {
    verify: 'Verificar →',
    viewCertificate: 'Ver certificado →',
    certificationsLabel: 'Certificaciones',
    categories: [
  { key: 'programacion', label: 'Programación' },
  { key: 'electronica', label: 'Electrónica y embebidos' },
  { key: 'control', label: 'Control e instrumentación' },
  { key: 'disenio', label: 'Diseño mecánico' },
  { key: 'laboratorio', label: 'Laboratorio' },
  { key: 'idiomas', label: 'Idiomas' },
],
  },
};
