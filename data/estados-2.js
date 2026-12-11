// Дополнительные данные о штатах: число муниципалитетов (IBGE)
// и три крупнейших города по переписи 2022 года.
// Для DF муниципалитетов нет — вместо них административные районы.

const ESTADOS2 = {
    AC: { municipios: 22,  maiores: ['Rio Branco', 'Cruzeiro do Sul', 'Sena Madureira'] },
    AL: { municipios: 102, maiores: ['Maceió', 'Arapiraca', 'Rio Largo'] },
    AM: { municipios: 62,  maiores: ['Manaus', 'Parintins', 'Itacoatiara'] },
    AP: { municipios: 16,  maiores: ['Macapá', 'Santana', 'Oiapoque'] },
    BA: { municipios: 417, maiores: ['Salvador', 'Feira de Santana', 'Vitória da Conquista'] },
    CE: { municipios: 184, maiores: ['Fortaleza', 'Caucaia', 'Juazeiro do Norte'] },
    DF: { municipios: null, maiores: ['Brasília', 'Taguatinga', 'Ceilândia'] },
    ES: { municipios: 78,  maiores: ['Vitória', 'Serra', 'Vila Velha'] },
    GO: { municipios: 246, maiores: ['Goiânia', 'Aparecida de Goiânia', 'Anápolis'] },
    MA: { municipios: 217, maiores: ['São Luís', 'Imperatriz', 'Caxias'] },
    MG: { municipios: 853, maiores: ['Belo Horizonte', 'Uberlândia', 'Juiz de Fora'] },
    MS: { municipios: 79,  maiores: ['Campo Grande', 'Dourados', 'Corumbá'] },
    MT: { municipios: 142, maiores: ['Cuiabá', 'Várzea Grande', 'Rondonópolis'] },
    PA: { municipios: 144, maiores: ['Belém', 'Ananindeua', 'Santarém'] },
    PB: { municipios: 223, maiores: ['João Pessoa', 'Campina Grande', 'Santa Rita'] },
    PE: { municipios: 184, maiores: ['Recife', 'Jaboatão dos Guararapes', 'Olinda'] },
    PI: { municipios: 224, maiores: ['Teresina', 'Parnaíba', 'Picos'] },
    PR: { municipios: 399, maiores: ['Curitiba', 'Londrina', 'Maringá'] },
    RJ: { municipios: 92,  maiores: ['Rio de Janeiro', 'São Gonçalo', 'Duque de Caxias'] },
    RN: { municipios: 167, maiores: ['Natal', 'Mossoró', 'Parnamirim'] },
    RO: { municipios: 52,  maiores: ['Porto Velho', 'Ji-Paraná', 'Vilhena'] },
    RR: { municipios: 15,  maiores: ['Boa Vista', 'Rorainópolis', 'Caracaraí'] },
    RS: { municipios: 497, maiores: ['Porto Alegre', 'Caxias do Sul', 'Canoas'] },
    SC: { municipios: 295, maiores: ['Joinville', 'Florianópolis', 'Blumenau'] },
    SE: { municipios: 75,  maiores: ['Aracaju', 'Nossa Senhora do Socorro', 'Lagarto'] },
    SP: { municipios: 645, maiores: ['São Paulo', 'Guarulhos', 'Campinas'] },
    TO: { municipios: 139, maiores: ['Palmas', 'Araguaína', 'Gurupi'] }
  };
  