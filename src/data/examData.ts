export interface ExamQuestion {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const QUESTION_BANK: ExamQuestion[] = [
  // --- BLOQUE 1: VIOLACIONES (1-20) ---
  { 
    id: 1, 
    text: "¿Cuándo finaliza un regate?", 
    options: ["Al tocar el suelo", "Al tocar con ambas manos o descansar el balón", "Tras 3 pasos", "Al ser tocado por un defensa"], 
    correctAnswer: 1, 
    explanation: "Art. 24: El regate termina cuando el jugador toca el balón con ambas manos a la vez o permite que descanse en una o ambas manos." 
  },
  { 
    id: 2, 
    text: "Jugador A1 rueda el balón por el suelo para no gastar el regate. ¿Es legal?", 
    options: ["Sí", "No, es violación", "Solo en pista trasera", "Depende de la distancia"], 
    correctAnswer: 0, 
    explanation: "Art. 24.1: Se considera un regate lanzar, palmear, rodar o botar el balón en el suelo." 
  },
  { 
    id: 3, 
    text: "Jugador A1 está en la zona restringida 2.9 segundos, recibe el balón y tira. ¿3 segundos?", 
    options: ["Sí, inmediatamente", "No, se permite si hay tiro", "Solo si falla", "Depende del árbitro"], 
    correctAnswer: 1, 
    explanation: "Art. 26.1.2: Se debe permitir al jugador que está en la zona cuando él o su compañero está en acción de tiro y el balón sale de sus manos." 
  },
  { 
    id: 4, 
    text: "El balón vuelve a pista trasera si...", 
    options: ["Toca la línea central", "Toca el campo trasero", "Lo toca un jugador con parte de su cuerpo en trasera", "Todas las anteriores"], 
    correctAnswer: 3, 
    explanation: "Art. 30: El balón pasa a pista trasera si toca la pista trasera o a un jugador que tiene parte de su cuerpo en contacto con ella." 
  },
  { 
    id: 5, 
    text: "A1 toca el balón con el pie intencionadamente.", 
    options: ["Juego sigue", "Violación de pie", "Falta técnica", "Salto"], 
    correctAnswer: 1, 
    explanation: "Art. 13.2: Es una violación golpear el balón con el pie o la pierna intencionadamente." 
  },
  { 
    id: 6, 
    text: "A1 salta con balón desde pista delantera, y cae en pista trasera con el balón. ¿Violación?", 
    options: ["Sí, campo atrás", "No, es legal", "Solo si bota", "Depende si tenía control"], 
    correctAnswer: 0, 
    explanation: "Art. 30: Es una violación de balón devuelto a pista trasera." 
  },
  { 
    id: 7, 
    text: "A1 toca el balón con el puño cerrado.", 
    options: ["Legal", "Violación", "Falta", "Salto"], 
    correctAnswer: 1, 
    explanation: "Art. 13.2: Golpear el balón con el puño es una violación." 
  },
  { 
    id: 8, 
    text: "Saque de banda: A1 tarda 4.9 segundos en soltar el balón.", 
    options: ["Violación", "Legal", "Advertencia", "Técnica"], 
    correctAnswer: 1, 
    explanation: "Art. 17.3: El jugador dispone de 5 segundos para lanzar el balón. 4.9 es legal." 
  },
  { 
    id: 9, 
    text: "Saque: A1 pisa la línea de banda mientras sostiene el balón.", 
    options: ["Violación", "Legal", "Falta", "Repetir"], 
    correctAnswer: 1, 
    explanation: "Art. 17.3: El sacador no pisará el terreno de juego mientras tenga el balón en sus manos. La línea es terreno de juego." 
  },
  { 
    id: 10, 
    text: "A1, tumbado en el suelo, rueda con el balón.", 
    options: ["Legal", "Violación (Pasos)", "Falta", "Salto"], 
    correctAnswer: 1, 
    explanation: "Art. 25.2.2: Es violación si el jugador rueda o intenta levantarse mientras sostiene el balón." 
  },
  { 
    id: 11, 
    text: "A1 cae al suelo sosteniendo el balón y resbala por el impulso.", 
    options: ["Legal", "Violación (Pasos)", "Falta", "Salto"], 
    correctAnswer: 0, 
    explanation: "Art. 25.2.2: Es legal caer al suelo y resbalar mientras se sostiene el balón." 
  },
  { 
    id: 12, 
    text: "A1 inicia regate levantando el pie de pivote antes de soltar el balón.", 
    options: ["Legal", "Violación (Pasos)", "Legal en NBA", "Depende de la velocidad"], 
    correctAnswer: 1, 
    explanation: "Art. 25.2.1: Para iniciar un regate, el pie de pivote no puede levantarse antes de que el balón salga de las manos." 
  },
  { 
    id: 13, 
    text: "A1 levanta el pie de pivote para tirar a canasta.", 
    options: ["Legal", "Violación", "Solo si salta", "Depende"], 
    correctAnswer: 0, 
    explanation: "Art. 25.2.1: Para lanzar a canasta, el jugador puede levantar el pie de pivote, siempre que el balón salga antes de volver a tocar el suelo." 
  },
  { 
    id: 14, 
    text: "El balón se incrusta en el soporte de la canasta.", 
    options: ["Violación", "Salto entre dos", "Juego sigue", "Técnica"], 
    correctAnswer: 1, 
    explanation: "Art. 12: Situación de balón retenido (Salto entre dos/Flecha)." 
  },
  { 
    id: 15, 
    text: "Goaltending: Tocar el tablero mientras el balón está en el aro.", 
    options: ["Legal", "Interferencia (Vale canasta)", "Violación", "Técnica"], 
    correctAnswer: 1, 
    explanation: "Art. 31.2.4: Tocar el tablero de tal modo que haga vibrar la canasta e impida que entre el balón es interferencia." 
  },
  { 
    id: 16, 
    text: "A1 pasa el balón a A2. El balón toca el aro y A3 coge el rebote. ¿Reloj de 24?", 
    options: ["Continúa", "14 segundos", "24 segundos", "No se resetea"], 
    correctAnswer: 1, 
    explanation: "Art. 29: Si el balón toca el aro y el mismo equipo recupera el control, el reloj se reinicia a 14 segundos." 
  },
  { 
    id: 17, 
    text: "Reloj de 24 suena, balón no toca aro, defensa controla claro.", 
    options: ["Violación", "Juego continúa (Desestimar señal)", "Salto", "Saque defensa"], 
    correctAnswer: 1, 
    explanation: "Art. 29: Si los oponentes obtienen un control inmediato y claro, se ignora la señal y el juego continúa." 
  },
  { 
    id: 18, 
    text: "A1 bota, el balón toca el pie de B1 accidentalmente. ¿Se reinicia cuenta de 24?", 
    options: ["Sí, a 14", "Sí, a 24", "No, la cuenta sigue", "Depende"], 
    correctAnswer: 2, 
    explanation: "Regla 29: El reloj solo se reinicia en violaciones o faltas. Un toque accidental no es violación, el periodo de tiro continúa." 
  },
  { 
    id: 19, 
    text: "A1 defendido de cerca (menos de 1m) por 5 segundos sin botar.", 
    options: ["Nada", "Violación 5 segundos (estrechamente marcado)", "Lucha", "Falta"], 
    correctAnswer: 1, 
    explanation: "Art. 27: Un jugador estrechamente marcado debe pasar, lanzar o botar en menos de 5 segundos." 
  },
  { 
    id: 20, 
    text: "El balón toca a un árbitro que está dentro del terreno de juego.", 
    options: ["Juego sigue", "Violación", "Salto entre dos", "Balón muerto"], 
    correctAnswer: 0, 
    explanation: "Art. 11: El árbitro es parte del terreno de juego. Si el balón le toca, es como si tocara el suelo en ese punto." 
  },

  // --- BLOQUE 2: FALTAS (21-45) ---
  { 
    id: 21, 
    text: "Criterio C3 de Antideportiva (Transición). Clave:", 
    options: ["Último hombre", "Contacto innecesario lateral/trasero", "Golpe fuerte", "Intención"], 
    correctAnswer: 1, 
    explanation: "Art. 37.1.1: C3 es un contacto innecesario causado por un defensor para detener la progresión del equipo atacante en transición." 
  },
  { 
    id: 22, 
    text: "Doble falta requiere:", 
    options: ["Mismo equipo", "Dos oponentes, faltas personales, casi al mismo tiempo", "Técnica y personal", "Diferentes jugadas"], 
    correctAnswer: 1, 
    explanation: "Art. 35: Dos oponentes cometen faltas personales, uno contra otro, aproximadamente al mismo tiempo." 
  },
  { 
    id: 23, 
    text: "Defensor salta vertical dentro de su cilindro. Atacante choca.", 
    options: ["Falta defensor", "No falta (Verticalidad)", "Falta en ataque", "Salto"], 
    correctAnswer: 1, 
    explanation: "Art. 33.2: Principio de verticalidad. El jugador tiene derecho al espacio sobre él si salta verticalmente." 
  },
  { 
    id: 24, 
    text: "Contacto leve para crear espacio ('Push off').", 
    options: ["Legal", "Falta en ataque", "Técnica", "Advertencia"], 
    correctAnswer: 1, 
    explanation: "Art. 33: Usar los brazos para crear espacio es una falta personal (en ataque)." 
  },
  { 
    id: 25, 
    text: "¿Cuántas técnicas descalifican?", 
    options: ["1", "2", "3", "5"], 
    correctAnswer: 1, 
    explanation: "Art. 36: Un jugador será descalificado si comete 2 faltas técnicas." 
  },
  { 
    id: 26, 
    text: "¿Cuántas antideportivas descalifican?", 
    options: ["1", "2", "3", "5"], 
    correctAnswer: 1, 
    explanation: "Art. 37: Un jugador será descalificado si comete 2 faltas antideportivas." 
  },
  { 
    id: 27, 
    text: "1 Técnica + 1 Antideportiva. ¿Descalificación?", 
    options: ["Sí", "No", "Depende del árbitro", "Solo si son seguidas"], 
    correctAnswer: 0, 
    explanation: "Art. 36/37: La combinación de 1 Técnica y 1 Antideportiva también conlleva descalificación." 
  },
  { 
    id: 28, 
    text: "Falta técnica a entrenador 'B'. ¿Tiros?", 
    options: ["1", "2", "1 y banda", "2 y banda"], 
    correctAnswer: 0, 
    explanation: "Art. 36: La sanción por cualquier falta técnica es siempre 1 tiro libre y saque desde el punto de interrupción." 
  },
  { 
    id: 29, 
    text: "Falta técnica a entrenador 'C' (Directa). ¿Sanción?", 
    options: ["1 tiro", "2 tiros", "1 tiro y banda", "Descalificación"], 
    correctAnswer: 0, 
    explanation: "Art. 36: Igual que la anterior. 1 tiro libre. La diferencia es que la 'C' cuenta para la descalificación del propio entrenador." 
  },
  { 
    id: 30, 
    text: "Jugador A1 insulta al árbitro.", 
    options: ["Antideportiva", "Técnica", "Descalificante", "Advertencia"], 
    correctAnswer: 1, 
    explanation: "Art. 36: Faltas de conducta sin contacto (insultos, gestos) son Faltas Técnicas." 
  },
  { 
    id: 31, 
    text: "Jugador A1 golpea a B1 (Puñetazo).", 
    options: ["Antideportiva", "Técnica", "Descalificante", "Personal"], 
    correctAnswer: 2, 
    explanation: "Art. 38: Cualquier acto de violencia flagrante es una Falta Descalificante." 
  },
  { 
    id: 32, 
    text: "Falta en acción de tiro de 3 puntos (no entra).", 
    options: ["2 tiros", "3 tiros", "Banda", "1 tiro"], 
    correctAnswer: 1, 
    explanation: "Art. 34: Si el tiro de 3 no entra, se conceden 3 tiros libres." 
  },
  { 
    id: 33, 
    text: "Falta en acción de tiro de 2 puntos (entra).", 
    options: ["Vale + 1 tiro", "Vale + 2 tiros", "No vale", "Banda"], 
    correctAnswer: 0, 
    explanation: "Art. 34: Si la canasta es válida, se concede 1 tiro libre adicional." 
  },
  { 
    id: 34, 
    text: "Falta antideportiva. Sanción:", 
    options: ["1 tiro y banda", "2 tiros y banda", "2 tiros y rebote", "Banda"], 
    correctAnswer: 1, 
    explanation: "Art. 37: 2 tiros libres más posesión (saque de banda)." 
  },
  { 
    id: 35, 
    text: "Falta descalificante. Sanción:", 
    options: ["2 tiros y banda", "1 tiro y banda", "2 tiros y rebote", "Salto"], 
    correctAnswer: 0, 
    explanation: "Art. 38: 2 tiros libres más posesión (saque de banda)." 
  },
  { 
    id: 36, 
    text: "Principio del Cilindro aplica a:", 
    options: ["Solo defensa", "Solo ataque", "Ambos", "Nadie"], 
    correctAnswer: 2, 
    explanation: "Art. 33: El principio del cilindro se aplica tanto a atacantes como a defensores." 
  },
  { 
    id: 37, 
    text: "Defensor pone las manos sobre el atacante (Handchecking).", 
    options: ["Legal si no empuja", "Falta si afecta RSBQ", "Siempre legal", "Advertencia"], 
    correctAnswer: 1, 
    explanation: "Art. 33: Tocar a un oponente con las manos es falta si restringe su libertad de movimiento (Rhythm, Speed, Balance, Quickness)." 
  },
  { 
    id: 38, 
    text: "Falta de A1 en ataque. ¿Tiros para B si está en bonus?", 
    options: ["Sí", "No (Falta equipo control balón)", "1 y 1", "Depende"], 
    correctAnswer: 1, 
    explanation: "Art. 41.2.2: Nunca se conceden tiros libres por una falta del equipo con control del balón (falta en ataque)." 
  },
  { 
    id: 39, 
    text: "Falta técnica antes del salto inicial.", 
    options: ["No se pita", "Se administra, luego salto", "Se administra, saca el tirador", "Se anula"], 
    correctAnswer: 1, 
    explanation: "Se administra (1 tiro) y el partido comienza con el salto entre dos original." 
  },
  { 
    id: 40, 
    text: "Simulación (Flopping) sin contacto.", 
    options: ["Falta personal", "Falta técnica (o advertencia previa)", "Antideportiva", "Legal"], 
    correctAnswer: 1, 
    explanation: "Art. 36: Simular una falta es una cuestión de conducta (Técnica)." 
  },
  { 
    id: 41, 
    text: "A1 agarra del uniforme a B1.", 
    options: ["Personal", "Antideportiva C1", "Técnica", "Legal"], 
    correctAnswer: 1, 
    explanation: "Art. 37 (Criterio C1): No es un esfuerzo legítimo de jugar el balón. Agarrar la camiseta suele ser Antideportiva." 
  },
  { 
    id: 42, 
    text: "Falta táctica en últimos 2 min del 4Q (Saque).", 
    options: ["Personal", "Antideportiva C5", "Técnica", "Descalificante"], 
    correctAnswer: 1, 
    explanation: "Art. 37 (Criterio C5): Contacto defensivo antes de que el balón esté en juego en saque (últimos 2 min) es Antideportiva." 
  },
  { 
    id: 43, 
    text: "Bloqueo ciego en movimiento.", 
    options: ["Legal", "Falta en ataque (Pantalla ilegal)", "Técnica", "Salto"], 
    correctAnswer: 1, 
    explanation: "Art. 33: Una pantalla es ilegal si el jugador que la pone se está moviendo al producirse el contacto." 
  },
  { 
    id: 44, 
    text: "Defensor invade cilindro del tirador al aterrizar.", 
    options: ["Falta personal (o antideportiva)", "Legal", "Técnica", "Violación"], 
    correctAnswer: 0, 
    explanation: "Art. 33: El tirador tiene derecho a caer en el mismo lugar. Invadir ese espacio es falta (puede ser antideportiva si es peligroso)." 
  },
  { 
    id: 45, 
    text: "¿Quién tira la técnica al banquillo?", 
    options: ["Capitán", "Cualquier jugador en pista/banca", "Cualquier jugador", "El entrenador elige"], 
    correctAnswer: 2, 
    explanation: "Art. 36: Para tiros de falta técnica, los oponentes designan al lanzador (puede ser cualquiera)." 
  },

  // --- BLOQUE 3: ADMINISTRACIÓN (46-70) ---
  { 
    id: 46, 
    text: "Distancia máxima del sacador en saque de banda.", 
    options: ["1 metro", "50 cm", "No hay límite", "2 metros"], 
    correctAnswer: 0, 
    explanation: "Art. 17: El jugador puede moverse lateralmente hasta 1 metro a lo largo de la línea." 
  },
  { 
    id: 47, 
    text: "¿Cuándo se puede conceder tiempo muerto?", 
    options: ["Siempre", "Balón muerto y reloj parado", "Durante tiro libre", "Con balón vivo"], 
    correctAnswer: 1, 
    explanation: "Art. 18: Oportunidad de tiempo muerto comienza cuando el balón está muerto y el reloj parado (o tras canasta recibida)." 
  },
  { 
    id: 48, 
    text: "Duración de un tiempo muerto.", 
    options: ["45s", "60s", "30s", "90s"], 
    correctAnswer: 1, 
    explanation: "Art. 18: Un tiempo muerto dura 60 segundos." 
  },
  { 
    id: 49, 
    text: "Intervalo entre cuartos (1º y 2º).", 
    options: ["1 min", "2 min", "3 min", "5 min"], 
    correctAnswer: 1, 
    explanation: "Art. 8: Los intervalos entre periodos son de 2 minutos." 
  },
  { 
    id: 50, 
    text: "Intervalo de medio tiempo.", 
    options: ["10 min", "15 min", "20 min", "12 min"], 
    correctAnswer: 1, 
    explanation: "Art. 8: El intervalo de la mitad del partido es de 15 minutos." 
  },
  { 
    id: 51, 
    text: "Jugadores mínimos para empezar partido.", 
    options: ["4", "5", "3", "No importa"], 
    correctAnswer: 1, 
    explanation: "Art. 20: Un equipo pierde el partido si no tiene 5 jugadores listos para jugar al inicio." 
  },
  { 
    id: 52, 
    text: "Jugadores mínimos para continuar partido.", 
    options: ["1", "2", "3", "4"], 
    correctAnswer: 1, 
    explanation: "Art. 21: Un equipo pierde por inferioridad si tiene menos de 2 jugadores en pista." 
  },
  { 
    id: 53, 
    text: "Capitán hace de entrenador si no hay.", 
    options: ["Sí", "No", "Solo si es mayor", "Depende liga"], 
    correctAnswer: 0, 
    explanation: "Art. 6: Si el entrenador no está, el capitán actuará como entrenador en funciones." 
  },
  { 
    id: 54, 
    text: "Error corregible: Tira A1 en lugar de A2. Anota.", 
    options: ["Se cancelan y tira A2", "Valen", "Técnica", "Salto"], 
    correctAnswer: 0, 
    explanation: "Art. 44: Si tira el jugador equivocado, se anula la canasta y el error se corrige si es posible." 
  },
  { 
    id: 55, 
    text: "Tiempo para corregir error de reloj.", 
    options: ["Hasta que el árbitro firme acta", "Solo en el cuarto", "Siguiente bola muerta", "Inmediato"], 
    correctAnswer: 0, 
    explanation: "Art. 44: Los errores de anotación/reloj pueden corregirse hasta la firma del acta, si hay pruebas." 
  },
  { 
    id: 56, 
    text: "Challenge por falta no pitada.", 
    options: ["Sí", "No", "Solo últimos 2 min", "Antideportiva"], 
    correctAnswer: 1, 
    explanation: "IRS (Challenge): En general, NO se pueden revisar faltas no pitadas (no calls), salvo excepciones muy específicas de violencia." 
  },
  { 
    id: 57, 
    text: "Challenge exitoso. ¿Se devuelve?", 
    options: ["Sí", "No", "Solo el primero", "Depende"], 
    correctAnswer: 0, 
    explanation: "Reglas FIBA (Challenge): Si la revisión es exitosa, el equipo mantiene su tiempo muerto/oportunidad." 
  },
  { 
    id: 58, 
    text: "Jugador sangra. ¿Sustitución?", 
    options: ["Sí, siempre", "Sí, salvo cura en TM", "No", "Depende"], 
    correctAnswer: 1, 
    explanation: "Art. 5: El jugador debe ser sustituido a menos que se cure durante un tiempo muerto pedido por cualquiera." 
  },
  { 
    id: 59, 
    text: "Camiseta por fuera.", 
    options: ["Legal", "Ordena meterla", "Técnica", "Nada"], 
    correctAnswer: 1, 
    explanation: "Art. 4: Los jugadores deben llevar la camiseta por dentro del pantalón. El árbitro debe ordenarlo." 
  },
  { 
    id: 60, 
    text: "Color del Taping en dedos.", 
    options: ["Cualquiera", "Mismo color dominante", "Negro", "Blanco"], 
    correctAnswer: 0, 
    explanation: "Art. 4: Desde 2024, el taping de dedos/muñecas no tiene restricción estricta de color uniforme como las mangas." 
  },
  { 
    id: 61, 
    text: "Número 00 y 0 en el mismo equipo.", 
    options: ["Legal", "Ilegal", "Solo uno", "Depende"], 
    correctAnswer: 0, 
    explanation: "Art. 4: Se permiten ambos números, 0 y 00, en el mismo equipo." 
  },
  { 
    id: 62, 
    text: "Entrenador pide TM después de que balón está a disposición para 1er tiro libre.", 
    options: ["Se concede", "No se concede", "Técnica", "Espera al 2do"], 
    correctAnswer: 1, 
    explanation: "Art. 18: La oportunidad de tiempo muerto termina cuando el balón está a disposición para el primer tiro libre." 
  },
  { 
    id: 63, 
    text: "Final de partido con empate. ¿Tiros libres?", 
    options: ["Si hay falta simultánea a bocina", "Nunca", "Solo técnicas", "Solo antideportivas"], 
    correctAnswer: 0, 
    explanation: "Si se comete una falta justo antes o al unísono con la señal de final, los tiros se lanzan aunque el tiempo haya acabado." 
  },
  { 
    id: 64, 
    text: "Saque de posesión alterna (Flecha). A1 comete violación.", 
    options: ["Saca B, A mantiene flecha", "Saca B, A pierde flecha", "Repetir", "Salto"], 
    correctAnswer: 1, 
    explanation: "Art. 12: Si el equipo que saca por flecha comete una violación, pierde la posesión Y la flecha se gira." 
  },
  { 
    id: 65, 
    text: "Balón se encaja entre aro y tablero.", 
    options: ["Juego sigue", "Salto entre dos", "Técnica", "Saque defensa"], 
    correctAnswer: 1, 
    explanation: "Art. 12: Es una situación de balón retenido. Se aplica la flecha de posesión alterna." 
  },
  { 
    id: 66, 
    text: "Golpe en la cabeza en acto de tiro (sin falta).", 
    options: ["Juego sigue", "Parar juego inmediato (sospecha lesión)", "Esperar posesión", "Técnica"], 
    correctAnswer: 1, 
    explanation: "Art. 5: Los árbitros pueden detener el juego inmediatamente si sospechan una lesión grave (cabeza)." 
  },
  { 
    id: 67, 
    text: "Jugador con 5 faltas. ¿Puede sentarse en el banco?", 
    options: ["Sí", "No, vestuario", "Solo si es capitán", "Depende"], 
    correctAnswer: 0, 
    explanation: "Art. 40: Un jugador excluido (5 faltas) debe permanecer en el banquillo. (Diferente a Descalificado)." 
  },
  { 
    id: 68, 
    text: "Jugador descalificado. ¿Puede sentarse en el banco?", 
    options: ["Sí", "No, vestuario o fuera del edificio", "Solo si no protestó", "Depende"], 
    correctAnswer: 1, 
    explanation: "Art. 38: Un descalificado debe ir al vestuario o abandonar el edificio." 
  },
  { 
    id: 69, 
    text: "¿Quién firma el acta al final?", 
    options: ["Anotador", "Principal (Crew Chief)", "Comisario", "Todos"], 
    correctAnswer: 1, 
    explanation: "Art. 46: El árbitro principal (Crew Chief) verifica y firma el acta al final, validando el partido." 
  },
  { 
    id: 70, 
    text: "Protesta de partido. ¿Cuándo firma capitán?", 
    options: ["Al final, en acta", "15 min después", "Al principio", "24h después"], 
    correctAnswer: 0, 
    explanation: "Reglamento C: El capitán debe firmar el acta en el espacio de protesta inmediatamente al finalizar el partido." 
  },

  // --- BLOQUE 4: MECÁNICA (71-100) ---
  { 
    id: 71, 
    text: "Mecánica 3PO. Balón en esquina lado débil. ¿Responsable?", 
    options: ["Lead", "Centre", "Trail", "Cualquiera"], 
    correctAnswer: 0, 
    explanation: "Mecánica 3PO: El Lead debe rotar o extenderse para cubrir la esquina del lado fuerte si el balón llega allí, pero en lado débil es zona compartida/Lead." 
  },
  { 
    id: 72, 
    text: "Ubicación árbitros en tiempo muerto.", 
    options: ["Centro", "Cerca de mesa", "Bajo aros", "Donde quieran"], 
    correctAnswer: 1, 
    explanation: "Mecánica: Los árbitros se reúnen cerca de la mesa de oficiales para comunicarse." 
  },
  { 
    id: 73, 
    text: "Señal: Puño cerrado arriba.", 
    options: ["Violación", "Falta", "Tiempo muerto", "Salto"], 
    correctAnswer: 1, 
    explanation: "Señal oficial: Puño cerrado indica falta. Palma abierta indica violación." 
  },
  { 
    id: 74, 
    text: "Señal: Palma abierta arriba.", 
    options: ["Violación/Parar reloj", "Falta", "Puntos", "Cambio"], 
    correctAnswer: 0, 
    explanation: "Señal oficial: Palma abierta detiene el reloj por violación." 
  },
  { 
    id: 75, 
    text: "Señal: Rotación de puños.", 
    options: ["Pasos", "Dobles", "Falta", "Cambio"], 
    correctAnswer: 0, 
    explanation: "Señal oficial: Rotación de puños indica Pasos (Travelling)." 
  },
  { 
    id: 76, 
    text: "Señal: Movimiento de tijera con brazos.", 
    options: ["Anular canasta", "Técnica", "Antideportiva", "Falta"], 
    correctAnswer: 0, 
    explanation: "Señal oficial: Mover los brazos en tijera frente al pecho indica canasta anulada o juego cancelado." 
  },
  { 
    id: 77, 
    text: "Rotación en 3PO. ¿Quién inicia?", 
    options: ["Lead", "Trail", "Centre", "Mesa"], 
    correctAnswer: 0, 
    explanation: "Mecánica 3PO: La rotación siempre la inicia el árbitro de Cabeza (Lead) moviéndose al otro lado de la canasta." 
  },
  { 
    id: 78, 
    text: "Responsabilidad línea de fondo.", 
    options: ["Lead", "Trail", "Centre", "Nadie"], 
    correctAnswer: 0, 
    explanation: "Mecánica: El árbitro de Cabeza (Lead) es responsable de toda la línea de fondo." 
  },
  { 
    id: 79, 
    text: "Responsabilidad línea lateral (mesa) en pista delantera.", 
    options: ["Trail", "Lead", "Centre", "Comisario"], 
    correctAnswer: 0, 
    explanation: "Mecánica: El árbitro de Cola (Trail) es responsable de la línea lateral más cercana a su posición (mesa)." 
  },
  { 
    id: 80, 
    text: "Tiro de 3 puntos. Trail levanta brazo. ¿Qué hace Centre?", 
    options: ["Nada", "Levanta brazo también (Dual coverage)", "Mira los pies", "Corre"], 
    correctAnswer: 1, 
    explanation: "Mecánica: Si el Centre tiene visión, también debe marcar el intento (doble cobertura) para ayudar en la validación." 
  },
  { 
    id: 81, 
    text: "Switch en faltas. ¿Quién va a la mesa?", 
    options: ["El que pita", "El más cercano", "El Crew Chief", "Cualquiera"], 
    correctAnswer: 0, 
    explanation: "Mecánica: El árbitro que señala la falta debe ir a la mesa a reportarla (luego hay cambio de posición)." 
  },
  { 
    id: 82, 
    text: "Comunicación con entrenadores. Regla clave:", 
    options: ["Nunca hablar", "Escucha activa y respuestas cortas", "Gritar más fuerte", "Ignorar"], 
    correctAnswer: 1, 
    explanation: "Psicología: Mantener la calma, escuchar brevemente y responder con respeto y brevedad." 
  },
  { 
    id: 83, 
    text: "Lenguaje corporal al pitar.", 
    options: ["Dudoso", "Sharp (Nítido/Fuerte)", "Agresivo", "Pasivo"], 
    correctAnswer: 1, 
    explanation: "El árbitro debe mostrar seguridad (Sharp) en sus señales para vender la decisión." 
  },
  { 
    id: 84, 
    text: "Gestión del error. Técnica del...", 
    options: ["Flush (Tirar cadena)", "Repasar mentalmente", "Compensar", "Pedir perdón"], 
    correctAnswer: 0, 
    explanation: "Psicología: 'Flush it'. Olvida el error inmediatamente para concentrarte en la siguiente jugada. No compensar." 
  },
  { 
    id: 85, 
    text: "Pitar corriendo.", 
    options: ["Recomendado", "Prohibido (Stop and call)", "A veces", "Solo en transición"], 
    correctAnswer: 1, 
    explanation: "Mecánica: Siempre detenerse antes de señalizar (Stop, Breathe, Call)." 
  },
  { 
    id: 86, 
    text: "RSBQ significa:", 
    options: ["Run, Shoot, Ball, Quick", "Rhythm, Speed, Balance, Quickness", "Ref, Stop, Basket, Quit", "Ninguna"], 
    correctAnswer: 1, 
    explanation: "Criterio de ventaja/desventaja: Ritmo, Velocidad, Equilibrio, Rapidez." 
  },
  { 
    id: 87, 
    text: "Eye Contact. ¿Cuándo?", 
    options: ["Nunca", "En cada bola muerta", "Solo al final", "En el descanso"], 
    correctAnswer: 1, 
    explanation: "Mecánica: Los árbitros deben buscar contacto visual con sus compañeros en cada interrupción." 
  },
  { 
    id: 88, 
    text: "Llegada al pabellón. Mínimo:", 
    options: ["15 min", "30 min", "60-90 min", "Cuando empiece"], 
    correctAnswer: 2, 
    explanation: "Protocolo FIBA: Llegada recomendada 60-90 minutos antes para reunión pre-partido." 
  },
  { 
    id: 89, 
    text: "Pre-Game conference. ¿Importante?", 
    options: ["No", "Vital para unificar criterio", "Solo para novatos", "Opcional"], 
    correctAnswer: 1, 
    explanation: "Es fundamental para establecer la línea de arbitraje y revisar situaciones especiales." 
  },
  { 
    id: 90, 
    text: "Revisar equipamiento (redes, reloj) es tarea de:", 
    options: ["Árbitros", "Entrenadores", "Público", "Nadie"], 
    correctAnswer: 0, 
    explanation: "Art. 46: El Árbitro Principal debe inspeccionar y aprobar todo el equipamiento antes del partido." 
  },
  { 
    id: 91, 
    text: "¿Quién administra el salto inicial?", 
    options: ["Crew Chief", "Umpire 1", "Umpire 2", "Mesa"], 
    correctAnswer: 0, 
    explanation: "Art. 46: El Árbitro Principal (Crew Chief) lanza el balón en el salto inicial." 
  },
  { 
    id: 92, 
    text: "Posición en himnos/presentación.", 
    options: ["Sentados", "De pie frente a mesa", "Calentando", "En vestuario"], 
    correctAnswer: 1, 
    explanation: "Protocolo: Los árbitros se alinean frente a la mesa de oficiales." 
  },
  { 
    id: 93, 
    text: "Señalización de número. ¿Manos?", 
    options: ["Una mano", "Dos manos (decenas y unidades)", "Con los dedos", "Verbal"], 
    correctAnswer: 1, 
    explanation: "Mecánica FIBA: Se usan las dos manos. El dorso muestra las decenas y la palma las unidades." 
  },
  { 
    id: 94, 
    text: "Tiro libre. ¿Quién vigila al tirador?", 
    options: ["Lead", "Trail", "Centre", "Mesa"], 
    correctAnswer: 1, 
    explanation: "Mecánica: El Trail (o Centre en 3PO) vigila al tirador y sus pies." 
  },
  { 
    id: 95, 
    text: "Tiro libre. ¿Quién vigila el rebote lado opuesto?", 
    options: ["Lead", "Trail", "Centre", "Nadie"], 
    correctAnswer: 0, 
    explanation: "Mecánica: El Lead vigila a los jugadores en los espacios de rebote del lado opuesto." 
  },
  { 
    id: 96, 
    text: "Saque línea de fondo. ¿Quién administra?", 
    options: ["Lead", "Trail", "Centre", "Cualquiera"], 
    correctAnswer: 0, 
    explanation: "Mecánica: El Lead administra todos los saques de fondo en pista delantera (salvo excepciones)." 
  },
  { 
    id: 97, 
    text: "Violación de 8 segundos. ¿Quién cuenta?", 
    options: ["Trail", "Lead", "Centre", "Mesa"], 
    correctAnswer: 0, 
    explanation: "Mecánica: El Trail es responsable de la cuenta de 8 segundos en pista trasera." 
  },
  { 
    id: 98, 
    text: "Interferencia. ¿Señal?", 
    options: ["Tijera", "Movimiento de barrido sobre aro", "Puño", "Palma"], 
    correctAnswer: 1, 
    explanation: "Señal: Rotación de dedo/mano simulando el barrido sobre el cilindro." 
  },
  { 
    id: 99, 
    text: "Falta en ataque. Señal.", 
    options: ["Puño a la palma", "Empujar", "Agarrar", "Bloqueo"], 
    correctAnswer: 0, 
    explanation: "Señal: Golpear la palma abierta con el puño cerrado." 
  },
  { 
    id: 100, 
    text: "Uso del silbato.", 
    options: ["Suave", "Fuerte y decidido", "Continuo", "Cortito"], 
    correctAnswer: 1, 
    explanation: "Mecánica: El silbato debe sonar fuerte, corto y decidido para detener el juego con autoridad." 
  }
];