// Города-миллионники по переписи IBGE 2022 года.
// coord: [широта, долгота] центра города.

const CIDADES = {
    SaoPaulo:     { nomeRu: 'Сан-Паулу',            nome: 'São Paulo',        uf: 'SP', capital: true,  pop: 11451245, coord: [-23.55, -46.63] },
    RioDeJaneiro: { nomeRu: 'Рио-де-Жанейро',       nome: 'Rio de Janeiro',   uf: 'RJ', capital: true,  pop: 6211423,  coord: [-22.91, -43.17] },
    Brasilia:     { nomeRu: 'Бразилиа',             nome: 'Brasília',         uf: 'DF', capital: true,  pop: 2817381,  coord: [-15.79, -47.88] },
    Salvador:     { nomeRu: 'Сальвадор',            nome: 'Salvador',         uf: 'BA', capital: true,  pop: 2418005,  coord: [-12.97, -38.50] },
    Fortaleza:    { nomeRu: 'Форталеза',            nome: 'Fortaleza',        uf: 'CE', capital: true,  pop: 2403927,  coord: [-3.73, -38.52] },
    BeloHorizonte:{ nomeRu: 'Белу-Оризонти',        nome: 'Belo Horizonte',   uf: 'MG', capital: true,  pop: 2322846,  coord: [-19.92, -43.94] },
    Manaus:       { nomeRu: 'Манаус',               nome: 'Manaus',           uf: 'AM', capital: true,  pop: 2157180,  coord: [-3.12, -60.02] },
    Curitiba:     { nomeRu: 'Куритиба',             nome: 'Curitiba',         uf: 'PR', capital: true,  pop: 1773718,  coord: [-25.43, -49.27] },
    Recife:       { nomeRu: 'Ресифи',               nome: 'Recife',           uf: 'PE', capital: true,  pop: 1488920,  coord: [-8.06, -34.90] },
    Goiania:      { nomeRu: 'Гояния',               nome: 'Goiânia',          uf: 'GO', capital: true,  pop: 1437366,  coord: [-16.68, -49.41] },
    Belem:        { nomeRu: 'Белен',                nome: 'Belém',            uf: 'PA', capital: true,  pop: 1303403,  coord: [-1.46, -48.50] },
    PortoAlegre:  { nomeRu: 'Порту-Алегри',         nome: 'Porto Alegre',     uf: 'RS', capital: true,  pop: 1332571,  coord: [-30.03, -51.23] },
    Guarulhos:    { nomeRu: 'Гуарульюс',            nome: 'Guarulhos',        uf: 'SP', capital: false, pop: 1292232,  coord: [-23.46, -46.53] },
    Campinas:     { nomeRu: 'Кампинас',             nome: 'Campinas',         uf: 'SP', capital: false, pop: 1139047,  coord: [-22.91, -47.06] },
    SaoLuis:      { nomeRu: 'Сан-Луис',             nome: 'São Luís',         uf: 'MA', capital: true,  pop: 1102147,  coord: [-2.53, -44.30] },
    SaoGoncalo:   { nomeRu: 'Сан-Гонсалу',          nome: 'São Gonçalo',      uf: 'RJ', capital: false, pop: 1098357,  coord: [-22.83, -43.05] },
    Maceio:       { nomeRu: 'Масейо',               nome: 'Maceió',           uf: 'AL', capital: true,  pop: 1025360,  coord: [-9.66, -35.74] }
  };
  
  const CIDADES_ORDEM = Object.keys(CIDADES)
    .sort((a, b) => CIDADES[b].pop - CIDADES[a].pop);
  