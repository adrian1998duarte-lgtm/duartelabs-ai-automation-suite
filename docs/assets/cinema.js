// Utility helpers: HTML escaping & non-blocking toast notifications
function escapeHtml(str){
  if(str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getTodayIsoDate(){
  var d = new Date();
  var y = d.getFullYear();
  var m = String(d.getMonth() + 1).padStart(2, '0');
  var day = String(d.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + day;
}

function isFutureRelease(item){
  if(!item) return false;
  var today = getTodayIsoDate();
  if(item.releaseDate && /^\d{4}-\d{2}-\d{2}$/.test(item.releaseDate)){
    return item.releaseDate > today;
  }
  var curYear = new Date().getFullYear();
  return !!(item.year && item.year > curYear);
}

var cinemaToastTimer = null;
function showCinemaToast(msg, type){
  var el = document.getElementById('cinemaToast');
  if(!el) return;
  el.textContent = msg;
  if(type === 'error'){
    el.style.borderColor = 'rgba(244,63,94,0.75)';
    el.style.background = 'rgba(30,10,20,0.96)';
  } else if(type === 'success'){
    el.style.borderColor = 'rgba(16,185,129,0.75)';
    el.style.background = 'rgba(6,30,24,0.96)';
  } else {
    el.style.borderColor = 'rgba(6,182,212,0.65)';
    el.style.background = 'rgba(15,23,42,0.96)';
  }
  el.style.opacity = '1';
  el.style.transform = 'translateY(0)';
  clearTimeout(cinemaToastTimer);
  cinemaToastTimer = setTimeout(function(){
    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
  }, 3400);
}

// ==========================================
// MASSIVE CURATED DATABASE (MOVIES & SERIES)
// ==========================================
var catalog = [
  // 1. DEADPOOL & WOLVERINE
  {
    id: "deadpool_wolverine",
    tmdbId: 533535,
    imdbId: "tt6263850",
    type: "movie",
    title: "Deadpool & Wolverine",
    year: 2024,
    platform: "Disney+ / Cine",
    rating: 7.7,
    quality: "4K UHD",
    lang: "Latino / Sub",
    genres: ["accion", "comedia", "ciencia-ficcion", "movie"],
    poster: "https://image.tmdb.org/t/p/w500/6aY3OzCIdxoBMYdiH5s17rWFFFA.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/by8z9Fe8y7p4jo2YlW2SZDnptyT.jpg",
    desc: "Un apático Wade Wilson se afana en la vida civil, pero cuando su mundo natal se enfrenta a una amenaza existencial, debe vestir el traje de nuevo junto a un reacio Wolverine.",
    ytTrailer: "73_1biulkYk"
  },
  // 2. DUNE 2
  {
    id: "dune_2",
    tmdbId: 693134,
    imdbId: "tt15239678",
    type: "movie",
    title: "Dune: Parte Dos",
    year: 2024,
    platform: "HBO Max",
    rating: 8.2,
    quality: "4K UHD",
    lang: "Latino / Sub",
    genres: ["ciencia-ficcion", "accion", "drama", "hbo", "movie"],
    poster: "https://image.tmdb.org/t/p/w500/6o5cJjA4srfvU52UKWaqPUuPPgl.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/eZ239CUp1d6OryZEBPnO2n87gMG.jpg",
    desc: "Paul Atreides se une a Chani y a los Fremen mientras busca venganza contra los conspiradores que destruyeron a su familia, enfrentándose a una elección entre el amor de su vida y el destino del universo.",
    ytTrailer: "Way9Dexny3w"
  },
  // 3. STRANGER THINGS
  {
    id: "stranger_things",
    tmdbId: 66732,
    imdbId: "tt4574334",
    type: "tv",
    title: "Stranger Things",
    year: 2024,
    platform: "Netflix Originals",
    rating: 8.6,
    quality: "4K UHD",
    lang: "Latino / Sub",
    genres: ["series", "netflix", "ciencia-ficcion", "terror", "tv"],
    seasons: 4,
    episodesPerSeason: [8, 9, 8, 9],
    poster: "https://image.tmdb.org/t/p/w500/AsPD90QEQsIAtSxfSjV3fN7XFpt.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/9P4IIMYY3HifqeruZq0ZZ9g7YUi.jpg",
    desc: "A raíz de la misteriosa desaparición de un niño, un pequeño pueblo descubre un misterio que involucra experimentos secretos, fuerzas sobrenaturales aterradoras y a una niña extraña.",
    ytTrailer: "b9EkMc79ZSU"
  },
  // 4. HOUSE OF THE DRAGON
  {
    id: "house_of_dragon",
    tmdbId: 94997,
    imdbId: "tt11198330",
    type: "tv",
    title: "La Casa del Dragón (House of the Dragon)",
    year: 2024,
    platform: "HBO Max",
    rating: 8.4,
    quality: "4K UHD",
    lang: "Latino / Sub",
    genres: ["series", "hbo", "accion", "drama", "tv"],
    seasons: 2,
    episodesPerSeason: [10, 8],
    poster: "https://image.tmdb.org/t/p/w500/szyVpg9K3LL5s8VFAGkXzlxgZUk.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/577eXC8wFQT0eUrJcgznSiFPRmk.jpg",
    desc: "La historia de la casa Targaryen ambientada 200 años antes de los eventos de Game of Thrones y la sangrienta guerra civil conocida como la Danza de los Dragones.",
    ytTrailer: "DotnJ7tTA34"
  },
  // 5. THE BOYS
  {
    id: "the_boys",
    tmdbId: 76479,
    imdbId: "tt1190634",
    type: "tv",
    title: "The Boys",
    year: 2024,
    platform: "Prime Video",
    rating: 8.5,
    quality: "4K UHD",
    lang: "Latino / Sub",
    genres: ["series", "accion", "ciencia-ficcion", "comedia", "tv"],
    seasons: 4,
    episodesPerSeason: [8, 8, 8, 8],
    poster: "https://image.tmdb.org/t/p/w500/lTb6v3ZRanWLWoOpofXrBHNo9s1.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/bq28ajZaoMyzEIm6REelqyqtEDZ.jpg",
    desc: "Un divertido e irreverente vistazo a lo que sucede cuando los superhéroes abusan de sus superpoderes en lugar de usarlos para el bien, y los vigilantes que intentan detenerlos.",
    ytTrailer: "EzFXDvDuFl8"
  },
  // 6. THE LAST OF US
  {
    id: "the_last_of_us",
    tmdbId: 100088,
    imdbId: "tt3581920",
    type: "tv",
    title: "The Last of Us",
    year: 2023,
    platform: "HBO Max",
    rating: 8.6,
    quality: "4K UHD",
    lang: "Latino / Sub",
    genres: ["series", "hbo", "drama", "terror", "tv"],
    seasons: 1,
    episodesPerSeason: [9],
    poster: "https://image.tmdb.org/t/p/w500/tNQWO6cNzQYCyvw36mUcAQQyf5F.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/lY2DhbA7Hy44fAKddr06UrXWWaQ.jpg",
    desc: "Veinte años después de que una plaga de hongos diezmara el planeta, Joel es contratado para sacar a Ellie, una niña de 14 años, de una zona de cuarentena opresiva.",
    ytTrailer: "uLtkt8BonwM"
  },
  // 7. MERLINA (WEDNESDAY)
  {
    id: "wednesday",
    tmdbId: 119051,
    imdbId: "tt13443470",
    type: "tv",
    title: "Merlina (Wednesday)",
    year: 2023,
    platform: "Netflix Originals",
    rating: 8.4,
    quality: "4K UHD",
    lang: "Latino / Sub",
    genres: ["series", "netflix", "comedia", "terror", "tv"],
    seasons: 1,
    episodesPerSeason: [8],
    poster: "https://image.tmdb.org/t/p/w500/5DlNYe4e8aVHoKH4XrUuREWMY8s.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg",
    desc: "Merlina Addams investiga una ola de asesinatos mientras hace nuevos amigos y enemigos en la Academia Nevermore.",
    ytTrailer: "Q73UhUTs6y0"
  },
  // 8. BREAKING BAD
  {
    id: "breaking_bad",
    tmdbId: 1396,
    imdbId: "tt0903747",
    type: "tv",
    title: "Breaking Bad",
    year: 2008,
    platform: "Netflix",
    rating: 8.9,
    quality: "4K UHD",
    lang: "Latino / Sub",
    genres: ["series", "clasicos", "drama", "netflix", "tv"],
    seasons: 5,
    episodesPerSeason: [7, 13, 13, 13, 16],
    poster: "https://image.tmdb.org/t/p/w500/anFx9aTOOYqgS3v7x3R84Kz67ly.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg",
    desc: "Un profesor de química de secundaria diagnosticado con cáncer de pulmón inoperable recurre a la fabricación y venta de metanfetamina con un exalumno.",
    ytTrailer: "HhesaQXLuRY"
  },
  // 9. RICK AND MORTY
  {
    id: "rick_and_morty",
    tmdbId: 60625,
    imdbId: "tt2861424",
    type: "tv",
    title: "Rick y Morty",
    year: 2024,
    platform: "HBO Max / Adult Swim",
    rating: 8.7,
    quality: "4K UHD",
    lang: "Latino / Sub",
    genres: ["series", "hbo", "animacion", "comedia", "ciencia-ficcion", "tv"],
    seasons: 7,
    episodesPerSeason: [11, 10, 10, 10, 10, 10, 10],
    poster: "https://image.tmdb.org/t/p/w500/arSWOHGl9uQvhDrWjgyl3aaypca.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/iFOkrSrJRwE27PwbyQeYLlMJXzw.jpg",
    desc: "Un científico sociópata genial arrastra a su tímido nieto a aventuras intergalácticas y a través de dimensiones alternativas descabelladas.",
    ytTrailer: "hl1U0bxTHbY"
  },
  // 10. EL JUEGO DEL CALAMAR
  {
    id: "squid_game",
    tmdbId: 93405,
    imdbId: "tt10919420",
    type: "tv",
    title: "El Juego del Calamar (Squid Game)",
    year: 2024,
    platform: "Netflix K-Dorama",
    rating: 7.8,
    quality: "4K UHD",
    lang: "Coreano / Sub Español",
    isKdorama: true,
    originalLanguage: "ko",
    genres: ["series", "netflix", "drama", "suspenso", "tv", "kdoramas"],
    seasons: 2,
    episodesPerSeason: [9, 6],
    poster: "https://image.tmdb.org/t/p/w500/xx3Zurg2mVep7UhXAjeYuetOvsB.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/2meX1nMdScFOoV4370rqHWKmXhY.jpg",
    desc: "Cientos de jugadores cortos de dinero aceptan una extraña invitación para competir en juegos infantiles. Adentro les espera un premio tentador... con riesgos mortales.",
    ytTrailer: "oqxAJKy0ii4"
  },
  // 11. INTERSTELLAR
  {
    id: "interstellar",
    tmdbId: 157336,
    imdbId: "tt0816692",
    type: "movie",
    title: "Interstellar",
    year: 2014,
    platform: "HBO Max",
    rating: 8.4,
    quality: "4K UHD",
    lang: "Latino / Sub",
    genres: ["clasicos", "ciencia-ficcion", "drama", "hbo", "movie"],
    poster: "https://image.tmdb.org/t/p/w500/oBvINgU5r10WHvG6VSopCOlWtJP.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/8sNiAPPYU14PUepFNeSNGUTiHW.jpg",
    desc: "Un equipo de exploradores viaja a través de un agujero de gusano en el espacio en un intento por asegurar la supervivencia de la humanidad.",
    ytTrailer: "zSWdZVtXT7E"
  },
  // 12. INCEPTION
  {
    id: "inception",
    tmdbId: 27205,
    imdbId: "tt1375666",
    type: "movie",
    title: "El Origen (Inception)",
    year: 2010,
    platform: "HBO Max",
    rating: 8.4,
    quality: "4K UHD",
    lang: "Latino / Sub",
    genres: ["clasicos", "ciencia-ficcion", "accion", "hbo", "movie"],
    poster: "https://image.tmdb.org/t/p/w500/xgPGDEKkBrXhPaNmwIlf8e2RCMk.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg",
    desc: "Un ladrón que roba secretos corporativos mediante el uso de la tecnología de compartir sueños se le da la tarea inversa de plantar una idea en la mente de un CEO.",
    ytTrailer: "YoHD9XEInc0"
  },
  // 13. EL CABALLERO DE LA NOCHE
  {
    id: "the_dark_knight",
    tmdbId: 155,
    imdbId: "tt0468569",
    type: "movie",
    title: "El Caballero de la Noche (The Dark Knight)",
    year: 2008,
    platform: "HBO Max",
    rating: 8.5,
    quality: "4K UHD",
    lang: "Latino / Sub",
    genres: ["clasicos", "accion", "hbo", "movie"],
    poster: "https://image.tmdb.org/t/p/w500/vLFCrzI3V4kbze877tP1H7TqppL.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/cfT29Im5VDvjE0RpyKOSdCKZal7.jpg",
    desc: "Cuando la amenaza conocida como el Joker siembra estragos y el caos en la gente de Gotham, Batman debe aceptar una de las mayores pruebas para luchar contra la injusticia.",
    ytTrailer: "EXeTwQWrcwY"
  },
  // 14. OPPENHEIMER
  {
    id: "oppenheimer",
    tmdbId: 872585,
    imdbId: "tt15398776",
    type: "movie",
    title: "Oppenheimer",
    year: 2023,
    platform: "Prime Video / Cine",
    rating: 8.1,
    quality: "4K UHD",
    lang: "Latino / Sub",
    genres: ["drama", "movie"],
    poster: "https://image.tmdb.org/t/p/w500/mJRUREPjTqqMEKwEiM2sdmIGngz.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/neeNHeXjMF5fXoCJRsOmkNGC7q.jpg",
    desc: "La historia del físico estadounidense J. Robert Oppenheimer, su papel en el Proyecto Manhattan y el desarrollo de la bomba atómica.",
    ytTrailer: "uYPbbksJxIg"
  },
  // 15. INTENSAMENTE 2
  {
    id: "inside_out_2",
    tmdbId: 1022789,
    imdbId: "tt22022452",
    type: "movie",
    title: "Intensamente 2 (Inside Out 2)",
    year: 2024,
    platform: "Disney+",
    rating: 7.6,
    quality: "4K UHD",
    lang: "Latino / Sub",
    genres: ["animacion", "comedia", "movie"],
    poster: "https://image.tmdb.org/t/p/w500/4HEJdpcmTGm3BWWic31G4aCnuC6.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/p5ozvmdgsmbWe0H8Xk7Rc8SCwAB.jpg",
    desc: "Riley entra en la adolescencia y el cuartel general sufre una repentina demolición para dar paso a nuevas emociones: Ansiedad, Envidia y Vergüenza.",
    ytTrailer: "LEjhY15eCx0"
  },
    // 16. SUPER MARIO BROS (2023)
  {
    id: "super_mario_bros_2023",
    tmdbId: 502356,
    imdbId: "tt6718170",
    type: "movie",
    title: "Super Mario Bros. La Película (2023)",
    year: 2023,
    platform: "Universal / Nintendo",
    rating: 7.7,
    quality: "4K UHD",
    lang: "Latino / Sub / Cast",
    genres: ["animacion", "aventura", "comedia", "movie"],
    poster: "https://image.tmdb.org/t/p/w500/zNKs1T0VZuJiVuhuL5GSCNkGdxf.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/9n2tJBplPbgR2ca05hS5CKXwP2c.jpg",
    desc: "Mientras reparan una tubería en Brooklyn, los plomeros Mario y su hermano Luigi son transportados a un mundo mágico. Al ser separados, Mario inicia una épica odisea para rescatar a Luigi con la ayuda de la Princesa Peach, Toad y Donkey Kong enfrentando al temible Bowser.",
    ytTrailer: "RjGf3iL9bB0"
  },
  // 17. GLADIADOR 2
  {
    id: "gladiator_2",
    tmdbId: 558449,
    imdbId: "tt9218128",
    type: "movie",
    title: "Gladiador II (Gladiator II)",
    year: 2024,
    platform: "Cine / Estreno",
    rating: 7.4,
    quality: "4K UHD",
    lang: "Latino / Sub",
    genres: ["accion", "drama", "movie"],
    poster: "https://image.tmdb.org/t/p/w500/fbcs5AxrdXwyj1b8bGGMgC9kXrM.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/tOqIwliWMovSIZ9DyvHcHI7p2im.jpg",
    desc: "Años después de presenciar la muerte del venerado héroe Máximo, Lucio debe ingresar al Coliseo después de que su hogar sea conquistado por emperadores tiranos.",
    ytTrailer: "4rgYUipGJNo"
  },
  // 17. ALIEN ROMULUS
  {
    id: "alien_romulus",
    tmdbId: 945961,
    imdbId: "tt18412256",
    type: "movie",
    title: "Alien: Romulus",
    year: 2024,
    platform: "Disney+ / Cine",
    rating: 7.2,
    quality: "4K UHD",
    lang: "Latino / Sub",
    genres: ["terror", "ciencia-ficcion", "movie"],
    poster: "https://image.tmdb.org/t/p/w500/8PYqGSd8MOm5ce8io4qNSAiSExW.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/iYqSQaWDttQIQzsxg9xHyg0bttG.jpg",
    desc: "Un grupo de jóvenes colonizadores espaciales se encuentra cara a cara con la forma de vida más aterradora del universo en una estación abandonada.",
    ytTrailer: "x0XDEhP4MQs"
  },
  // 18. ARCANE
  {
    id: "arcane",
    tmdbId: 94605,
    imdbId: "tt11126994",
    type: "tv",
    title: "Arcane (League of Legends)",
    year: 2024,
    platform: "Netflix Originals",
    rating: 8.7,
    quality: "4K UHD",
    lang: "Latino / Sub",
    genres: ["series", "netflix", "animacion", "accion", "ciencia-ficcion", "tv"],
    seasons: 2,
    episodesPerSeason: [9, 9],
    poster: "https://image.tmdb.org/t/p/w500/87C0wecB8bHb1PsrKBI4kJiEkgV.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/5cvnxEHT3e39DvT6ARw4GNCFrB0.jpg",
    desc: "En medio del conflicto entre las ciudades de Piltover y Zaun, dos hermanas luchan en bandos rivales de una guerra entre magias y tecnologías.",
    ytTrailer: "fXmAurh012s"
  },
  // 19. SPIDER-MAN ACROSS SPIDER-VERSE
  {
    id: "spider_man_spiderverse",
    tmdbId: 569094,
    imdbId: "tt9362722",
    type: "movie",
    title: "Spider-Man: A Través del Spider-Verso",
    year: 2023,
    platform: "HBO Max",
    rating: 8.4,
    quality: "4K UHD",
    lang: "Latino / Sub",
    genres: ["animacion", "accion", "ciencia-ficcion", "hbo", "movie"],
    poster: "https://image.tmdb.org/t/p/w500/rXhgHQmtjTIQOEDU8E2TbUFMjWM.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/kVd3a9YeLGkoeR50jGEXM6EqseS.jpg",
    desc: "Miles Morales es catapultado a través del Multiverso, donde se encuentra con un equipo de Spider-People encargados de proteger su existencia.",
    ytTrailer: "cqGjhVJWtEg"
  },
  // 20. TERRIFIER 3
  {
    id: "terrifier_3",
    tmdbId: 1034541,
    imdbId: "tt27911000",
    type: "movie",
    title: "Terrifier 3",
    year: 2024,
    platform: "Cine / Terror",
    rating: 6.9,
    quality: "4K UHD",
    lang: "Latino / Sub",
    genres: ["terror", "movie"],
    poster: "https://image.tmdb.org/t/p/w500/iaGfB2itLC8exBvfLUoadS0Q6tP.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/18TSJF1WLA4CkymvVUcKDBwUJ9F.jpg",
    desc: "Art the Clown desata el caos sobre los desprevenidos residentes del condado de Miles mientras duermen en Nochebuena.",
    ytTrailer: "bSbc0xOqZ0E"
  },
  // 21. AVATAR: THE WAY OF WATER
  {
    id: "avatar_2",
    tmdbId: 76600,
    imdbId: "tt1630029",
    type: "movie",
    title: "Avatar: El Camino del Agua",
    year: 2022,
    platform: "Disney+ / Cine",
    rating: 7.6,
    quality: "4K UHD",
    lang: "Latino / Sub / Cast",
    genres: ["ciencia-ficcion", "accion", "aventura", "movie"],
    poster: "https://image.tmdb.org/t/p/w500/oIVSTKNyKvjm4NmmJi4zjQqHJ02.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/8rpDcsfLJypbO6vREc0547VKqEv.jpg",
    desc: "Ambientada más de una década después de los acontecimientos de la primera película, Avatar: The Way of Water empieza a contar la historia de la familia Sully.",
    ytTrailer: "a8Gx8wiNbs8"
  },
  // 22. SHREK 2
  {
    id: "shrek_2",
    tmdbId: 809,
    imdbId: "tt0298148",
    type: "movie",
    title: "Shrek 2",
    year: 2004,
    platform: "DreamWorks / Clásico",
    rating: 7.4,
    quality: "Full HD",
    lang: "Latino / Sub / Cast",
    genres: ["animacion", "comedia", "clasicos", "movie"],
    poster: "https://image.tmdb.org/t/p/w500/knRt4E8KyfwEv0SVu9LsLvD28IQ.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/b33E34IywGC4NWYY3G1ck7uehNF.jpg",
    desc: "Shrek y Fiona regresan de su luna de miel para encontrarse con una invitación a visitar a los padres de Fiona, el Rey y la Reina del reino de Muy Muy Lejano.",
    ytTrailer: "xBgjfOtcqzw"
  },
  // 23. JOHN WICK 4
  {
    id: "john_wick_4",
    tmdbId: 603692,
    imdbId: "tt10366206",
    type: "movie",
    title: "John Wick 4 (Baba Yaga)",
    year: 2023,
    platform: "Lionsgate / Cine",
    rating: 7.7,
    quality: "4K UHD",
    lang: "Latino / Sub / Cast",
    genres: ["accion", "crimen", "thriller", "movie"],
    poster: "https://image.tmdb.org/t/p/w500/h8RDP1fh3kbsIwaOdjQQWrjLbVf.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/7I6VUdPj6tQECNHdviJkUHD2u89.jpg",
    desc: "Con el precio sobre su cabeza cada vez mayor, John Wick descubre un camino para derrotar a la Alta Mesa, enfrentándose a un nuevo enemigo formidable.",
    ytTrailer: "qEVUtrk8_B4"
  },
  // 24. MOANA 2
  {
    id: "moana_2",
    tmdbId: 1241982,
    imdbId: "tt13622970",
    type: "movie",
    title: "Moana 2 (Vaiana 2)",
    year: 2024,
    platform: "Disney+ / Cine",
    rating: 7.1,
    quality: "4K UHD",
    lang: "Latino / Sub / Cast",
    genres: ["animacion", "aventura", "familiar", "movie"],
    poster: "https://image.tmdb.org/t/p/w500/mLAGAFUrRw9pphjnbnhtG1hASSN.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/vYqt6kb4lcF8wwqsMMaULkP9OEn.jpg",
    desc: "Tras recibir una inesperada llamada de sus ancestros, Moana debe viajar a los lejanos mares de Oceanía hacia aguas peligrosas para romper una maldición.",
    ytTrailer: "hDZ7y8RP5HE"
  },
  // 25. PEAKY BLINDERS
  {
    id: "peaky_blinders",
    tmdbId: 60574,
    imdbId: "tt2442560",
    type: "tv",
    title: "Peaky Blinders",
    year: 2013,
    platform: "Netflix / BBC",
    rating: 8.5,
    quality: "4K UHD",
    lang: "Latino / Sub / Cast",
    genres: ["crimen", "drama", "netflix", "tv"],
    poster: "https://image.tmdb.org/t/p/w500/zUqNyXRfYkFAFXsqJJjKMZpjYus.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/dzq83RHwQcnP6WGJ6YkenIqeaa5.jpg",
    desc: "Una notoria banda en Birmingham, Inglaterra, en 1919, está liderada por el feroz Tommy Shelby, un jefe criminal empeñado en avanzar en el mundo sin importar el costo.",
    ytTrailer: "oVzVdvGIC7U",
    seasons: 6,
    episodesPerSeason: [6, 6, 6, 6, 6, 6]
  },
  // 26. COBRA KAI
  {
    id: "cobra_kai",
    tmdbId: 77169,
    imdbId: "tt7221388",
    type: "tv",
    title: "Cobra Kai",
    year: 2018,
    platform: "Netflix",
    rating: 8.2,
    quality: "4K UHD",
    lang: "Latino / Sub / Cast",
    genres: ["accion", "comedia", "drama", "netflix", "tv"],
    poster: "https://image.tmdb.org/t/p/w500/wbFSslyJrJV0nn3lv0KZb2bEfs1.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/5NrSIzfcBOFI9HRGV4nRYgMGhDU.jpg",
    desc: "Treinta y cuatro años después de los eventos del Torneo de Karate All Valley de 1984, la rivalidad entre Johnny Lawrence y Daniel LaRusso se reaviva.",
    ytTrailer: "sUR9PYwlNaA",
    seasons: 6,
    episodesPerSeason: [10, 10, 10, 10, 10, 15]
  },
  // 27. DARK
  {
    id: "dark_serie",
    tmdbId: 70523,
    imdbId: "tt5753856",
    type: "tv",
    title: "Dark",
    year: 2017,
    platform: "Netflix",
    rating: 8.4,
    quality: "4K UHD",
    lang: "Latino / Sub / Cast",
    genres: ["ciencia-ficcion", "misterio", "drama", "netflix", "tv"],
    poster: "https://image.tmdb.org/t/p/w500/gw8ZlIXEg6SIx3FgMEQqmBkPYKV.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/3jDXL4Xvj3AzDOF6UH1xeyHW8MH.jpg",
    desc: "La desaparición de dos niños en la ciudad alemana de Winden saca a la luz las relaciones rotas y las dobles vidas de cuatro familias mientras buscan conexiones temporales.",
    ytTrailer: "rrwycJ08PSA",
    seasons: 3,
    episodesPerSeason: [10, 8, 8]
  },
  // 28. VIKINGOS
  {
    id: "vikingos",
    tmdbId: 44217,
    imdbId: "tt2306299",
    type: "tv",
    title: "Vikingos (Vikings)",
    year: 2013,
    platform: "Netflix / History",
    rating: 8.1,
    quality: "4K UHD",
    lang: "Latino / Sub / Cast",
    genres: ["accion", "drama", "historia", "netflix", "tv"],
    poster: "https://image.tmdb.org/t/p/w500/m8iQ4ZObxGbSu0cs8xTOVTeZ9QX.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/13kblIK8DnxMurcRDkeyy2sGR7v.jpg",
    desc: "Las aventuras de Ragnar Lothbrok: el mayor héroe de su época mientras se eleva para convertirse en el rey de las tribus vikingas.",
    ytTrailer: "mAl60ykBm4A",
    seasons: 6,
    episodesPerSeason: [9, 10, 10, 20, 20, 20]
  },
  // 29. GLADIADOR (2000)
  {
    id: "gladiator_1",
    tmdbId: 98,
    imdbId: "tt0172495",
    type: "movie",
    title: "Gladiador (2000)",
    year: 2000,
    platform: "Clásico / Cine",
    rating: 8.2,
    quality: "4K UHD",
    lang: "Latino / Sub / Cast",
    genres: ["accion", "drama", "aventura", "clasicos", "movie"],
    poster: "https://image.tmdb.org/t/p/w500/p08mUnCktZ2opGihZTAn7OqzOoi.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/Ar7QuJ7sJEiC0oP3I8fKBKIQD9u.jpg",
    desc: "En el año 180, el general hispanorromano Máximo Décimo Meridio es traicionado tras la muerte del emperador Marco Aurelio y forzado a convertirse en gladiador.",
    ytTrailer: "owK1qxDselE"
  },
  // 30. SPIDER-MAN: NO WAY HOME
  {
    id: "spiderman_no_way_home",
    tmdbId: 634649,
    imdbId: "tt10872600",
    type: "movie",
    title: "Spider-Man: Sin Camino a Casa",
    year: 2021,
    platform: "HBO Max / Sony",
    rating: 8.0,
    quality: "4K UHD",
    lang: "Latino / Sub / Cast",
    genres: ["accion", "ciencia-ficcion", "aventura", "hbo", "movie"],
    poster: "https://image.tmdb.org/t/p/w500/9OGkKMnYgSc0TzSIErcOOiKllrK.jpg",
    backdrop: "https://image.tmdb.org/t/p/w1280/iQFcwSGbZXMkeyKrxbPnwnRo5fl.jpg",
    desc: "Por primera vez en la historia cinematográfica de Spider-Man, nuestro amigable héroe vecino está desenmascarado y ya no puede separar su vida normal de los altos riesgos de ser un superhéroe.",
    ytTrailer: "JfVOs4VSpmA"
  }

];

// Active State
var currentItem = catalog[0];
var activeServer = (function(){
  try {
    var saved = parseInt(localStorage.getItem('duartecinema_pref_server') || '1', 10);
    return (saved >= 1 && saved <= 4) ? saved : 1;
  } catch(e){ return 1; }
})();
var activeLang = 'latino'; // 'latino' | 'subtitulado' | 'castellano'
var currentSeason = 1;
var currentEpisode = 1;
var tvMetaRequestId = 0;
var seasonEpisodesCache = {};
var isEpisodeGuideOpen = false;
var currentSortBy = 'popularity.desc';
var currentMinRating = 0;
var activeActorFilter = null;
var autocompleteTimer = null;
var catalogRequestId = 0;
var modalRequestId = 0;

function safeFetchJson(url){
  return fetch(url).then(function(res){
    if(!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  });
}

function safeFetchJsonOrEmpty(url){
  return fetch(url)
    .then(function(res){ return res.ok ? res.json() : { results: [], total_pages: 0 }; })
    .catch(function(){ return { results: [], total_pages: 0 }; });
}

function setResultsStatus(mainText, suffixText){
  var countEl = document.getElementById('resultsCount');
  var suffixEl = document.getElementById('resultsCountSuffix');
  if(countEl) countEl.innerText = String(mainText);
  if(suffixEl){
    if(typeof suffixText === 'string'){
      suffixEl.innerText = suffixText;
    } else if(typeof mainText === 'number' || /^\d+$/.test(String(mainText).trim())){
      suffixEl.innerText = 'títulos en vitrina';
    } else {
      suffixEl.innerText = '';
    }
  }
}

function updateDetailFavButton(){
  var btn = document.getElementById('detailFavBtn');
  if(!btn || !currentItem) return;
  var fav = isFavorite(currentItem);
  btn.innerHTML = fav ? '❤️ En Mi Lista' : '🤍 + Mi Lista';
  btn.style.color = fav ? '#f43f5e' : '#fda4af';
}

function toggleCurrentDetailFavorite(){
  if(!currentItem) return;
  toggleFavorite(currentItem);
  updateDetailFavButton();
  renderMyListShowcase();
}

function openCurrentDetailTrailer(){
  if(!currentItem) return;
  openQuickInfo(currentItem);
}

var isTheaterOpen = false;
var titleIntelCache = {};
var lastSearchResults = null;
var autocompleteSeq = 0;

function getMediaKey(item){
  if(!item) return '';
  var t = item.type === 'tv' ? 'tv' : 'movie';
  if(item.tmdbId) return t + '_' + String(item.tmdbId);
  return t + '_' + String(item.id || '');
}

function isSameMediaItem(a, b){
  if(!a || !b) return false;
  if(a.tmdbId && b.tmdbId){
    var ta = a.type === 'tv' ? 'tv' : 'movie';
    var tb = b.type === 'tv' ? 'tv' : 'movie';
    return ta === tb && String(a.tmdbId) === String(b.tmdbId);
  }
  return Boolean(a.id && b.id && a.id === b.id);
}

function openTheaterPlayer(){
  isTheaterOpen = true;
  cinemaMiniDismissed = false;
  var region = document.getElementById('cinemaPlayerRegion');
  if(region) region.style.display = 'block';
}

function closeTheaterPlayer(){
  tvMetaRequestId++;
  isTheaterOpen = false;
  cinemaAnchorOut = false;
  cinemaMiniDismissed = true;
  clearTimeout(window.overlayTimer);
  clearTimeout(window.overlayHideTimer);
  var overlay = document.getElementById('playerBufferingOverlay');
  if(overlay){
    overlay.style.opacity = '0';
    overlay.style.display = 'none';
  }
  var iframe = document.getElementById('cinemaIframe');
  if(iframe) iframe.src = 'about:blank';
  var wrap = document.getElementById('videoWrap');
  var anchor = document.getElementById('cinemaVideoAnchor');
  if(wrap) wrap.classList.remove('is-mini-floating', 'has-top-lang-overlay', 'is-pseudo-fullscreen');
  if(anchor) anchor.classList.remove('has-floating');
  if(document.body.classList.contains('in-fullscreen-mode')){
    document.body.classList.remove('in-fullscreen-mode');
    var exitFsBtn = document.getElementById('exitFsFloatingBtn');
    if(exitFsBtn) exitFsBtn.style.display = 'none';
    var fsBtn = document.getElementById('fullscreenToggleBtn');
    if(fsBtn){
      fsBtn.innerHTML = '⛶ Pantalla Completa (F)';
      fsBtn.style.color = '';
    }
  }
  cinemaLightsOn = true;
  if(document.body.classList.contains('cinema-lights-dimmed')){
    document.body.classList.remove('cinema-lights-dimmed');
  }
  var lBtn = document.getElementById('cinemaLightsBtn');
  if(lBtn) lBtn.innerHTML = '💡 Modo Cine: OFF';
  var region = document.getElementById('cinemaPlayerRegion');
  if(region) region.style.display = 'none';
  try {
    if(window.location.search && window.history && window.history.replaceState){
      window.history.replaceState(null, '', window.location.pathname);
    }
  } catch(e){}
  window.scrollTo({ top: 0, behavior: 'smooth' });
  showCinemaToast('🏠 Reproductor cerrado · De vuelta en tu Inicio.', 'info');
}

// Media Selection & Player Loader
function selectMedia(item, opts){
  if(!item) return;
  opts = opts || {};
  var myMetaReq = ++tvMetaRequestId;
  currentItem = item;
  currentSeason = opts.season || 1;
  currentEpisode = opts.episode || 1;

  openTheaterPlayer();
  hideSearchDropdown();
  closeEcoDropdown();
  closeMobileDrawer();

  if(opts.recordHistory !== false){
    saveToHistory(item, currentSeason, currentEpisode);
    if(item.type === 'tv' && item.tmdbId){
      markEpisodeWatched(item.tmdbId, currentSeason, currentEpisode, true);
    }
  }

  // Update Topbar
  var titleEl = document.getElementById('currentMovieTitle');
  var yearEl = document.getElementById('currentMovieYear');
  var badgeEl = document.getElementById('currentMovieBadge');
  var stage = document.getElementById('theaterStage');

  if(titleEl) titleEl.innerText = item.title;
  if(yearEl) yearEl.innerText = '(' + (item.year || '') + ')';
  if(badgeEl){
    badgeEl.innerText = item.type === 'tv' ? 'SERIE HD' : 'PELÍCULA 4K';
    badgeEl.style.color = item.type === 'tv' ? '#c084fc' : '#f43f5e';
  }

  // Update Details Panel
  var dPoster = document.getElementById('detailPoster');
  var dTitle = document.getElementById('detailTitle');
  var dRating = document.getElementById('detailRating');
  var dQuality = document.getElementById('detailQuality');
  var dPlatform = document.getElementById('detailPlatform');
  var dDesc = document.getElementById('detailDesc');
  var dGenres = document.getElementById('detailGenres');

  if(dPoster) dPoster.src = item.poster || 'assets/brand_avatar.jpg';
  if(dTitle) dTitle.innerText = item.title;
  if(dRating) dRating.innerText = '⭐ ' + item.rating;
  if(dQuality) dQuality.innerText = item.quality || '4K UHD';
  if(dPlatform) dPlatform.innerText = item.platform || 'Streaming Mundial';
  if(dDesc) dDesc.innerText = item.desc || 'Sinopsis oficial en español disponible al reproducir.';
  if(dGenres){
    var gList = (Array.isArray(item.genres) ? item.genres : []).filter(Boolean);
    dGenres.innerHTML = gList.map(function(g){
      return '<span class="nav-btn" style="padding:2px 8px;font-size:11px;">#' + escapeHtml(g) + '</span>';
    }).join('');
  }
  updateDetailFavButton();
  updateDetailWatchedButton();
  updateCinemaMiniTitle();

  if(opts.lang && (opts.lang === 'latino' || opts.lang === 'subtitulado' || opts.lang === 'castellano')){
    activeLang = opts.lang;
    syncLanguageButtonHighlight();
  }

  if(opts.server && opts.server >= 1 && opts.server <= 4){
    activeServer = opts.server;
    syncServerButtonHighlight();
  }

  // Handle TV Series Episodes Bar & Visual Episode Guide
  var epBar = document.getElementById('seriesEpisodesBar');
  var epGuidePanel = document.getElementById('episodeGuidePanel');
  var sSelect = document.getElementById('seasonSelect');

  if(item.type === 'tv'){
    var totalSeasons = item.seasons || 1;
    if(epBar) epBar.classList.add('active');
    if(sSelect){
      sSelect.innerHTML = '';
      for(var s = 1; s <= totalSeasons; s++){
        var opt = document.createElement('option');
        opt.value = s;
        opt.innerText = 'Temporada ' + s;
        sSelect.appendChild(opt);
      }
      sSelect.value = Math.min(currentSeason, totalSeasons);
    }
    renderEpisodePills(currentSeason);
    updateEpisodeNavButtons();
    if(item.tmdbId){
      fetchSeasonEpisodes(item.tmdbId, currentSeason, myMetaReq);
    }
  } else {
    if(epBar) epBar.classList.remove('active');
    if(epGuidePanel) epGuidePanel.style.display = 'none';
    isEpisodeGuideOpen = false;
  }

  if(opts.recordHistory !== false){
    updateUrlDeepLink(item, currentSeason, currentEpisode);
  }

  // Clear stale cast & saga immediately before async metadata resolves
  var castSecInit = document.getElementById('detailCastSection');
  if(castSecInit) castSecInit.style.display = 'none';
  var colSecInit = document.getElementById('collectionShelfSection');
  if(colSecInit) colSecInit.style.display = 'none';

  // Load Cast Strip, Saga Collection (for movies) & Similar Recommendations
  if(item.tmdbId){
    fetchAndRenderCast(item, myMetaReq);
    fetchAndRenderCollection(item, myMetaReq);
    fetchAndRenderSimilar(item, myMetaReq);
  } else {
    var simSec = document.getElementById('similarShelfSection');
    if(simSec) simSec.style.display = 'none';
  }

  // Dynamic unreleased check (compares against actual current date)
  var warnBanner = document.getElementById('unreleasedWarningBanner');
  var warnText = document.getElementById('unreleasedWarningText');
  var warnBtn = document.getElementById('unreleasedSwitchBtn');
  var isFuture = isFutureRelease(item);
  var isMarioGalaxy = item.title && item.title.toLowerCase().indexOf('mario galaxy') !== -1 && isFuture;

  if(warnBanner){
    if(isMarioGalaxy){
      warnBanner.style.display = 'flex';
      if(warnText) warnText.innerHTML = '⚠️ <strong>"' + escapeHtml(item.title) + '"</strong> aún no se estrena oficialmente en cines. Los servidores externos pueden mostrar trailers o copias no verificadas.';
      if(warnBtn) {
        warnBtn.style.display = 'inline-flex';
        warnBtn.innerHTML = '🍄 Ver "Super Mario Bros (2023)" Película Oficial 4K';
        warnBtn.onclick = function(){ switchToOfficialMario(); };
      }
    } else if(isFuture){
      warnBanner.style.display = 'flex';
      if(warnText) warnText.innerHTML = '⚠️ <strong>"' + escapeHtml(item.title) + '"</strong> aún no se estrena (fecha oficial: <strong>' + escapeHtml(item.releaseDate || item.year) + '</strong>). Todavía no existe en servidores externos.';
      if(warnBtn) {
        warnBtn.style.display = 'inline-flex';
        warnBtn.innerHTML = '🎬 Ver Tráiler Oficial';
        warnBtn.onclick = function(){ openCurrentDetailTrailer(); };
      }
    } else {
      warnBanner.style.display = 'none';
    }
  }

  // Bulletproof Detection for K-Doramas & Asian content
  var isKdrama = item.isKdorama || 
                 item.originalLanguage === 'ko' || 
                 (Array.isArray(item.originCountry) && item.originCountry.indexOf('KR') !== -1) ||
                 (Array.isArray(item.genres) && (item.genres.indexOf('kdoramas') !== -1 || item.genres.indexOf('kdorama') !== -1)) ||
                 (item.title && (item.title.toLowerCase().indexOf('calamar') !== -1 || item.title.toLowerCase().indexOf('squid game') !== -1 || item.title.toLowerCase().indexOf('belleza verdadera') !== -1 || item.title.toLowerCase().indexOf('true beauty') !== -1 || item.title.toLowerCase().indexOf('moving') !== -1 || item.title.toLowerCase().indexOf('doctor rom') !== -1 || item.title.toLowerCase().indexOf('all of us are dead') !== -1 || item.title.toLowerCase().indexOf('alquimia de almas') !== -1));

  if(isKdrama){
    item.isKdorama = true;
  }

  updateServerButtonLabels();
  saveLastActiveSession(item, currentSeason, currentEpisode);

  // If it's a TV series from TMDB, fetch accurate season & episode structure without overwriting user's chosen season/episode
  if(item.type === 'tv' && item.tmdbId){
    var tvUrl = 'https://api.themoviedb.org/3/tv/' + item.tmdbId + '?api_key=' + TMDB_KEY + '&language=es-MX';
    fetch(tvUrl)
      .then(function(res){ return res.json(); })
      .then(function(tvData){
        if(myMetaReq !== tvMetaRequestId) return;
        if(tvData && tvData.number_of_seasons){
          item.seasons = tvData.number_of_seasons;
          if(Array.isArray(tvData.seasons)){
            item.episodesPerSeason = tvData.seasons.filter(function(s){ return s.season_number > 0; }).map(function(s){ return s.episode_count || 10; });
          }
          var seasonClamped = false;
          if(currentSeason > item.seasons){
            currentSeason = 1;
            currentEpisode = 1;
            seasonClamped = true;
          }
          var sSelect = document.getElementById('seasonSelect');
          if(sSelect){
            sSelect.innerHTML = '';
            for(var s = 1; s <= item.seasons; s++){
              var opt = document.createElement('option');
              opt.value = s;
              opt.innerText = 'Temporada ' + s;
              sSelect.appendChild(opt);
            }
            sSelect.value = currentSeason;
          }
          renderEpisodePills(currentSeason);
          updateEpisodeNavButtons();
          fetchSeasonEpisodes(item.tmdbId, currentSeason, myMetaReq);
          if(seasonClamped){
            updateCinemaMiniTitle();
            saveToHistory(item, currentSeason, currentEpisode);
            updateUrlDeepLink(item, currentSeason, currentEpisode);
            loadVideoSource();
          }
        }
      })
      .catch(function(e){ console.warn('Could not fetch TV structure:', e); });
  }

  // Smart Auto-Router: resolve TMDB intel (IMDb ID, LATAM providers, release age) and pick the #1 Latino or Sub ES server
  resolveAndLoadBestServer(item, myMetaReq, opts.server || null);

  // Scroll smoothly to top of theater so sticky navbar never overlaps .theater-topbar
  if(opts.scroll !== false){
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// Render Episode Buttons (enriched with TMDB episode titles when cached)
function renderEpisodePills(seasonNum){
  var epList = document.getElementById('episodesList');
  if(!epList || !currentItem || currentItem.type !== 'tv') return;
  var prevScrollLeft = epList.scrollLeft;
  epList.innerHTML = '';

  var cacheKey = currentItem.tmdbId + '_' + seasonNum;
  var epMetaList = seasonEpisodesCache[cacheKey] || null;
  var totalEps = 10;
  if(epMetaList && epMetaList.length > 0){
    totalEps = epMetaList.length;
  } else if(Array.isArray(currentItem.episodesPerSeason)){
    totalEps = currentItem.episodesPerSeason[seasonNum - 1] || 10;
  }

  for(var e = 1; e <= totalEps; e++){
    var meta = epMetaList ? epMetaList[e - 1] : null;
    var watchedEp = isEpisodeWatched(currentItem.tmdbId, seasonNum, e);
    var btn = document.createElement('button');
    btn.className = 'episode-pill' + (e === currentEpisode ? ' active' : '') + (watchedEp ? ' is-watched' : '');
    var baseLabel = meta && meta.name ? ('Cap. ' + e + ' · ' + (meta.name.length > 18 ? meta.name.slice(0, 18) + '…' : meta.name)) : ('Capítulo ' + e);
    btn.innerText = (watchedEp ? '✓ ' : '') + baseLabel;
    if(meta){
      btn.title = 'T' + seasonNum + ' E' + e + ': ' + (meta.name || '') + (meta.runtime ? ' (' + meta.runtime + ' min)' : '');
    }
    btn.setAttribute('data-ep', e);
    btn.onclick = (function(epNum){
      return function(){
        selectEpisode(epNum);
      };
    })(e);
    epList.appendChild(btn);
  }
  epList.scrollLeft = prevScrollLeft;
  var activeEpBtn = epList.querySelector('.episode-pill.active');
  if(activeEpBtn && typeof activeEpBtn.scrollIntoView === 'function'){
    try { activeEpBtn.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' }); } catch(e){}
  }
  updateEpisodeNavButtons();
  updateSeasonProgressUI(seasonNum);
  if(isEpisodeGuideOpen){
    renderEpisodeGuideGrid(seasonNum);
  }
}

function selectEpisode(epNum){
  if(!currentItem || currentItem.type !== 'tv') return;
  currentEpisode = epNum;
  var epList = document.getElementById('episodesList');
  if(epList){
    epList.querySelectorAll('.episode-pill').forEach(function(b){
      b.classList.toggle('active', parseInt(b.getAttribute('data-ep'), 10) === epNum);
    });
  }
  var guideGrid = document.getElementById('episodeGuideGrid');
  if(guideGrid){
    guideGrid.querySelectorAll('.episode-card').forEach(function(c){
      c.classList.toggle('active', parseInt(c.getAttribute('data-ep'), 10) === epNum);
    });
  }
  if(currentItem && currentItem.tmdbId){
    markEpisodeWatched(currentItem.tmdbId, currentSeason, currentEpisode, true);
  }
  renderEpisodePills(currentSeason);
  updateCinemaMiniTitle();
  saveToHistory(currentItem, currentSeason, currentEpisode);
  updateUrlDeepLink(currentItem, currentSeason, currentEpisode);
  loadVideoSource();
}

function getSeasonEpisodeCount(seasonNum){
  if(!currentItem || currentItem.type !== 'tv') return 1;
  var cached = seasonEpisodesCache[currentItem.tmdbId + '_' + seasonNum];
  if(cached && cached.length > 0) return cached.length;
  if(Array.isArray(currentItem.episodesPerSeason) && currentItem.episodesPerSeason[seasonNum - 1]){
    return currentItem.episodesPerSeason[seasonNum - 1];
  }
  return 10;
}

function updateEpisodeNavButtons(){
  var prevBtn = document.getElementById('btnPrevEpisode');
  var nextBtn = document.getElementById('btnNextEpisode');
  if(!currentItem || currentItem.type !== 'tv') return;
  var totalSeasons = currentItem.seasons || 1;
  var totalEps = getSeasonEpisodeCount(currentSeason);
  if(prevBtn) prevBtn.disabled = (currentSeason <= 1 && currentEpisode <= 1);
  if(nextBtn) nextBtn.disabled = (currentSeason >= totalSeasons && currentEpisode >= totalEps);
}

function prevEpisode(){
  if(!currentItem || currentItem.type !== 'tv') return;
  if(currentEpisode > 1){
    selectEpisode(currentEpisode - 1);
  } else if(currentSeason > 1){
    currentSeason--;
    var sSelect = document.getElementById('seasonSelect');
    if(sSelect) sSelect.value = currentSeason;
    currentEpisode = getSeasonEpisodeCount(currentSeason);
    if(currentItem.tmdbId) markEpisodeWatched(currentItem.tmdbId, currentSeason, currentEpisode, true);
    renderEpisodePills(currentSeason);
    if(currentItem.tmdbId) fetchSeasonEpisodes(currentItem.tmdbId, currentSeason, tvMetaRequestId);
    updateCinemaMiniTitle();
    saveToHistory(currentItem, currentSeason, currentEpisode);
    updateUrlDeepLink(currentItem, currentSeason, currentEpisode);
    loadVideoSource();
    showCinemaToast('⏮️ Temporada ' + currentSeason + ' · Capítulo ' + currentEpisode, 'info');
  }
}

function nextEpisode(){
  if(!currentItem || currentItem.type !== 'tv') return;
  var totalSeasons = currentItem.seasons || 1;
  var totalEps = getSeasonEpisodeCount(currentSeason);
  if(currentEpisode < totalEps){
    selectEpisode(currentEpisode + 1);
    showCinemaToast('⏭️ Reproduciendo T' + currentSeason + ': Capítulo ' + currentEpisode, 'info');
  } else if(currentSeason < totalSeasons){
    currentSeason++;
    currentEpisode = 1;
    var sSelect = document.getElementById('seasonSelect');
    if(sSelect) sSelect.value = currentSeason;
    if(currentItem.tmdbId) markEpisodeWatched(currentItem.tmdbId, currentSeason, currentEpisode, true);
    renderEpisodePills(currentSeason);
    if(currentItem.tmdbId) fetchSeasonEpisodes(currentItem.tmdbId, currentSeason, tvMetaRequestId);
    updateCinemaMiniTitle();
    saveToHistory(currentItem, currentSeason, currentEpisode);
    updateUrlDeepLink(currentItem, currentSeason, currentEpisode);
    loadVideoSource();
    showCinemaToast('🎉 Avanzando a Temporada ' + currentSeason + ' · Capítulo 1', 'success');
  } else {
    showCinemaToast('🏁 Ya estás en el último capítulo disponible.', 'info');
  }
}

function toggleEpisodeGuide(forceState){
  var panel = document.getElementById('episodeGuidePanel');
  var btn = document.getElementById('btnToggleEpGuide');
  if(!panel || !currentItem || currentItem.type !== 'tv') return;
  isEpisodeGuideOpen = (typeof forceState === 'boolean') ? forceState : !isEpisodeGuideOpen;
  panel.style.display = isEpisodeGuideOpen ? 'block' : 'none';
  if(btn) btn.innerHTML = isEpisodeGuideOpen ? '📋 Ocultar Guía' : '📋 Guía';
  if(isEpisodeGuideOpen){
    renderEpisodeGuideGrid(currentSeason);
    if(currentItem.tmdbId && !seasonEpisodesCache[currentItem.tmdbId + '_' + currentSeason]){
      fetchSeasonEpisodes(currentItem.tmdbId, currentSeason, tvMetaRequestId);
    }
  }
}

function fetchSeasonEpisodes(tmdbId, seasonNum, reqId){
  if(!tmdbId) return;
  var key = tmdbId + '_' + seasonNum;
  if(seasonEpisodesCache[key]){
    if(reqId === tvMetaRequestId){
      renderEpisodePills(seasonNum);
    }
    return;
  }
  var url = 'https://api.themoviedb.org/3/tv/' + tmdbId + '/season/' + seasonNum + '?api_key=' + TMDB_KEY + '&language=es-MX';
  fetch(url)
    .then(function(r){ return r.json(); })
    .then(function(data){
      if(data && Array.isArray(data.episodes) && data.episodes.length > 0){
        seasonEpisodesCache[key] = data.episodes;
        if(reqId === tvMetaRequestId && currentItem && currentItem.tmdbId === tmdbId && currentSeason === seasonNum){
          renderEpisodePills(seasonNum);
        }
      }
    })
    .catch(function(){});
}

function renderEpisodeGuideGrid(seasonNum){
  var grid = document.getElementById('episodeGuideGrid');
  var titleEl = document.getElementById('episodeGuideTitle');
  if(!grid || !currentItem) return;
  if(titleEl) titleEl.textContent = '📋 ' + currentItem.title + ' · Temporada ' + seasonNum;

  var key = currentItem.tmdbId + '_' + seasonNum;
  var eps = seasonEpisodesCache[key];
  if(!eps || eps.length === 0){
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:24px;color:#94a3b8;font-size:13px;">⏳ Cargando títulos y miniaturas de la temporada desde TMDB...</div>';
    return;
  }

  grid.innerHTML = '';
  var frag = document.createDocumentFragment();
  eps.forEach(function(ep){
    var num = ep.episode_number || 1;
    var still = ep.still_path ? ('https://image.tmdb.org/t/p/w300' + ep.still_path) : (currentItem.backdrop || currentItem.poster || 'assets/brand_avatar.jpg');
    var runtimeText = ep.runtime ? (ep.runtime + ' min') : '';
    var voteText = ep.vote_average ? ('⭐ ' + ep.vote_average.toFixed(1)) : '';
    var card = document.createElement('div');
    card.className = 'episode-card' + (num === currentEpisode ? ' active' : '');
    card.setAttribute('data-ep', num);
    card.setAttribute('tabindex', '0');
    card.onclick = function(){
      selectEpisode(num);
      var stage = document.getElementById('videoWrap');
      if(stage) stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    card.onkeydown = function(ev){
      if(ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); card.click(); }
    };
    var isEpWatched = isEpisodeWatched(currentItem.tmdbId, seasonNum, num);
    card.innerHTML =
      '<div class="episode-still-wrap">' +
        '<img class="episode-still-img" src="' + escapeHtml(still) + '" alt="Ep ' + num + '" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=\'assets/brand_avatar.jpg\';">' +
        '<span class="episode-still-badge">E' + num + (voteText ? ' · ' + voteText : '') + '</span>' +
        '<button type="button" class="episode-watched-toggle' + (isEpWatched ? ' is-watched' : '') + '" title="Marcar o desmarcar capítulo como visto">' + (isEpWatched ? '✓ Visto' : '○ Visto') + '</button>' +
        (runtimeText ? '<span class="episode-runtime-badge">⏱ ' + escapeHtml(runtimeText) + '</span>' : '') +
      '</div>' +
      '<div class="episode-card-body">' +
        '<div class="episode-card-title">' + num + '. ' + escapeHtml(ep.name || ('Capítulo ' + num)) + '</div>' +
        '<div class="episode-card-desc">' + escapeHtml(ep.overview || 'Sinopsis disponible en español al reproducir.') + '</div>' +
      '</div>';
    var wBtn = card.querySelector('.episode-watched-toggle');
    if(wBtn){
      wBtn.addEventListener('click', function(ev){
        ev.stopPropagation();
        ev.preventDefault();
        toggleEpisodeWatchedManual(currentItem.tmdbId, seasonNum, num);
      });
    }
    frag.appendChild(card);
  });
  grid.appendChild(frag);
}

function onSeasonChange(val){
  currentSeason = parseInt(val, 10) || 1;
  currentEpisode = 1;
  if(currentItem && currentItem.tmdbId){
    markEpisodeWatched(currentItem.tmdbId, currentSeason, currentEpisode, true);
    fetchSeasonEpisodes(currentItem.tmdbId, currentSeason, tvMetaRequestId);
  }
  renderEpisodePills(currentSeason);
  updateCinemaMiniTitle();
  saveToHistory(currentItem, currentSeason, currentEpisode);
  updateUrlDeepLink(currentItem, currentSeason, currentEpisode);
  loadVideoSource();
}

function syncLanguageButtonHighlight(){
  document.querySelectorAll('.lang-btn').forEach(function(b){ b.classList.remove('active'); });
  var targetId = activeLang === 'subtitulado' ? 'btnLangSub' : (activeLang === 'castellano' ? 'btnLangCastellano' : 'btnLangLatino');
  var btn = document.getElementById(targetId);
  if(btn) btn.classList.add('active');
}

function switchLanguage(lang, btn){
  activeLang = lang;
  document.querySelectorAll('.lang-btn').forEach(function(b){ b.classList.remove('active'); });
  if(btn) btn.classList.add('active');
  else syncLanguageButtonHighlight();
  updateServerButtonLabels();
  if(currentItem){
    // Re-route automatically to the best server for the chosen language
    var reqSnap = tvMetaRequestId;
    resolveAndLoadBestServer(currentItem, reqSnap, null);
    saveLastActiveSession(currentItem, currentSeason, currentEpisode);
  }
  var langLabel = lang === 'latino' ? 'Español Latino' : lang === 'castellano' ? 'Español Castellano' : 'Inglés Subtitulado ES';
  showCinemaToast('🎧 Preferencia: ' + langLabel + ' · Seleccionando el mejor servidor automáticamente.', 'info');
}

function padEp2(n){
  var num = parseInt(n, 10) || 1;
  return num < 10 ? ('0' + num) : String(num);
}

function updateServerButtonLabels(){
  var b1 = document.getElementById('btnServer1');
  var b2 = document.getElementById('btnServer2');
  var b3 = document.getElementById('btnServer3');
  var b4 = document.getElementById('btnServer4');

  var isKdrama = currentItem && (currentItem.isKdorama || currentItem.originalLanguage === 'ko' || (currentItem.genres && currentItem.genres.indexOf('kdoramas') !== -1) || (currentItem.originCountry && currentItem.originCountry.indexOf('KR') !== -1));

  if(activeLang === 'subtitulado'){
    if(b1) b1.innerHTML = isKdrama ? '⚡ Servidor 1 (VidSrc ME · Coreano Sub ES)' : '⚡ Servidor 1 (VidLink Pro 4K · Sub ES)';
    if(b2) b2.innerHTML = isKdrama ? '🚀 Servidor 2 (VidLink Pro 4K · Sub ES)' : '🚀 Servidor 2 (VidSrc ME · Sub ES)';
    if(b3) b3.innerHTML = '🛡️ Servidor 3 (VidFast Pro 4K · Sub ES)';
    if(b4) b4.innerHTML = isKdrama ? '🌐 Servidor 4 (Smashy Multi-Host)' : '🌐 Servidor 4 (VidSrc SU · Global Sub)';
  } else if(activeLang === 'castellano'){
    if(b1) b1.innerHTML = '🇪🇸 Servidor 1 (PlayLatin · Español)';
    if(b2) b2.innerHTML = '🔥 Servidor 2 (Embed69 · Español)';
    if(b3) b3.innerHTML = '⚡ Servidor 3 (VidLink Pro 4K)';
    if(b4) b4.innerHTML = '🚀 Servidor 4 (VidSrc ME HD)';
  } else {
    // Unified Español Latino mode: Latino-first + 4K/HD English Sub ES automatic fallback
    var isTvItem = currentItem && currentItem.type === 'tv';
    if(b1) b1.innerHTML = isKdrama
      ? '🇲🇽 Servidor 1 (PlayLatin · Dorama)'
      : (isTvItem ? '🇲🇽 Servidor 1 (PlayLatin · Respaldo Series)' : '🇲🇽 Servidor 1 (PlayLatin · Español Latino)');
    if(b2) b2.innerHTML = isKdrama
      ? '⭐ Servidor 2 (Embed69 · Doblaje Latino)'
      : (isTvItem ? '⭐ Servidor 2 (Embed69 · Mejor Series Latino)' : '🔥 Servidor 2 (Embed69 · Español Latino)');
    if(b3) b3.innerHTML = '⚡ Servidor 3 (VidLink Pro 4K · Sub ES)';
    if(b4) b4.innerHTML = isKdrama ? '🚀 Servidor 4 (VidSrc ME · Coreano Sub ES)' : '🚀 Servidor 4 (VidSrc ME · HD Sub ES)';
  }
}

function setAutoServerReason(msg){
  var el = document.getElementById('autoServerReasonText');
  if(el && msg) el.textContent = msg;
}

function getTitlePreferredServer(item){
  if(!item || !item.tmdbId) return null;
  try {
    var map = JSON.parse(localStorage.getItem('duartecinema_title_servers') || '{}');
    if(!map || typeof map !== 'object' || Array.isArray(map)) return null;
    var key = (item.type === 'tv' ? 'tv_' : 'movie_') + item.tmdbId + '_' + activeLang;
    var val = parseInt(map[key], 10);
    return (val >= 1 && val <= 4) ? val : null;
  } catch(e){ return null; }
}

function saveTitlePreferredServer(item, serverNum){
  if(!item || !item.tmdbId || !(serverNum >= 1 && serverNum <= 4)) return;
  try {
    var map = JSON.parse(localStorage.getItem('duartecinema_title_servers') || '{}');
    if(!map || typeof map !== 'object' || Array.isArray(map)) map = {};
    var key = (item.type === 'tv' ? 'tv_' : 'movie_') + item.tmdbId + '_' + activeLang;
    map[key] = serverNum;
    var keys = Object.keys(map);
    if(keys.length > 150) delete map[keys[0]];
    localStorage.setItem('duartecinema_title_servers', JSON.stringify(map));
  } catch(e){}
}

// Empirically verified winning Español Latino server map for featured catalog titles
// Namespaced by media type (movie_<tmdbId> / tv_<tmdbId>) to avoid TMDB movie/TV ID collisions
// (1 = PlayLatin Latino, 2 = Embed69 Doblaje Latino, 3 = VidLink Pro 4K Sub ES, 4 = VidSrc ME Sub ES)
var VERIFIED_BEST_SERVERS = {
  'movie_533535': { s: 1, r: '🤖 Verificado: PlayLatin (Español Latino)' },
  'movie_693134': { s: 1, r: '🤖 Verificado: PlayLatin (Español Latino)' },
  'tv_66732':     { s: 2, r: '🤖 Verificado: Embed69 (Doblaje Latino)' },
  'tv_94997':     { s: 2, r: '🤖 Verificado: Embed69 (Doblaje Latino)' },
  'tv_76479':     { s: 2, r: '🤖 Verificado: Embed69 (Doblaje Latino)' },
  'tv_100088':    { s: 2, r: '🤖 Verificado: Embed69 (Doblaje Latino)' },
  'tv_119051':    { s: 2, r: '🤖 Verificado: Embed69 (Doblaje Latino)' },
  'tv_1396':      { s: 2, r: '🤖 Verificado: Embed69 (Doblaje Latino)' },
  'tv_60625':     { s: 2, r: '🤖 Verificado: Embed69 (Doblaje Latino)' },
  'tv_93405':     { s: 2, r: '🤖 Verificado: Embed69 (Dorama en Latino)' },
  'movie_157336': { s: 1, r: '🤖 Verificado: PlayLatin (Español Latino)' },
  'movie_27205':  { s: 1, r: '🤖 Verificado: PlayLatin (Español Latino)' },
  'movie_155':    { s: 1, r: '🤖 Verificado: PlayLatin (Español Latino)' },
  'movie_872585': { s: 1, r: '🤖 Verificado: PlayLatin (Español Latino)' },
  'movie_1022789':{ s: 1, r: '🤖 Verificado: PlayLatin (Español Latino)' },
  'movie_502356': { s: 1, r: '🤖 Verificado: PlayLatin (Español Latino)' },
  'movie_558449': { s: 1, r: '🤖 Verificado: PlayLatin (Español Latino)' },
  'movie_945961': { s: 1, r: '🤖 Verificado: PlayLatin (Español Latino)' },
  'tv_94605':     { s: 2, r: '🤖 Verificado: Embed69 (Doblaje Latino)' },
  'movie_569094': { s: 1, r: '🤖 Verificado: PlayLatin (Español Latino)' },
  'movie_1034541':{ s: 1, r: '🤖 Verificado: PlayLatin (Español Latino)' },
  'movie_76600':  { s: 1, r: '🤖 Verificado: PlayLatin (Español Latino)' },
  'movie_809':    { s: 1, r: '🤖 Verificado: PlayLatin (Español Latino)' },
  'movie_603692': { s: 1, r: '🤖 Verificado: PlayLatin (Español Latino)' },
  'movie_1241982':{ s: 1, r: '🤖 Verificado: PlayLatin (Español Latino)' },
  'tv_60574':     { s: 2, r: '🤖 Verificado: Embed69 (Doblaje Latino)' },
  'tv_77169':     { s: 1, r: '🤖 Verificado: PlayLatin (Español Latino)' },
  'tv_70523':     { s: 2, r: '🤖 Verificado: Embed69 (Doblaje Latino)' },
  'tv_44217':     { s: 2, r: '🤖 Verificado: Embed69 (Doblaje Latino)' },
  'movie_98':     { s: 1, r: '🤖 Verificado: PlayLatin (Español Latino)' },
  'movie_634649': { s: 1, r: '🤖 Verificado: PlayLatin (Español Latino)' },
  'tv_112888':    { s: 1, r: '🤖 Verificado: PlayLatin (Dorama Latino / Sub)' }
};

function chooseOptimalServerFromIntel(item, intel){
  var isTv = item.type === 'tv';
  var isKdrama = !!(item.isKdorama || (intel && intel.originalLanguage === 'ko') || (item.originalLanguage === 'ko') || (Array.isArray(item.genres) && item.genres.indexOf('kdoramas') !== -1));

  if(activeLang === 'subtitulado'){
    return {
      server: 1,
      reason: isKdrama ? '🤖 Auto: VidSrc ME (Coreano + Sub Español)' : '🤖 Auto: VidLink Pro 4K (Inglés + Sub Español)'
    };
  }

  // 0) Empirically verified winner for known catalog titles (in Latino mode)
  var verifiedKey = (isTv ? 'tv_' : 'movie_') + String(item.tmdbId || '');
  if(activeLang === 'latino' && item.tmdbId && VERIFIED_BEST_SERVERS[verifiedKey]){
    var v = VERIFIED_BEST_SERVERS[verifiedKey];
    return { server: v.s, reason: v.r };
  }

  var imdbId = (intel && intel.imdbId) || item.imdbId || '';
  var voteCount = (intel && typeof intel.voteCount === 'number') ? intel.voteCount : 150;
  var hasLatamStreaming = !!(intel && intel.hasLatamStreaming);
  var origLang = (intel && intel.originalLanguage) || item.originalLanguage || '';
  var isSpanishOrig = (origLang === 'es');
  var ageDays = (intel && typeof intel.ageDays === 'number') ? intel.ageDays : 180;

  // 1) Future or ultra-recent theatrical release (< 35 days) or missing IMDb ID -> VidLink Pro 4K (Inglés / Sub ES)
  if(ageDays < 35 && !isSpanishOrig && !hasLatamStreaming){
    return {
      server: 3,
      reason: '🤖 Auto: VidLink Pro 4K (Estreno reciente · Inglés Sub ES)'
    };
  }
  if(!imdbId){
    return {
      server: isKdrama ? 4 : 3,
      reason: isKdrama ? '🤖 Auto: VidSrc ME (Sin doblaje · Sub Español)' : '🤖 Auto: VidLink Pro 4K (Solo Inglés · Sub Español)'
    };
  }

  // 2) K-Doramas & Asian series
  if(isKdrama){
    if(hasLatamStreaming || voteCount >= 120){
      return {
        server: isTv ? 2 : 1,
        reason: isTv ? '🤖 Auto: Embed69 (Mejor doblaje Latino para K-Dorama)' : '🤖 Auto: PlayLatin (Español Latino)'
      };
    }
    return {
      server: 4,
      reason: '🤖 Auto: VidSrc ME (Dorama solo en coreano · Sub Español)'
    };
  }

  // 3) Mainstream Series -> Embed69 direct Latino (verified #1 for TV); Movies -> PlayLatin native Latino
  if(hasLatamStreaming || voteCount >= 80 || isSpanishOrig){
    if(isTv){
      return {
        server: 2,
        reason: activeLang === 'castellano'
          ? '🤖 Auto: Embed69 (Mejor enlace Serie en Español)'
          : '🤖 Auto: Embed69 (Mejor enlace Serie en Español Latino)'
      };
    }
    return {
      server: 1,
      reason: activeLang === 'castellano'
        ? '🤖 Auto: PlayLatin (Mejor enlace en Español Castellano)'
        : '🤖 Auto: PlayLatin (Mejor enlace en Español Latino)'
    };
  }

  // 4) Obscure / English-only indie title -> automatic fallback to VidLink 4K (English + Sub ES)
  return {
    server: 3,
    reason: '🤖 Auto: VidLink Pro 4K (Solo disponible en Inglés · Sub Español)'
  };
}

function resolveAndLoadBestServer(item, reqId, explicitServer){
  if(!item) return;

  // 1) Respect explicit server (e.g. from Continue Watching) or user's previously learned server for this exact title
  var remembered = explicitServer || getTitlePreferredServer(item);
  var cacheKey = (item.type === 'tv' ? 'tv_' : 'movie_') + (item.tmdbId || item.id);

  function finalizeServer(intel){
    if(reqId !== tvMetaRequestId) return;
    if(intel && intel.imdbId && !item.imdbId) item.imdbId = intel.imdbId;
    if(intel && intel.originalLanguage && !item.originalLanguage) item.originalLanguage = intel.originalLanguage;
    if(intel && intel.backdrop && !item.backdrop) item.backdrop = intel.backdrop;

    if(remembered){
      activeServer = remembered;
      setAutoServerReason(explicitServer ? '▶ Reanudando en tu último servidor guardado' : '⭐ Usando tu servidor preferido para este título');
    } else {
      var pick = chooseOptimalServerFromIntel(item, intel);
      activeServer = pick.server;
      setAutoServerReason(pick.reason);
    }

    syncServerButtonHighlight();
    updateServerButtonLabels();
    syncHistoryEntryServer(item, activeServer, activeLang);
    saveLastActiveSession(item, currentSeason, currentEpisode);
    loadVideoSource();
  }

  // Fast path: already cached in session
  if(titleIntelCache[cacheKey]){
    finalizeServer(titleIntelCache[cacheKey]);
    return;
  }

  if(!item.tmdbId){
    finalizeServer({ imdbId: item.imdbId || '', voteCount: 150, hasLatamStreaming: true, ageDays: 180 });
    return;
  }

  // Show buffering spinner immediately while TMDB intel resolves (~120ms, 950ms max timeout)
  var overlay = document.getElementById('playerBufferingOverlay');
  if(overlay){
    clearTimeout(window.overlayHideTimer);
    overlay.style.display = 'flex';
    overlay.style.opacity = '1';
  }
  setAutoServerReason('🔎 Analizando el mejor servidor en Español Latino...');

  var settled = false;
  var fallbackTimer = setTimeout(function(){
    if(settled) return;
    settled = true;
    finalizeServer({ imdbId: item.imdbId || '', voteCount: 150, hasLatamStreaming: true, ageDays: 180 });
  }, 950);

  var mType = item.type === 'tv' ? 'tv' : 'movie';
  var intelUrl = 'https://api.themoviedb.org/3/' + mType + '/' + item.tmdbId + '?api_key=' + TMDB_KEY + '&language=es-MX&append_to_response=external_ids,watch/providers';

  fetch(intelUrl)
    .then(function(r){ return r.ok ? r.json() : null; })
    .then(function(d){
      var intel = { imdbId: item.imdbId || '', voteCount: 150, hasLatamStreaming: false, originalLanguage: item.originalLanguage || '', ageDays: 180, backdrop: item.backdrop || '' };
      if(d && d.id){
        if(d.external_ids && d.external_ids.imdb_id) intel.imdbId = d.external_ids.imdb_id;
        if(d.imdb_id && !intel.imdbId) intel.imdbId = d.imdb_id;
        if(typeof d.vote_count === 'number') intel.voteCount = d.vote_count;
        if(d.original_language) intel.originalLanguage = d.original_language;
        if(d.backdrop_path) intel.backdrop = 'https://image.tmdb.org/t/p/w1280' + d.backdrop_path;
        var relStr = mType === 'tv' ? (d.first_air_date || '') : (d.release_date || '');
        if(relStr){
          var relMs = Date.parse(relStr);
          if(!isNaN(relMs)){
            intel.ageDays = Math.floor((Date.now() - relMs) / 86400000);
          }
        }
        var provRes = d['watch/providers'] && d['watch/providers'].results ? d['watch/providers'].results : null;
        if(provRes){
          var latamEntry = provRes.MX || provRes.CO || provRes.AR || provRes.CL || provRes.ES || null;
          if(latamEntry && ((Array.isArray(latamEntry.flatrate) && latamEntry.flatrate.length > 0) || (Array.isArray(latamEntry.free) && latamEntry.free.length > 0))){
            intel.hasLatamStreaming = true;
          }
        }
      }
      titleIntelCache[cacheKey] = intel;
      if(!settled){
        settled = true;
        clearTimeout(fallbackTimer);
        finalizeServer(intel);
      } else if(reqId === tvMetaRequestId && intel.imdbId && !item.imdbId){
        // Slow TMDB response arrived after 950ms fallback: upgrade cleanly to Latino server
        item.imdbId = intel.imdbId;
        if(!remembered && activeLang !== 'subtitulado'){
          finalizeServer(intel);
        } else if(activeLang !== 'subtitulado' && (activeServer === 1 || activeServer === 2)){
          loadVideoSource();
        }
      }
    })
    .catch(function(){
      if(!settled){
        settled = true;
        clearTimeout(fallbackTimer);
        finalizeServer({ imdbId: item.imdbId || '', voteCount: 150, hasLatamStreaming: true, ageDays: 180 });
      }
    });
}

function onIframeStreamLoaded(){
  var overlay = document.getElementById('playerBufferingOverlay');
  if(overlay){
    overlay.style.opacity = '0';
    clearTimeout(window.overlayHideTimer);
    window.overlayHideTimer = setTimeout(function(){ overlay.style.display = 'none'; }, 300);
  }
}

function loadVideoSource(){
  if(!isTheaterOpen) return;
  var iframe = document.getElementById('cinemaIframe');
  var extBtn = document.getElementById('externalWatchBtn');
  var overlay = document.getElementById('playerBufferingOverlay');
  if(!iframe || !currentItem) return;

  // Auto-pause background radio so CPU & audio pipeline are 100% dedicated to movie
  if(window.isRadioPlaying && typeof toggleRadio === 'function'){
    toggleRadio();
  }

  // Show buffer loading overlay
  if(overlay){
    clearTimeout(window.overlayHideTimer);
    overlay.style.display = 'flex';
    overlay.style.opacity = '1';
    clearTimeout(window.overlayTimer);
    window.overlayTimer = setTimeout(function(){ onIframeStreamLoaded(); }, 3000);
  }

  var url = '';
  var isTv = currentItem.type === 'tv';
  var tmdbId = currentItem.tmdbId;
  var playLatinId = currentItem.imdbId || currentItem.tmdbId;
  var subLangParam = '&sub_lang=es';
  var resumeSec = getResumeSecondsForItem(currentItem, currentSeason, currentEpisode);
  var startAtParam = (resumeSec >= 15) ? ('&startAt=' + Math.floor(resumeSec)) : '';

  var isKdrama = currentItem.isKdorama || currentItem.originalLanguage === 'ko' || (currentItem.genres && currentItem.genres.indexOf('kdoramas') !== -1) || (currentItem.originCountry && currentItem.originCountry.indexOf('KR') !== -1);

  if(activeLang === 'subtitulado'){
    if(activeServer === 1){
      url = isKdrama
        ? (isTv ? 'https://vidsrc.me/embed/tv?tmdb=' + tmdbId + '&season=' + currentSeason + '&episode=' + currentEpisode + '&ds_lang=es' : 'https://vidsrc.me/embed/movie?tmdb=' + tmdbId + '&ds_lang=es')
        : (isTv ? 'https://vidlink.pro/tv/' + tmdbId + '/' + currentSeason + '/' + currentEpisode + '?primaryColor=f43f5e&secondaryColor=06b6d4&autoplay=false' + subLangParam + startAtParam : 'https://vidlink.pro/movie/' + tmdbId + '?primaryColor=f43f5e&secondaryColor=06b6d4&autoplay=false' + subLangParam + startAtParam);
    } else if(activeServer === 2){
      url = isKdrama
        ? (isTv ? 'https://vidlink.pro/tv/' + tmdbId + '/' + currentSeason + '/' + currentEpisode + '?primaryColor=f43f5e&secondaryColor=06b6d4&autoplay=false' + subLangParam + startAtParam : 'https://vidlink.pro/movie/' + tmdbId + '?primaryColor=f43f5e&secondaryColor=06b6d4&autoplay=false' + subLangParam + startAtParam)
        : (isTv ? 'https://vidsrc.me/embed/tv?tmdb=' + tmdbId + '&season=' + currentSeason + '&episode=' + currentEpisode + '&ds_lang=es' : 'https://vidsrc.me/embed/movie?tmdb=' + tmdbId + '&ds_lang=es');
    } else if(activeServer === 3){
      url = isTv
        ? 'https://vidfast.pro/tv/' + tmdbId + '/' + currentSeason + '/' + currentEpisode + '?theme=f43f5e' + startAtParam
        : 'https://vidfast.pro/movie/' + tmdbId + '?theme=f43f5e' + startAtParam;
    } else {
      url = isKdrama
        ? (isTv ? 'https://player.smashystream.com/tv/' + tmdbId + '?s=' + currentSeason + '&e=' + currentEpisode : 'https://player.smashystream.com/movie/' + tmdbId)
        : (isTv ? 'https://vidsrc.su/embed/tv/' + tmdbId + '/' + currentSeason + '/' + currentEpisode : 'https://vidsrc.su/embed/movie/' + tmdbId);
    }
  } else {
    // Unified Español Latino / Castellano server rack
    if(activeServer === 1){
      // Servidor 1: PlayLatin (Español Latino / Castellano / Subtitulado)
      url = isTv
        ? 'https://playlatinsrc.co/custom/serial/' + playLatinId + '/' + currentSeason + '/' + currentEpisode
        : 'https://playlatinsrc.co/embed/movie/' + playLatinId;
    } else if(activeServer === 2){
      // Servidor 2: Embed69 (Doblaje Español Latino multi-host por IMDb ID)
      if(currentItem.imdbId){
        url = isTv
          ? 'https://embed69.org/f/' + currentItem.imdbId + '-' + currentSeason + 'x' + padEp2(currentEpisode) + '/'
          : 'https://embed69.org/f/' + currentItem.imdbId + '/';
      } else {
        url = isTv
          ? 'https://playlatinsrc.co/custom/serial/' + tmdbId + '/' + currentSeason + '/' + currentEpisode
          : 'https://playlatinsrc.co/embed/movie/' + tmdbId;
      }
    } else if(activeServer === 3){
      // Servidor 3: VidLink Pro 4K (Multi-Audio / Inglés + Sub Español · Soporta ?startAt)
      url = isTv
        ? 'https://vidlink.pro/tv/' + tmdbId + '/' + currentSeason + '/' + currentEpisode + '?primaryColor=f43f5e&secondaryColor=06b6d4&autoplay=false' + subLangParam + startAtParam
        : 'https://vidlink.pro/movie/' + tmdbId + '?primaryColor=f43f5e&secondaryColor=06b6d4&autoplay=false' + subLangParam + startAtParam;
    } else {
      // Servidor 4: VidSrc ME (HD Global / Coreano + Sub Español)
      url = isTv
        ? 'https://vidsrc.me/embed/tv?tmdb=' + tmdbId + '&season=' + currentSeason + '&episode=' + currentEpisode + '&ds_lang=es'
        : 'https://vidsrc.me/embed/movie?tmdb=' + tmdbId + '&ds_lang=es';
    }
  }

  // Tag videoWrap when active embed puts LATINO/CASTELLANO/SUB overlay pills in top strip
  // so floating mini-player crops them cleanly behind .cinema-mini-bar (main player untouched)
  var vWrap = document.getElementById('videoWrap');
  if(vWrap){
    var hasTopLangOverlay = (url.indexOf('playlatinsrc.co') !== -1 || url.indexOf('embed69.org') !== -1);
    vWrap.classList.toggle('has-top-lang-overlay', hasTopLangOverlay);
  }

  // Intelligent Anti-Popup Sandbox Shield: Enforces strict popup prevention
  if(isAdShieldActive){
    iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-presentation allow-downloads');
  } else {
    iframe.removeAttribute('sandbox');
  }

  iframe.src = url;
  if(extBtn) extBtn.href = url;
}

function switchToOfficialMario(){
  var officialMario = catalog.find(function(m){ return m.id === 'super_mario_bros_2023'; });
  if(officialMario){
    selectMedia(officialMario);
  }
}

function autoSwitchWorkingServer(){
  if(isAdShieldActive){
    // Strict sandbox breaks VidLink & Embed69 mirrors; disable it automatically on server recovery
    isAdShieldActive = false;
    var shieldBtn = document.getElementById('adShieldBtn');
    if(shieldBtn){
      shieldBtn.innerHTML = '🎬 Reproducción: COMPATIBLE';
      shieldBtn.style.color = '#34d399';
      shieldBtn.style.borderColor = 'rgba(52,211,153,0.45)';
      shieldBtn.style.boxShadow = 'none';
    }
  }
  var nextServer = (activeServer % 4) + 1;
  var btn = document.getElementById('btnServer' + nextServer);
  switchServer(nextServer, btn);
  showCinemaToast('🔄 Cambiando al Servidor ' + nextServer + ' en modo compatible...', 'info');
}

function syncServerButtonHighlight(){
  document.querySelectorAll('.server-btn').forEach(function(b){ b.classList.remove('active'); });
  var b = document.getElementById('btnServer' + activeServer);
  if(b) b.classList.add('active');
}

function switchServer(serverNum, btn){
  activeServer = serverNum;
  try { localStorage.setItem('duartecinema_pref_server', String(serverNum)); } catch(e){}
  document.querySelectorAll('.server-btn').forEach(function(b){ b.classList.remove('active'); });
  if(btn) btn.classList.add('active');
  else syncServerButtonHighlight();
  if(currentItem){
    saveTitlePreferredServer(currentItem, serverNum);
    setAutoServerReason('⭐ Servidor seleccionado manualmente (recordado para este título)');
    saveToHistory(currentItem, currentSeason, currentEpisode);
    saveLastActiveSession(currentItem, currentSeason, currentEpisode);
  }
  loadVideoSource();
}


// ==========================================
// UNIVERSAL TMDB API SEARCH, DISCOVERY & INFINITE PAGINATION
// ==========================================
var TMDB_KEY = '844dba0bfd8f3a4f3799f6130ef9e335';
var searchDebounceTimer = null;
var currentCategory = 'all'; // 'all' | 'trending' | 'movie' | 'tv' | 'netflix' | 'hbo'
var currentPage = 1;
var isFetchingMore = false;
var activeItemsList = []; // Array of currently displayed titles

function renderCatalog(items, append){
  var grid = document.getElementById('catalogGrid');
  if(!grid) return;

  if(!append){
    grid.innerHTML = '';
  }

  if(!append){
    setResultsStatus(items.length);
  }

  if(!append && items.length === 0){
    if(currentMinRating > 0){
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:44px 20px;color:#94a3b8;font-size:14px;background:rgba(15,23,42,0.6);border-radius:16px;"><div style="font-size:32px;margin-bottom:8px;">⭐</div>Ningún título en esta vista alcanza la nota <strong>' + escapeHtml(currentMinRating) + '+</strong>.<div style="margin-top:14px;"><button type="button" onclick="resetMinRatingFilter()" class="discovery-btn-backup" style="cursor:pointer;">Mostrar todas las notas</button></div></div>';
    } else {
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:48px 20px;color:#94a3b8;font-size:14px;background:rgba(15,23,42,0.6);border-radius:16px;"><div style="font-size:32px;margin-bottom:8px;">🎬</div>No hay títulos en esta sección todavía.</div>';
    }
    return;
  }

  var frag = document.createDocumentFragment();
  items.forEach(function(m){
    var cardId = 'card_' + (m.type === 'tv' ? 'tv_' : 'movie_') + (m.tmdbId || m.id);
    if(append && document.getElementById(cardId)) return;

    var card = document.createElement('div');
    card.className = 'poster-card';
    card.id = cardId;
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.onclick = function(){ selectMedia(m); };
    card.onkeydown = function(ev){
      if(ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); selectMedia(m); }
    };

    var typeBadge = m.type === 'tv' ? 'SERIE' : 'PELÍCULA';
    var safeTitle = escapeHtml(m.title);
    var safePoster = escapeHtml(m.poster || 'assets/brand_avatar.jpg');
    var favActive = isFavorite(m);
    var watchedMovie = m.type === 'movie' && isMovieWatched(m.tmdbId);

    card.innerHTML = `
      <div class="poster-img-wrap">
        <img class="poster-img" src="${safePoster}" alt="${safeTitle}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='assets/brand_avatar.jpg';">
        <div class="poster-badges-top">
          <span class="badge-quality">${escapeHtml(m.quality || '4K UHD')}</span>
          <span class="badge-score">⭐ ${escapeHtml(m.rating)}</span>
        </div>
        ${watchedMovie ? '<span class="watched-poster-badge" data-watched-tmdb="' + escapeHtml(m.tmdbId) + '">✓ VISTA</span>' : ''}
        <button class="card-fav-btn${favActive ? ' active' : ''}" data-id="${escapeHtml(m.id)}" data-tmdb="${escapeHtml(m.tmdbId || '')}" data-type="${escapeHtml(m.type || 'movie')}" title="Guardar en Mi Lista" style="bottom:8px;top:auto;right:8px;">${favActive ? '❤️' : '🤍'}</button>
        <div class="poster-play-overlay">
          <div class="play-circle-icon"></div>
        </div>
      </div>
      <div class="poster-info">
        <div class="poster-title" title="${safeTitle}">${safeTitle}</div>
        <div class="poster-sub">
          <span>${escapeHtml(m.year || '')}</span>
          <span style="color:#34d399;font-weight:700;">🇲🇽 🇺🇸 🇪🇸</span>
          <span style="color:${m.type === 'tv' ? '#a78bfa' : '#38bdf8'};font-weight:700;">${typeBadge}</span>
        </div>
      </div>
    `;
    var favBtn = card.querySelector('.card-fav-btn');
    if(favBtn){
      favBtn.addEventListener('click', function(ev){
        toggleFavorite(m, ev);
      });
    }
    frag.appendChild(card);
  });
  grid.appendChild(frag);
}

var currentSubCategory = 'all';

var PLATFORM_CONFIGS = {
  netflix: {
    name: 'Netflix',
    providerId: '8',
    color: '#ef4444',
    icon: '🔴',
    subs: [
      { id: 'all', label: '🔴 Todo Netflix', type: 'both' },
      { id: 'series', label: '📺 Series', type: 'tv' },
      { id: 'movies', label: '🍿 Películas', type: 'movie' },
      { id: 'year_2026', label: '📅 2026', type: 'both', year: 2026 },
      { id: 'year_2025', label: '📅 2025', type: 'both', year: 2025 },
      { id: 'year_2024', label: '📅 2024', type: 'both', year: 2024 },
      { id: 'year_2023', label: '📅 2023', type: 'both', year: 2023 },
      { id: 'year_2022', label: '📅 2022', type: 'both', year: 2022 },
      { id: 'year_2021', label: '📅 2021', type: 'both', year: 2021 },
      { id: 'year_2020', label: '📅 2020', type: 'both', year: 2020 },
      { id: 'kdoramas', label: '🇰🇷 K-Doramas', type: 'tv', lang: 'ko' },
      { id: 'action', label: '💥 Acción', type: 'both', genre: 28 },
      { id: 'comedy', label: '😂 Comedia', type: 'both', genre: 35 },
      { id: 'drama', label: '🎭 Drama & Suspenso', type: 'both', genre: 18 },
      { id: 'scifi', label: '🚀 Ciencia Ficción', type: 'both', genre: 878 },
      { id: 'terror', label: '😱 Terror', type: 'movie', genre: 27 },
      { id: 'anime', label: '⛩️ Anime', type: 'tv', genre: 16 },
      { id: 'kids', label: '🍰 Infantil & Familia', type: 'both', genre: 10751 }
    ]
  },
  disney: {
    name: 'Disney+',
    providerId: '337',
    color: '#38bdf8',
    icon: '🏰',
    subs: [
      { id: 'all', label: '🏰 Todo Disney+', type: 'both' },
      { id: 'series', label: '📺 Series', type: 'tv' },
      { id: 'movies', label: '🍿 Películas', type: 'movie' },
      { id: 'year_2026', label: '📅 2026', type: 'both', year: 2026 },
      { id: 'year_2025', label: '📅 2025', type: 'both', year: 2025 },
      { id: 'year_2024', label: '📅 2024', type: 'both', year: 2024 },
      { id: 'year_2023', label: '📅 2023', type: 'both', year: 2023 },
      { id: 'year_2022', label: '📅 2022', type: 'both', year: 2022 },
      { id: 'year_2021', label: '📅 2021', type: 'both', year: 2021 },
      { id: 'year_2020', label: '📅 2020', type: 'both', year: 2020 },
      { id: 'action', label: '🦸 Marvel & Acción', type: 'both', genre: 28 },
      { id: 'scifi', label: '🌌 Star Wars & Sci-Fi', type: 'both', genre: 878 },
      { id: 'pixar', label: '🧸 Pixar & Infantil', type: 'both', genre: 10751 },
      { id: 'animacion', label: '🎨 Animación', type: 'both', genre: 16 },
      { id: 'drama', label: '🎭 Drama & Aventuras', type: 'both', genre: 18 }
    ]
  },
  hbo: {
    name: 'HBO Max',
    providerId: '1899|384',
    color: '#a855f7',
    icon: '👑',
    subs: [
      { id: 'all', label: '👑 Todo HBO Max', type: 'both' },
      { id: 'series', label: '📺 Series Legendarias', type: 'tv' },
      { id: 'movies', label: '🍿 Películas Warner / HBO', type: 'movie' },
      { id: 'year_2026', label: '📅 2026', type: 'both', year: 2026 },
      { id: 'year_2025', label: '📅 2025', type: 'both', year: 2025 },
      { id: 'year_2024', label: '📅 2024', type: 'both', year: 2024 },
      { id: 'year_2023', label: '📅 2023', type: 'both', year: 2023 },
      { id: 'year_2022', label: '📅 2022', type: 'both', year: 2022 },
      { id: 'year_2021', label: '📅 2021', type: 'both', year: 2021 },
      { id: 'year_2020', label: '📅 2020', type: 'both', year: 2020 },
      { id: 'action', label: '💥 Acción & DC', type: 'both', genre: 28 },
      { id: 'drama', label: '🎭 Dramas & Thrillers', type: 'both', genre: 18 },
      { id: 'scifi', label: '🚀 Ciencia Ficción', type: 'both', genre: 878 },
      { id: 'comedy', label: '😂 Comedia', type: 'both', genre: 35 },
      { id: 'terror', label: '😱 Terror', type: 'movie', genre: 27 },
      { id: 'animacion', label: '🎨 Animación & Adult Swim', type: 'both', genre: 16 }
    ]
  },
  apple: {
    name: 'Apple TV+',
    providerId: '350|2',
    color: '#9ca3af',
    icon: '🍏',
    subs: [
      { id: 'all', label: '🍏 Todo Apple TV+', type: 'both' },
      { id: 'series', label: '📺 Series Exclusivas', type: 'tv' },
      { id: 'movies', label: '🍿 Películas Originales', type: 'movie' },
      { id: 'year_2026', label: '📅 2026', type: 'both', year: 2026 },
      { id: 'year_2025', label: '📅 2025', type: 'both', year: 2025 },
      { id: 'year_2024', label: '📅 2024', type: 'both', year: 2024 },
      { id: 'year_2023', label: '📅 2023', type: 'both', year: 2023 },
      { id: 'year_2022', label: '📅 2022', type: 'both', year: 2022 },
      { id: 'year_2021', label: '📅 2021', type: 'both', year: 2021 },
      { id: 'year_2020', label: '📅 2020', type: 'both', year: 2020 },
      { id: 'scifi', label: '🚀 Ciencia Ficción', type: 'both', genre: 878 },
      { id: 'drama', label: '🎭 Grandes Dramas', type: 'both', genre: 18 },
      { id: 'action', label: '💥 Acción & Suspenso', type: 'both', genre: 28 },
      { id: 'comedy', label: '😂 Comedia', type: 'both', genre: 35 },
      { id: 'kids', label: '🧸 Infantil & Familiar', type: 'both', genre: 10751 }
    ]
  },
  prime: {
    name: 'Prime Video',
    providerId: '119|9',
    color: '#0ea5e9',
    icon: '📦',
    subs: [
      { id: 'all', label: '📦 Todo Prime Video', type: 'both' },
      { id: 'series', label: '📺 Series', type: 'tv' },
      { id: 'movies', label: '🍿 Películas', type: 'movie' },
      { id: 'year_2026', label: '📅 2026', type: 'both', year: 2026 },
      { id: 'year_2025', label: '📅 2025', type: 'both', year: 2025 },
      { id: 'year_2024', label: '📅 2024', type: 'both', year: 2024 },
      { id: 'year_2023', label: '📅 2023', type: 'both', year: 2023 },
      { id: 'year_2022', label: '📅 2022', type: 'both', year: 2022 },
      { id: 'year_2021', label: '📅 2021', type: 'both', year: 2021 },
      { id: 'year_2020', label: '📅 2020', type: 'both', year: 2020 },
      { id: 'action', label: '💥 Acción', type: 'both', genre: 28 },
      { id: 'scifi', label: '🚀 Ciencia Ficción', type: 'both', genre: 878 },
      { id: 'drama', label: '🎭 Drama', type: 'both', genre: 18 },
      { id: 'terror', label: '😱 Terror', type: 'movie', genre: 27 },
      { id: 'comedy', label: '😂 Comedia', type: 'both', genre: 35 }
    ]
  },
  kdoramas: {
    name: 'K-Doramas',
    icon: '🇰🇷',
    color: '#ec4899',
    subs: [
      { id: 'all', label: '🇰🇷 Todos los K-Doramas', type: 'tv', lang: 'ko' },
      { id: 'year_2026', label: '📅 2026', type: 'tv', lang: 'ko', year: 2026 },
      { id: 'year_2025', label: '📅 2025', type: 'tv', lang: 'ko', year: 2025 },
      { id: 'year_2024', label: '📅 2024', type: 'tv', lang: 'ko', year: 2024 },
      { id: 'year_2023', label: '📅 2023', type: 'tv', lang: 'ko', year: 2023 },
      { id: 'year_2022', label: '📅 2022', type: 'tv', lang: 'ko', year: 2022 },
      { id: 'year_2021', label: '📅 2021', type: 'tv', lang: 'ko', year: 2021 },
      { id: 'year_2020', label: '📅 2020', type: 'tv', lang: 'ko', year: 2020 },
      { id: 'romance', label: '💖 Romance Coreano', type: 'tv', lang: 'ko', genre: 10749 },
      { id: 'drama', label: '🎭 Drama & Suspense', type: 'tv', lang: 'ko', genre: 18 },
      { id: 'comedy', label: '😂 Comedia Romántica', type: 'tv', lang: 'ko', genre: 35 }
    ]
  },
  movie: {
    name: 'Películas',
    icon: '🍿',
    color: '#f59e0b',
    subs: [
      { id: 'all', label: '🍿 Todas las Películas', type: 'movie' },
      { id: 'year_2026', label: '📅 2026', type: 'movie', year: 2026 },
      { id: 'year_2025', label: '📅 2025', type: 'movie', year: 2025 },
      { id: 'year_2024', label: '📅 2024', type: 'movie', year: 2024 },
      { id: 'year_2023', label: '📅 2023', type: 'movie', year: 2023 },
      { id: 'year_2022', label: '📅 2022', type: 'movie', year: 2022 },
      { id: 'year_2021', label: '📅 2021', type: 'movie', year: 2021 },
      { id: 'year_2020', label: '📅 2020', type: 'movie', year: 2020 },
      { id: 'action', label: '💥 Acción', type: 'movie', genre: 28 },
      { id: 'scifi', label: '🚀 Ciencia Ficción', type: 'movie', genre: 878 },
      { id: 'terror', label: '😱 Terror', type: 'movie', genre: 27 },
      { id: 'animacion', label: '🍰 Animación', type: 'movie', genre: 16 },
      { id: 'comedy', label: '😂 Comedia', type: 'movie', genre: 35 }
    ]
  },
  tv: {
    name: 'Series',
    icon: '📺',
    color: '#06b6d4',
    subs: [
      { id: 'all', label: '📺 Todas las Series', type: 'tv' },
      { id: 'year_2026', label: '📅 2026', type: 'tv', year: 2026 },
      { id: 'year_2025', label: '📅 2025', type: 'tv', year: 2025 },
      { id: 'year_2024', label: '📅 2024', type: 'tv', year: 2024 },
      { id: 'year_2023', label: '📅 2023', type: 'tv', year: 2023 },
      { id: 'year_2022', label: '📅 2022', type: 'tv', year: 2022 },
      { id: 'year_2021', label: '📅 2021', type: 'tv', year: 2021 },
      { id: 'year_2020', label: '📅 2020', type: 'tv', year: 2020 },
      { id: 'drama', label: '🎭 Drama & Misterio', type: 'tv', genre: 18 },
      { id: 'scifi', label: '🚀 Sci-Fi & Fantasía', type: 'tv', genre: 10765 },
      { id: 'action', label: '💥 Acción & Aventura', type: 'tv', genre: 10759 },
      { id: 'anime', label: '⛩️ Anime', type: 'tv', genre: 16 }
    ]
  }
};

function renderSubmenu(cat){
  var bar = document.getElementById('platformSubmenuBar');
  var titleEl = document.getElementById('platformSubmenuTitle');
  var pillsContainer = document.getElementById('platformSubPills');
  if(!bar || !pillsContainer) return;

  var cfg = PLATFORM_CONFIGS[cat];
  if(!cfg){
    bar.style.display = 'none';
    currentSubCategory = 'all';
    return;
  }

  bar.style.display = 'flex';
  if(cfg.color){
    bar.style.borderColor = cfg.color;
    bar.style.boxShadow = '0 12px 35px rgba(0,0,0,0.7), 0 0 25px ' + cfg.color + '44';
  }
  if(titleEl){
    titleEl.innerHTML = '<span>' + cfg.icon + '</span> <span>' + cfg.name.toUpperCase() + ':</span>';
  }

  pillsContainer.innerHTML = '';
  cfg.subs.forEach(function(s, idx){
    var btn = document.createElement('button');
    btn.className = 'sub-pill' + (s.id === currentSubCategory ? ' active' : '');
    btn.innerHTML = s.label;
    btn.onclick = function(){ switchPlatformSub(s.id, this); };
    pillsContainer.appendChild(btn);
  });
}

function switchPlatformSub(subId, btn){
  currentSubCategory = subId;
  document.querySelectorAll('.sub-pill').forEach(function(b){ b.classList.remove('active'); });
  if(btn) btn.classList.add('active');

  currentPage = 1;
  var loadWrap = document.getElementById('loadMoreWrap');
  if(loadWrap) loadWrap.style.display = 'block';
  updatePageBadge(1);

  setResultsStatus('Cargando sección...', '');
  hideActorBanner();
  lastSearchResults = null;
  syncHomeHubVisibility(false, (CATEGORY_TITLES[currentCategory] || '<span>🎬</span> <span>Catálogo</span>') + (btn ? (' · ' + escapeHtml(btn.textContent.trim())) : ''));
  renderCatalogSkeletons(12);

  activeItemsList = [];
  fetchCategoryPage(currentCategory, 1, false);
}

var isHomeHubCollapsed = false;

var CATEGORY_TITLES = {
  all: '<span>🎬</span> <span>Explorar Catálogo Completo</span>',
  movie: '<span>🍿</span> <span>Películas Populares</span>',
  tv: '<span>📺</span> <span>Series Populares</span>',
  estrenos: '<span>⚡</span> <span>Últimos Estrenos</span>',
  favorites: '<span>❤️</span> <span>Mi Lista Completa</span>',
  netflix: '<span>🔴</span> <span>Catálogo Netflix</span>',
  disney: '<span>🏰</span> <span>Catálogo Disney+</span>',
  hbo: '<span>👑</span> <span>Catálogo HBO Max</span>',
  apple: '<span>🍏</span> <span>Catálogo Apple TV+</span>',
  prime: '<span>📦</span> <span>Catálogo Prime Video</span>',
  kdoramas: '<span>🇰🇷</span> <span>K-Doramas Populares</span>',
  accion: '<span>💥</span> <span>Acción &amp; Marvel</span>',
  'ciencia-ficcion': '<span>🚀</span> <span>Ciencia Ficción</span>',
  terror: '<span>😱</span> <span>Terror &amp; Suspenso</span>',
  animacion: '<span>🎨</span> <span>Animación &amp; Anime</span>',
  clasicos: '<span>✨</span> <span>Clásicos Inolvidables</span>'
};

function syncHomeHubVisibility(showHomeHub, customTitleHtml){
  isHomeHubCollapsed = !showHomeHub;
  var myListSec = document.getElementById('myListShowcaseSection');
  var cwSec = document.getElementById('continueWatchingShelf');
  var shelvesWrap = document.getElementById('horizontalShelvesContainer');
  var titleEl = document.getElementById('catalogSectionTitle');

  if(myListSec) myListSec.style.display = showHomeHub ? '' : 'none';
  if(shelvesWrap) shelvesWrap.style.display = showHomeHub ? '' : 'none';
  if(cwSec){
    if(!showHomeHub){
      cwSec.style.display = 'none';
    } else {
      renderContinueWatching();
    }
  }
  if(titleEl && customTitleHtml){
    titleEl.innerHTML = customTitleHtml;
  }
}

function filterCatalog(cat, btn){
  document.querySelectorAll('.catalog-pill').forEach(function(b){ b.classList.remove('active'); });
  if(btn){
    btn.classList.add('active');
  } else {
    var autoPill = document.querySelector('.catalog-pill[data-cat="' + cat + '"]');
    if(autoPill) autoPill.classList.add('active');
  }
  if(typeof syncPrimaryMenuHighlight === 'function') syncPrimaryMenuHighlight(cat);
  hideActorBanner();
  lastSearchResults = null;

  currentCategory = cat;
  currentSubCategory = 'all';
  currentPage = 1;

  var loadWrap = document.getElementById('loadMoreWrap');
  if(loadWrap) loadWrap.style.display = 'block';
  updatePageBadge(1);

  var countEl = document.getElementById('resultsCount');
  var searchInput = document.getElementById('catalogSearchInput');
  if(searchInput) searchInput.value = '';

  renderSubmenu(cat);
  syncHomeHubVisibility(cat === 'all', CATEGORY_TITLES[cat] || ('<span>🎬</span> <span>' + escapeHtml(cat.toUpperCase()) + '</span>'));

  if(cat === 'all'){
    activeItemsList = catalog.slice();
    renderCatalog(activeItemsList, false);
    setResultsStatus(activeItemsList.length);
    fetchCategoryPage('all', 1, true);
  } else if(PLATFORM_CONFIGS[cat] || cat === 'estrenos'){
    setResultsStatus('Consultando ' + cat.toUpperCase() + '...', '');
    renderCatalogSkeletons(12);
    activeItemsList = [];
    fetchCategoryPage(cat, 1, false);
  } else {
    var filtered = catalog.filter(function(m){ return Array.isArray(m.genres) && m.genres.indexOf(cat) !== -1; });
    activeItemsList = filtered.slice();
    renderCatalog(activeItemsList, false);
    setResultsStatus(activeItemsList.length);
    fetchCategoryPage(cat, 1, true);
  }
}

function fetchCategoryPage(cat, page, appendToCurated){
  var myCatReq = (page === 1) ? (++catalogRequestId) : catalogRequestId;
  var cfg = PLATFORM_CONFIGS[cat];
  var subCfg = null;
  if(cfg && Array.isArray(cfg.subs)){
    subCfg = cfg.subs.find(function(s){ return s.id === currentSubCategory; });
  }

  var targetMediaType = 'both';
  if(subCfg && subCfg.type){
    targetMediaType = subCfg.type;
  } else if(cat === 'tv'){
    targetMediaType = 'tv';
  } else if(cat === 'movie'){
    targetMediaType = 'movie';
  }

  var fetchPromises = [];

  var todayIso = getTodayIsoDate();
  function mapTvGenreId(g){
    if(g === 28) return 10759; // Action & Adventure for TV
    if(g === 878) return 10765; // Sci-Fi & Fantasy for TV
    if(g === 27) return 9648; // Mystery/Thriller closest for TV
    return g;
  }

  var GENRE_DISCOVER_MAP = {
    'accion': { movieGenre: 28, tvGenre: 10759 },
    'ciencia-ficcion': { movieGenre: 878, tvGenre: 10765 },
    'terror': { movieGenre: 27, tvGenre: null },
    'animacion': { movieGenre: 16, tvGenre: 16 },
    'clasicos': { movieUrl: 'https://api.themoviedb.org/3/discover/movie?api_key=' + TMDB_KEY + '&language=es-MX&sort_by=vote_average.desc&vote_count.gte=4000&primary_release_date.lte=2015-12-31&page=' }
  };

  if(cat === 'all' || cat === 'trending'){
    var tUrl = 'https://api.themoviedb.org/3/trending/all/week?api_key=' + TMDB_KEY + '&language=es-MX&page=' + page;
    fetchPromises.push(safeFetchJsonOrEmpty(tUrl));
  } else if(cat === 'estrenos'){
    var emUrl = 'https://api.themoviedb.org/3/discover/movie?api_key=' + TMDB_KEY + '&language=es-MX&sort_by=primary_release_date.desc&primary_release_date.lte=' + todayIso + '&vote_count.gte=15&page=' + page;
    var etUrl = 'https://api.themoviedb.org/3/discover/tv?api_key=' + TMDB_KEY + '&language=es-MX&sort_by=first_air_date.desc&first_air_date.lte=' + todayIso + '&vote_count.gte=10&page=' + page;
    fetchPromises.push(safeFetchJsonOrEmpty(emUrl));
    fetchPromises.push(safeFetchJsonOrEmpty(etUrl));
  } else if(GENRE_DISCOVER_MAP[cat]){
    var gCfg = GENRE_DISCOVER_MAP[cat];
    if(gCfg.movieUrl){
      targetMediaType = 'movie';
      fetchPromises.push(safeFetchJsonOrEmpty(gCfg.movieUrl + page));
    } else if(gCfg.tvGenre){
      var gmUrl = 'https://api.themoviedb.org/3/discover/movie?api_key=' + TMDB_KEY + '&with_genres=' + gCfg.movieGenre + '&language=es-MX&sort_by=popularity.desc&page=' + page;
      var gtUrl = 'https://api.themoviedb.org/3/discover/tv?api_key=' + TMDB_KEY + '&with_genres=' + gCfg.tvGenre + '&language=es-MX&sort_by=popularity.desc&page=' + page;
      fetchPromises.push(safeFetchJsonOrEmpty(gmUrl));
      fetchPromises.push(safeFetchJsonOrEmpty(gtUrl));
    } else {
      targetMediaType = 'movie';
      var gmOnlyUrl = 'https://api.themoviedb.org/3/discover/movie?api_key=' + TMDB_KEY + '&with_genres=' + gCfg.movieGenre + '&language=es-MX&sort_by=popularity.desc&page=' + page;
      fetchPromises.push(safeFetchJsonOrEmpty(gmOnlyUrl));
    }
  } else if(cfg && cfg.providerId){
    if(targetMediaType === 'both'){
      var mUrl = 'https://api.themoviedb.org/3/discover/movie?api_key=' + TMDB_KEY + '&with_watch_providers=' + cfg.providerId + '&watch_region=MX&language=es-MX&sort_by=popularity.desc&page=' + page;
      var tvUrl = 'https://api.themoviedb.org/3/discover/tv?api_key=' + TMDB_KEY + '&with_watch_providers=' + cfg.providerId + '&watch_region=MX&language=es-MX&sort_by=popularity.desc&page=' + page;
      if(subCfg && subCfg.genre){
        mUrl += '&with_genres=' + subCfg.genre;
        tvUrl += '&with_genres=' + mapTvGenreId(subCfg.genre);
      }
      if(subCfg && subCfg.lang){
        mUrl += '&with_original_language=' + subCfg.lang;
        tvUrl += '&with_original_language=' + subCfg.lang;
      }
      if(subCfg && subCfg.year){
        mUrl += '&primary_release_year=' + subCfg.year;
        tvUrl += '&first_air_date_year=' + subCfg.year;
      }
      fetchPromises.push(safeFetchJsonOrEmpty(mUrl));
      fetchPromises.push(safeFetchJsonOrEmpty(tvUrl));
    } else {
      var ep = (targetMediaType === 'tv') ? 'tv' : 'movie';
      var singleUrl = 'https://api.themoviedb.org/3/discover/' + ep + '?api_key=' + TMDB_KEY + '&with_watch_providers=' + cfg.providerId + '&watch_region=MX&language=es-MX&sort_by=popularity.desc&page=' + page;
      if(subCfg && subCfg.genre){
        singleUrl += '&with_genres=' + (ep === 'tv' ? mapTvGenreId(subCfg.genre) : subCfg.genre);
      }
      if(subCfg && subCfg.lang){
        singleUrl += '&with_original_language=' + subCfg.lang;
      }
      if(subCfg && subCfg.year){
        if(ep === 'tv') singleUrl += '&first_air_date_year=' + subCfg.year;
        else singleUrl += '&primary_release_year=' + subCfg.year;
      }
      fetchPromises.push(safeFetchJsonOrEmpty(singleUrl));
    }
  } else if(cat === 'kdoramas' || (subCfg && subCfg.id === 'kdoramas')){
    targetMediaType = 'tv';
    var kdUrl = 'https://api.themoviedb.org/3/discover/tv?api_key=' + TMDB_KEY + '&with_origin_country=KR&without_genres=10764,10767&language=es-MX&sort_by=popularity.desc&vote_count.gte=30&page=' + page;
    if(subCfg && subCfg.genre){
      kdUrl += '&with_genres=' + subCfg.genre;
    } else {
      kdUrl += '&with_genres=18';
    }
    if(subCfg && subCfg.year){
      kdUrl += '&first_air_date_year=' + subCfg.year;
    }
    fetchPromises.push(safeFetchJsonOrEmpty(kdUrl));
  } else if(cat === 'movie'){
    targetMediaType = 'movie';
    var movUrl = 'https://api.themoviedb.org/3/discover/movie?api_key=' + TMDB_KEY + '&language=es-MX&sort_by=popularity.desc&page=' + page;
    if(subCfg && subCfg.genre){
      movUrl += '&with_genres=' + subCfg.genre;
    }
    if(subCfg && subCfg.year){
      movUrl += '&primary_release_year=' + subCfg.year;
    }
    fetchPromises.push(safeFetchJsonOrEmpty(movUrl));
  } else if(cat === 'tv'){
    targetMediaType = 'tv';
    var serUrl = 'https://api.themoviedb.org/3/discover/tv?api_key=' + TMDB_KEY + '&language=es-MX&sort_by=popularity.desc&page=' + page;
    if(subCfg && subCfg.genre){
      serUrl += '&with_genres=' + subCfg.genre;
    }
    if(subCfg && subCfg.year){
      serUrl += '&first_air_date_year=' + subCfg.year;
    }
    fetchPromises.push(safeFetchJsonOrEmpty(serUrl));
  } else {
    var defUrl = 'https://api.themoviedb.org/3/trending/all/week?api_key=' + TMDB_KEY + '&language=es-MX&page=' + page;
    fetchPromises.push(safeFetchJsonOrEmpty(defUrl));
  }

  Promise.all(fetchPromises)
    .then(function(responses){
      if(myCatReq !== catalogRequestId){
        resetLoadMoreButtonState();
        return;
      }
      var maxTotalPages = 1;
      var raw = [];
      responses.forEach(function(resp, respIdx){
        if(resp && typeof resp.total_pages === 'number' && resp.total_pages > maxTotalPages){
          maxTotalPages = resp.total_pages;
        }
        var items = (resp && Array.isArray(resp.results)) ? resp.results : [];
        items.forEach(function(item){
          if(!item.media_type){
            if(fetchPromises.length === 2){
              item.media_type = (respIdx === 0) ? 'movie' : 'tv';
            } else if(targetMediaType === 'tv'){
              item.media_type = 'tv';
            } else if(targetMediaType === 'movie'){
              item.media_type = 'movie';
            }
          }
          raw.push(item);
        });
      });

      if(fetchPromises.length > 1){
        raw.sort(function(a, b){ return (b.popularity || 0) - (a.popularity || 0); });
      }

      var valid = raw.filter(function(i){
        return (i.poster_path || i.backdrop_path);
      });

      var mapped = valid.map(function(item){
        var isTv = false;
        if(item.media_type === 'tv') isTv = true;
        else if(item.media_type === 'movie') isTv = false;
        else if(targetMediaType === 'tv') isTv = true;
        else if(targetMediaType === 'movie') isTv = false;
        else if(item.name && !item.title) isTv = true;
        else isTv = false;

        var title = isTv ? (item.name || item.original_name) : (item.title || item.original_title);
        var date = isTv ? (item.first_air_date || '') : (item.release_date || '');
        var year = date ? parseInt(date.substring(0, 4), 10) : (subCfg && subCfg.year ? subCfg.year : 2024);
        var poster = item.poster_path 
          ? 'https://image.tmdb.org/t/p/w500' + item.poster_path 
          : (item.backdrop_path ? 'https://image.tmdb.org/t/p/w500' + item.backdrop_path : 'assets/brand_avatar.jpg');

        var platform = cfg ? cfg.name : 'Mundial TMDB';
        if(cat === 'estrenos') platform = 'Estreno Hoy';

        var isFuture = (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) ? (date > getTodayIsoDate()) : (year > new Date().getFullYear());
        var badgeQuality = isFuture ? ('PRÓXIMO ' + year) : '4K UHD';

        var isKoreanDorama = (item.original_language === 'ko') || 
                             (Array.isArray(item.origin_country) && item.origin_country.indexOf('KR') !== -1) ||
                             (cat === 'kdoramas') || 
                             (currentSubCategory === 'kdoramas');

        return {
          id: 'tmdb_' + item.id,
          tmdbId: item.id,
          imdbId: null,
          type: isTv ? 'tv' : 'movie',
          title: title,
          year: year || 2024,
          releaseDate: date || '',
          platform: isKoreanDorama ? 'K-Dorama Coreano' : platform,
          rating: item.vote_average ? item.vote_average.toFixed(1) : '7.6',
          quality: badgeQuality,
          lang: isKoreanDorama ? 'Coreano / Sub Español' : 'Latino / Sub / Cast',
          isKdorama: isKoreanDorama,
          originalLanguage: item.original_language || '',
          originCountry: item.origin_country || [],
          genres: [cat, isTv ? 'tv' : 'movie', isKoreanDorama ? 'kdoramas' : ''],
          poster: poster,
          backdrop: item.backdrop_path ? ('https://image.tmdb.org/t/p/w1280' + item.backdrop_path) : '',
          desc: item.overview || 'Sinopsis oficial en español disponible al reproducir.',
          ytTrailer: '',
          seasons: isTv ? 1 : null,
          episodesPerSeason: isTv ? [10] : null
        };
      });

      // Safely deduplicate items by media type + tmdbId (Movie & TV IDs are separate namespaces on TMDB)
      var seenIds = {};
      var dedupedMapped = [];
      mapped.forEach(function(m){
        var mk = getMediaKey(m);
        if(!seenIds[mk]){
          seenIds[mk] = true;
          dedupedMapped.push(m);
        }
      });
      mapped = dedupedMapped;

      // Fallback safeguard: if page 1 watch_providers returns 0 (e.g. strict region filter), fallback without region
      if(mapped.length === 0 && page === 1 && cfg && cfg.providerId){
        console.warn('Fallback triggered for ' + cat + ' without region');
        var fbEp = (targetMediaType === 'tv') ? 'tv' : 'movie';
        var fbUrl = 'https://api.themoviedb.org/3/discover/' + fbEp + '?api_key=' + TMDB_KEY + '&with_watch_providers=' + cfg.providerId + '&language=es-MX&sort_by=popularity.desc&page=' + page;
        if(subCfg && subCfg.year){
          if(fbEp === 'tv') fbUrl += '&first_air_date_year=' + subCfg.year;
          else fbUrl += '&primary_release_year=' + subCfg.year;
        }
        safeFetchJson(fbUrl)
          .then(function(fbData){
            if(myCatReq !== catalogRequestId){
              resetLoadMoreButtonState();
              return;
            }
            var fbRaw = fbData.results || [];
            var fbMapped = fbRaw.map(function(item){
              var isTv = (targetMediaType === 'tv') || (item.name && !item.title);
              var title = isTv ? (item.name || item.original_name) : (item.title || item.original_title);
              var date = isTv ? (item.first_air_date || '') : (item.release_date || '');
              var year = date ? parseInt(date.substring(0, 4), 10) : (subCfg && subCfg.year ? subCfg.year : 2024);
              var poster = item.poster_path ? 'https://image.tmdb.org/t/p/w500' + item.poster_path : 'assets/brand_avatar.jpg';
              return {
                id: 'tmdb_' + item.id,
                tmdbId: item.id,
                imdbId: null,
                type: isTv ? 'tv' : 'movie',
                title: title,
                year: year || 2024,
                releaseDate: date || '',
                platform: cfg ? cfg.name : 'Mundial TMDB',
                rating: item.vote_average ? item.vote_average.toFixed(1) : '7.6',
                quality: '4K UHD',
                lang: 'Latino / Sub / Cast',
                genres: [cat, isTv ? 'tv' : 'movie', (cat === 'kdoramas' || currentSubCategory === 'kdoramas') ? 'kdoramas' : ''],
                poster: poster,
                backdrop: item.backdrop_path ? ('https://image.tmdb.org/t/p/w1280' + item.backdrop_path) : '',
                desc: item.overview || 'Sinopsis oficial en español disponible al reproducir.',
                ytTrailer: '',
                seasons: isTv ? 1 : null,
                episodesPerSeason: isTv ? [10] : null
              };
            });
            if(page === 1){
              activeItemsList = fbMapped;
            } else {
              fbMapped.forEach(function(m){
                if(!activeItemsList.some(function(cur){ return isSameMediaItem(cur, m); })){
                  activeItemsList.push(m);
                }
              });
            }
            var displayedFb = applySortAndRating(activeItemsList);
            renderCatalog(displayedFb, false);
            setResultsStatus(displayedFb.length);
            var lwFb = document.getElementById('loadMoreWrap');
            if(lwFb && fbData && typeof fbData.total_pages === 'number' && page >= fbData.total_pages){
              lwFb.style.display = 'none';
            }
            resetLoadMoreButtonState();
          })
          .catch(function(){
            resetLoadMoreButtonState();
          });
        return;
      }

      if(appendToCurated){
        mapped.forEach(function(m){
          var exists = activeItemsList.some(function(cur){ return isSameMediaItem(cur, m); });
          if(!exists){
            activeItemsList.push(m);
          }
        });
        var displayed = applySortAndRating(activeItemsList);
        renderCatalog(displayed, false);
        setResultsStatus(displayed.length);
      } else {
        if(page === 1){
          activeItemsList = mapped;
          var displayedP1 = applySortAndRating(activeItemsList);
          renderCatalog(displayedP1, false);
          setResultsStatus(displayedP1.length);
        } else {
          var addedCount = 0;
          mapped.forEach(function(m){
            var exists = activeItemsList.some(function(cur){ return isSameMediaItem(cur, m); });
            if(!exists){
              activeItemsList.push(m);
              addedCount++;
            }
          });
          var displayedMore = applySortAndRating(activeItemsList);
          if(currentSortBy !== 'popularity.desc' || currentMinRating > 0){
            renderCatalog(displayedMore, false);
          } else {
            renderCatalog(mapped, true);
          }
          setResultsStatus(displayedMore.length);
          if(addedCount === 0){
            var lwEmpty = document.getElementById('loadMoreWrap');
            if(lwEmpty) lwEmpty.style.display = 'none';
            showCinemaToast('🏁 Ya viste todos los títulos disponibles en esta sección.', 'info');
          }
        }
      }
      var lwEnd = document.getElementById('loadMoreWrap');
      if(lwEnd && page >= maxTotalPages){
        lwEnd.style.display = 'none';
      }
      resetLoadMoreButtonState();
    })
    .catch(function(err){
      console.warn('Error fetching category page:', err);
      resetLoadMoreButtonState();
    });
}

function loadMoreContent(){
  if(isFetchingMore) return;
  isFetchingMore = true;
  currentPage++;
  updatePageBadge(currentPage);

  var btn = document.getElementById('loadMoreBtn');
  var label = document.getElementById('loadMoreLabel');
  var icon = document.getElementById('loadMoreIcon');
  if(label) label.innerText = 'Cargando más títulos de TMDB...';
  if(icon) icon.innerText = '⏳';

  fetchCategoryPage(currentCategory, currentPage, false);
}

function resetLoadMoreButtonState(){
  isFetchingMore = false;
  var label = document.getElementById('loadMoreLabel');
  var icon = document.getElementById('loadMoreIcon');
  if(label) label.innerText = 'Cargar Más Películas y Series';
  if(icon) icon.innerText = '➕';
}

function updatePageBadge(pg){
  var span = document.getElementById('currentPageSpan');
  if(span) span.innerText = pg;
}

function onSearchInput(query){
  clearTimeout(searchDebounceTimer);
  clearTimeout(autocompleteTimer);
  var q = (query || '').trim();
  var loadWrap = document.getElementById('loadMoreWrap');

  if(!q){
    lastSearchResults = null;
    renderRecentSearchDropdown();
    var isFavTab = (currentCategory === 'favorites');
    if(loadWrap) loadWrap.style.display = (isFavTab || activeActorFilter) ? 'none' : 'block';
    if(!activeActorFilter){
      syncHomeHubVisibility(currentCategory === 'all', CATEGORY_TITLES[currentCategory] || CATEGORY_TITLES.all);
    }
    var srcList = isFavTab ? getFavorites() : activeItemsList;
    var displayed = applySortAndRating(srcList);
    renderCatalog(displayed, false);
    if(isFavTab){
      setResultsStatus(displayed.length, 'en Mi Lista');
    } else {
      setResultsStatus(displayed.length);
    }
    return;
  }

  // Show instant autocomplete dropdown without wiping the grid while typing
  if(q.length >= 2){
    autocompleteTimer = setTimeout(function(){
      fetchAutocompleteSuggestions(q);
    }, 220);
  }
}

function triggerUniversalSearch(){
  var input = document.getElementById('catalogSearchInput');
  if(!input) return;
  var q = (input.value || '').trim();
  if(q){
    hideSearchDropdown();
    saveRecentSearch(q);
    fetchLiveTmdbSearch(q);
  }
}

function fetchLiveTmdbSearch(q){
  var mySearchReq = ++catalogRequestId;
  var grid = document.getElementById('catalogGrid');
  var countEl = document.getElementById('resultsCount');
  var loadWrap = document.getElementById('loadMoreWrap');
  if(loadWrap) loadWrap.style.display = 'none';

  hideActorBanner();
  syncHomeHubVisibility(false, '<span>🔍</span> <span>Resultados para "' + escapeHtml(q) + '"</span>');
  renderCatalogSkeletons(12);
  setResultsStatus('Consultando base de datos mundial...', '');

  var cleanQ = (q || '').trim();
  var isPureYear = /^(19\d{2}|20\d{2})$/.test(cleanQ);

  var searchPromise;
  if(isPureYear){
    var yNum = parseInt(cleanQ, 10);
    var mUrl = 'https://api.themoviedb.org/3/discover/movie?api_key=' + TMDB_KEY + '&primary_release_year=' + yNum + '&sort_by=popularity.desc&language=es-MX&page=1';
    var tUrl = 'https://api.themoviedb.org/3/discover/tv?api_key=' + TMDB_KEY + '&first_air_date_year=' + yNum + '&sort_by=popularity.desc&language=es-MX&page=1';
    searchPromise = Promise.all([
      fetch(mUrl).then(function(r){ return r.json(); }),
      fetch(tUrl).then(function(r){ return r.json(); })
    ]).then(function(resps){
      var raw = [];
      (resps[0].results || []).forEach(function(x){ x.media_type = 'movie'; raw.push(x); });
      (resps[1].results || []).forEach(function(x){ x.media_type = 'tv'; raw.push(x); });
      raw.sort(function(a,b){ return (b.popularity || 0) - (a.popularity || 0); });
      return { results: raw };
    });
  } else {
    var url = 'https://api.themoviedb.org/3/search/multi?api_key=' + TMDB_KEY + '&query=' + encodeURIComponent(cleanQ) + '&language=es-MX&include_adult=false';
    searchPromise = fetch(url).then(function(res){ return res.json(); });
  }

  searchPromise
    .then(function(data){
      if(mySearchReq !== catalogRequestId) return;
      var raw = data.results || [];
      var valid = raw.filter(function(item){
        return (item.media_type === 'movie' || item.media_type === 'tv') && (item.poster_path || item.backdrop_path);
      });

      if(valid.length === 0){
        var localMatches = activeItemsList.filter(function(m){
          return Boolean(m && m.title && String(m.title).toLowerCase().indexOf(q.toLowerCase()) !== -1);
        });
        if(localMatches.length > 0){
          lastSearchResults = localMatches;
          renderCatalog(localMatches, false);
          setResultsStatus(localMatches.length, 'encontrados');
        } else {
          lastSearchResults = [];
          if(grid){
            grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:50px 20px;color:#94a3b8;font-size:14px;background:rgba(15,23,42,0.6);border-radius:16px;"><div style="font-size:28px;margin-bottom:8px;">🔍</div>No se encontraron resultados para "<strong>' + escapeHtml(q) + '</strong>". Intenta con otro término o revisa la ortografía.</div>';
          }
          setResultsStatus(0, 'resultados');
        }
        return;
      }

      var mapped = valid.map(function(item){
        var isTv = item.media_type === 'tv';
        var title = isTv ? (item.name || item.original_name) : (item.title || item.original_title);
        var date = isTv ? (item.first_air_date || '') : (item.release_date || '');
        var year = date ? parseInt(date.substring(0, 4), 10) : 2024;
        var poster = item.poster_path 
          ? 'https://image.tmdb.org/t/p/w500' + item.poster_path 
          : (item.backdrop_path ? 'https://image.tmdb.org/t/p/w500' + item.backdrop_path : 'assets/brand_avatar.jpg');

        var isFuture = (date && /^\d{4}-\d{2}-\d{2}$/.test(date)) ? (date > getTodayIsoDate()) : (year > new Date().getFullYear());
        var badgeText = isFuture ? ('PRÓXIMO ' + year) : '4K UHD';
        var isKoreanDorama = (item.original_language === 'ko') || 
                             (Array.isArray(item.origin_country) && item.origin_country.indexOf('KR') !== -1);

        return {
          id: 'tmdb_' + item.id,
          tmdbId: item.id,
          imdbId: null,
          type: isTv ? 'tv' : 'movie',
          title: title,
          year: year || 2024,
          releaseDate: date || '',
          platform: isKoreanDorama ? 'K-Dorama Coreano' : (isFuture ? 'Próximo Estreno (' + year + ')' : 'Catálogo Mundial TMDB'),
          rating: item.vote_average ? item.vote_average.toFixed(1) : '7.5',
          quality: badgeText,
          lang: isKoreanDorama ? 'Coreano / Sub Español' : 'Latino / Sub / Cast',
          isKdorama: isKoreanDorama,
          originalLanguage: item.original_language || '',
          originCountry: item.origin_country || [],
          genres: ['universal', item.media_type, isKoreanDorama ? 'kdoramas' : ''],
          poster: poster,
          backdrop: item.backdrop_path ? ('https://image.tmdb.org/t/p/w1280' + item.backdrop_path) : '',
          desc: (isFuture ? '[AÚN NO ESTRENADA EN CINES] ' : '') + (item.overview || 'Sinopsis oficial en español disponible al reproducir.'),
          ytTrailer: '',
          seasons: isTv ? 1 : null,
          episodesPerSeason: isTv ? [10] : null
        };
      });

      if(q.toLowerCase().indexOf('mario') !== -1){
        var officialMario = catalog.find(function(m){ return m.id === 'super_mario_bros_2023'; });
        if(officialMario && !mapped.some(function(x){ return isSameMediaItem(x, officialMario); })){
          mapped.unshift(officialMario);
        }
      }
      lastSearchResults = mapped;
      var sortedSearch = applySortAndRating(mapped);
      renderCatalog(sortedSearch, false);
      setResultsStatus(sortedSearch.length, 'resultados mundiales');
    })
    .catch(function(err){
      console.warn('TMDB live search error, fallback:', err);
      var localMatches = activeItemsList.filter(function(m){
        return Boolean(m && m.title && String(m.title).toLowerCase().indexOf(q.toLowerCase()) !== -1);
      });
      renderCatalog(localMatches, false);
    });
}



// ==========================================
// COMPATIBLE PLAYBACK & OPTIONAL STRICT SANDBOX ENGINE
// ==========================================
// Default false (Compatible Mode): allows Embed69 (vidhide/voe/streamwish), VidLink Pro 4K,
// and VidSrc ME to play cleanly without triggering "Disable Sandbox" errors.
// Page-level window.open guardian in <head> still blocks unwanted page redirects.
var isAdShieldActive = false;

function toggleAdShield(){
  var iframe = document.getElementById('cinemaIframe');
  var btn = document.getElementById('adShieldBtn');
  isAdShieldActive = !isAdShieldActive;

  if(iframe){
    if(isAdShieldActive){
      iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-presentation allow-downloads');
    } else {
      iframe.removeAttribute('sandbox');
    }
  }

  if(btn){
    if(isAdShieldActive){
      btn.innerHTML = '🔒 Sandbox Estricto: ON';
      btn.style.color = '#fbbf24';
      btn.style.borderColor = 'rgba(251,191,36,0.5)';
      btn.style.boxShadow = '0 0 12px rgba(251,191,36,0.25)';
    } else {
      btn.innerHTML = '🎬 Reproducción: COMPATIBLE';
      btn.style.color = '#34d399';
      btn.style.borderColor = 'rgba(52,211,153,0.45)';
      btn.style.boxShadow = 'none';
    }
  }

  showCinemaToast(isAdShieldActive
    ? '🔒 Sandbox estricto activado (algunos servidores como VidLink pueden pedir desactivarlo).'
    : '🎬 Modo Compatible activado: Embed69, VidLink 4K y VidSrc desbloqueados.', 'info');
  loadVideoSource();
}

// Cinema Mode
var cinemaLightsOn = true;
function toggleCinemaLights(){
  cinemaLightsOn = !cinemaLightsOn;
  var btn = document.getElementById('cinemaLightsBtn');
  if(!cinemaLightsOn){
    document.body.classList.add('cinema-lights-dimmed');
    if(btn) btn.innerHTML = '💡 Modo Cine: ON (Luces Apagadas)';
  } else {
    document.body.classList.remove('cinema-lights-dimmed');
    if(btn) btn.innerHTML = '💡 Modo Cine: OFF';
  }
}

function theaterFullscreen(){
  var videoWrap = document.getElementById('videoWrap');
  var iframe = document.getElementById('cinemaIframe');
  var btn = document.getElementById('fullscreenToggleBtn');
  var floatingExitBtn = document.getElementById('exitFsFloatingBtn');
  var target = videoWrap || iframe;
  if(!target) return;

  var isNativeFs = !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement);
  var isPseudoFs = videoWrap && videoWrap.classList.contains('is-pseudo-fullscreen');

  function updateFsUI(active){
    if(btn){
      btn.innerHTML = active ? '✖ Salir de Pantalla Completa (ESC)' : '⛶ Pantalla Completa (F)';
      btn.style.color = active ? '#f43f5e' : '';
    }
    if(floatingExitBtn){
      floatingExitBtn.style.display = active ? 'inline-flex' : 'none';
    }
    if(active){
      document.body.classList.add('in-fullscreen-mode');
    } else {
      document.body.classList.remove('in-fullscreen-mode');
    }
    if(typeof applyCinemaMiniState === 'function') applyCinemaMiniState();
  }

  // If currently in fullscreen, exit both native and pseudo
  if(isNativeFs || isPseudoFs){
    if(isPseudoFs && videoWrap){
      videoWrap.classList.remove('is-pseudo-fullscreen');
    }
    if(isNativeFs){
      if(document.exitFullscreen){
        document.exitFullscreen().catch(function(){});
      } else if(document.webkitExitFullscreen){
        document.webkitExitFullscreen();
      } else if(document.mozCancelFullScreen){
        document.mozCancelFullScreen();
      } else if(document.msExitFullscreen){
        document.msExitFullscreen();
      }
    }
    updateFsUI(false);
    return;
  }

  // Try Native HTML5 Fullscreen with progressive fallbacks
  var p = null;
  if(target.requestFullscreen){
    p = target.requestFullscreen();
  } else if(target.webkitRequestFullscreen){
    p = target.webkitRequestFullscreen();
  } else if(target.mozRequestFullScreen){
    p = target.mozRequestFullScreen();
  } else if(target.msRequestFullscreen){
    p = target.msRequestFullscreen();
  } else if(iframe && iframe.requestFullscreen){
    p = iframe.requestFullscreen();
  }

  if(p && typeof p.then === 'function'){
    p.then(function(){
      updateFsUI(true);
    }).catch(function(err){
      console.warn('Native Fullscreen blocked or restricted by browser, switching smoothly to 100% Pseudo Fullscreen:', err);
      if(videoWrap){
        videoWrap.classList.add('is-pseudo-fullscreen');
        updateFsUI(true);
      }
    });
  } else {
    // Fallback for browsers without Promise (e.g. iOS Safari)
    setTimeout(function(){
      var nowFs = !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement);
      if(!nowFs && videoWrap){
        videoWrap.classList.add('is-pseudo-fullscreen');
        updateFsUI(true);
      } else {
        updateFsUI(nowFs);
      }
    }, 150);
  }
}

// Global Fullscreen Event Listeners to keep UI synchronized
document.addEventListener('fullscreenchange', function(){
  var isFs = !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement);
  var videoWrap = document.getElementById('videoWrap');
  var btn = document.getElementById('fullscreenToggleBtn');
  var floatingExitBtn = document.getElementById('exitFsFloatingBtn');

  if(!isFs && videoWrap && videoWrap.classList.contains('is-pseudo-fullscreen')){
    videoWrap.classList.remove('is-pseudo-fullscreen');
  }

  if(btn){
    btn.innerHTML = isFs ? '✖ Salir de Pantalla Completa (ESC)' : '⛶ Pantalla Completa (F)';
    btn.style.color = isFs ? '#f43f5e' : '';
  }
  if(floatingExitBtn){
    floatingExitBtn.style.display = isFs ? 'inline-flex' : 'none';
  }
  if(isFs){
    document.body.classList.add('in-fullscreen-mode');
  } else {
    document.body.classList.remove('in-fullscreen-mode');
  }
});
document.addEventListener('webkitfullscreenchange', function(){ document.dispatchEvent(new Event('fullscreenchange')); });
document.addEventListener('mozfullscreenchange', function(){ document.dispatchEvent(new Event('fullscreenchange')); });

// Keyboard & Smart TV Shortcuts: 'F' Fullscreen, '[' / ']' Episodes, 'ESC' Close Modals/Fullscreen
document.addEventListener('keydown', function(e){
  var activeTag = (document.activeElement && document.activeElement.tagName) ? document.activeElement.tagName.toLowerCase() : '';
  if(e.key === 'Escape'){
    hideSearchDropdown();
    closeEcoDropdown();
    closeMobileDrawer();
    closeQuickInfo();
    closeDownloadModal();
    closeBackupModal();
    var am = document.getElementById('androidInstallModal');
    var im = document.getElementById('iosInstallModal');
    if(am) am.style.display = 'none';
    if(im) im.style.display = 'none';
    var videoWrap = document.getElementById('videoWrap');
    if(videoWrap && videoWrap.classList.contains('is-pseudo-fullscreen')){
      videoWrap.classList.remove('is-pseudo-fullscreen');
      var btn = document.getElementById('fullscreenToggleBtn');
      if(btn) {
        btn.innerHTML = '⛶ Pantalla Completa (F)';
        btn.style.color = '';
      }
      var floatingExitBtn = document.getElementById('exitFsFloatingBtn');
      if(floatingExitBtn) floatingExitBtn.style.display = 'none';
      document.body.classList.remove('in-fullscreen-mode');
      if(typeof applyCinemaMiniState === 'function') applyCinemaMiniState();
    }
    return;
  }
  if(activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') return;

  if(e.key === 'f' || e.key === 'F'){
    if(!isTheaterOpen) return;
    e.preventDefault();
    theaterFullscreen();
  } else if(e.key === '['){
    if(!isTheaterOpen) return;
    e.preventDefault();
    prevEpisode();
  } else if(e.key === ']'){
    if(!isTheaterOpen) return;
    e.preventDefault();
    nextEpisode();
  } else if(e.key === '/'){
    e.preventDefault();
    focusQuickSearch();
  }
});

// ==========================================
// 24/7 LOFI RADIO ENGINE
// ==========================================
var radioChannels = {
  lofi: { name: 'Canal: Lofi Hip Hop Study & Code Beats', streamUrl: 'https://streams.fluxfm.de/Chillhop/mp3-128/' },
  synthwave: { name: 'Canal: Cyberpunk Synthwave & Retrowave', streamUrl: 'https://stream.nightride.fm/nightride.mp3' },
  ambient: { name: 'Canal: Deep Space Chill & Ambient', streamUrl: 'https://stream.nightride.fm/chillsynth.mp3' },
  chiptune: { name: 'Canal: Retro Vaporwave & Arcade Beats', streamUrl: 'https://stream.nightride.fm/datawave.mp3' }
};
var currentRadioKey = 'lofi';
var isRadioPlaying = false;
var radioAudio = document.getElementById('radioAudio');
if(radioAudio) radioAudio.volume = 0.7;

function switchRadioChannel(chKey, btn){
  currentRadioKey = chKey;
  document.querySelectorAll('.channel-btn').forEach(function(b){ b.classList.remove('active'); });
  if(btn) btn.classList.add('active');
  var ch = radioChannels[chKey] || radioChannels.lofi;
  var label = document.getElementById('currentRadioChannelLabel');
  if(label) label.innerText = ch.name;
  if(isRadioPlaying && radioAudio){
    radioAudio.src = ch.streamUrl;
    radioAudio.play().catch(function(){
      showCinemaToast('⚠️ No se pudo conectar a esa estación. Prueba otro canal de Radio.', 'error');
    });
  }
}

function toggleRadio(){
  if(!radioAudio) radioAudio = document.getElementById('radioAudio');
  if(!radioAudio) return;
  var playBtn = document.getElementById('radioPlayBtn');
  var icon = document.getElementById('radioIcon');
  var label = document.getElementById('radioBtnLabel');

  if(!isRadioPlaying){
    var ch = radioChannels[currentRadioKey] || radioChannels.lofi;
    radioAudio.src = ch.streamUrl;
    radioAudio.play().then(function(){
      isRadioPlaying = true;
      if(icon) icon.innerText = '⏸️';
      if(label) label.innerText = 'Pausar';
      if(playBtn) playBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)';
      var rDot = document.getElementById('navRadioDot');
      if(rDot) rDot.style.display = 'block';
    }).catch(function(){
      showCinemaToast('⚠️ No se pudo iniciar la radio ahora mismo. Toca de nuevo o prueba otra estación.', 'error');
    });
  } else {
    radioAudio.pause();
    radioAudio.removeAttribute('src');
    radioAudio.load();
    isRadioPlaying = false;
    if(icon) icon.innerText = '▶️';
    if(label) label.innerText = 'Radio';
    if(playBtn) playBtn.style.background = 'linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%)';
    var rDotOff = document.getElementById('navRadioDot');
    if(rDotOff) rDotOff.style.display = 'none';
  }
}

function setRadioVolume(val){
  if(radioAudio) radioAudio.volume = parseFloat(val);
}


// ==========================================
// PWA INSTALLATION & CONTROLLER ENGINE
// ==========================================
var deferredPwaPrompt = null;

window.addEventListener('beforeinstallprompt', function(e){
  e.preventDefault();
  deferredPwaPrompt = e;
});

window.addEventListener('appinstalled', function(){
  console.log('🎉 [DuarteCinema PWA] Aplicación instalada con éxito en el sistema!');
  deferredPwaPrompt = null;
  var btn = document.getElementById('pwaHeaderBtn');
  if(btn){
    btn.innerHTML = '✅ <span>App Instalada</span>';
    btn.style.borderColor = 'rgba(52,211,153,0.5)';
    btn.style.color = '#34d399';
  }
});

function openDownloadModal(){
  var m = document.getElementById('downloadCenterModal');
  if(m) m.style.display = 'flex';
}

function closeDownloadModal(){
  var m = document.getElementById('downloadCenterModal');
  if(m) m.style.display = 'none';
}

function showIosInstallModal(){
  var m = document.getElementById('iosInstallModal');
  if(m) m.style.display = 'flex';
}

function showAndroidInstallModal(){
  var m = document.getElementById('androidInstallModal');
  if(m) m.style.display = 'flex';
}

function triggerPwaInstall(){
  if(deferredPwaPrompt){
    deferredPwaPrompt.prompt();
    deferredPwaPrompt.userChoice.then(function(choiceResult){
      if(choiceResult.outcome === 'accepted'){
        console.log('El usuario aceptó instalar la app DuarteCinema');
      }
      deferredPwaPrompt = null;
    });
  } else {
    var isIos = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    if(isIos){
      showIosInstallModal();
    } else {
      var isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
      if(isStandalone){
        showCinemaToast('✅ Ya estás usando DuarteCinema desde la Aplicación Oficial.', 'success');
      } else {
        showAndroidInstallModal();
      }
    }
  }
}

// Initial Boot & Master Upgrade Initializer
document.addEventListener('DOMContentLoaded', function(){
  initCinemaSelfHealer();
  var cinemaFrame = document.getElementById('cinemaIframe');
  if(cinemaFrame){
    cinemaFrame.addEventListener('load', onIframeStreamLoaded);
    cinemaFrame.addEventListener('error', onIframeStreamError);
  }
  var isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
  var pwaBtn = document.getElementById('pwaHeaderBtn');
  if(pwaBtn && isStandalone){
    pwaBtn.innerHTML = '✅ <span>App Instalada</span>';
    pwaBtn.style.borderColor = 'rgba(52,211,153,0.5)';
    pwaBtn.style.color = '#34d399';
  }

  syncServerButtonHighlight();
  syncLanguageButtonHighlight();
  initCinemaMiniPlayer();
  initNetflixContinuity();

  activeItemsList = catalog.slice();
  renderCatalog(activeItemsList, false);

  // Check shareable deep link (?id=533535&type=movie or ?id=66732&type=tv&s=1&e=2) or PWA shortcut (?cat=...)
  var sp = null;
  try { sp = new URLSearchParams(window.location.search); } catch(e){}
  var deepId = sp ? sp.get('id') : null;
  var deepType = sp ? (sp.get('type') || 'movie') : 'movie';
  var deepSeason = sp ? (parseInt(sp.get('s') || '1', 10) || 1) : 1;
  var deepEp = sp ? (parseInt(sp.get('e') || '1', 10) || 1) : 1;
  var initCat = sp ? sp.get('cat') : null;

  if(deepId && /^\d+$/.test(deepId)){
    // Only auto-open the theater player when entering via a direct shared link
    bootFromDeepLink(parseInt(deepId, 10), deepType === 'tv' ? 'tv' : 'movie', deepSeason, deepEp);
  } else {
    // My Netflix Home Hub: start cleanly on Mi Lista + Continuar Viendo without auto-playing any video
    isTheaterOpen = false;
    var region = document.getElementById('cinemaPlayerRegion');
    if(region) region.style.display = 'none';
  }

  if(initCat === 'favs' || initCat === 'favorites'){
    filterFavorites(null);
  } else if(initCat && initCat !== 'all'){
    filterCatalog(initCat, null);
  } else {
    fetchCategoryPage('all', 1, true);
  }

  // Initialize My Netflix Home Hub Components
  renderMyListShowcase();
  renderContinueWatching();
  renderHorizontalShelves();
  updateFavoritesUI();
});

// ==========================================
// MASTER UPGRADE: HERO BILLBOARD, SHELVES, FAVORITES & MODAL
// ==========================================

var HERO_ITEMS = [
  {
    id: "squid_game_hero",
    tmdbId: 93405,
    imdbId: "tt10919420",
    type: "tv",
    title: "El Juego del Calamar (Squid Game)",
    tag: "🇰🇷 #1 EN K-DORAMAS MUNDIALES",
    year: 2024,
    platform: "Netflix Originals",
    rating: 8.0,
    quality: "4K UHD",
    lang: "Coreano / Sub Español",
    isKdorama: true,
    genres: ["kdoramas", "series", "drama", "suspenso"],
    backdrop: "https://image.tmdb.org/t/p/w1280/2meX1nMdScFOoV4370rqHWKmXhY.jpg",
    poster: "https://image.tmdb.org/t/p/w500/xx3Zurg2mVep7UhXAjeYuetOvsB.jpg",
    desc: "Cientos de jugadores con problemas económicos aceptan una extraña invitación para competir en juegos infantiles. Adentro les espera un premio tentador y apuestas mortales.",
    seasons: 2,
    episodesPerSeason: [9, 6]
  },
  {
    id: "gladiator_2_hero",
    tmdbId: 558449,
    imdbId: "tt9218128",
    type: "movie",
    title: "Gladiador II (2024)",
    tag: "⚔️ ESTRENO MUNDIAL EN CINES",
    year: 2024,
    platform: "Paramount Pictures",
    rating: 7.8,
    quality: "4K UHD",
    lang: "Latino / Castellano / Sub",
    genres: ["accion", "drama", "historia"],
    backdrop: "https://image.tmdb.org/t/p/w1280/tOqIwliWMovSIZ9DyvHcHI7p2im.jpg",
    poster: "https://image.tmdb.org/t/p/w500/fbcs5AxrdXwyj1b8bGGMgC9kXrM.jpg",
    desc: "Años después de presenciar la muerte del admirado Máximo a manos de su tío, Lucio debe entrar en el Coliseo tras ser testigo de la conquista de su hogar por parte de los tiranos emperadores de Roma."
  },
  {
    id: "deadpool_wolverine_hero",
    tmdbId: 533535,
    imdbId: "tt6263850",
    type: "movie",
    title: "Deadpool & Wolverine",
    tag: "🦸 MARVEL STUDIOS ÉXITO HISTÓRICO",
    year: 2024,
    platform: "Disney+ / Marvel",
    rating: 7.7,
    quality: "4K UHD",
    lang: "Latino / Castellano / Sub",
    genres: ["accion", "comedia", "marvel"],
    backdrop: "https://image.tmdb.org/t/p/w1280/by8z9Fe8y7p4jo2YlW2SZDnptyT.jpg",
    poster: "https://image.tmdb.org/t/p/w500/6aY3OzCIdxoBMYdiH5s17rWFFFA.jpg",
    desc: "Un apático Wade Wilson se afana en la vida civil con sus días como el mercenario moralmente flexible, Deadpool, atrás. Pero cuando su mundo natal se enfrenta a una amenaza existencial, Wade debe volver a ponerse el traje con Wolverine."
  },
  {
    id: "true_beauty_hero",
    tmdbId: 112888,
    imdbId: "tt13274038",
    type: "tv",
    title: "Belleza Verdadera (True Beauty)",
    tag: "💖 ROMANCE & COMEDIA K-DORAMA",
    year: 2020,
    platform: "tvN / Max",
    rating: 8.4,
    quality: "Full HD",
    lang: "Coreano / Sub Español",
    isKdorama: true,
    genres: ["kdoramas", "romance", "comedia"],
    backdrop: "https://image.tmdb.org/t/p/w1280/3E1GroTJCRdIYHa5n62GqjmqxQR.jpg",
    poster: "https://image.tmdb.org/t/p/w500/mNzfhBMtuRSayDNiIad2xDCHjvM.jpg",
    desc: "Una estudiante de secundaria insegura sobre su apariencia se convierte en una 'diosa' de la escuela gracias a sus habilidades con el maquillaje, enamorando a dos apuestos compañeros mientras guarda su secreto.",
    seasons: 1,
    episodesPerSeason: [16]
  },
  {
    id: "dune_part_2_hero",
    tmdbId: 693134,
    imdbId: "tt15239678",
    type: "movie",
    title: "Dune: Parte Dos",
    tag: "🌌 CIENCIA FICCIÓN OBRA MAESTRA",
    year: 2024,
    platform: "Warner Bros / HBO Max",
    rating: 8.2,
    quality: "4K IMAX",
    lang: "Latino / Castellano / Sub",
    genres: ["ciencia-ficcion", "aventura", "drama"],
    backdrop: "https://image.tmdb.org/t/p/w1280/eZ239CUp1d6OryZEBPnO2n87gMG.jpg",
    poster: "https://image.tmdb.org/t/p/w500/6o5cJjA4srfvU52UKWaqPUuPPgl.jpg",
    desc: "Paul Atreides se une a Chani y los Fremen mientras busca venganza contra los conspiradores que destruyeron a su familia, enfrentando una elección entre el amor de su vida y el destino del universo."
  }
];

var activeSpotlightItems = [];
var activeSpotlightIdx = 0;

function getMyListShowcaseItems(){
  var favs = getFavorites();
  if(favs.length > 0){
    // Show user's saved Mi Lista first; if fewer than 6, pad smoothly with curated picks so the Netflix row always looks rich
    var seen = {};
    var combined = [];
    favs.forEach(function(it){
      if(!it) return;
      var k = getMediaKey(it);
      if(!seen[k]){ seen[k] = true; combined.push(it); }
    });
    if(combined.length < 6){
      HERO_ITEMS.concat(catalog.slice(0, 8)).forEach(function(it){
        if(combined.length >= 8 || !it) return;
        var k = getMediaKey(it);
        if(!seen[k]){ seen[k] = true; combined.push(it); }
      });
    }
    return { items: combined, isUserList: true, favCount: favs.length };
  }
  // Starter curated showcase when Mi Lista is still empty
  var starter = HERO_ITEMS.slice();
  var seenS = {};
  starter.forEach(function(it){ seenS[getMediaKey(it)] = true; });
  catalog.slice(0, 8).forEach(function(it){
    if(starter.length >= 8 || !it) return;
    var k = getMediaKey(it);
    if(!seenS[k]){ seenS[k] = true; starter.push(it); }
  });
  return { items: starter, isUserList: false, favCount: 0 };
}

function updateMyListSpotlightDetails(){
  var item = activeSpotlightItems[activeSpotlightIdx];
  if(!item) return;
  var metaEl = document.getElementById('mlDetailMeta');
  var descEl = document.getElementById('mlDetailDesc');
  var favBtn = document.getElementById('mlDetailFavBtn');

  var parts = [];
  if(item.platform) parts.push(item.platform);
  if(item.year) parts.push(String(item.year));
  parts.push(item.type === 'tv' ? ('Serie' + (item.seasons ? (' · ' + item.seasons + (item.seasons === 1 ? ' Temporada' : ' Temporadas')) : '')) : 'Película');
  if(item.rating) parts.push('⭐ ' + (typeof item.rating === 'number' ? item.rating.toFixed(1) : item.rating));
  parts.push(item.quality || '4K UHD');

  if(metaEl) metaEl.textContent = parts.join('  •  ');
  if(descEl) descEl.textContent = item.desc || 'Toca para reproducir al instante en el mejor servidor disponible en Español Latino.';
  if(favBtn){
    var fav = isFavorite(item);
    favBtn.innerHTML = fav ? '<span>❤️</span> <span>En Mi Lista</span>' : '<span>🤍</span> <span>+ Mi Lista</span>';
    favBtn.style.borderColor = fav ? 'rgba(244,63,94,0.65)' : 'rgba(255,255,255,0.2)';
    favBtn.style.color = fav ? '#fda4af' : '#f1f5f9';
  }
}

function focusMyListCard(idx){
  if(idx < 0 || idx >= activeSpotlightItems.length) return;
  activeSpotlightIdx = idx;
  var row = document.getElementById('myListSpotlightRow');
  if(row){
    row.querySelectorAll('.ml-card').forEach(function(el, i){
      el.classList.toggle('is-expanded', i === idx);
    });
  }
  updateMyListSpotlightDetails();
}

function renderMyListShowcase(){
  var row = document.getElementById('myListSpotlightRow');
  var hintEl = document.getElementById('myListSectionHint');
  if(!row) return;

  var data = getMyListShowcaseItems();
  activeSpotlightItems = data.items;
  if(activeSpotlightIdx >= activeSpotlightItems.length) activeSpotlightIdx = 0;

  if(hintEl){
    hintEl.textContent = data.isUserList
      ? (data.favCount + (data.favCount === 1 ? ' guardado' : ' guardados'))
      : 'Destacados · Toca ❤️ para armar tu lista';
  }

  row.innerHTML = '';
  activeSpotlightItems.forEach(function(item, idx){
    var card = document.createElement('div');
    card.className = 'ml-card' + (idx === activeSpotlightIdx ? ' is-expanded' : '');
    card.setAttribute('tabindex', '0');

    var backdropSrc = item.backdrop || item.poster || 'assets/brand_avatar.jpg';
    var posterSrc = item.poster || item.backdrop || 'assets/brand_avatar.jpg';
    var subtag = item.type === 'tv' ? 'SERIE · LATINO AUTO' : 'PELÍCULA · LATINO AUTO';
    var favMark = isFavorite(item) ? '<span class="ml-card-badge">❤️ MI LISTA</span>' : (idx === 0 ? '<span class="ml-card-badge">TOP</span>' : '');
    var safeTitle = escapeHtml(item.title);

    card.innerHTML = `
      <img class="ml-card-img ml-card-backdrop" src="${escapeHtml(backdropSrc)}" alt="${safeTitle}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${escapeHtml(posterSrc)}';">
      <img class="ml-card-img ml-card-poster" src="${escapeHtml(posterSrc)}" alt="${safeTitle}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='assets/brand_avatar.jpg';">
      <div class="ml-card-scrim"></div>
      ${favMark}
      <div class="ml-card-title-wrap">
        <div class="ml-card-subtag">${subtag}</div>
        <div class="ml-card-title">${safeTitle}</div>
      </div>
    `;

    card.addEventListener('mouseenter', function(){ focusMyListCard(idx); });
    card.addEventListener('focus', function(){ focusMyListCard(idx); });
    card.addEventListener('click', function(){
      focusMyListCard(idx);
      selectMedia(item, { recordHistory: true, scroll: true });
    });
    card.addEventListener('keydown', function(ev){
      if(ev.key === 'Enter' || ev.key === ' '){
        ev.preventDefault();
        selectMedia(item, { recordHistory: true, scroll: true });
      }
    });
    row.appendChild(card);
  });

  updateMyListSpotlightDetails();
}

function playActiveSpotlightItem(){
  var item = activeSpotlightItems[activeSpotlightIdx];
  if(!item) return;
  selectMedia(item, { recordHistory: true, scroll: true });
}

function toggleActiveSpotlightFav(){
  var item = activeSpotlightItems[activeSpotlightIdx];
  if(!item) return;
  toggleFavorite(item);
  renderMyListShowcase();
}

function infoActiveSpotlightItem(){
  var item = activeSpotlightItems[activeSpotlightIdx];
  if(!item) return;
  openQuickInfo(item);
}


// ==========================================
// FAVORITES (MI LISTA) WITH LOCALSTORAGE
// ==========================================
function getFavorites(){
  try {
    var parsed = JSON.parse(localStorage.getItem('duartecinema_favorites') || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch(e) {
    return [];
  }
}

function saveFavorites(list){
  try {
    localStorage.setItem('duartecinema_favorites', JSON.stringify(list));
  } catch(e) {}
  updateFavoritesUI();
}

function isFavorite(itemOrId){
  if(!itemOrId) return false;
  var favs = getFavorites();
  if(typeof itemOrId === 'object'){
    return favs.some(function(x){ return isSameMediaItem(x, itemOrId); });
  }
  return favs.some(function(x){
    return x && ((x.id && x.id === itemOrId) || (x.tmdbId && String(x.tmdbId) === String(itemOrId)));
  });
}

function toggleFavorite(item, event){
  if(event) {
    event.stopPropagation();
    event.preventDefault();
  }
  if(!item) return;
  var favs = getFavorites();
  var idx = favs.findIndex(function(x){
    return isSameMediaItem(x, item);
  });
  var added = false;
  if(idx !== -1){
    favs.splice(idx, 1);
  } else {
    favs.unshift(item);
    added = true;
  }
  saveFavorites(favs);
  updateDetailFavButton();
  showCinemaToast(added ? ('❤️ "' + item.title + '" guardado en Mi Lista.') : ('🗑️ "' + item.title + '" quitado de Mi Lista.'), added ? 'success' : 'info');

  if(currentCategory === 'favorites'){
    var displayedFavs = applySortAndRating(favs);
    renderCatalog(displayedFavs, false);
    setResultsStatus(displayedFavs.length, 'en Mi Lista');
  }
}

function updateFavoritesUI(){
  var favs = getFavorites();
  var countSpan = document.getElementById('favCountPill');
  if(countSpan) countSpan.innerText = favs.length;
  var navFavSpan = document.getElementById('navFavBadge');
  if(navFavSpan) navFavSpan.innerText = favs.length;

  // Update heart icons across catalog and shelves
  document.querySelectorAll('.card-fav-btn').forEach(function(btn){
    var id = btn.getAttribute('data-id');
    var tmdb = btn.getAttribute('data-tmdb');
    var mType = btn.getAttribute('data-type') || 'movie';
    var matched = isFavorite({ id: id, tmdbId: tmdb || null, type: mType });
    if(matched){
      btn.classList.add('active');
      btn.innerHTML = '❤️';
    } else {
      btn.classList.remove('active');
      btn.innerHTML = '🤍';
    }
  });
  renderMyListShowcase();
}

function filterFavorites(btn){
  catalogRequestId++;
  hideActorBanner();
  lastSearchResults = null;
  currentCategory = 'favorites';
  var searchInput = document.getElementById('catalogSearchInput');
  if(searchInput) searchInput.value = '';
  document.querySelectorAll('.catalog-pill').forEach(function(b){ b.classList.remove('active'); });
  if(btn){
    btn.classList.add('active');
  } else {
    var favPill = document.querySelector('.catalog-pill[data-cat="favorites"]');
    if(favPill) favPill.classList.add('active');
  }
  if(typeof syncPrimaryMenuHighlight === 'function') syncPrimaryMenuHighlight('favorites');
  var subBar = document.getElementById('platformSubmenuBar');
  if(subBar) subBar.style.display = 'none';
  syncHomeHubVisibility(false, CATEGORY_TITLES.favorites);

  var favs = getFavorites();
  var displayed = applySortAndRating(favs);
  renderCatalog(displayed, false);
  setResultsStatus(displayed.length, 'en Mi Lista');

  var loadWrap = document.getElementById('loadMoreWrap');
  if(loadWrap) loadWrap.style.display = 'none';
}


// ==========================================
// CONTINUAR VIENDO (HISTORY ENGINE)
// ==========================================
function getHistory(){
  try {
    var parsed = JSON.parse(localStorage.getItem('duartecinema_history') || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch(e) {
    return [];
  }
}

function saveToHistory(item, season, episode){
  if(!item) return;
  var s = season || 1;
  var e = episode || 1;
  var history = getHistory().filter(function(h){
    return h && h.item && !isSameMediaItem(h.item, item);
  });
  var prog = getPlaybackProgress(item, s, e);
  // Add new to front
  history.unshift({
    item: item,
    season: s,
    episode: e,
    server: activeServer || 1,
    lang: activeLang || 'latino',
    watched: prog ? prog.watched : 0,
    duration: prog ? prog.duration : 0,
    pct: prog ? prog.pct : 0,
    timestamp: Date.now()
  });
  // Keep last 10
  if(history.length > 10) history = history.slice(0, 10);
  try {
    localStorage.setItem('duartecinema_history', JSON.stringify(history));
  } catch(err) {}
  saveLastActiveSession(item, s, e);
  renderContinueWatching();
}

function syncHistoryEntryServer(item, serverNum, lang){
  if(!item) return;
  var history = getHistory();
  var changed = false;
  for(var i = 0; i < history.length; i++){
    var h = history[i];
    if(h && h.item && isSameMediaItem(h.item, item)){
      h.server = serverNum || h.server || 1;
      h.lang = lang || h.lang || 'latino';
      if(item.imdbId && !h.item.imdbId) h.item.imdbId = item.imdbId;
      if(item.backdrop && !h.item.backdrop) h.item.backdrop = item.backdrop;
      changed = true;
      break;
    }
  }
  if(changed){
    try { localStorage.setItem('duartecinema_history', JSON.stringify(history)); } catch(err) {}
    renderContinueWatching();
  }
}

function renderContinueWatching(){
  var history = getHistory().filter(function(h){
    if(!h || !h.item) return false;
    // Only show unfinished movies/series (exclude movies explicitly marked watched or >=92% completed)
    if(h.item.type === 'movie' && h.item.tmdbId && isMovieWatched(h.item.tmdbId)) return false;
    var p = getPlaybackProgress(h.item, h.season || 1, h.episode || 1);
    if(h.item.type === 'movie' && p && p.pct >= 92) return false;
    return true;
  });
  var shelf = document.getElementById('continueWatchingShelf');
  var row = document.getElementById('continueWatchingRow');
  if(!shelf || !row) return;

  if(history.length === 0 || isHomeHubCollapsed){
    shelf.style.display = 'none';
    return;
  }

  shelf.style.display = 'block';
  row.innerHTML = '';

  history.forEach(function(h){
    var card = document.createElement('div');
    card.className = 'shelf-card cw-wide-card';
    card.setAttribute('tabindex', '0');
    card.onclick = function(){
      selectMedia(h.item, {
        season: h.season || 1,
        episode: h.episode || 1,
        server: h.server || null,
        lang: h.lang || activeLang,
        recordHistory: true,
        scroll: true
      });
    };
    card.onkeydown = function(ev){
      if(ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); card.click(); }
    };

    var prog = getPlaybackProgress(h.item, h.season || 1, h.episode || 1);
    var pct = prog ? prog.pct : (h.pct || 0);
    var watchedSec = prog ? prog.watched : (h.watched || 0);
    var durationSec = prog ? prog.duration : (h.duration || 0);
    var badgeText = h.item.type === 'tv' ? ('T' + h.season + ' · Cap ' + h.episode) : 'Película';
    var timeSub = (watchedSec >= 15)
      ? ('▶ Reanudar ' + formatTimeClock(watchedSec) + (durationSec > 0 ? (' / ' + formatTimeClock(durationSec)) : ''))
      : (h.item.type === 'tv' ? ('Continuar T' + h.season + ' E' + h.episode) : 'Continuar viendo');
    var barWidth = pct > 0 ? Math.min(100, Math.max(6, pct)) : 14;
    var thumbSrc = h.item.backdrop || h.item.poster || 'assets/brand_avatar.jpg';
    var fallbackSrc = h.item.poster || 'assets/brand_avatar.jpg';
    var safeHTitle = escapeHtml(h.item.title);

    card.innerHTML = `
      <div class="shelf-card-img-wrap">
        <img class="shelf-card-img" src="${escapeHtml(thumbSrc)}" alt="${safeHTitle}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${escapeHtml(fallbackSrc)}';">
        <button type="button" class="history-remove-btn" title="Quitar de Continuar Viendo">✕</button>
        <span class="cw-wide-play-chip">▶ ${escapeHtml(badgeText)}</span>
        <div class="cw-progress-track"><div class="cw-progress-fill" style="width:${barWidth}%;"></div></div>
      </div>
      <div class="shelf-card-info">
        <div class="shelf-card-title">${safeHTitle}</div>
        <div class="shelf-card-sub">
          <span style="color:#34d399;font-weight:700;">${escapeHtml(timeSub)}</span>
          <span>⭐ ${escapeHtml(h.item.rating)}</span>
        </div>
      </div>
    `;
    var rmBtn = card.querySelector('.history-remove-btn');
    if(rmBtn){
      rmBtn.addEventListener('click', function(ev){
        ev.stopPropagation();
        ev.preventDefault();
        removeFromHistory(h.item);
      });
    }
    row.appendChild(card);
  });
}


// ==========================================
// HORIZONTAL SHELVES (NETFLIX STREAMING EXPERIENCE)
// ==========================================
function scrollShelf(shelfId, direction){
  var row = document.getElementById(shelfId);
  if(!row) return;
  var scrollAmount = row.clientWidth * 0.75;
  row.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
}

function renderHorizontalShelves(){
  // Shelf 1: Trending Global (from curated catalog & top hits)
  var shelf1 = document.getElementById('shelfTrending');
  if(shelf1){
    var trendingItems = catalog.slice(0, 10);
    renderCardsIntoShelf(shelf1, trendingItems);
  }

  // Shelf 2: K-Doramas (Filtered verified titles)
  var shelf2 = document.getElementById('shelfKDoramas');
  if(shelf2){
    renderShelfSkeletons(shelf2, 8);
    var kdUrl = 'https://api.themoviedb.org/3/discover/tv?api_key=' + TMDB_KEY + '&with_origin_country=KR&without_genres=10764,10767&language=es-MX&sort_by=popularity.desc&vote_count.gte=50&page=1&with_genres=18';
    fetch(kdUrl)
      .then(function(r){ return r.json(); })
      .then(function(data){
        var list = (data.results || []).slice(0, 10).map(function(item){
          return {
            id: 'tmdb_' + item.id,
            tmdbId: item.id,
            type: 'tv',
            title: item.name || item.original_name,
            year: item.first_air_date ? parseInt(item.first_air_date.substring(0,4), 10) : 2024,
            rating: item.vote_average ? item.vote_average.toFixed(1) : '8.0',
            quality: 'HD',
            lang: 'Coreano / Sub Español',
            isKdorama: true,
            originalLanguage: 'ko',
            poster: item.poster_path ? ('https://image.tmdb.org/t/p/w500' + item.poster_path) : 'assets/brand_avatar.jpg',
            backdrop: item.backdrop_path ? ('https://image.tmdb.org/t/p/w1280' + item.backdrop_path) : '',
            desc: item.overview || 'Sinopsis oficial disponible al reproducir.'
          };
        });
        renderCardsIntoShelf(shelf2, list);
      })
      .catch(function(e){ console.warn('Could not load KDrama shelf:', e); });
  }

  // Shelf 3: Disney+ & Marvel
  var shelf3 = document.getElementById('shelfDisney');
  if(shelf3){
    var disneyItems = catalog.filter(function(x){
      return (x.platform && x.platform.indexOf('Disney') !== -1) || (x.genres && x.genres.indexOf('disney') !== -1) || (x.genres && x.genres.indexOf('marvel') !== -1);
    });
    if(disneyItems.length < 5){
      disneyItems = catalog.slice(0, 8);
    }
    renderCardsIntoShelf(shelf3, disneyItems);
  }

  // Shelf 4: Películas 4K Recientes
  var shelf4 = document.getElementById('shelfRecent');
  if(shelf4){
    var recentMovies = catalog.filter(function(x){ return x.type === 'movie'; }).slice(0, 10);
    renderCardsIntoShelf(shelf4, recentMovies);
  }
}

function renderCardsIntoShelf(container, items){
  container.innerHTML = '';
  items.forEach(function(m){
    var card = document.createElement('div');
    card.className = 'shelf-card';
    card.setAttribute('tabindex', '0');
    card.onclick = function(){
      selectMedia(m);
    };
    card.onkeydown = function(ev){
      if(ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); selectMedia(m); }
    };

    var favActive = isFavorite(m);
    var favClass = favActive ? ' active' : '';
    var favIcon = favActive ? '❤️' : '🤍';
    var safeTitle = escapeHtml(m.title);
    var safePoster = escapeHtml(m.poster || 'assets/brand_avatar.jpg');

    card.innerHTML = `
      <div class="shelf-card-img-wrap">
        <img class="shelf-card-img" src="${safePoster}" alt="${safeTitle}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='assets/brand_avatar.jpg';">
        <button class="card-fav-btn${favClass}" data-id="${escapeHtml(m.id)}" data-tmdb="${escapeHtml(m.tmdbId || '')}" data-type="${escapeHtml(m.type || 'movie')}" title="Guardar en Mi Lista">${favIcon}</button>
      </div>
      <div class="shelf-card-info">
        <div class="shelf-card-title">${safeTitle}</div>
        <div class="shelf-card-sub">
          <span>${escapeHtml(m.year || 2024)}</span>
          <span style="color:#fbbf24;font-weight:700;">⭐ ${escapeHtml(m.rating)}</span>
        </div>
      </div>
    `;
    var favBtn = card.querySelector('.card-fav-btn');
    if(favBtn){
      favBtn.addEventListener('click', function(ev){
        toggleFavorite(m, ev);
      });
    }
    container.appendChild(card);
  });
}

// ==========================================
// QUICK INFO & TRAILER MODAL
// ==========================================
var activeModalItem = null;

function openQuickInfo(item){
  if(!item) return;
  closeEcoDropdown();
  closeMobileDrawer();
  hideSearchDropdown();
  var myModalReq = ++modalRequestId;
  activeModalItem = item;
  var modal = document.getElementById('quickInfoModal');
  var modalBox = modal ? modal.querySelector('.modal-box') : null;
  if(modalBox) modalBox.scrollTop = 0;
  var mBackdrop = document.getElementById('modalBackdrop');
  var mTitle = document.getElementById('modalTitle');
  var mRating = document.getElementById('modalRating');
  var mQuality = document.getElementById('modalQuality');
  var mYear = document.getElementById('modalYear');
  var mDesc = document.getElementById('modalDesc');
  var mFavBtn = document.getElementById('modalFavBtn');
  var tWrap = document.getElementById('modalTrailerWrap');
  var tIframe = document.getElementById('modalTrailerIframe');

  if(mBackdrop) {
    var safeBgUrl = String(item.backdrop || item.poster || 'assets/brand_avatar.jpg').replace(/["'()\\\r\n]/g, '');
    mBackdrop.style.backgroundImage = 'url("' + safeBgUrl + '")';
  }
  if(mTitle) mTitle.innerText = item.title;
  if(mRating) mRating.innerText = '⭐ ' + item.rating;
  if(mQuality) mQuality.innerText = item.quality || '4K UHD';
  if(mYear) mYear.innerText = item.year || 2024;
  if(mDesc) mDesc.innerText = item.desc || 'Sinopsis oficial en español disponible al reproducir.';

  if(mFavBtn){
    var fav = isFavorite(item);
    mFavBtn.innerHTML = fav ? '<span>❤️</span> <span>En Mi Lista</span>' : '<span>🤍</span> <span>Guardar en Mi Lista</span>';
    mFavBtn.style.color = fav ? '#fda4af' : '#fff';
  }

  // Load YouTube Trailer if available (uses about:blank to avoid recursive cinema.html reload!)
  if(tWrap && tIframe){
    tIframe.src = 'about:blank';
    tWrap.style.display = 'none';

    var tmdbId = item.tmdbId;
    if(tmdbId){
      var vType = item.type === 'tv' ? 'tv' : 'movie';
      var vUrl = 'https://api.themoviedb.org/3/' + vType + '/' + tmdbId + '/videos?api_key=' + TMDB_KEY + '&language=es-MX';
      safeFetchJson(vUrl)
        .then(function(vData){
          var vids = (vData && vData.results) || [];
          if(vids.length === 0){
            return safeFetchJson('https://api.themoviedb.org/3/' + vType + '/' + tmdbId + '/videos?api_key=' + TMDB_KEY)
              .then(function(gData){ return (gData && gData.results) || []; });
          }
          return vids;
        })
        .then(function(finalVids){
          if(myModalReq !== modalRequestId) return; // Modal was closed or switched!
          if(finalVids && finalVids.length > 0){
            var trailer = finalVids.find(function(v){ return v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser'); }) || finalVids[0];
            if(trailer && trailer.key){
              tIframe.src = 'https://www.youtube.com/embed/' + encodeURIComponent(trailer.key) + '?rel=0&autoplay=1';
              tWrap.style.display = 'block';
              return;
            }
          }
          if(item.ytTrailer){
            tIframe.src = 'https://www.youtube.com/embed/' + encodeURIComponent(item.ytTrailer) + '?rel=0&autoplay=1';
            tWrap.style.display = 'block';
          }
        })
        .catch(function(err){
          console.warn('Trailer load error:', err);
          if(myModalReq === modalRequestId && item.ytTrailer){
            tIframe.src = 'https://www.youtube.com/embed/' + encodeURIComponent(item.ytTrailer) + '?rel=0&autoplay=1';
            tWrap.style.display = 'block';
          }
        });
    } else if(item.ytTrailer){
      tIframe.src = 'https://www.youtube.com/embed/' + encodeURIComponent(item.ytTrailer) + '?rel=0&autoplay=1';
      tWrap.style.display = 'block';
    }
  }

  loadModalCast(item, myModalReq);
  if(modal) modal.classList.add('active');
}

function closeQuickInfo(){
  modalRequestId++;
  var modal = document.getElementById('quickInfoModal');
  var tIframe = document.getElementById('modalTrailerIframe');
  if(tIframe) tIframe.src = 'about:blank';
  if(modal) modal.classList.remove('active');
}

function onModalOverlayClick(e){
  if(e.target.id === 'quickInfoModal'){
    closeQuickInfo();
  }
}

function playCurrentModalTitle(){
  var target = activeModalItem;
  if(!target) return;
  closeQuickInfo();
  selectMedia(target);
}

function toggleModalFavorite(){
  if(!activeModalItem) return;
  toggleFavorite(activeModalItem);
  var mFavBtn = document.getElementById('modalFavBtn');
  var fav = isFavorite(activeModalItem);
  if(mFavBtn){
    mFavBtn.innerHTML = fav ? '<span>❤️</span> <span>En Mi Lista</span>' : '<span>🤍</span> <span>Guardar en Mi Lista</span>';
    mFavBtn.style.color = fav ? '#fda4af' : '#fff';
  }
}
// ==========================================
// DUARTECINEMA PRO 2.0 MODULES
// ==========================================

// 1. Skeleton Loaders
function renderCatalogSkeletons(count){
  var grid = document.getElementById('catalogGrid');
  if(!grid) return;
  var n = count || 12;
  var html = '';
  for(var i = 0; i < n; i++){
    html += '<div class="skeleton-card"><div class="skeleton-poster"></div><div class="skeleton-body"><div class="skeleton-line"></div><div class="skeleton-line short"></div></div></div>';
  }
  grid.innerHTML = html;
}

function renderShelfSkeletons(container, count){
  if(!container) return;
  var n = count || 8;
  var html = '';
  for(var i = 0; i < n; i++){
    html += '<div class="shelf-card skeleton-card" style="min-width:155px;"><div class="skeleton-poster"></div><div class="skeleton-body"><div class="skeleton-line"></div><div class="skeleton-line short"></div></div></div>';
  }
  container.innerHTML = html;
}

// 2. Deep Links & Share Button
function buildShareUrl(item, season, episode){
  if(!item) return window.location.href;
  var base = window.location.origin + window.location.pathname;
  var params = new URLSearchParams();
  if(item.tmdbId){
    params.set('type', item.type === 'tv' ? 'tv' : 'movie');
    params.set('id', String(item.tmdbId));
    if(item.type === 'tv'){
      params.set('s', String(season || 1));
      params.set('e', String(episode || 1));
    }
  }
  var q = params.toString();
  return q ? (base + '?' + q) : base;
}

function updateUrlDeepLink(item, season, episode){
  if(!item || !item.tmdbId || !window.history || !window.history.replaceState) return;
  try {
    var shareUrl = buildShareUrl(item, season, episode);
    window.history.replaceState(null, '', shareUrl);
  } catch(e){}
}

function shareTitleItem(item, season, episode){
  if(!item) return;
  var url = buildShareUrl(item, season, episode);
  var titleText = item.title + (item.type === 'tv' ? (' (T' + (season || 1) + ' E' + (episode || 1) + ')') : '');
  if(navigator.share){
    navigator.share({
      title: 'DuarteCinema Pro · ' + titleText,
      text: 'Mira "' + titleText + '" en HD/4K en DuarteCinema Pro:',
      url: url
    }).catch(function(err){
      if(err && err.name !== 'AbortError'){
        copyTextFallback(url, titleText);
      }
    });
  } else {
    copyTextFallback(url, titleText);
  }
}

function copyTextFallback(url, titleText){
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(url).then(function(){
      showCinemaToast('🔗 Enlace copiado: ' + titleText, 'success');
    }).catch(function(){
      promptCopyFallback(url, titleText);
    });
  } else {
    promptCopyFallback(url, titleText);
  }
}

function promptCopyFallback(url, titleText){
  try {
    var ta = document.createElement('textarea');
    ta.value = url;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showCinemaToast('🔗 Enlace copiado: ' + titleText, 'success');
  } catch(e){
    showCinemaToast('🔗 Enlace listo en la barra de direcciones.', 'info');
  }
}

function shareCurrentTitle(){
  shareTitleItem(currentItem, currentSeason, currentEpisode);
}

function shareModalTitle(){
  if(activeModalItem) shareTitleItem(activeModalItem, 1, 1);
}

function bootFromDeepLink(tmdbId, type, season, episode){
  var localMatch = catalog.find(function(c){ return Number(c.tmdbId) === Number(tmdbId) && c.type === type; });
  if(localMatch){
    selectMedia(localMatch, { season: season, episode: episode, recordHistory: true, scroll: false });
    return;
  }
  var url = 'https://api.themoviedb.org/3/' + type + '/' + tmdbId + '?api_key=' + TMDB_KEY + '&language=es-MX';
  fetch(url)
    .then(function(r){ return r.json(); })
    .then(function(d){
      if(!d || !d.id){
        showCinemaToast('⚠️ No se encontró el título del enlace. Mostrando tu Inicio.', 'error');
        return;
      }
      var isTv = type === 'tv';
      var date = isTv ? (d.first_air_date || '') : (d.release_date || '');
      var year = date ? parseInt(date.substring(0, 4), 10) : 2024;
      var isKo = d.original_language === 'ko' || (Array.isArray(d.origin_country) && d.origin_country.indexOf('KR') !== -1);
      var epList = (isTv && Array.isArray(d.seasons))
        ? d.seasons.filter(function(s){ return s.season_number > 0; }).map(function(s){ return s.episode_count || 10; })
        : null;
      var item = {
        id: 'tmdb_' + d.id,
        tmdbId: d.id,
        imdbId: d.imdb_id || null,
        type: type,
        title: isTv ? (d.name || d.original_name) : (d.title || d.original_title),
        year: year,
        releaseDate: date,
        platform: isKo ? 'K-Dorama Coreano' : 'Enlace Directo TMDB',
        rating: d.vote_average ? d.vote_average.toFixed(1) : '7.5',
        quality: '4K UHD',
        lang: isKo ? 'Coreano / Sub Español' : 'Latino / Sub / Cast',
        isKdorama: isKo,
        originalLanguage: d.original_language || '',
        originCountry: d.origin_country || [],
        genres: Array.isArray(d.genres) ? d.genres.map(function(g){ return g.name; }) : [type],
        poster: d.poster_path ? ('https://image.tmdb.org/t/p/w500' + d.poster_path) : 'assets/brand_avatar.jpg',
        backdrop: d.backdrop_path ? ('https://image.tmdb.org/t/p/w1280' + d.backdrop_path) : '',
        desc: d.overview || 'Sinopsis oficial disponible al reproducir.',
        seasons: isTv ? (d.number_of_seasons || 1) : null,
        episodesPerSeason: epList
      };
      selectMedia(item, { season: season, episode: episode, recordHistory: true, scroll: false });
      showCinemaToast('🎬 Cargando enlace directo: ' + item.title, 'success');
    })
    .catch(function(){
      showCinemaToast('⚠️ No se pudo abrir el enlace directo. Revisa tu conexión.', 'error');
    });
}

// 3. History Remove & Clear
function removeFromHistory(item){
  if(!item) return;
  var history = getHistory().filter(function(h){
    return h && h.item && !isSameMediaItem(h.item, item);
  });
  try { localStorage.setItem('duartecinema_history', JSON.stringify(history)); } catch(e){}
  renderContinueWatching();
  showCinemaToast('🗑️ "' + item.title + '" quitado de Continuar Viendo.', 'info');
}

var _clearHistoryArmTimer = null;
function clearWatchHistory(btn){
  var history = getHistory();
  if(history.length === 0) return;
  var targetBtn = btn || document.getElementById('clearHistoryBtn');
  if(targetBtn && targetBtn.getAttribute('data-confirm-armed') !== '1'){
    targetBtn.setAttribute('data-confirm-armed', '1');
    targetBtn.innerHTML = '⚠️ ¿Borrar todo?';
    targetBtn.style.background = 'rgba(239,68,68,0.45)';
    targetBtn.style.color = '#fff';
    clearTimeout(_clearHistoryArmTimer);
    _clearHistoryArmTimer = setTimeout(function(){
      if(targetBtn){
        targetBtn.removeAttribute('data-confirm-armed');
        targetBtn.innerHTML = '🗑️ Limpiar';
        targetBtn.style.background = '';
        targetBtn.style.color = '';
      }
    }, 4000);
    showCinemaToast('⚠️ Toca de nuevo "Borrar todo" para confirmar.', 'info');
    return;
  }
  clearTimeout(_clearHistoryArmTimer);
  if(targetBtn){
    targetBtn.removeAttribute('data-confirm-armed');
    targetBtn.innerHTML = '🗑️ Limpiar';
    targetBtn.style.background = '';
    targetBtn.style.color = '';
  }
  try {
    localStorage.removeItem('duartecinema_history');
    localStorage.removeItem('duartecinema_last_session');
  } catch(e){}
  renderContinueWatching();
  showCinemaToast('🧹 Historial de reproducción limpiado.', 'info');
}

// 4. Dynamic Similar / Recommendations Shelf
function fetchAndRenderSimilar(item, reqId){
  var section = document.getElementById('similarShelfSection');
  var heading = document.getElementById('similarShelfHeading');
  var row = document.getElementById('shelfSimilar');
  if(!section || !row || !item || !item.tmdbId) return;

  section.style.display = 'block';
  if(heading) heading.textContent = 'Porque estás viendo "' + item.title + '"';
  renderShelfSkeletons(row, 8);

  var mType = item.type === 'tv' ? 'tv' : 'movie';
  var recUrl = 'https://api.themoviedb.org/3/' + mType + '/' + item.tmdbId + '/recommendations?api_key=' + TMDB_KEY + '&language=es-MX&page=1';
  var simUrl = 'https://api.themoviedb.org/3/' + mType + '/' + item.tmdbId + '/similar?api_key=' + TMDB_KEY + '&language=es-MX&page=1';

  fetch(recUrl)
    .then(function(r){ return r.json(); })
    .then(function(d){
      var res = (d && Array.isArray(d.results)) ? d.results : [];
      if(res.length < 4){
        return fetch(simUrl).then(function(r2){ return r2.json(); }).then(function(d2){
          var extra = (d2 && Array.isArray(d2.results)) ? d2.results : [];
          return res.concat(extra);
        });
      }
      return res;
    })
    .then(function(raw){
      if(reqId !== tvMetaRequestId) return;
      var seen = {};
      var mapped = [];
      (raw || []).forEach(function(x){
        if(!x || !x.id || !x.poster_path) return;
        var isTv = (x.media_type === 'tv') || (mType === 'tv' && !x.title);
        var sk = (isTv ? 'tv_' : 'movie_') + x.id;
        if(seen[sk]) return;
        seen[sk] = true;
        var date = isTv ? (x.first_air_date || '') : (x.release_date || '');
        var year = date ? parseInt(date.substring(0, 4), 10) : 2024;
        var isKo = x.original_language === 'ko' || (Array.isArray(x.origin_country) && x.origin_country.indexOf('KR') !== -1);
        mapped.push({
          id: 'tmdb_' + x.id,
          tmdbId: x.id,
          imdbId: null,
          type: isTv ? 'tv' : 'movie',
          title: isTv ? (x.name || x.original_name) : (x.title || x.original_title),
          year: year,
          releaseDate: date,
          platform: isKo ? 'K-Dorama Coreano' : 'Recomendado TMDB',
          rating: x.vote_average ? x.vote_average.toFixed(1) : '7.4',
          quality: '4K UHD',
          lang: isKo ? 'Coreano / Sub Español' : 'Latino / Sub / Cast',
          isKdorama: isKo,
          originalLanguage: x.original_language || '',
          originCountry: x.origin_country || [],
          genres: ['recomendado', isTv ? 'tv' : 'movie', isKo ? 'kdoramas' : ''],
          poster: x.poster_path ? ('https://image.tmdb.org/t/p/w500' + x.poster_path) : ('https://image.tmdb.org/t/p/w500' + x.backdrop_path),
          backdrop: x.backdrop_path ? ('https://image.tmdb.org/t/p/w1280' + x.backdrop_path) : '',
          desc: x.overview || 'Sinopsis oficial disponible al reproducir.',
          seasons: isTv ? 1 : null,
          episodesPerSeason: isTv ? [10] : null
        });
      });
      if(mapped.length === 0){
        section.style.display = 'none';
        return;
      }
      renderCardsIntoShelf(row, mapped.slice(0, 12));
    })
    .catch(function(){
      if(reqId === tvMetaRequestId) section.style.display = 'none';
    });
}

// 5. Clickable Cast & Actor Filmography
function fetchAndRenderCast(item, reqId){
  var wrap = document.getElementById('detailCastSection');
  var row = document.getElementById('detailCastRow');
  if(!wrap || !row || !item || !item.tmdbId) return;
  var mType = item.type === 'tv' ? 'tv' : 'movie';
  var url = 'https://api.themoviedb.org/3/' + mType + '/' + item.tmdbId + '/credits?api_key=' + TMDB_KEY + '&language=es-MX';
  fetch(url)
    .then(function(r){ return r.json(); })
    .then(function(data){
      if(reqId !== tvMetaRequestId) return;
      var cast = (data && Array.isArray(data.cast)) ? data.cast.slice(0, 10) : [];
      if(cast.length === 0){
        wrap.style.display = 'none';
        return;
      }
      wrap.style.display = 'block';
      renderCastChips(row, cast, false);
    })
    .catch(function(){
      if(reqId === tvMetaRequestId) wrap.style.display = 'none';
    });
}

function loadModalCast(item, reqId){
  var wrap = document.getElementById('modalCastSection');
  var row = document.getElementById('modalCastRow');
  if(!wrap || !row || !item || !item.tmdbId){
    if(wrap) wrap.style.display = 'none';
    return;
  }
  wrap.style.display = 'none';
  row.innerHTML = '';
  var mType = item.type === 'tv' ? 'tv' : 'movie';
  var url = 'https://api.themoviedb.org/3/' + mType + '/' + item.tmdbId + '/credits?api_key=' + TMDB_KEY + '&language=es-MX';
  safeFetchJson(url)
    .then(function(data){
      if(reqId && reqId !== modalRequestId) return;
      var cast = (data && Array.isArray(data.cast)) ? data.cast.slice(0, 8) : [];
      if(cast.length === 0) return;
      wrap.style.display = 'block';
      renderCastChips(row, cast, true);
    })
    .catch(function(){});
}

function renderCastChips(container, castList, fromModal){
  container.innerHTML = '';
  var frag = document.createDocumentFragment();
  castList.forEach(function(person){
    var avatar = person.profile_path ? ('https://image.tmdb.org/t/p/w185' + person.profile_path) : 'assets/brand_avatar.jpg';
    var chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'cast-chip';
    chip.title = 'Ver películas y series de ' + (person.name || '');
    chip.onclick = function(){
      if(fromModal) closeQuickInfo();
      openActorFilmography(person.id, person.name, avatar);
    };
    chip.innerHTML =
      '<img class="cast-avatar" src="' + escapeHtml(avatar) + '" alt="' + escapeHtml(person.name) + '" loading="lazy" onerror="this.onerror=null;this.src=\'assets/brand_avatar.jpg\';">' +
      '<div style="text-align:left;">' +
        '<div class="cast-name">' + escapeHtml(person.name) + '</div>' +
        (person.character ? '<div class="cast-role">' + escapeHtml(person.character) + '</div>' : '') +
      '</div>';
    frag.appendChild(chip);
  });
  container.appendChild(frag);
}

function openActorFilmography(personId, personName, avatarUrl){
  if(!personId) return;
  var myActorReq = ++catalogRequestId;
  activeActorFilter = { id: personId, name: personName, avatar: avatarUrl };
  var banner = document.getElementById('actorFilterBanner');
  var bImg = document.getElementById('actorBannerImg');
  var bName = document.getElementById('actorBannerName');
  var loadWrap = document.getElementById('loadMoreWrap');
  var countEl = document.getElementById('resultsCount');

  if(banner) banner.style.display = 'flex';
  if(bImg) bImg.src = avatarUrl || 'assets/brand_avatar.jpg';
  if(bName) bName.textContent = personName || 'Actor';
  if(loadWrap) loadWrap.style.display = 'none';
  setResultsStatus('Cargando filmografía...', '');
  renderCatalogSkeletons(12);

  var controls = document.querySelector('.catalog-controls');
  if(controls) controls.scrollIntoView({ behavior: 'smooth', block: 'start' });

  var url = 'https://api.themoviedb.org/3/person/' + personId + '/combined_credits?api_key=' + TMDB_KEY + '&language=es-MX';
  safeFetchJson(url)
    .then(function(data){
      if(myActorReq !== catalogRequestId) return;
      var raw = (data && Array.isArray(data.cast)) ? data.cast : [];
      raw.sort(function(a, b){ return (b.popularity || 0) - (a.popularity || 0); });
      var seen = {};
      var mapped = [];
      raw.forEach(function(item){
        if(!item || !item.id || (!item.poster_path && !item.backdrop_path)) return;
        if(item.media_type !== 'movie' && item.media_type !== 'tv') return;
        var sk = item.media_type + '_' + item.id;
        if(seen[sk]) return;
        seen[sk] = true;
        var isTv = item.media_type === 'tv';
        var date = isTv ? (item.first_air_date || '') : (item.release_date || '');
        var year = date ? parseInt(date.substring(0, 4), 10) : 2024;
        var isKo = item.original_language === 'ko';
        mapped.push({
          id: 'tmdb_' + item.id,
          tmdbId: item.id,
          imdbId: null,
          type: isTv ? 'tv' : 'movie',
          title: isTv ? (item.name || item.original_name) : (item.title || item.original_title),
          year: year,
          releaseDate: date,
          platform: '🎭 ' + personName,
          rating: item.vote_average ? item.vote_average.toFixed(1) : '7.4',
          quality: '4K UHD',
          lang: isKo ? 'Coreano / Sub Español' : 'Latino / Sub / Cast',
          isKdorama: isKo,
          originalLanguage: item.original_language || '',
          originCountry: item.origin_country || [],
          genres: [isTv ? 'tv' : 'movie'],
          poster: item.poster_path ? ('https://image.tmdb.org/t/p/w500' + item.poster_path) : ('https://image.tmdb.org/t/p/w500' + item.backdrop_path),
          backdrop: item.backdrop_path ? ('https://image.tmdb.org/t/p/w1280' + item.backdrop_path) : '',
          desc: item.overview || 'Sinopsis oficial disponible al reproducir.',
          seasons: isTv ? 1 : null,
          episodesPerSeason: isTv ? [10] : null
        });
      });
      activeItemsList = mapped;
      lastSearchResults = null;
      syncHomeHubVisibility(false, '<span>🎭</span> <span>Filmografía de ' + escapeHtml(personName) + '</span>');
      var displayed = applySortAndRating(activeItemsList);
      renderCatalog(displayed, false);
      setResultsStatus(displayed.length, 'títulos con ' + personName);
      showCinemaToast('🎭 Mostrando ' + displayed.length + ' títulos de ' + personName, 'success');
    })
    .catch(function(){
      showCinemaToast('❌ No se pudo cargar la filmografía en este momento.', 'error');
    });
}

function hideActorBanner(){
  activeActorFilter = null;
  var banner = document.getElementById('actorFilterBanner');
  if(banner) banner.style.display = 'none';
}

function clearActorFilter(){
  hideActorBanner();
  var allPill = document.querySelector('.catalog-pill[data-cat="all"]');
  filterCatalog('all', allPill);
}

// 6. Search Autocomplete + Recent Searches
function getRecentSearches(){
  try {
    var parsed = JSON.parse(localStorage.getItem('duartecinema_recent_searches') || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch(e){ return []; }
}

function saveRecentSearch(q){
  if(!q || q.length < 2) return;
  var list = getRecentSearches().filter(function(x){ return x.toLowerCase() !== q.toLowerCase(); });
  list.unshift(q);
  if(list.length > 6) list = list.slice(0, 6);
  try { localStorage.setItem('duartecinema_recent_searches', JSON.stringify(list)); } catch(e){}
}

function clearRecentSearches(){
  try { localStorage.removeItem('duartecinema_recent_searches'); } catch(e){}
  hideSearchDropdown();
}

function onSearchFocus(){
  var input = document.getElementById('catalogSearchInput');
  var q = input ? input.value.trim() : '';
  if(q.length >= 2){
    fetchAutocompleteSuggestions(q);
  } else {
    renderRecentSearchDropdown();
  }
}

function hideSearchDropdown(){
  autocompleteSeq++;
  clearTimeout(autocompleteTimer);
  var dd = document.getElementById('searchDropdown');
  if(dd) dd.style.display = 'none';
}

function renderRecentSearchDropdown(){
  var dd = document.getElementById('searchDropdown');
  if(!dd) return;
  var recent = getRecentSearches();
  if(recent.length === 0){
    dd.style.display = 'none';
    return;
  }
  dd.innerHTML =
    '<div class="search-dd-section-title"><span>🕒 Búsquedas recientes</span><button type="button" onclick="clearRecentSearches()" style="background:none;border:none;color:#f43f5e;font-size:11px;font-weight:700;cursor:pointer;">Borrar</button></div>' +
    '<div class="recent-chips-wrap" id="recentChipsWrap"></div>';
  var wrap = dd.querySelector('#recentChipsWrap');
  recent.forEach(function(term){
    var chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'recent-search-chip';
    chip.textContent = '🔍 ' + term;
    chip.onclick = function(){
      var input = document.getElementById('catalogSearchInput');
      if(input) input.value = term;
      hideSearchDropdown();
      fetchLiveTmdbSearch(term);
    };
    wrap.appendChild(chip);
  });
  dd.style.display = 'block';
}

function fetchAutocompleteSuggestions(q){
  var dd = document.getElementById('searchDropdown');
  if(!dd) return;
  var mySeq = ++autocompleteSeq;
  var url = 'https://api.themoviedb.org/3/search/multi?api_key=' + TMDB_KEY + '&query=' + encodeURIComponent(q) + '&language=es-MX&include_adult=false&page=1';
  fetch(url)
    .then(function(r){ return r.json(); })
    .then(function(data){
      var input = document.getElementById('catalogSearchInput');
      if(mySeq !== autocompleteSeq || !input || input.value.trim() !== q) return;
      var results = (data && Array.isArray(data.results)) ? data.results : [];
      var top = results.filter(function(x){
        return (x.media_type === 'movie' || x.media_type === 'tv' || x.media_type === 'person') && (x.poster_path || x.profile_path || x.backdrop_path);
      }).slice(0, 6);

      if(top.length === 0){
        dd.style.display = 'none';
        return;
      }

      dd.innerHTML = '<div class="search-dd-section-title"><span>⚡ Resultados rápidos</span><span>Enter para ver todos</span></div>';
      top.forEach(function(item){
        var row = document.createElement('div');
        row.className = 'search-suggestion-item';

        if(item.media_type === 'person'){
          var pImg = item.profile_path ? ('https://image.tmdb.org/t/p/w185' + item.profile_path) : 'assets/brand_avatar.jpg';
          row.innerHTML =
            '<img class="search-suggestion-thumb" style="border-radius:50%;height:42px;width:42px;" src="' + escapeHtml(pImg) + '" alt="" onerror="this.onerror=null;this.src=\'assets/brand_avatar.jpg\';">' +
            '<div class="search-suggestion-meta">' +
              '<div class="search-suggestion-title">' + escapeHtml(item.name) + '</div>' +
              '<div class="search-suggestion-sub"><span style="color:#38bdf8;font-weight:700;">🎭 Actor / Artista</span><span>Ver filmografía</span></div>' +
            '</div>';
          row.onclick = function(){
            hideSearchDropdown();
            saveRecentSearch(item.name);
            openActorFilmography(item.id, item.name, pImg);
          };
        } else {
          var isTv = item.media_type === 'tv';
          var title = isTv ? (item.name || item.original_name) : (item.title || item.original_title);
          var date = isTv ? (item.first_air_date || '') : (item.release_date || '');
          var year = date ? date.substring(0, 4) : '';
          var thumb = item.poster_path ? ('https://image.tmdb.org/t/p/w185' + item.poster_path) : ('https://image.tmdb.org/t/p/w300' + item.backdrop_path);
          var fullPoster = item.poster_path ? ('https://image.tmdb.org/t/p/w500' + item.poster_path) : ('https://image.tmdb.org/t/p/w500' + item.backdrop_path);
          var isKo = item.original_language === 'ko' || (Array.isArray(item.origin_country) && item.origin_country.indexOf('KR') !== -1);
          var ratingStr = item.vote_average ? item.vote_average.toFixed(1) : '7.5';

          row.innerHTML =
            '<img class="search-suggestion-thumb" src="' + escapeHtml(thumb) + '" alt="" onerror="this.onerror=null;this.src=\'assets/brand_avatar.jpg\';">' +
            '<div class="search-suggestion-meta">' +
              '<div class="search-suggestion-title">' + escapeHtml(title) + '</div>' +
              '<div class="search-suggestion-sub">' +
                '<span style="color:' + (isTv ? '#c084fc' : '#38bdf8') + ';font-weight:700;">' + (isTv ? 'SERIE' : 'PELÍCULA') + '</span>' +
                (year ? '<span>' + escapeHtml(year) + '</span>' : '') +
                '<span style="color:#fbbf24;">⭐ ' + escapeHtml(ratingStr) + '</span>' +
              '</div>' +
            '</div>';
          row.onclick = function(){
            hideSearchDropdown();
            saveRecentSearch(title);
            selectMedia({
              id: 'tmdb_' + item.id,
              tmdbId: item.id,
              imdbId: null,
              type: isTv ? 'tv' : 'movie',
              title: title,
              year: year ? parseInt(year, 10) : 2024,
              releaseDate: date,
              platform: isKo ? 'K-Dorama Coreano' : 'Catálogo Mundial TMDB',
              rating: ratingStr,
              quality: '4K UHD',
              lang: isKo ? 'Coreano / Sub Español' : 'Latino / Sub / Cast',
              isKdorama: isKo,
              originalLanguage: item.original_language || '',
              originCountry: item.origin_country || [],
              genres: [item.media_type, isKo ? 'kdoramas' : ''],
              poster: fullPoster,
              backdrop: item.backdrop_path ? ('https://image.tmdb.org/t/p/w1280' + item.backdrop_path) : '',
              desc: item.overview || 'Sinopsis oficial disponible al reproducir.',
              seasons: isTv ? 1 : null,
              episodesPerSeason: isTv ? [10] : null
            });
          };
        }
        dd.appendChild(row);
      });
      dd.style.display = 'block';
    })
    .catch(function(){});
}

document.addEventListener('click', function(ev){
  var wrap = document.querySelector('.search-autocomplete-wrap');
  if(wrap && !wrap.contains(ev.target)){
    hideSearchDropdown();
  }
});

// 7. Sort, Min Rating Filter & "Surprise Me"
function applySortAndRating(items){
  var list = (items || []).slice();
  if(currentMinRating > 0){
    list = list.filter(function(m){
      return parseFloat(m.rating || 0) >= currentMinRating;
    });
  }
  if(currentSortBy === 'vote_average.desc'){
    list.sort(function(a, b){ return parseFloat(b.rating || 0) - parseFloat(a.rating || 0); });
  } else if(currentSortBy === 'release_date.desc'){
    list.sort(function(a, b){
      var ya = parseInt(a.year || 0, 10);
      var yb = parseInt(b.year || 0, 10);
      if(yb !== ya) return yb - ya;
      return String(b.releaseDate || '').localeCompare(String(a.releaseDate || ''));
    });
  }
  return list;
}

function getCurrentDisplayedSource(){
  if(Array.isArray(lastSearchResults)) return lastSearchResults;
  if(currentCategory === 'favorites') return getFavorites();
  return activeItemsList;
}

function resetMinRatingFilter(){
  var rateSel = document.getElementById('catalogMinRatingSelect');
  if(rateSel) rateSel.value = '0';
  currentMinRating = 0;
  onSortOrRatingChange();
}

function onSortOrRatingChange(){
  var sortSel = document.getElementById('catalogSortSelect');
  var rateSel = document.getElementById('catalogMinRatingSelect');
  currentSortBy = sortSel ? sortSel.value : 'popularity.desc';
  currentMinRating = rateSel ? (parseFloat(rateSel.value) || 0) : 0;

  var source = getCurrentDisplayedSource();
  var displayed = applySortAndRating(source);
  renderCatalog(displayed, false);
  if(Array.isArray(lastSearchResults)){
    setResultsStatus(displayed.length, 'resultados mundiales');
  } else if(currentCategory === 'favorites'){
    setResultsStatus(displayed.length, 'en Mi Lista');
  } else if(activeActorFilter && activeActorFilter.name){
    setResultsStatus(displayed.length, 'títulos con ' + activeActorFilter.name);
  } else {
    setResultsStatus(displayed.length);
  }
}

function surpriseMe(){
  var pool = (activeItemsList && activeItemsList.length > 0) ? activeItemsList : catalog;
  var topPool = pool.filter(function(m){
    return parseFloat(m.rating || 0) >= 7.5 && (!currentItem || m.tmdbId !== currentItem.tmdbId);
  });
  if(topPool.length === 0){
    topPool = catalog.filter(function(m){ return !currentItem || m.tmdbId !== currentItem.tmdbId; });
  }
  if(topPool.length === 0) return;
  var pick = topPool[Math.floor(Math.random() * topPool.length)];
  selectMedia(pick);
  showCinemaToast('🎲 Sorpresa recomendada: "' + pick.title + '" (⭐ ' + pick.rating + ')', 'success');
}

// 9. Backup / Export / Import Mi Lista & Historial
function openBackupModal(){
  var m = document.getElementById('backupModal');
  var stats = document.getElementById('backupStatsText');
  var favs = getFavorites();
  var hist = getHistory();
  var wSummary = getWatchedCounts();
  if(stats){
    stats.textContent = '📊 Guardado: ' + favs.length + ' Mi Lista · ' + hist.length + ' Historial · ' + wSummary.movies + ' Pelis vistas · ' + wSummary.episodes + ' Caps vistos';
  }
  if(m) m.style.display = 'flex';
}

function closeBackupModal(){
  var m = document.getElementById('backupModal');
  if(m) m.style.display = 'none';
}

function buildBackupPayload(){
  var titleServers = {};
  try { titleServers = JSON.parse(localStorage.getItem('duartecinema_title_servers') || '{}'); } catch(e){}
  return {
    app: 'DuarteCinemaPro',
    version: 3,
    exportedAt: new Date().toISOString(),
    preferredServer: activeServer,
    titleServers: titleServers,
    favorites: getFavorites(),
    history: getHistory(),
    watched: getWatchedData(),
    progress: getPlaybackProgressMap(),
    lastSession: getLastActiveSession(),
    recentSearches: getRecentSearches()
  };
}

function exportBackupJson(){
  var payload = JSON.stringify(buildBackupPayload(), null, 2);
  var blob = new Blob([payload], { type: 'application/json' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'duartecinema-respaldo-' + getTodayIsoDate() + '.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function(){ URL.revokeObjectURL(a.href); }, 1000);
  showCinemaToast('⬇️ Archivo de respaldo descargado.', 'success');
}

function copyBackupJson(){
  var payload = JSON.stringify(buildBackupPayload());
  copyTextFallback(payload, 'Código de respaldo JSON');
}

function applyImportedBackup(rawText){
  try {
    var data = JSON.parse(rawText);
    if(!data || typeof data !== 'object') throw new Error('JSON inválido');
    if(Array.isArray(data.favorites)){
      var curFavs = getFavorites();
      data.favorites.forEach(function(f){
        if(f && (f.id || f.tmdbId) && !curFavs.some(function(x){ return isSameMediaItem(x, f); })){
          curFavs.push(f);
        }
      });
      saveFavorites(curFavs);
    }
    if(Array.isArray(data.history)){
      var curHist = getHistory();
      data.history.forEach(function(h){
        if(h && h.item && !curHist.some(function(x){ return x && x.item && isSameMediaItem(x.item, h.item); })){
          curHist.push(h);
        }
      });
      if(curHist.length > 10) curHist = curHist.slice(0, 10);
      localStorage.setItem('duartecinema_history', JSON.stringify(curHist));
      renderContinueWatching();
    }
    if(data.titleServers && typeof data.titleServers === 'object'){
      try {
        var curTs = JSON.parse(localStorage.getItem('duartecinema_title_servers') || '{}');
        Object.keys(data.titleServers).forEach(function(k){
          var sv = parseInt(data.titleServers[k], 10);
          if(sv >= 1 && sv <= 4) curTs[k] = sv;
        });
        localStorage.setItem('duartecinema_title_servers', JSON.stringify(curTs));
      } catch(e){}
    }
    if(data.preferredServer >= 1 && data.preferredServer <= 4){
      activeServer = data.preferredServer;
      localStorage.setItem('duartecinema_pref_server', String(activeServer));
      syncServerButtonHighlight();
    }
    if(data.watched && typeof data.watched === 'object'){
      mergeWatchedData(data.watched);
    }
    if(data.progress && typeof data.progress === 'object'){
      var curProg = getPlaybackProgressMap();
      Object.keys(data.progress).forEach(function(k){
        var incoming = data.progress[k];
        if(incoming && typeof incoming === 'object' && (!curProg[k] || (incoming.updatedAt || 0) > (curProg[k].updatedAt || 0))){
          curProg[k] = incoming;
        }
      });
      try { localStorage.setItem('duartecinema_progress', JSON.stringify(curProg)); } catch(e){}
      renderContinueWatching();
    }
    if(data.lastSession && data.lastSession.item){
      try { localStorage.setItem('duartecinema_last_session', JSON.stringify(data.lastSession)); } catch(e){}
    }
    if(Array.isArray(data.recentSearches)){
      localStorage.setItem('duartecinema_recent_searches', JSON.stringify(data.recentSearches.slice(0, 6)));
    }
    updateFavoritesUI();
    updateDetailFavButton();
    renderMyListShowcase();
    closeBackupModal();
    showCinemaToast('✅ Respaldo restaurado correctamente.', 'success');
  } catch(e){
    showCinemaToast('❌ Archivo o código JSON no válido: ' + e.message, 'error');
  }
}

function importBackupFile(input){
  if(!input || !input.files || !input.files[0]) return;
  var reader = new FileReader();
  reader.onload = function(e){
    applyImportedBackup(e.target.result);
    input.value = '';
  };
  reader.readAsText(input.files[0]);
}

function importBackupFromText(){
  var ta = document.getElementById('backupPasteInput');
  var val = ta ? ta.value.trim() : '';
  if(!val){
    showCinemaToast('⚠️ Pega tu código JSON o selecciona un archivo .json.', 'error');
    return;
  }
  applyImportedBackup(val);
  if(ta) ta.value = '';
}
// ==========================================
// DUARTECINEMA PRO 3.0 MODULES
// ==========================================

// 1. Watched Tracker (Movies & Series Episodes + Season Progress)
function getWatchedData(){
  try {
    var raw = JSON.parse(localStorage.getItem('duartecinema_watched') || '{}');
    if(!raw || typeof raw !== 'object') return { movies: {}, tv: {} };
    if(!raw.movies || typeof raw.movies !== 'object') raw.movies = {};
    if(!raw.tv || typeof raw.tv !== 'object') raw.tv = {};
    return raw;
  } catch(e){
    return { movies: {}, tv: {} };
  }
}

function saveWatchedData(data){
  try { localStorage.setItem('duartecinema_watched', JSON.stringify(data)); } catch(e){}
}

function mergeWatchedData(incoming){
  var cur = getWatchedData();
  if(incoming.movies && typeof incoming.movies === 'object'){
    Object.keys(incoming.movies).forEach(function(k){ cur.movies[k] = incoming.movies[k]; });
  }
  if(incoming.tv && typeof incoming.tv === 'object'){
    Object.keys(incoming.tv).forEach(function(tid){
      if(!cur.tv[tid]) cur.tv[tid] = {};
      if(incoming.tv[tid] && typeof incoming.tv[tid] === 'object'){
        Object.keys(incoming.tv[tid]).forEach(function(epKey){ cur.tv[tid][epKey] = incoming.tv[tid][epKey]; });
      }
    });
  }
  saveWatchedData(cur);
  updateDetailWatchedButton();
  if(currentItem && currentItem.type === 'tv') renderEpisodePills(currentSeason);
}

function getWatchedCounts(){
  var data = getWatchedData();
  var mCount = Object.keys(data.movies || {}).length;
  var eCount = 0;
  Object.keys(data.tv || {}).forEach(function(tid){
    eCount += Object.keys(data.tv[tid] || {}).length;
  });
  return { movies: mCount, episodes: eCount };
}

function isMovieWatched(tmdbId){
  if(!tmdbId) return false;
  var data = getWatchedData();
  return !!data.movies[String(tmdbId)];
}

function isEpisodeWatched(tmdbId, season, ep){
  if(!tmdbId) return false;
  var data = getWatchedData();
  var tvMap = data.tv[String(tmdbId)];
  return !!(tvMap && tvMap[season + '_' + ep]);
}

function markEpisodeWatched(tmdbId, season, ep, state){
  if(!tmdbId) return;
  var data = getWatchedData();
  var k = String(tmdbId);
  if(!data.tv[k]) data.tv[k] = {};
  var epKey = season + '_' + ep;
  if(state){
    data.tv[k][epKey] = Date.now();
  } else {
    delete data.tv[k][epKey];
  }
  saveWatchedData(data);
}

function toggleEpisodeWatchedManual(tmdbId, season, ep){
  var nextState = !isEpisodeWatched(tmdbId, season, ep);
  markEpisodeWatched(tmdbId, season, ep, nextState);
  renderEpisodePills(season);
  showCinemaToast(nextState ? ('✅ T' + season + ' E' + ep + ' marcado como visto.') : ('○ T' + season + ' E' + ep + ' marcado como pendiente.'), nextState ? 'success' : 'info');
}

function updateSeasonProgressUI(seasonNum){
  var textEl = document.getElementById('seasonProgressText');
  var fillEl = document.getElementById('seasonProgressFill');
  var markBtn = document.getElementById('btnMarkSeasonWatched');
  if(!currentItem || currentItem.type !== 'tv') return;

  var totalEps = getSeasonEpisodeCount(seasonNum);
  var watchedCount = 0;
  for(var e = 1; e <= totalEps; e++){
    if(isEpisodeWatched(currentItem.tmdbId, seasonNum, e)) watchedCount++;
  }
  var pct = totalEps > 0 ? Math.round((watchedCount / totalEps) * 100) : 0;

  if(textEl) textEl.textContent = '✅ T' + seasonNum + ': ' + watchedCount + ' / ' + totalEps + ' vistos (' + pct + '%)';
  if(fillEl) fillEl.style.width = pct + '%';
  if(markBtn){
    markBtn.textContent = (watchedCount >= totalEps && totalEps > 0) ? ('○ Desmarcar T' + seasonNum) : ('✓ Marcar T' + seasonNum + ' vista');
  }
}

function toggleMarkSeasonWatched(){
  if(!currentItem || currentItem.type !== 'tv' || !currentItem.tmdbId) return;
  var totalEps = getSeasonEpisodeCount(currentSeason);
  var allWatched = true;
  for(var e = 1; e <= totalEps; e++){
    if(!isEpisodeWatched(currentItem.tmdbId, currentSeason, e)){ allWatched = false; break; }
  }
  var target = !allWatched;
  for(var i = 1; i <= totalEps; i++){
    markEpisodeWatched(currentItem.tmdbId, currentSeason, i, target);
  }
  renderEpisodePills(currentSeason);
  showCinemaToast(target ? ('✅ Temporada ' + currentSeason + ' completada (' + totalEps + ' capítulos).') : ('○ Temporada ' + currentSeason + ' reiniciada.'), target ? 'success' : 'info');
}

function playNextUnwatchedEpisode(){
  if(!currentItem || currentItem.type !== 'tv' || !currentItem.tmdbId) return;
  var totalSeasons = currentItem.seasons || 1;
  var found = null;

  // 1. Scan forward from current episode in current season & subsequent seasons
  for(var s = currentSeason; s <= totalSeasons && !found; s++){
    var eps = getSeasonEpisodeCount(s);
    var startEp = (s === currentSeason) ? (currentEpisode + 1) : 1;
    for(var e = startEp; e <= eps; e++){
      if(!isEpisodeWatched(currentItem.tmdbId, s, e)){
        found = { s: s, e: e };
        break;
      }
    }
  }
  // 2. Wrap around to earlier unwatched episodes if nothing remains ahead
  if(!found){
    for(var s2 = 1; s2 <= currentSeason && !found; s2++){
      var eps2 = getSeasonEpisodeCount(s2);
      var endEp = (s2 === currentSeason) ? (currentEpisode - 1) : eps2;
      for(var e2 = 1; e2 <= endEp; e2++){
        if(!isEpisodeWatched(currentItem.tmdbId, s2, e2)){
          found = { s: s2, e: e2 };
          break;
        }
      }
    }
  }

  if(found){
    if(found.s !== currentSeason){
      currentSeason = found.s;
      var sSelect = document.getElementById('seasonSelect');
      if(sSelect) sSelect.value = found.s;
      fetchSeasonEpisodes(currentItem.tmdbId, found.s, tvMetaRequestId);
    }
    selectEpisode(found.e);
    showCinemaToast('▶️ Saltando a T' + found.s + ' · Capítulo ' + found.e + ' (siguiente pendiente).', 'success');
    return;
  }
  showCinemaToast('🏆 ¡Ya viste todos los capítulos de esta serie!', 'success');
}

function updateDetailWatchedButton(){
  var btn = document.getElementById('detailWatchedBtn');
  if(!btn || !currentItem) return;
  if(currentItem.type === 'tv'){
    btn.style.display = 'none';
    return;
  }
  btn.style.display = 'inline-flex';
  var w = isMovieWatched(currentItem.tmdbId);
  btn.innerHTML = w ? '✅ Ya la vi' : '☑️ Marcar Vista';
  btn.style.background = w ? 'rgba(16,185,129,0.22)' : '';
  btn.style.color = w ? '#34d399' : '#6ee7b7';
}

function toggleCurrentWatched(){
  if(!currentItem || currentItem.type !== 'movie' || !currentItem.tmdbId) return;
  var data = getWatchedData();
  var key = String(currentItem.tmdbId);
  var nowWatched = !data.movies[key];
  if(nowWatched){
    data.movies[key] = Date.now();
  } else {
    delete data.movies[key];
  }
  saveWatchedData(data);
  updateDetailWatchedButton();
  renderContinueWatching();
  // Refresh catalog badges without losing scroll/filter/search
  var source = getCurrentDisplayedSource();
  renderCatalog(applySortAndRating(source), false);
  if(currentItem && currentItem.tmdbId && movieCollectionCache[String(currentItem.tmdbId)]){
    fetchAndRenderCollection(currentItem, tvMetaRequestId);
  }
  showCinemaToast(nowWatched ? ('✅ "' + currentItem.title + '" marcada como vista.') : ('○ "' + currentItem.title + '" desmarcada.'), nowWatched ? 'success' : 'info');
}

// 2. Franchise / Saga Collections Shelf (Chronological Order)
var movieCollectionCache = {};

function fetchAndRenderCollection(item, reqId){
  var section = document.getElementById('collectionShelfSection');
  var heading = document.getElementById('collectionShelfHeading');
  var row = document.getElementById('shelfCollection');
  if(!section || !row) return;

  if(!item || item.type !== 'movie' || !item.tmdbId){
    section.style.display = 'none';
    return;
  }

  function renderSagaParts(colData){
    if(reqId !== tvMetaRequestId) return;
    if(!colData || !Array.isArray(colData.parts) || colData.parts.length < 2){
      section.style.display = 'none';
      return;
    }
    var parts = colData.parts
      .filter(function(p){ return p && p.id && (p.poster_path || p.backdrop_path); })
      .slice()
      .sort(function(a, b){
        var da = a.release_date || '9999-99-99';
        var db = b.release_date || '9999-99-99';
        return da.localeCompare(db);
      });

    if(parts.length < 2){
      section.style.display = 'none';
      return;
    }

    section.style.display = 'block';
    if(heading) heading.textContent = (colData.name || 'Saga Completa') + ' · En Orden (' + parts.length + ' películas)';
    row.innerHTML = '';

    var frag = document.createDocumentFragment();
    parts.forEach(function(p, idx){
      var date = p.release_date || '';
      var year = date ? parseInt(date.substring(0, 4), 10) : 2024;
      var poster = p.poster_path ? ('https://image.tmdb.org/t/p/w500' + p.poster_path) : ('https://image.tmdb.org/t/p/w500' + p.backdrop_path);
      var isCurrent = Number(p.id) === Number(item.tmdbId);
      var watched = isMovieWatched(p.id);
      var movieObj = {
        id: 'tmdb_' + p.id,
        tmdbId: p.id,
        imdbId: null,
        type: 'movie',
        title: p.title || p.original_title,
        year: year,
        releaseDate: date,
        platform: colData.name || 'Saga Completa',
        rating: p.vote_average ? p.vote_average.toFixed(1) : '7.5',
        quality: '4K UHD',
        lang: 'Latino / Sub / Cast',
        isKdorama: false,
        genres: ['saga', 'movie'],
        poster: poster,
        backdrop: p.backdrop_path ? ('https://image.tmdb.org/t/p/w1280' + p.backdrop_path) : '',
        desc: p.overview || 'Sinopsis oficial en español disponible al reproducir.'
      };

      var card = document.createElement('div');
      card.className = 'shelf-card' + (isCurrent ? ' is-current-saga' : '');
      card.setAttribute('tabindex', '0');
      card.onclick = function(){ selectMedia(movieObj); };
      card.onkeydown = function(ev){
        if(ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); selectMedia(movieObj); }
      };

      var favActive = isFavorite(movieObj);
      var safeTitle = escapeHtml(movieObj.title);
      card.innerHTML =
        '<div class="shelf-card-img-wrap">' +
          '<img class="shelf-card-img" src="' + escapeHtml(poster) + '" alt="' + safeTitle + '" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=\'assets/brand_avatar.jpg\';">' +
          '<span class="saga-order-badge">#' + (idx + 1) + '</span>' +
          (isCurrent ? '<span class="saga-now-badge">▶ Viendo</span>' : (watched ? '<span class="watched-poster-badge">✓ VISTA</span>' : '')) +
          '<button class="card-fav-btn' + (favActive ? ' active' : '') + '" data-id="' + escapeHtml(movieObj.id) + '" data-tmdb="' + escapeHtml(movieObj.tmdbId) + '" data-type="movie" title="Guardar en Mi Lista">' + (favActive ? '❤️' : '🤍') + '</button>' +
        '</div>' +
        '<div class="shelf-card-info">' +
          '<div class="shelf-card-title">' + safeTitle + '</div>' +
          '<div class="shelf-card-sub">' +
            '<span>' + escapeHtml(year) + '</span>' +
            '<span style="color:#fbbf24;font-weight:700;">⭐ ' + escapeHtml(movieObj.rating) + '</span>' +
          '</div>' +
        '</div>';
      var fBtn = card.querySelector('.card-fav-btn');
      if(fBtn){
        fBtn.addEventListener('click', function(ev){ toggleFavorite(movieObj, ev); });
      }
      frag.appendChild(card);
    });
    row.appendChild(frag);
  }

  var cacheKey = String(item.tmdbId);
  if(movieCollectionCache[cacheKey] !== undefined){
    renderSagaParts(movieCollectionCache[cacheKey]);
    return;
  }

  section.style.display = 'none';
  fetch('https://api.themoviedb.org/3/movie/' + item.tmdbId + '?api_key=' + TMDB_KEY + '&language=es-MX')
    .then(function(r){ return r.json(); })
    .then(function(md){
      if(!md || !md.belongs_to_collection || !md.belongs_to_collection.id){
        movieCollectionCache[cacheKey] = null;
        return null;
      }
      var colId = md.belongs_to_collection.id;
      return fetch('https://api.themoviedb.org/3/collection/' + colId + '?api_key=' + TMDB_KEY + '&language=es-MX')
        .then(function(r2){ return r2.json(); })
        .then(function(colData){
          movieCollectionCache[cacheKey] = colData;
          return colData;
        });
    })
    .then(function(colData){
      renderSagaParts(colData);
    })
    .catch(function(){
      if(reqId === tvMetaRequestId) section.style.display = 'none';
    });
}

// 3. Cinema Sticky Floating Mini-Player (Zero-Reload Dock)
var cinemaMiniEnabled = (function(){
  try {
    var v = localStorage.getItem('duartecinema_minifloat');
    return v === null ? true : (v === '1');
  } catch(e){ return true; }
})();
var cinemaMiniDismissed = false;
var cinemaAnchorOut = false;

function updateCinemaMiniToggleUI(){
  var btn = document.getElementById('btnCinemaMiniFloat');
  var lbl = document.getElementById('cinemaMiniFloatLabel');
  if(lbl) lbl.textContent = cinemaMiniEnabled ? 'Mini-Flotante: ON' : 'Mini-Flotante: OFF';
  if(btn){
    btn.style.color = cinemaMiniEnabled ? '#34d399' : '#94a3b8';
    btn.style.borderColor = cinemaMiniEnabled ? 'rgba(16,185,129,0.45)' : 'rgba(255,255,255,0.12)';
  }
}

function updateCinemaMiniTitle(){
  var el = document.getElementById('cinemaMiniTitle');
  if(!el || !currentItem) return;
  el.textContent = currentItem.type === 'tv'
    ? (currentItem.title + ' · T' + currentSeason + ' E' + currentEpisode)
    : currentItem.title;
}

function applyCinemaMiniState(){
  var wrap = document.getElementById('videoWrap');
  var anchor = document.getElementById('cinemaVideoAnchor');
  if(!wrap || !anchor) return;
  var isFs = !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement || wrap.classList.contains('is-pseudo-fullscreen'));
  var shouldFloat = isTheaterOpen && cinemaMiniEnabled && !cinemaMiniDismissed && cinemaAnchorOut && !isFs;
  wrap.classList.toggle('is-mini-floating', shouldFloat);
  anchor.classList.toggle('has-floating', shouldFloat);
}

function toggleCinemaMiniFloat(){
  cinemaMiniEnabled = !cinemaMiniEnabled;
  cinemaMiniDismissed = false;
  try { localStorage.setItem('duartecinema_minifloat', cinemaMiniEnabled ? '1' : '0'); } catch(e){}
  updateCinemaMiniToggleUI();
  applyCinemaMiniState();
  showCinemaToast(cinemaMiniEnabled ? '🧲 Mini-reproductor flotante activado al bajar.' : '🧲 Mini-reproductor flotante desactivado.', 'info');
}

function dismissCinemaMiniPlayer(){
  cinemaMiniDismissed = true;
  applyCinemaMiniState();
}

function scrollBackToCinemaPlayer(){
  cinemaMiniDismissed = false;
  var stage = document.getElementById('theaterStage');
  if(stage) stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function initCinemaMiniPlayer(){
  updateCinemaMiniToggleUI();
  var anchor = document.getElementById('cinemaVideoAnchor');
  if(!anchor || typeof IntersectionObserver === 'undefined') return;
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        cinemaAnchorOut = false;
        cinemaMiniDismissed = false;
      } else if(entry.boundingClientRect && entry.boundingClientRect.bottom < 80){
        cinemaAnchorOut = true;
      } else {
        cinemaAnchorOut = false;
      }
      applyCinemaMiniState();
    });
  }, { threshold: 0.05 });
  obs.observe(anchor);
  document.addEventListener('fullscreenchange', applyCinemaMiniState);
  document.addEventListener('webkitfullscreenchange', applyCinemaMiniState);
}

// ==========================================
// PREMIUM MAIN MENU CONTROLLER
// ==========================================
function syncPrimaryMenuHighlight(cat){
  var mapped = (cat === 'all') ? 'home' : cat;
  document.querySelectorAll('.primary-menu-rail .menu-link, .mobile-bottom-nav .mob-tab').forEach(function(el){
    var m = el.getAttribute('data-menu');
    if(!m) return;
    el.classList.toggle('active', m === mapped);
  });
}

function navigateCinemaMenu(section, ev){
  if(ev) ev.preventDefault();
  closeEcoDropdown();
  closeMobileDrawer();
  syncPrimaryMenuHighlight(section);

  if(section === 'home'){
    if(currentCategory !== 'all' || isHomeHubCollapsed){
      filterCatalog('all', null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if(section === 'favorites'){
    filterFavorites(null);
    var catSec = document.querySelector('.top-discovery-controls') || document.getElementById('catalogGridSection');
    if(catSec){
      catSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return;
  } else {
    filterCatalog(section, null);
  }

  var targetSec = document.querySelector('.top-discovery-controls') || document.getElementById('catalogGridSection');
  if(targetSec){
    targetSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function focusQuickSearch(){
  closeEcoDropdown();
  closeMobileDrawer();
  var controls = document.querySelector('.catalog-controls');
  var input = document.getElementById('catalogSearchInput');
  if(controls){
    controls.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  if(input){
    setTimeout(function(){
      input.focus();
      onSearchFocus();
    }, 220);
  }
}

function toggleRadioDrawer(forceState){
  var wrap = document.getElementById('radioBarWrap');
  var btn = document.getElementById('navRadioToggleBtn');
  if(!wrap) return;
  var shouldOpen = (typeof forceState === 'boolean') ? forceState : wrap.classList.contains('radio-bar-collapsed');
  wrap.classList.toggle('radio-bar-collapsed', !shouldOpen);
  if(btn) btn.classList.toggle('is-active', shouldOpen);
  if(shouldOpen){
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function positionEcoDropdown(){
  var menu = document.getElementById('ecoDropdownMenu');
  var btn = document.getElementById('ecoMenuBtn');
  if(!menu || !btn) return;
  var rect = btn.getBoundingClientRect();
  var topPos = Math.round(rect.bottom + 8);
  var rightPos = Math.max(12, Math.round(window.innerWidth - rect.right));
  menu.style.top = topPos + 'px';
  menu.style.right = rightPos + 'px';
}

function toggleEcoDropdown(ev){
  if(ev) ev.stopPropagation();
  var menu = document.getElementById('ecoDropdownMenu');
  var btn = document.getElementById('ecoMenuBtn');
  if(!menu) return;
  var isOpen = menu.style.display !== 'none';
  if(!isOpen){
    positionEcoDropdown();
    menu.style.display = 'block';
    if(btn) btn.setAttribute('aria-expanded', 'true');
  } else {
    menu.style.display = 'none';
    if(btn) btn.setAttribute('aria-expanded', 'false');
  }
}

function closeEcoDropdown(){
  var menu = document.getElementById('ecoDropdownMenu');
  var btn = document.getElementById('ecoMenuBtn');
  if(menu) menu.style.display = 'none';
  if(btn) btn.setAttribute('aria-expanded', 'false');
}

function toggleMobileDrawer(ev){
  if(ev) ev.stopPropagation();
  var drawer = document.getElementById('mobileNavDrawer');
  var nav = document.getElementById('cinemaNavbar');
  if(!drawer) return;
  var willOpen = (drawer.style.display === 'none' || !drawer.style.display);
  if(willOpen && nav){
    var navRect = nav.getBoundingClientRect();
    drawer.style.top = Math.round(navRect.bottom + 8) + 'px';
  }
  drawer.style.display = willOpen ? 'block' : 'none';
}

function closeMobileDrawer(){
  var drawer = document.getElementById('mobileNavDrawer');
  if(drawer) drawer.style.display = 'none';
}

document.addEventListener('click', function(ev){
  var ecoWrap = document.getElementById('ecoDropdownWrap');
  var ecoMenu = document.getElementById('ecoDropdownMenu');
  if(ecoMenu && ecoMenu.style.display !== 'none'){
    var insideBtn = ecoWrap && ecoWrap.contains(ev.target);
    var insideMenu = ecoMenu.contains(ev.target);
    if(!insideBtn && !insideMenu) closeEcoDropdown();
  }
  var drawer = document.getElementById('mobileNavDrawer');
  var mobBtn = document.getElementById('mobileMenuBtn');
  if(drawer && drawer.style.display !== 'none'){
    if(!drawer.contains(ev.target) && (!mobBtn || !mobBtn.contains(ev.target))){
      closeMobileDrawer();
    }
  }
});

window.addEventListener('resize', function(){
  var ecoMenu = document.getElementById('ecoDropdownMenu');
  if(ecoMenu && ecoMenu.style.display !== 'none') positionEcoDropdown();
});


// ==========================================
// NETFLIX-STYLE AUTOMATIC CONTINUITY ENGINE (v3.4)
// Zero manual buttons: auto-captures exact timestamps via postMessage
// + auto-saves active session (movie/episode/server/lang) on exit/reopen
// ==========================================
var _lastProgressWriteAt = 0;

function getProgressKey(item, season, episode){
  if(!item) return '';
  var baseId = item.tmdbId || item.id;
  if(!baseId) return '';
  if(item.type === 'tv'){
    return 'tv_' + baseId + '_s' + (season || 1) + '_e' + (episode || 1);
  }
  return 'movie_' + baseId;
}

function getPlaybackProgressMap(){
  try {
    var raw = JSON.parse(localStorage.getItem('duartecinema_progress') || '{}');
    return (raw && typeof raw === 'object' && !Array.isArray(raw)) ? raw : {};
  } catch(e){
    return {};
  }
}

function getPlaybackProgress(item, season, episode){
  var key = getProgressKey(item, season, episode);
  if(!key) return null;
  var map = getPlaybackProgressMap();
  return map[key] || null;
}

function getResumeSecondsForItem(item, season, episode){
  var prog = getPlaybackProgress(item, season, episode);
  if(!prog || !prog.watched || prog.watched < 15) return 0;
  // If user already reached >= 92% (end credits), start fresh next time
  if(prog.pct && prog.pct >= 92) return 0;
  return Math.floor(prog.watched);
}

function formatTimeClock(sec){
  var total = Math.max(0, Math.floor(Number(sec) || 0));
  var h = Math.floor(total / 3600);
  var m = Math.floor((total % 3600) / 60);
  var s = total % 60;
  var mm = (h > 0 && m < 10) ? ('0' + m) : String(m);
  var ss = s < 10 ? ('0' + s) : String(s);
  return h > 0 ? (h + ':' + mm + ':' + ss) : (mm + ':' + ss);
}

function saveLastActiveSession(item, season, episode){
  if(!item) return;
  try {
    localStorage.setItem('duartecinema_last_session', JSON.stringify({
      item: item,
      season: season || 1,
      episode: episode || 1,
      server: activeServer || 1,
      lang: activeLang || 'latino',
      updatedAt: Date.now()
    }));
  } catch(e){}
}

function getLastActiveSession(){
  try {
    var raw = JSON.parse(localStorage.getItem('duartecinema_last_session') || 'null');
    if(raw && raw.item && (raw.item.tmdbId || raw.item.id)) return raw;
    return null;
  } catch(e){
    return null;
  }
}

function savePlaybackProgress(item, season, episode, watchedSec, durationSec, forceNow){
  if(!item) return;
  var w = Number(watchedSec) || 0;
  var d = Number(durationSec) || 0;
  if(w < 5) return;

  var now = Date.now();
  if(!forceNow && (now - _lastProgressWriteAt) < 3500) return;
  _lastProgressWriteAt = now;

  var key = getProgressKey(item, season, episode);
  if(!key) return;
  var pct = (d > 30) ? Math.min(100, Math.round((w / d) * 100)) : 0;

  var map = getPlaybackProgressMap();
  map[key] = {
    watched: Math.floor(w),
    duration: Math.floor(d),
    pct: pct,
    updatedAt: now
  };

  // Prune oldest entries if > 120 items stored
  var keys = Object.keys(map);
  if(keys.length > 120){
    keys.sort(function(a, b){ return (map[a].updatedAt || 0) - (map[b].updatedAt || 0); });
    keys.slice(0, keys.length - 120).forEach(function(oldK){ delete map[oldK]; });
  }
  try { localStorage.setItem('duartecinema_progress', JSON.stringify(map)); } catch(e){}

  // Sync progress into Continue Watching history card & auto-mark watched at >= 90%
  var hist = getHistory();
  var updatedHist = false;
  for(var i = 0; i < hist.length; i++){
    var h = hist[i];
    if(h && h.item && isSameMediaItem(h.item, item)){
      h.season = season || h.season || 1;
      h.episode = episode || h.episode || 1;
      h.server = activeServer || h.server || 1;
      h.lang = activeLang || h.lang || 'latino';
      h.watched = Math.floor(w);
      h.duration = Math.floor(d);
      h.pct = pct;
      h.timestamp = now;
      updatedHist = true;
      break;
    }
  }
  if(updatedHist){
    try { localStorage.setItem('duartecinema_history', JSON.stringify(hist)); } catch(e){}
    renderContinueWatching();
  }

  // Auto-mark watched in Watched Tracker when >= 90% completed
  if(pct >= 90 && item.tmdbId){
    if(item.type === 'tv'){
      if(!isEpisodeWatched(item.tmdbId, season || 1, episode || 1)){
        markEpisodeWatched(item.tmdbId, season || 1, episode || 1, true);
        renderEpisodePills(season || 1);
      }
    } else if(!isMovieWatched(item.tmdbId)){
      var wData = getWatchedData();
      wData.movies[String(item.tmdbId)] = now;
      saveWatchedData(wData);
      updateDetailWatchedButton();
    }
  }
}

function isTrustedPlayerOrigin(originStr){
  if(!originStr) return false;
  if(originStr === window.location.origin) return true;
  try {
    var host = new URL(originStr).hostname.toLowerCase();
    return host === 'vidlink.pro' || host.endsWith('.vidlink.pro') ||
           host === 'vidfast.pro' || host.endsWith('.vidfast.pro') ||
           host === 'vidfast.vc' || host.endsWith('.vidfast.vc') ||
           host === 'vidsrc.me' || host.endsWith('.vidsrc.me') ||
           host === 'vidsrc.sh' || host.endsWith('.vidsrc.sh') ||
           host === 'vidsrc.su' || host.endsWith('.vidsrc.su') ||
           host === 'vidsrc.to' || host.endsWith('.vidsrc.to') ||
           host === 'vidsrc.cc' || host.endsWith('.vidsrc.cc') ||
           host === 'playlatinsrc.co' || host.endsWith('.playlatinsrc.co') ||
           host === 'embed69.org' || host.endsWith('.embed69.org') ||
           host === 'smashystream.com' || host.endsWith('.smashystream.com');
  } catch(e){
    return false;
  }
}

function handlePlayerProgressMessage(ev){
  if(!isTheaterOpen || !currentItem || !ev || !ev.data) return;
  if(!isTrustedPlayerOrigin(ev.origin)) return;

  var payload = ev.data;
  if(typeof payload === 'string'){
    if(payload.charAt(0) !== '{') return;
    try { payload = JSON.parse(payload); } catch(e){ return; }
  }
  if(!payload || typeof payload !== 'object') return;

  // 1) VidLink Pro 4K format: { type: 'MEDIA_DATA', data: { [tmdbId]: { progress: { watched, duration }, show_progress: ... } } }
  if(payload.type === 'MEDIA_DATA' && payload.data && typeof payload.data === 'object'){
    if(!currentItem.tmdbId) return;
    var entry = payload.data[String(currentItem.tmdbId)] || payload.data[currentItem.tmdbId];
    if(!entry || typeof entry !== 'object') return;
    if(entry.type && ((currentItem.type === 'tv' && entry.type !== 'tv') || (currentItem.type !== 'tv' && entry.type === 'tv'))){
      return;
    }
    var s = entry.last_season_watched ? (parseInt(entry.last_season_watched, 10) || currentSeason) : currentSeason;
    var e = entry.last_episode_watched ? (parseInt(entry.last_episode_watched, 10) || currentEpisode) : currentEpisode;
    var pObj = entry.progress;
    if(currentItem.type === 'tv' && entry.show_progress){
      var spKey = 's' + s + 'e' + e;
      if(entry.show_progress[spKey] && entry.show_progress[spKey].progress){
        pObj = entry.show_progress[spKey].progress;
      }
    }
    if(pObj && typeof pObj.watched === 'number'){
      savePlaybackProgress(currentItem, s, e, pObj.watched, pObj.duration || 0, false);
      saveLastActiveSession(currentItem, s, e);
    }
    return;
  }

  // 2) VidFast Pro / VidSrc / standard PLAYER_EVENT format
  var evData = (payload.type === 'PLAYER_EVENT' && payload.data && typeof payload.data === 'object') ? payload.data : payload;
  var curTime = (typeof evData.currentTime === 'number') ? evData.currentTime
              : (typeof evData.watched === 'number') ? evData.watched
              : (typeof evData.time === 'number') ? evData.time
              : (typeof evData.position === 'number') ? evData.position : null;
  var dur = (typeof evData.duration === 'number') ? evData.duration : 0;

  if(curTime !== null && curTime >= 5){
    var evName = String(evData.event || payload.event || '').toLowerCase();
    var force = (evName === 'pause' || evName === 'seeked' || evName === 'ended');
    var evSeason = evData.season ? (parseInt(evData.season, 10) || currentSeason) : currentSeason;
    var evEp = evData.episode ? (parseInt(evData.episode, 10) || currentEpisode) : currentEpisode;
    savePlaybackProgress(currentItem, evSeason, evEp, curTime, dur, force);
    saveLastActiveSession(currentItem, evSeason, evEp);
  }
}

function initNetflixContinuity(){
  window.addEventListener('message', handlePlayerProgressMessage);
  var flushSession = function(){
    if(currentItem){
      saveLastActiveSession(currentItem, currentSeason, currentEpisode);
    }
  };
  window.addEventListener('pagehide', flushSession);
  window.addEventListener('beforeunload', flushSession);
  document.addEventListener('visibilitychange', function(){
    if(document.visibilityState === 'hidden') flushSession();
  });
}

// ==========================================
// SELF-HEALING RUNTIME GUARDIAN (v4.1.4)
// Auto-repairs corrupted localStorage, catches runtime exceptions safely,
// prevents UI freezes, and auto-recovers on iframe load failures.
// ==========================================
var _selfHealErrorCount = 0;
var _iframeAutoRecoverKey = '';
var _iframeAutoRecoverAttempts = 0;

function recordCinemaHealthEvent(kind, detail){
  try {
    var raw = JSON.parse(localStorage.getItem('duartecinema_health_log') || '[]');
    var list = Array.isArray(raw) ? raw : [];
    list.unshift({
      ts: new Date().toISOString(),
      kind: String(kind || 'info'),
      detail: String(detail || '').slice(0, 240)
    });
    if(list.length > 25) list = list.slice(0, 25);
    localStorage.setItem('duartecinema_health_log', JSON.stringify(list));
  } catch(e){}
}

function runCinemaSelfHealthCheck(){
  var repairs = 0;
  var arrayKeys = ['duartecinema_favorites', 'duartecinema_history', 'duartecinema_recent_searches'];
  var objectKeys = ['duartecinema_progress', 'duartecinema_watched', 'duartecinema_title_servers'];

  arrayKeys.forEach(function(k){
    try {
      var raw = localStorage.getItem(k);
      if(raw === null) return;
      var parsed = JSON.parse(raw);
      if(!Array.isArray(parsed)){
        localStorage.setItem(k, '[]');
        repairs++;
      } else if(k === 'duartecinema_history'){
        var cleaned = parsed.filter(function(h){ return h && h.item && (h.item.id || h.item.tmdbId); });
        if(cleaned.length !== parsed.length){
          localStorage.setItem(k, JSON.stringify(cleaned));
          repairs++;
        }
      } else if(k === 'duartecinema_favorites'){
        var cleanFavs = parsed.filter(function(f){ return f && (f.id || f.tmdbId); });
        if(cleanFavs.length !== parsed.length){
          localStorage.setItem(k, JSON.stringify(cleanFavs));
          repairs++;
        }
      }
    } catch(e){
      try { localStorage.setItem(k, '[]'); repairs++; } catch(e2){}
    }
  });

  objectKeys.forEach(function(k){
    try {
      var raw = localStorage.getItem(k);
      if(raw === null) return;
      var parsed = JSON.parse(raw);
      if(!parsed || typeof parsed !== 'object' || Array.isArray(parsed)){
        localStorage.setItem(k, k === 'duartecinema_watched' ? '{"movies":{},"tv":{}}' : '{}');
        repairs++;
      }
    } catch(e){
      try { localStorage.setItem(k, k === 'duartecinema_watched' ? '{"movies":{},"tv":{}}' : '{}'); repairs++; } catch(e2){}
    }
  });

  if(repairs > 0){
    recordCinemaHealthEvent('storage_repaired', 'Reparadas ' + repairs + ' entradas dañadas de almacenamiento local.');
  }
  return repairs;
}

function recoverUiFromRuntimeError(){
  try {
    var overlay = document.getElementById('playerBufferingOverlay');
    if(overlay){
      overlay.style.opacity = '0';
      overlay.style.display = 'none';
    }
    if(typeof resetLoadMoreButtonState === 'function') resetLoadMoreButtonState();
    if(!isTheaterOpen && document.body.classList.contains('cinema-lights-dimmed')){
      document.body.classList.remove('cinema-lights-dimmed');
      cinemaLightsOn = true;
    }
  } catch(e){}
}

function onIframeStreamError(){
  if(!isTheaterOpen || !currentItem) return;
  var key = getMediaKey(currentItem) + '_' + currentSeason + '_' + currentEpisode;
  if(_iframeAutoRecoverKey !== key){
    _iframeAutoRecoverKey = key;
    _iframeAutoRecoverAttempts = 0;
  }
  if(_iframeAutoRecoverAttempts < 2){
    _iframeAutoRecoverAttempts++;
    recordCinemaHealthEvent('iframe_auto_failover', 'Servidor ' + activeServer + ' falló en ' + (currentItem.title || key));
    autoSwitchWorkingServer();
  }
}

function initCinemaSelfHealer(){
  runCinemaSelfHealthCheck();

  window.addEventListener('error', function(ev){
    if(!ev) return;
    var src = String(ev.filename || '');
    // Ignore third-party cross-origin script errors outside our origin
    if(src && src.indexOf(window.location.origin) === -1) return;
    _selfHealErrorCount++;
    recordCinemaHealthEvent('js_error', (ev.message || 'Unknown error') + ' @ L' + (ev.lineno || 0));
    recoverUiFromRuntimeError();
    if(_selfHealErrorCount === 1){
      runCinemaSelfHealthCheck();
    }
  });

  window.addEventListener('unhandledrejection', function(ev){
    var reason = ev && ev.reason ? (ev.reason.message || String(ev.reason)) : 'Promise rejected';
    if(reason && reason.indexOf('AbortError') !== -1) return;
    recordCinemaHealthEvent('promise_rejection', reason);
    recoverUiFromRuntimeError();
  });

  window.getDuarteCinemaHealthReport = function(){
    var logs = [];
    try { logs = JSON.parse(localStorage.getItem('duartecinema_health_log') || '[]'); } catch(e){}
    return {
      version: '4.1.4',
      errorsThisSession: _selfHealErrorCount,
      theaterOpen: isTheaterOpen,
      activeServer: activeServer,
      activeLang: activeLang,
      strictSandbox: isAdShieldActive,
      recentEvents: Array.isArray(logs) ? logs : []
    };
  };
}
