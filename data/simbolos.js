// Символы штатов. bandeira/brasao — имена файлов на Wikimedia Commons,
// lema — официальный девиз (или null, если штату девиз не установлен).

const SIMBOLOS = {
    AC: { bandeira: 'Bandeira do Acre.svg',          brasao: 'Brasão do Acre.svg',                    lema: null },
    AL: { bandeira: 'Flag of Alagoas.svg',           brasao: 'Brasão de armas do Estado de Alagoas.png', lema: null },
    AM: { bandeira: 'Flag of Amazonas.svg',          brasao: 'Brasão do Amazonas.svg',                lema: null },
    AP: { bandeira: 'Bandeira do Amapá.svg',         brasao: 'Brasão do Amapá.svg',                   lema: null },
    BA: { bandeira: 'Bandeira da Bahia.svg',         brasao: 'Brasão do estado da Bahia.svg',         lema: 'Sic itur ad astra — «Так идут к звёздам» (Вергилий)' },
    CE: { bandeira: 'Flag of Ceará.svg',             brasao: 'Brasão do Ceará.svg',                   lema: null }, 
    DF: { bandeira: 'Bandeira do Distrito Federal (Brasil).svg',  brasao: 'Brasão do Distrito Federal (Brasil).svg', lema: null },
    ES: { bandeira: 'Flag of Espírito Santo.svg',    brasao: 'Brasão do Espírito Santo.svg',          lema: 'Trabalha e Confia — «Работай и верь»' },
    GO: { bandeira: 'Flag of Goiás.svg',             brasao: 'Brasão de Goiás.svg',                   lema: null },
    MA: { bandeira: 'Flag of Maranhão.svg',          brasao: 'Brasão do Maranhão.svg',                lema: null },
    MG: { bandeira: 'Bandeira de Minas Gerais.svg',  brasao: 'Brasão de Minas Gerais.svg',            lema: 'Libertas quae sera tamen — «Свобода, пусть и запоздалая»' },
    MS: { bandeira: 'Flag of Mato Grosso do Sul.svg', brasao: 'Brasão de Mato Grosso do Sul.svg',     lema: null },
    MT: { bandeira: 'Flag of Mato Grosso.svg',       brasao: 'Brasão de Mato Grosso.png',             lema: null },
    PA: { bandeira: 'Flag of Pará.svg',              brasao: 'Brasão do Pará.svg',                    lema: null },
    PB: { bandeira: 'Flag of Paraíba.svg',           brasao: 'Brasão da Paraíba.svg',                 lema: 'Nego — «Отказываюсь» (резолюция Жуана Пессоа)' },
    PE: { bandeira: 'Flag of Pernambuco.svg',        brasao: 'Brasão de Pernambuco.svg',              lema: null },
    PI: { bandeira: 'Bandeira do Piauí.svg',         brasao: 'Brasão do Piauí.svg',                   lema: null },
    PR: { bandeira: 'Flag of Paraná.svg',            brasao: 'Brasão do Paraná.svg',                  lema: null },
    RJ: { bandeira: 'Bandeira do estado do Rio de Janeiro.svg',   brasao: 'Brasão do estado do Rio de Janeiro.svg',  lema: null },
    RN: { bandeira: 'Flag of Rio Grande do Norte.svg', brasao: 'Brasão do Rio Grande do Norte.svg',   lema: null },
    RS: { bandeira: 'Flag of Rio Grande do Sul.svg', brasao: 'Brasão do Rio Grande do Sul.svg',       lema: null },
    RO: { bandeira: 'Flag of Rondônia.svg',          brasao: 'Brasão de Rondônia.svg',                lema: null },
    RR: { bandeira: 'Flag of Roraima.svg',           brasao: 'Brasão de Roraima.svg',                 lema: null },
    SC: { bandeira: 'Flag of Santa Catarina.svg',    brasao: 'Brasão de Santa Catarina.svg',          lema: null },
    SE: { bandeira: 'Bandeira de Sergipe.svg',       brasao: 'Brasão de Sergipe.svg',                 lema: null },
    SP: { bandeira: 'Bandeira do estado de São Paulo.svg', brasao: 'Brasão do estado de São Paulo.svg', lema: 'Pro Brasilia feriam ex petra — «За Бразилию ударю и из камня»' },
    TO: { bandeira: 'Bandeira do Tocantins.svg',     brasao: 'Brasão do Tocantins.svg',               lema: null }
  };
  