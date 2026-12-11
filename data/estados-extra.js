// Фото и координаты для страниц штатов.
// coord: [широта, долгота] — центр штата; zoom — масштаб карты.
// fotos: { arquivo: имя файла в img/, legenda: подпись }
const EXTRA = {

    SP: { coord: [-22.19, -48.79], zoom: 7, fotos: [
      { arquivo: 'sp-masp.jpg', legenda: 'MASP на Авенида Паулиста' },
      { arquivo: 'sp-ibirapuera.jpg', legenda: 'Парк Ибирапуэра' },
      { arquivo: 'sp-santos.jpg', legenda: 'Порт Сантос' }
    ]},
  
    RJ: { coord: [-22.25, -42.66], zoom: 7, fotos: [
      { arquivo: 'cristo-redentor.jpg', legenda: 'Христос-Искупитель (фото уже есть)' },
      { arquivo: 'pan-de-acucar.jpg', legenda: 'Сахарная Голова (фото уже есть)' },
      { arquivo: 'copacabana.jpg', legenda: 'Копакабана (фото уже есть)' }
    ]},
  
    BA: { coord: [-12.46, -41.70], zoom: 6, fotos: [
      { arquivo: 'salvador-pelourinho.jpg', legenda: 'Пелуринью (фото уже есть)' },
      { arquivo: 'ba-chapada-diamantina.jpg', legenda: 'Шапада-Диамантина: водопады и каньоны' },
      { arquivo: 'ba-morro-sp.jpg', legenda: 'Морру-ди-Сан-Паулу: остров без машин' }
    ]},
  
    PE: { coord: [-8.38, -37.86], zoom: 7, fotos: [
      { arquivo: 'pe-olinda.jpg', legenda: 'Олинда: холмы и колониальные церкви' },
      { arquivo: 'pe-recife-antigo.jpg', legenda: 'Ресифи: исторический центр' },
      { arquivo: 'pe-porto-galinhas.jpg', legenda: 'Порту-ди-Галиньяш: бассейны с рыбками' }
    ]},
  
    CE: { coord: [-5.20, -39.53], zoom: 6, fotos: [
      { arquivo: 'ce-jericoacoara.jpg', legenda: 'Жерикоакоара: дюны и закат' },
      { arquivo: 'ce-fortaleza.jpg', legenda: 'Фортилеза: пляж Иракема' },
      { arquivo: 'ce-canoa-quebrada.jpg', legenda: 'Каноа-Кебрада: утёсы' }
    ]},
  
    MA: { coord: [-5.42, -45.36], zoom: 6, fotos: [
      { arquivo: 'lencois-maranhenses.jpg', legenda: 'Ленсуайс-Мараньенсис (фото уже есть)' },
      { arquivo: 'ma-sao-luis.jpg', legenda: 'Сан-Луис: изразцы и колониальные фасады' },
      { arquivo: 'ma-alcantara.jpg', legenda: 'Алкантара: заброшенный колониальный город' }
    ]},
  
    RN: { coord: [-5.81, -36.59], zoom: 7, fotos: [
      { arquivo: 'rn-ponta-seixas.jpg', legenda: 'Мыс Сан-Рок: крайний восток континента' },
      { arquivo: 'rn-pipa.jpg', legenda: 'Прая-ди-Пипа: утёсы и лагуны' },
      { arquivo: 'rn-genipabu.jpg', legenda: 'Дюны Женипабу' }
    ]},
  
    AM: { coord: [-3.47, -62.22], zoom: 5, fotos: [
      { arquivo: 'amazonia.jpg', legenda: 'Амазония (фото уже есть)' },
      { arquivo: 'am-teatro-amazonas.jpg', legenda: 'Оперный театр Манауса' },
      { arquivo: 'am-encontro-aguas.jpg', legenda: '«Встреча вод»: Риу-Негру и Солимойнс' }
    ]},
  
    PA: { coord: [-5.53, -52.03], zoom: 5, fotos: [
      { arquivo: 'pa-ver-o-peso.jpg', legenda: 'Белень: рынок Ver-o-Peso' },
      { arquivo: 'pa-alter-chao.jpg', legenda: 'Алтер-ду-Шан: «бразильские Мальдивы»' },
      { arquivo: 'pa-cirio.jpg', legenda: 'Си́риу-ди-Назаре: праздник-миллионник' }
    ]},
  
    AC: { coord: [-9.02, -70.55], zoom: 6, fotos: [
      { arquivo: 'ac-rio-branco.jpg', legenda: 'Риу-Бранку: набережная Акре' },
      { arquivo: 'ac-seringal.jpg', legenda: 'Каучуковая плантация-музей' }
    ]},
  
    RO: { coord: [-10.83, -63.24], zoom: 6, fotos: [
      { arquivo: 'ro-porto-velho.jpg', legenda: 'Порту-Велью: река Мадейра' },
      { arquivo: 'ro-mad-maria.jpg', legenda: 'Железная дорога Madeira-Mamoré' }
    ]},
  
    PR: { coord: [-24.60, -51.60], zoom: 7, fotos: [
      { arquivo: 'iguacu.jpg', legenda: 'Водопад Игуасу (фото уже есть)' },
      { arquivo: 'pr-curitiba.jpg', legenda: 'Куритиба: «зелёная столица»' },
      { arquivo: 'pr-ilha-mel.jpg', legenda: 'Остров Илья-ду-Мел' }
    ]},
  
    SC: { coord: [-27.33, -49.44], zoom: 7, fotos: [
      { arquivo: 'sc-florianopolis.jpg', legenda: 'Флорианополис: лагуна Консейсау' },
      { arquivo: 'sc-blumenau.jpg', legenda: 'Блуменау: Октоберфест' },
      { arquivo: 'sc-sao-joaquim.jpg', legenda: 'Сан-Жоакин: снег зимой' }
    ]},
  
    RS: { coord: [-29.70, -53.30], zoom: 6, fotos: [
      { arquivo: 'rs-porto-alegre.jpg', legenda: 'Порту-Алегри: набережная Гуаиба' },
      { arquivo: 'rs-gramado.jpg', legenda: 'Грамаду: «бразильская Швейцария»' },
      { arquivo: 'rs-canyon.jpg', legenda: 'Каньон Итапава: края Серра-Жерайс' }
    ]},
  
    MT: { coord: [-12.96, -55.92], zoom: 5, fotos: [
      { archivo: undefined, arquivo: 'mt-chapada.jpg', legenda: 'Шапада-ди-Гимарайнс' },
      { arquivo: 'mt-cuiaba.jpg', legenda: 'Куяба: колониальный центр' },
      { arquivo: 'pantanal.jpg', legenda: 'Пантанал (фото уже есть)' }
    ]},
  
    MS: { coord: [-20.51, -54.80], zoom: 6, fotos: [
      { arquivo: 'ms-bonito.jpg', legenda: 'Бониту: прозрачные реки' },
      { arquivo: 'ms-campo-grande.jpg', legenda: 'Кампо-Гранде' },
      { arquivo: 'ms-rio-sucesso.jpg', legenda: 'Риу-Сусесу: снорклинг с рыбами' }
    ]},
  
    GO: { coord: [-15.94, -49.36], zoom: 6, fotos: [
      { arquivo: 'go-goias-velho.jpg', legenda: 'Гояс-Велью: колониальный город (ЮНЕСКО)' },
      { arquivo: 'go-caldas-novas.jpg', legenda: 'Калдас-Новас: термальные источники' },
      { arquivo: 'go-serra-dourada.jpg', legenda: 'Серра-Дорада: холмы и виды' }
    ]},
  
    DF: { coord: [-15.78, -47.93], zoom: 11, fotos: [
      { arquivo: 'df-congresso.jpg', legenda: 'Конгресс: «две чаши» Нимайера' },
      { arquivo: 'brasilia-catedral.jpg', legenda: 'Собор Бразилиа (фото уже есть)' },
      { arquivo: 'df-ponte-jk.jpg', legenda: 'Мост Жуселину Кубичека' }
    ]},
  
    AL: { coord: [-9.62, -36.82], zoom: 8, fotos: [
      { arquivo: 'al-maceio.jpg', legenda: 'Масейо: пляжи Понта-Верде' },
      { arquivo: 'al-maragogi.jpg', legenda: 'Марагожи: «бразильские Мальдивы»' },
      { arquivo: 'al-lagoas.jpg', legenda: 'Лагуны Мундау и Мангуаба' }
    ]},
  
    PB: { coord: [-7.24, -36.72], zoom: 8, fotos: [
      { arquivo: 'pb-cabo-branco.jpg', legenda: 'Мыс Кабу-Бранку' },
      { arquivo: 'pb-joao-pessoa.jpg', legenda: 'Жуан-Пессоа: набережная Тамбау' },
      { arquivo: 'pb-areia.jpg', legenda: 'Арея: колониальный город в горах' }
    ]},
  
    PI: { coord: [-7.16, -42.53], zoom: 6, fotos: [
      { arquivo: 'pi-serra-capivara.jpg', legenda: 'Серра-да-Капивара: петроглифы (ЮНЕСКО)' },
      { arquivo: 'pi-teresina.jpg', legenda: 'Терезина: «город пальм»' },
      { arquivo: 'pi-canyon-parnaiba.jpg', legenda: 'Каньоны реки Парнаиба' }
    ]},
  
    SE: { coord: [-10.57, -37.39], zoom: 8, fotos: [
      { arquivo: 'se-aracaju.jpg', legenda: 'Аракажу: набережная Аталаия' },
      { arquivo: 'se-sao-cristovao.jpg', legenda: 'Сан-Кристован: старейший город' }
    ]},
  
    TO: { coord: [-10.26, -48.32], zoom: 6, fotos: [
      { arquivo: 'to-palmas.jpg', legenda: 'Палмас: площадь Жирассоис' },
      { arquivo: 'to-araguaia.jpg', legenda: 'Парк Арагуая: речные острова' }
    ]},
  
    // Контент штатов ниже ещё не написан — картинки и координаты на будущее
    MG: { coord: [-18.51, -44.55], zoom: 6, fotos: [
      { arquivo: 'ouro-preto.jpg', legenda: 'Оуру-Прету (фото уже есть)' },
      { arquivo: 'mg-belo-horizonte.jpg', legenda: 'Белу-Оризонти' },
      { arquivo: 'mg-inhotim.jpg', legenda: 'Инотим: музей под открытым небом' }
    ]},
  
    ES: { coord: [-19.57, -40.66], zoom: 7, fotos: [
      { arquivo: 'es-vitoria.jpg', legenda: 'Витория: бухта и мосты' },
      { arquivo: 'es-guarapari.jpg', legenda: 'Гуарапари: пляжный юг штата' }
    ]},
  
    AP: { coord: [1.41, -51.94], zoom: 6, fotos: [
      { arquivo: 'ap-macapa.jpg', legenda: 'Макапа: форт Сан-Жозе' },
      { arquivo: 'ap-equador.jpg', legenda: 'Марка линии экватора' }
    ]},
  
    RR: { coord: [2.05, -61.40], zoom: 6, fotos: [
      { arquivo: 'rr-boavista.jpg', legenda: 'Боа-Виста: река Риу-Бранку' },
      { arquivo: 'rr-monte-roke.jpg', legenda: 'Гора Рорайма-Тепуй' }
    ]}
  };
  // Имена файлов мини-карт (серия «X in Brazil.svg» на Wikimedia Commons)
  const MINI_MAPA = {
    AC: 'Acre',              AL: 'Alagoas',           AM: 'Amazonas',
    AP: 'Amapa',             BA: 'Bahia',             CE: 'Ceara',
    DF: 'Distrito Federal',  ES: 'Espirito Santo',    GO: 'Goias',
    MA: 'Maranhao',          MG: 'Minas Gerais',      MS: 'Mato Grosso do Sul',
    MT: 'Mato Grosso',       PA: 'Para',              PB: 'Paraiba',
    PE: 'Pernambuco',        PI: 'Piaui',             PR: 'Parana',
    RJ: 'Rio de Janeiro',    RN: 'Rio Grande do Norte', RS: 'Rio Grande do Sul',
    RO: 'Rondonia',          RR: 'Roraima',           SC: 'Santa Catarina',
    SE: 'Sergipe',           SP: 'Sao Paulo',         TO: 'Tocantins'
  };
  
  