// ===============================
// exercício zoologico
// ===============================

// zoologico (possui varias seções) -> seção (possui várias jaulas) -> jaula (possui varios animais)

// class Animal{
//     #nome
//     #idade
//     constructor(nome, idade){
//         this.#nome = nome
//         this.#idade = idade
//     }

//     apresentar(){
//         console.log(`Nome: ${this.#nome}\nIdade: ${this.#idade}\nEspécie: ${this.constructor.name}`)
//         //this.constructor.name - identifica automaticamente o nome da classe especifica do objeto
//     }

//     get nome(){
//         return this.#nome
//     }

//     get idade(){
//         return this.#idade
//     }
// }

// class Mamifero extends Animal{}
// class Peixe extends Animal{}
// class Ave extends Animal{}
// class Reptil extends Animal{}
// class Anfibio extends Animal{}

// class Leao extends Mamifero{}
// class Baleia extends Mamifero{}

// class Tucunare extends Peixe{}

// const leao1 = new Leao('Leao1', 6)
// leao1.apresentar()

// const baleia1 = new Baleia('Baleia1', 10)
// baleia1.apresentar()

// const tucunare1 = new Tucunare('Tucunare1', 2)
// tucunare1.apresentar()

// class Jaula{
//     #animais
//     constructor(){
//         this.#animais = []
//     }

//     adicionarAnimal(animal){
//         if(this.#animais.length === 0){ //verifica se está vazio
//             this.#animais.push(animal) //add o 1° animal
//             console.log('1° animal da jaula adicionado!')
//         }
//         else if(animal.constructor.name === //retorna a classe específica
//             this.#animais[0].constructor.name){ //usamos o indice do 1° animal p comparar
//             this.#animais.push(animal)
//             console.log('Animal adicionado')
//         }
//         else{
//             console.log('Animal de espécie diferente')
//         }
//     }
//     obterClasseAnimal(){ //utilizado pela seção
//         if (this.#animais.length === 0){
//             return null
//         }
//         return Object.getPrototypeOf(this.#animais[0].constructor) //usado p descobrir a classe pai do 1° animal (leao herda de mamifero)
//     }

//     obterAnimais(){ //retorna a cópia o array original
//         return this.#animais.slice()
//     }
// }

// const jaula1 = new Jaula()
// jaula1.adicionarAnimal(leao1)
// jaula1.adicionarAnimal(baleia1)
// jaula1.adicionarAnimal(tucunare1)


// class Secao{
//     #jaulas
//     constructor(id, classeAnimal){
//         this.id = id
//         this.classeAnimal = classeAnimal
//         this.#jaulas = []
//     }

//     adicionarJaula(jaula){
//         if(jaula.obterAnimais().length===0){ //
//             console.log('Não é possivel adicionar jaulas vazias')
//         }
//         else if(jaula.obterClasseAnimal() === //retorna a classe pai do 1° animal
//         this.classeAnimal){ //a classe permitida pela seção
//             this.#jaulas.push(jaula)
//             console.log('Jaula adicionada')
//         }
//         else{
//             console.log('Não é possivel adicionar essa jaula a essa seção')
//         }
//     }

//     obterJaulas(){ //retorna cópia do array
//         return this.#jaulas.slice()
//     }
// }

// const secaoMamiferos = new Secao(1, Mamifero)
// secaoMamiferos.adicionarJaula(jaula1)

// console.log(secaoMamiferos.obterJaulas())


// class Zoologico{
//     #secoes
//     constructor(nome){
//         this.nome = nome
//         this.#secoes = []
//     }

//     obterSecoes(){ //cópia das seções cadastradas
//         return this.#secoes.slice()
//     }

//     adicionarSecao(secao){
//         if(secao instanceof Secao){ //verifica se é uma instancia da classe seção
//             this.#secoes.push(secao)
//             console.log('Seção adicionada')
//         }
//         else{
//             console.log('Seção inválida')
//         }
//     }

//     relatorioPorEspecie(especie){
//         this.obterSecoes().forEach(secao =>{ //percorremos as seções do zoologico
//             secao.obterJaulas().forEach(jaula => { //percorremos as jaulas de cada seção
//                 jaula.obterAnimais().forEach(animal => { //percorremos os animais de cada jaula
//                     if (animal instanceof especie){ //verifica se o animal pertence a classe recebida
//                         console.log(animal.nome)
//                     }
//                 })
//             })
//         })
//         // 3 forEach pq percorremos:
//         // 1. zoologico --> 2. seções 3. jaulas
//     }

//     relatorioPorSecao(secao){ //nao percorremos todas as seções pq ja temos a desejada
//         secao.obterJaulas().forEach(jaula => { //percorre as jaulas da seção
//             jaula.obterAnimais().forEach(animal => { //percorre os animais de cada jaula
//                 console.log(animal.nome)
//             })
//         })
//     }

//     relatorioSecoesPorClasse(classe){ //lista todas as seções de cada classe
//         this.obterSecoes().forEach(secao =>{
//             if (secao.classeAnimal === classe){
//                 console.log(secao.id)
//             }
//         })
//     }
// }

// const zoologico1 = new Zoologico('Zoologico 1')

// zoologico1.adicionarSecao(secaoMamiferos)

// zoologico1.relatorioPorEspecie(Leao)

// zoologico1.relatorioPorSecao(secaoMamiferos)

// zoologico1.relatorioSecoesPorClasse(Mamifero)


// ========================
// codigo laura
// ========================

// class Profissional{
//     #nome 
//     #idade 
//     constructor(nome, idade){
//         this.#nome = nome
//         this.#idade = idade
//     }

//     get nome(){
//         return this.#nome
//     }
//     get idade(){
//         return this.#idade
//     }

//     apresentar(){
//         console.log(`Profissional: ${this.#nome}, ${this.#idade} anos.`)
//     }
// }

// class Cardiologista extends Profissional{}
// class Pediatra extends Profissional{}
// class Neurologista extends Profissional{}

// const funcionariocard1 = new Cardiologista('Laura', 25)
// funcionariocard1.apresentar()
// const funcionariocard2 = new Cardiologista('Ana', 25)

// const funcionarioped1 = new Pediatra('Sofia', 20)
// const funcionarioped2 = new Pediatra('Julia', 20)

// const funcionarioneu1 = new Neurologista('Joao', 30)
// const funcionarioneu2 = new Neurologista('Alex', 30)


// class Quarto{
//     #profissionais 
//     constructor(){
//         this.#profissionais = []
//     }

//     adicionarProfissional(profissional){
//         if (this.#profissionais.length === 0){
//             this.#profissionais.push(profissional)
//             console.log('Primeiro profissional adicionado.')
//         }
//         else if (profissional.constructor === this.#profissionais[0].constructor){
//             this.#profissionais.push(profissional)
//             console.log('Profissional adicionado.')
//         }
//         else{
//             console.log('Não é possivel adicionar esse profissional a esse quarto.')
//         }
//     }

//     obterEspecialidade(){
//         if(this.#profissionais.length === 0){
//             return null
//         }
//         return this.#profissionais[0].constructor
//     }

//     obterProfissionais(){
//         return this.#profissionais.slice()
//     }
// }

// const quartocard1 = new Quarto()
// quartocard1.adicionarProfissional(funcionariocard1)
// quartocard1.adicionarProfissional(funcionariocard2)
// quartocard1.adicionarProfissional(funcionarioped2) //nao da pq é pediatra

// console.log(quartocard1.obterEspecialidade())


// class Setor{ //so pode quartos da mesma especialidade
//     #quartos 

//     constructor(id, especialidade){
//         this.id = id 
//         this.especialidade = especialidade
//         this.#quartos = []
//     }

//     adicionarQuarto(quarto){
//         if(quarto.obterProfissionais().length === 0){
//             console.log('Não é possível adicionar quartos vazios.')
//         }
//         else if(quarto.obterEspecialidade() === this.especialidade){
//             this.#quartos.push(quarto)
//             console.log('Quarto adicionado ao setor.')
//         }
//         else{
//             console.log('Não é possível adicionar esse quarto')
//         }
//     }

//     obterQuartos(){
//         return this.#quartos.slice()
//     }
// }

// const setorCardiologia = new Setor(1, Cardiologista)
// setorCardiologia.adicionarQuarto(quartocard1)


// class Hospital{
//     #setores 
//     constructor(nome){
//         this.nome = nome
//         this.#setores = []
//     }

//     adicionarSetor(setor){
//         if(setor instanceof Setor){
//             this.#setores.push(setor)
//             console.log('Setor adicionado')
//         }
//         else{
//             console.log('Setor inválido')
//         }
//     }

//     obterSetores(){
//         return this.#setores.slice()
//     }

//     // todos os profissionais da especialidade cadastrados no hospital
//     relatorioProfissionaisEspecialidade(especialidade){
//         this.obterSetores().forEach(setor =>{
//             setor.obterQuartos().forEach(quarto=>{
//                 quarto.obterProfissionais().forEach(profissional =>{
//                     if (profissional instanceof especialidade){
//                         console.log(profissional.nome)
//                     }
//                 })
//             })
//         })
//     }

//     // todos os profissionais do setor
//     relatorioProfissionaisSetor(setor){
//         setor.obterQuartos().forEach(quarto =>{
//             quarto.obterProfissionais().forEach(profissional=>{
//                 console.log(profissional.nome)
//             })
//         })
//     }

//     // todos os setores da especialidade
//     relatorioSetorEspecialidade(especialidade){
//         this.obterSetores().forEach(setor =>{
//             if(setor.especialidade === especialidade){
//                 console.log(setor.id)
//             }
//         })
//     }


// }

// const hospital1 = new Hospital('Hospital 1')

// hospital1.adicionarSetor(setorCardiologia)

// hospital1.relatorioProfissionaisEspecialidade(Cardiologista)
// hospital1.relatorioProfissionaisSetor(setorCardiologia)
// hospital1.relatorioSetorEspecialidade(Cardiologista)


// // OBJECTS:

// // Object.freeze(objeto) -> congela o objeto e impede add qualquer informação
// // Object.seal() -> permite alterar valores existentes, mas impede adicionar ou remover
// // Object.preventExtensions() -> impede apenas a adição de novos atributos


// ===========================
// codigo bruno
// ===========================

// class Pessoa {
//     constructor(nome, idade, cpf) {
//         this.nome = nome;
//         this.idade = idade;
//         this.cpf = cpf;
        
//     }
// }
// // aluno recebe nome, idade e cpf da classe pai Pessoa
// class Aluno extends Pessoa{}

// // cursos
// class ADS extends Aluno{}
// class DIREITO extends Aluno{}
// class MEDICINA extends Aluno{}

// // criando alunos em seus cursos
// const aluno1 = new ADS('bruno1', 20, 818681138)
// const aluno2 = new ADS("bruno2", 19, 123132)

// const aluno3 = new DIREITO("bruno3", 22, 342341)
// const aluno4 = new DIREITO("bruno4", 22, 342341)

// const aluno5 = new MEDICINA("bruno5", 22, 342341)
// const aluno6 = new MEDICINA("bruno6", 22, 342341)

// // testando instanceof
// console.log(aluno1 instanceof ADS)

// // criando o molde das turmas
// class Turma {
//     constructor(curso, idTurma){
//         this.curso = curso;
//         this.idTurma = idTurma;
//         this.alunos = [];
//     }
//     adicionarAlunoTurma(aluno){
//         if (aluno instanceof this.curso){
//             this.alunos.push(aluno)

//         }

//     }
// }

// // criando turma dos cursos
// const turmaADS = new Turma(ADS, 0)
// const turmaDIREITO = new Turma(DIREITO, 1)
// const turmaMEDICINA = new Turma(MEDICINA, 2)


// // adicionando aluno as suas respectivas turmas

// turmaADS.adicionarAlunoTurma(aluno1)
// turmaADS.adicionarAlunoTurma(aluno2)

// turmaDIREITO.adicionarAlunoTurma(aluno3)
// turmaDIREITO.adicionarAlunoTurma(aluno4)

// turmaMEDICINA.adicionarAlunoTurma(aluno5)
// turmaMEDICINA.adicionarAlunoTurma(aluno6)

// // testando
// // console.log(turmaADS.alunos)




// class Departamento {
//     constructor(nomeDepartamento, tipoCurso) {
//         this.nomeDepartamento = nomeDepartamento;
//         this.tipoCurso = tipoCurso;
//         this.turmas = [];

//     }
//     adicionarTurmaDepartamento(turma){
//         if (turma.curso === this.tipoCurso) {
//             this.turmas.push(turma)
//         } else {
//             console.log("Erro departamento")
//         }
//     }
// }


// const departamentoInformática = new Departamento('Informática', ADS);
// const departamentoDireito = new Departamento('Direito', DIREITO);
// const departamentoMedicina = new Departamento('Medicina', MEDICINA);

// departamentoInformática.adicionarTurmaDepartamento(turmaADS);
// departamentoDireito.adicionarTurmaDepartamento(turmaDIREITO);
// departamentoMedicina.adicionarTurmaDepartamento(turmaMEDICINA);

// // interessante
// console.log(departamentoInformática.turmas[0].alunos)
// console.log(departamentoDireito.turmas[0].alunos)
// console.log(departamentoMedicina.turmas[0].alunos)

// // testar para ver sinal de erro
// departamentoMedicina.adicionarTurmaDepartamento(turmaADS);

// class Universidade{
//     constructor(nome){
//         this.nome = nome;
//         this.departamentos = [];

//     }
//     adicionarDepartamentoUniversidade(departamento){
//         if (departamento instanceof Departamento){
//             this.departamentos.push(departamento)
//         } else {
//             console.log("Departamento Inválido......")
//         }
//     }
//     relatorioPorCurso(curso){

//             for (const departamento of this.departamentos){
//                  if (departamento.tipoCurso === curso){
//                 for (const turma of departamento.turmas){
//                     for (const aluno of turma.alunos){
//                         console.log(aluno)
//                     }
//                 }
//             }
//         }
//     }

//     relatorioPorDepartamento(departamentoSelecionado){
//         for (const turma of departamentoSelecionado.turmas){
//             for (const aluno of turma.alunos){
//                 console.log(aluno)
//             }
//         }
//     }

//     relatorioPorTipoCurso(cursoSelecionado) {
//     for (const departamento of this.departamentos) {
//         if (departamento.tipoCurso === cursoSelecionado) {
//             console.log(departamento.nomeDepartamento);

//             }
//         }
//     }
// }

// const universidade = new Universidade("Universidade Geral");

// universidade.adicionarDepartamentoUniversidade(departamentoInformática)
// universidade.adicionarDepartamentoUniversidade(departamentoDireito)
// universidade.adicionarDepartamentoUniversidade(departamentoMedicina)

// console.log(universidade.departamentos)

// universidade.adicionarDepartamentoUniversidade('departamento falso')

// universidade.relatorioPorCurso(ADS)

// universidade.relatorioPorDepartamento(departamentoDireito)

// universidade.relatorioPorTipoCurso(ADS);
// universidade.relatorioPorTipoCurso(DIREITO);
// universidade.relatorioPorTipoCurso(MEDICINA);

// // OBJECT.FREEZE()
// const alunoCongelado = {
//     nome: "Carlos",
//     idade: 21,
//     curso: "ADS"
// };

// Object.freeze(alunoCongelado);

// // Tentando alterar uma propriedade
// alunoCongelado.nome = "Pedro";

// // Tentando adicionar uma propriedade
// alunoCongelado.matricula = 12345;

// console.log(alunoCongelado);
// console.log(Object.isFrozen(alunoCongelado));

// // OBJECT.SEAL()
// const departamentoTeste = {
//     nome: "Tecnologia",
//     quantidadeTurmas: 3
// };

// Object.seal(departamentoTeste);

// // Alterando propriedade existente
// departamentoTeste.nome = "Informática";

// // Tentando adicionar propriedade
// departamentoTeste.coordenador = "João";

// // Tentando remover propriedade
// delete departamentoTeste.quantidadeTurmas;

// console.log(departamentoTeste);
// console.log(Object.isSealed(departamentoTeste));

// // OBJECT.PREVENTEXTENSIONS()
// const turmaTeste = {
//     curso: "ADS",
//     id: 10
// };

// Object.preventExtensions(turmaTeste);

// // Alterando propriedade
// turmaTeste.curso = "Análise e Desenvolvimento de Sistemas";

// // Tentando adicionar propriedade
// turmaTeste.sala = "Laboratório 2";

// // Removendo propriedade
// delete turmaTeste.id;

// console.log(turmaTeste);
// console.log(Object.isExtensible(turmaTeste));

// // TYPEOF

// console.log(typeof aluno1.nome);
// console.log(typeof aluno1.idade);
// console.log(typeof aluno1);
// console.log(typeof ADS);
// console.log(typeof turmaADS);
// console.log(typeof universidade);

// // JSON.STRINGIFY()

// const alunoJSON = JSON.stringify(aluno1);

// console.log(alunoJSON);
// console.log(typeof alunoJSON);


// ===========================
// codigo aleixo
// ===========================

// =====================================================================
// HIERARQUIA (igual ao zoológico)
//   Porto (Zoológico) -> Docas (Seções) -> Vagas (Jaulas) -> Embarcação (Animal)
//   Embarcacao -> Veleiro / Motorizado (CATEGORIA) -> Lancha, Iate... (ESPÉCIE)
// =====================================================================

// class Embarcacao {
//     #nome; // # = propriedade PRIVADA (encapsulamento): só a própria classe acessa
//     #ano;
//     constructor(nome, ano) {
//         this.#nome = nome;
//         this.#ano = ano
//     }

//     apresentar() {
//         // this.constructor.name = nome da classe que criou o objeto (a ESPÉCIE, ex: "Lancha")
//         console.log(`Essa embarcacao se chama ${this.#nome}, do ano de ${this.#ano}. Tem o tipo: ${this.constructor.name}`)
//     }
// };

// // CATEGORIAS: herdam de Embarcacao
// class Veleiro extends Embarcacao { };
// class Motorizado extends Embarcacao { };

// // ESPÉCIES: herdam das categorias (o "pai direto" delas é a categoria)
// class Catamara extends Veleiro { };
// class Escuna extends Veleiro { };
// class Lancha extends Motorizado { };
// class Iate extends Motorizado { };

// ---------------------------------------------------------------------
// VAGA = JAULA: só aceita embarcações da mesma ESPÉCIE
// ---------------------------------------------------------------------
// class Vagas {
//     #embarcacoes = [];
//     #id;

//     constructor(id) {
//         this.#id = id;
//     }

//     adicionar(e) {
//         // Se a vaga NÃO está vazia (length > 0) E a espécie do novo (e.constructor)
//         // é diferente da espécie da primeira (this.#embarcacoes[0].constructor),
//         // sai do método sem adicionar (return antecipado).
//         // Se a vaga está vazia, o && dá false e passa direto para o push.
//         if (this.#embarcacoes.length > 0 && e.constructor !== this.#embarcacoes[0].constructor) return console.log('erro!')
//         this.#embarcacoes.push(e)
//     }

//     mostrar() {
//         console.log(this.#embarcacoes)
//     }

//     // getter: permite LER de fora, mas devolve uma CÓPIA ([...array]).
//     // Assim ninguém consegue dar push direto no array privado e burlar as regras.
//     get embarcacoes() { return [...this.#embarcacoes]; }
// }

// // ---------------------------------------------------------------------
// // DOCA = SEÇÃO: só aceita vagas de uma CATEGORIA (autodetectada)
// // ---------------------------------------------------------------------
// class Docas {
//     #vagas = [];
//     #id;
//     #classe; // guarda a CATEGORIA da doca (Motorizado ou Veleiro). Começa undefined.
//     constructor(id) {
//         this.#id = id;
//     }

//     adicionarVaga(v) {
//         // modelo = primeira embarcação da vaga. Como a vaga só tem uma espécie,
//         // basta olhar a primeira para saber de que tipo é a vaga toda.
//         const modelo = v.embarcacoes[0];
//         if (!modelo) return false // vaga vazia: não dá para descobrir o tipo, recusa

//         // ??= significa "só atribui se #classe ainda estiver undefined".
//         // Na PRIMEIRA vaga, a doca descobre sozinha a categoria:
//         //   modelo.constructor                      -> Lancha (espécie)
//         //   Object.getPrototypeOf(Lancha)           -> Motorizado (classe-pai = categoria)
//         // Nas próximas vagas, essa linha não faz nada (já tem valor).
//         this.#classe ??= Object.getPrototypeOf(modelo.constructor);

//         // modelo instanceof Motorizado -> true se a embarcação é Motorizado ou descendente
//         // Para Catamara: false (é Veleiro) -> a vaga é recusada.
//         if (!(modelo instanceof this.#classe)) return console.log('erro! vaga')
//         this.#vagas.push(v);
//         return true
//     }

//     get vagas() { return [...this.#vagas]; };
//     get classe() { return this.#classe; }; // devolve a CLASSE (ex: Motorizado), usada no relatório 3
//     get id() { return this.#id; };

//     mostrarDocas() {
//         // vírgula em vez de ${} para o console.log formatar o array (senão vira [object Object])
//         console.log(`Id: ${this.#id}. Vagas:`, this.#vagas)
//     }
// }

// // ---------------------------------------------------------------------
// // PORTO = ZOOLÓGICO: guarda as docas e tem os 3 RELATÓRIOS
// // ---------------------------------------------------------------------
// class Porto {
//     #docas = [];
//     #id;

//     constructor(id) {
//         this.#id = id;
//     }

//     adicionarDoca(d) {
//         this.#docas.push(d)
//     }

//     mostrarPorto() {
//         console.log(this.#docas)
//     }

//     // -----------------------------------------------------------------
//     // RELATÓRIO 1: todas as embarcações de uma ESPÉCIE (ou classe)
//     // Precisa descer TODOS os níveis: porto -> docas -> vagas -> embarcações
//     // Por isso são 3 forEach aninhados. Cada variável é o item da vez:
//     //   d = uma doca | v = uma vaga | l = uma embarcação
//     // -----------------------------------------------------------------
//     relatorioTodasEmbarcacoesDeUmTipo(tipo) {
//         this.#docas.forEach(d =>                  // 1º: percorre cada DOCA do porto
//             d.vagas.forEach(v => {                // 2º: percorre cada VAGA da doca (d.vagas = getter)
//                 v.embarcacoes.forEach(l => {      // 3º: percorre cada EMBARCAÇÃO da vaga
//                     // instanceof: true se l é do tipo pedido OU de um filho dele.
//                     // tipo = Lancha     -> só lanchas
//                     // tipo = Motorizado -> lanchas e iates (pega os filhos também)
//                     if (l instanceof tipo) l.apresentar();
//                 })
//             }));
//     }

//     // -----------------------------------------------------------------
//     // RELATÓRIO 2: todas as embarcações de UMA doca, escolhida pelo ÍNDICE
//     // Aqui não precisa percorrer as docas: o índice já aponta para a certa.
//     // this.#docas[i] = a doca na posição i (0 = primeira)
//     // Daí só desce 2 níveis: vagas -> embarcações.
//     // Cuidado: se o índice não existir (ex: 5), this.#docas[5] é undefined e quebra.
//     // -----------------------------------------------------------------
//     relatorioTodasEmbarcacoesDeUmaDocaIndice(i) {
//         this.#docas[i].vagas.forEach(v => v.embarcacoes.forEach(e => e.apresentar()));
//         //            ^ doca i   ^ cada vaga   ^ cada embarcação   ^ mostra
//     }

//     // -----------------------------------------------------------------
//     // RELATÓRIO 3: todas as DOCAS de uma CATEGORIA
//     // Só olha as docas (1 forEach), não precisa descer até as embarcações,
//     // porque a categoria já está guardada em cada doca (d.classe).
//     // c = a CLASSE pedida (Motorizado ou Veleiro), sem aspas e sem new.
//     // Usa === e não instanceof porque d.classe é uma CLASSE, não uma instância.
//     // -----------------------------------------------------------------
//     relatorioTodasDocasCategoria(c) {
//         this.#docas.forEach(d => {      // d = uma doca
//             if (d.classe === c) {       // a categoria da doca é a que pediram?
//                 d.mostrarDocas();       // chama o método NA doca (d.), não solto
//             }
//         });
//     }
// }

// // ---------------------------------------------------------------------
// // TESTES
// // ---------------------------------------------------------------------
// const sol = new Lancha('Sol', 2020);
// const lua = new Lancha('Lua', 2022);
// const marte = new Iate('Marte', 2018);
// const jupiter = new Catamara('Jupiter', 2018);

// // sol.apresentar();
// // lua.apresentar();
// // marte.apresentar();
// // jupiter.apresentar()

// const vagaLancha = new Vagas(1);
// vagaLancha.adicionar(sol);   // entra (vaga vazia)
// vagaLancha.adicionar(lua);   // entra (Lancha = Lancha)
// vagaLancha.adicionar(marte); // 'erro!' (Iate != Lancha)
// // vagaLancha.mostrar();

// const vagaCatarama = new Vagas(2);
// vagaCatarama.adicionar(jupiter);
// // vagaCatarama.mostrar()

// const docaMotorizados = new Docas(1);
// docaMotorizados.adicionarVaga(vagaLancha)   // entra e define a categoria da doca: Motorizado
// docaMotorizados.adicionarVaga(vagaCatarama) // 'erro! vaga' (Catamara é Veleiro, não Motorizado)
// // docaMotorizados.mostrarDocas()

// const PortoAleixo = new Porto(1)
// PortoAleixo.adicionarDoca(docaMotorizados)  // sem isso o porto fica vazio e os relatórios não mostram nada
// // PortoAleixo.mostrarPorto()

// PortoAleixo.relatorioTodasDocasCategoria(Motorizado);  // mostra a doca
// PortoAleixo.relatorioTodasDocasCategoria(Veleiro);     // não mostra nada
// PortoAleixo.relatorioTodasEmbarcacoesDeUmaDocaIndice(0); // Sol e Lua

// // Testes extras para treinar:
// // PortoAleixo.relatorioTodasEmbarcacoesDeUmTipo(Lancha);      // Sol e Lua
// // PortoAleixo.relatorioTodasEmbarcacoesDeUmTipo(Motorizado);  // Sol e Lua (instanceof pega o pai)
// // PortoAleixo.relatorioTodasEmbarcacoesDeUmTipo(Iate);        // nada (Marte foi recusado na vaga)


//===============================
// codigo geovane
// =============================

// /*
//   DESCRIÇÃO DO SISTEMA
//   ------------------------------------------------------------------------------
//   Sistema de um Pet Shop que aplica os principais conceitos de Orientação a
//   Objetos em JavaScript.

//   1. Microchip (Imutabilidade)
//      Todo animal possui um Microchip. O código é atribuído exclusivamente no
//      momento do cadastro e nunca poderá ser alterado. O sistema deve permitir
//      apenas a leitura dessa informação.

//   2. Animais (Herança e Encapsulamento)
//      A classe Animal tem nome, idade e microchip. O nome só pode ser
//      alterado para um texto válido (não vazio). As classes Cachorro, Gato e
//      Passaro herdam de Animal, cada uma com um atributo próprio e com o
//      seu próprio som (sobrescrita). O sistema deve informar quantos animais
//      foram criados no total.

//   3. Cor da Coleira
//      O animal é cadastrado com coleira preta. A cor só pode ser alterada se o
//      método de alteração for acionado 3 vezes consecutivas pedindo a mesma cor.
//      Se outra cor for pedida antes da terceira vez, a contagem recomeça.

//   4. Dono (Composição e Controle de Acesso)
//      Um Dono possui CPF imutável e pode ter no máximo 3 animais. Deve ser
//      possível adicionar, remover e trocar animais apenas pelos métodos do Dono.
//      A lista de animais pode ser lida, mas não pode ser alterada por fora.
//      O Dono também possui saldo e senha privados, com depósito, saque e extrato.

//   5. Pagamento (Método static)
//      Um pagamento transfere um valor do Dono para o caixa do Pet Shop, somente
//      se a senha estiver correta e houver saldo.

//   6. Fábrica
//      A criação do microchip e do animal é responsabilidade do PetShop. O cliente
//      não monta as partes: ele pede o animal pronto informando o tipo.

//   7. Tópicos complementares
//      Exemplos de instanceof, typeof, Object.freeze, Object.seal,
//      Object.preventExtensions, JSON.stringify/JSON.parse e referência de objetos.

// ================================================================================

//   VOCABULÁRIO
//   - classe ........ o molde (a forma do bolo)
//   - objeto ........ o que sai do molde com "new" (o bolo)
//   - constructor ... roda sozinho no "new"; dá os valores iniciais
//   - this .......... "este objeto aqui"
//   - #nome ......... privado: só a própria classe enxerga
//   - get ........... deixa LER (usa sem parênteses: obj.nome)
//   - set ........... deixa ALTERAR com regra (obj.nome = "x")
//   - static ........ pertence à CLASSE, não ao objeto (Classe.metodo())
//   - extends ....... herança ("é um")
//   - super(...) .... chama o constructor da mãe (antes de qualquer this!)
// ================================================================================
// */


// // =============================================================================
// // SEÇÃO 1: PEÇA IMUTÁVEL (valor definido na criação e NUNCA alterado)
// // -----------------------------------------------------------------------------
// // Receita: atributo #privado + preenchido no constructor + get SEM set.
// // =============================================================================

// class Microchip {
//     #codigo;                               // privado: ninguém de fora acessa

//     constructor(codigo) {
//         this.#codigo = codigo;             // única vez que o valor é definido
//     }

//     get codigo() {                         // só leitura
//         return this.#codigo;
//     }
//     // NÃO existe "set codigo": por isso ninguém consegue trocar o código.
//     // Fora da classe, "chip.codigo = 'X'" é ignorado (ou dá erro em modo strict).
// }


// // =============================================================================
// // SEÇÃO 2: CLASSE MÃE (base da herança)
// // -----------------------------------------------------------------------------
// // Mostra: #privado, get, set com validação, static (contador),
// // composição (o animal TEM UM microchip) e o padrão "N pedidos seguidos".
// // =============================================================================

// class Animal {
//     // ----- atributos privados -----
//     #nome;
//     #microchip;                            // COMPOSIÇÃO: guarda outro objeto
//     #corColeira;
//     #corPedida = null;                     // padrão "3 vezes seguidas"
//     #contadorPedidos = 0;

//     // ----- atributo static: um só, compartilhado pela CLASSE inteira -----
//     static #total = 0;

//     constructor(nome, idade, microchip) {
//         // Validação na criação: "throw" interrompe e o objeto NÃO é criado
//         if (!(microchip instanceof Microchip)) {
//             throw new Error("Microchip inválido");
//         }
//         this.nome = nome;                  // usa o SET abaixo (já valida!)
//         this.idade = idade;                // público: qualquer um lê e altera
//         this.#microchip = microchip;
//         this.#corColeira = "preta";        // valor inicial padrão
//         Animal.#total++;                   // static: acessa pelo NOME DA CLASSE
//     }

//     // ----- GET e SET formando um par (mesmo nome!) -----
//     get nome() {
//         return this.#nome;
//     }

//     set nome(novoNome) {                   // roda em: animal.nome = "Rex"
//         if (typeof novoNome !== "string" || novoNome.trim() === "") {
//             console.log("Nome inválido!");
//             return;                        // sai SEM alterar nada
//         }
//         this.#nome = novoNome;
//     }

//     get microchip() { return this.#microchip; }   // só leitura
//     get corColeira() { return this.#corColeira; }

//     // ----- GET static: lido pela classe -> Animal.total -----
//     static get total() {
//         return Animal.#total;
//     }

//     // ----- métodos comuns: TODAS as filhas herdam -----
//     apresentar() {
//         console.log(`Sou ${this.#nome}, tenho ${this.idade} anos. Chip: ${this.#microchip.codigo}.`);
//     }

//     emitirSom() {                          // as filhas vão SOBRESCREVER
//         console.log(`${this.#nome} faz um som.`);
//     }

//     // ----- PADRÃO "SÓ MUDA DEPOIS DE 3 PEDIDOS SEGUIDOS IGUAIS" -----
//     mudarCorColeira(novaCor) {
//         // 1) conta: mesmo pedido soma 1; pedido diferente recomeça em 1
//         if (novaCor === this.#corPedida) {          // === COMPARA (= só guarda!)
//             this.#contadorPedidos++;
//         } else {
//             this.#corPedida = novaCor;
//             this.#contadorPedidos = 1;
//         }
//         console.log(`Pedido de cor "${novaCor}": ${this.#contadorPedidos}/3`);

//         // 2) checa DEPOIS de contar
//         if (this.#contadorPedidos === 3) {
//             this.#corColeira = novaCor;
//             this.#corPedida = null;                 // zera para a próxima vez
//             this.#contadorPedidos = 0;
//             console.log(`Coleira de ${this.#nome} agora é ${this.#corColeira}!`);
//         }
//     }

//     // ----- para o JSON.stringify enxergar os dados privados (seção 9.4) -----
//     toJSON() {
//         return {
//             tipo: this.constructor.name,   // nome da classe: "Cachorro", "Gato"...
//             nome: this.#nome,
//             idade: this.idade,
//             chip: this.#microchip.codigo,
//             corColeira: this.#corColeira,
//         };
//     }
// }


// // =============================================================================
// // SEÇÃO 3: CLASSES FILHAS (HERANÇA: "É UM")
// // -----------------------------------------------------------------------------
// // Cachorro É UM Animal. Gato É UM Animal. Passaro É UM Animal.
// // Receita: class Filha extends Mae { constructor(...) { super(...); this.extra = ... } }
// // ATENÇÃO: a filha NÃO acessa this.#nome da mãe. Use o GET: this.nome
// // =============================================================================

// class Cachorro extends Animal {
//     constructor(nome, idade, microchip, raca) {
//         super(nome, idade, microchip);     // 1º SEMPRE o super
//         this.raca = raca;                  // depois o que é só do cachorro
//     }

//     emitirSom() {                          // SOBRESCRITA: substitui o da mãe
//         console.log(`${this.nome}: Au au!`);
//     }

//     buscarBolinha() {                      // método só do cachorro
//         console.log(`${this.nome} foi buscar a bolinha!`);
//     }
// }

// class Gato extends Animal {
//     constructor(nome, idade, microchip, vidasRestantes = 7) {  // valor padrão
//         super(nome, idade, microchip);
//         this.vidasRestantes = vidasRestantes;
//     }

//     emitirSom() {
//         console.log(`${this.nome}: Miau!`);
//     }

//     apresentar() {                         // sobrescreve, MAS reaproveita a mãe
//         super.apresentar();                // roda o apresentar() do Animal
//         console.log(`  (e ainda tenho ${this.vidasRestantes} vidas)`);
//     }
// }

// class Passaro extends Animal {
//     constructor(nome, idade, microchip, podeVoar) {
//         super(nome, idade, microchip);
//         this.podeVoar = podeVoar;
//     }

//     emitirSom() {
//         console.log(`${this.nome}: Piu piu!`);
//     }
// }


// // =============================================================================
// // SEÇÃO 4: COMPOSIÇÃO COM LISTA + CONTROLE DE ACESSO + SALDO E SENHA
// // -----------------------------------------------------------------------------
// // O Dono TEM animais (lista). Regras:
// //   - máximo de 3 animais
// //   - só aceita objetos que são Animal (instanceof)
// //   - ninguém de fora mexe na lista: o get devolve CÓPIA CONGELADA
// //   - CPF imutável; saldo e senha privados
// // =============================================================================

// class Dono {
//     static LIMITE_ANIMAIS = 3;             // constante da classe

//     #cpf;
//     #nome;
//     #animais = [];                         // lista privada
//     #saldo = 0;
//     #senha;

//     constructor(cpf, nome, senha) {
//         this.#cpf = cpf;
//         this.#nome = nome;
//         this.#senha = senha;
//     }

//     get cpf() { return this.#cpf; }        // imutável (sem set)
//     get nome() { return this.#nome; }

//     // Lista só para LEITURA: cópia [...] + Object.freeze
//     get animais() {
//         return Object.freeze([...this.#animais]);
//     }

//     // ----- ADICIONAR com validações -----
//     adicionarAnimal(animal) {
//         if (!(animal instanceof Animal)) {          // ! = "NÃO"
//             console.log("Isso não é um animal!");
//             return false;
//         }
//         if (this.#animais.length >= Dono.LIMITE_ANIMAIS) {
//             console.log(`${this.#nome} já tem ${Dono.LIMITE_ANIMAIS} animais. Limite atingido!`);
//             return false;
//         }
//         this.#animais.push(animal);
//         console.log(`${animal.nome} agora é de ${this.#nome}.`);
//         return true;
//     }

//     // ----- REMOVER pelo nome -----
//     removerAnimal(nome) {
//         const posicao = this.#animais.findIndex(a => a.nome === nome);  // -1 = não achou
//         if (posicao === -1) {
//             console.log(`${nome} não encontrado.`);
//             return null;
//         }
//         const removido = this.#animais.splice(posicao, 1)[0];   // tira 1 item da posição
//         console.log(`${removido.nome} foi removido.`);
//         return removido;
//     }

//     // ----- TROCAR um item numa posição (mesmo padrão de trocar a roda) -----
//     trocarAnimal(posicao, novoAnimal) {
//         if (posicao < 0 || posicao >= this.#animais.length) {   // || = "OU"
//             console.log("Posição inválida.");
//             return null;
//         }
//         if (!(novoAnimal instanceof Animal)) {
//             console.log("Isso não é um animal!");
//             return null;
//         }
//         const antigo = this.#animais[posicao];      // guarda o que sai
//         this.#animais[posicao] = novoAnimal;        // coloca o novo no lugar
//         console.log(`${antigo.nome} trocado por ${novoAnimal.nome}.`);
//         return antigo;
//     }
//     // TROCA COM RESERVA (estepe): use uma variável auxiliar, como trocar
//     // o conteúdo de dois copos:
//     //     const aux = this.#lista[pos];
//     //     this.#lista[pos] = this.#reserva;
//     //     this.#reserva = aux;

//     // ----- saldo e senha (controle de acesso com validação) -----
//     #validarSenha(senha) {                 // método privado
//         return senha === this.#senha;
//     }

//     depositar(valor) {
//         if (valor <= 0) {
//             console.log("Valor de depósito inválido.");
//             return;
//         }
//         this.#saldo += valor;
//     }

//     sacar(valor, senha) {                  // devolve true/false: quem chama decide
//         if (!this.#validarSenha(senha)) { console.log("Senha incorreta."); return false; }
//         if (valor <= 0) { console.log("Valor inválido."); return false; }
//         if (valor > this.#saldo) { console.log("Saldo insuficiente."); return false; }
//         this.#saldo -= valor;
//         return true;
//     }

//     extrato(senha) {
//         if (!this.#validarSenha(senha)) { console.log("Senha incorreta."); return; }
//         console.log(`${this.#nome}, seu saldo é R$ ${this.#saldo}.`);
//     }
// }


// // =============================================================================
// // SEÇÃO 5: MÉTODO STATIC (sem precisar de "new")
// // -----------------------------------------------------------------------------
// // Chama assim: Pagamento.pagar(...)   (pelo NOME DA CLASSE)
// // =============================================================================

// class Pagamento {
//     static pagar(dono, petShop, valor, senha) {
//         if (dono.sacar(valor, senha)) {    // só recebe SE o saque deu certo
//             petShop.receber(valor);
//             console.log(`Pagamento de R$ ${valor} aprovado.`);
//             return true;
//         }
//         console.log("Pagamento recusado.");
//         return false;
//     }
// }


// // =============================================================================
// // SEÇÃO 6: FÁBRICA (o cliente pede o objeto PRONTO)
// // -----------------------------------------------------------------------------
// // Receita: métodos #privados criam as peças; um método público monta e devolve.
// // =============================================================================

// class PetShop {
//     #nome;
//     #proximoChip = 1;                      // gera códigos diferentes
//     #caixa = 0;

//     constructor(nome) {
//         this.#nome = nome;
//     }

//     get caixa() { return this.#caixa; }

//     receber(valor) {
//         this.#caixa += valor;
//     }

//     // ----- peça criada só aqui dentro (privado) -----
//     #criarMicrochip() {
//         const codigo = `CHIP-${String(this.#proximoChip).padStart(3, "0")}`; // CHIP-001
//         this.#proximoChip++;
//         return new Microchip(codigo);
//     }

//     // ----- método público: o cliente só usa este -----
//     cadastrarAnimal(tipo, nome, idade, extra) {
//         const chip = this.#criarMicrochip();
//         let animal;

//         if (tipo === "cachorro") {
//             animal = new Cachorro(nome, idade, chip, extra);
//         } else if (tipo === "gato") {
//             animal = new Gato(nome, idade, chip, extra);
//         } else if (tipo === "passaro") {
//             animal = new Passaro(nome, idade, chip, extra);
//         } else {
//             console.log(`Tipo "${tipo}" não existe.`);
//             return null;
//         }

//         console.log(`${this.#nome}: ${nome} cadastrado com ${chip.codigo}.`);
//         return animal;
//     }
// }


// // =============================================================================
// // SEÇÃO 7: EXEMPLOS DE USO (criar os objetos e usar cada funcionalidade)
// // -----------------------------------------------------------------------------
// // O resultado de cada linha está no comentário ao lado.
// // =============================================================================

// console.log("===== T1) FÁBRICA: criar objetos prontos =====");
// const loja = new PetShop("PetLegal");
// const rex   = loja.cadastrarAnimal("cachorro", "Rex", 3, "Vira-lata");  // PetLegal: Rex cadastrado com CHIP-001.
// const mimi  = loja.cadastrarAnimal("gato", "Mimi", 2);                  // usa o padrão: 7 vidas
// const piu   = loja.cadastrarAnimal("passaro", "Piu", 1, true);
// const thor  = loja.cadastrarAnimal("cachorro", "Thor", 5, "Pastor");
// loja.cadastrarAnimal("dragao", "Smaug", 500);                           // Tipo "dragao" não existe.

// console.log("\n===== T2) HERANÇA + SOBRESCRITA =====");
// rex.apresentar();      // Sou Rex, tenho 3 anos. Chip: CHIP-001.
// rex.emitirSom();       // Rex: Au au!
// rex.buscarBolinha();   // Rex foi buscar a bolinha!
// mimi.apresentar();     // Sou Mimi... + (e ainda tenho 7 vidas)
// mimi.emitirSom();      // Mimi: Miau!

// console.log("\n===== T3) PERCORRER UMA LISTA (for...of) =====");
// for (const animal of [rex, mimi, piu]) {
//     animal.emitirSom();   // cada um usa o SEU emitirSom
// }

// console.log("\n===== T4) STATIC: contador da classe =====");
// console.log("Total de animais criados:", Animal.total);   // 4

// console.log("\n===== T5) SET COM VALIDAÇÃO =====");
// rex.nome = "";             // Nome inválido!
// console.log(rex.nome);     // Rex (não mudou)
// rex.nome = "Rex Jr";
// console.log(rex.nome);     // Rex Jr

// console.log("\n===== T6) IMUTÁVEL: o microchip não muda =====");
// rex.microchip.codigo = "HACKEADO";        // sem set: ignorado
// console.log(rex.microchip.codigo);        // CHIP-001

// console.log("\n===== T7) 3 PEDIDOS SEGUIDOS IGUAIS =====");
// rex.mudarCorColeira("azul");      // 1/3
// rex.mudarCorColeira("azul");      // 2/3
// rex.mudarCorColeira("vermelha");  // 1/3  (recomeçou!)
// console.log("Cor:", rex.corColeira);   // preta
// rex.mudarCorColeira("vermelha");  // 2/3
// rex.mudarCorColeira("vermelha");  // 3/3 -> muda!
// console.log("Cor:", rex.corColeira);   // vermelha

// console.log("\n===== T8) COMPOSIÇÃO COM LIMITE =====");
// const carlos = new Dono("123.456.789-00", "Carlos", "1234");
// carlos.adicionarAnimal(rex);
// carlos.adicionarAnimal(mimi);
// carlos.adicionarAnimal(piu);
// carlos.adicionarAnimal(thor);          // Limite atingido!
// carlos.adicionarAnimal("um sapato");   // Isso não é um animal!
// console.log(carlos.animais.map(a => a.nome));   // [ 'Rex Jr', 'Mimi', 'Piu' ]

// console.log("\n===== T9) TROCAR E REMOVER =====");
// carlos.trocarAnimal(2, thor);          // Piu trocado por Thor.
// carlos.removerAnimal("Mimi");          // Mimi foi removido.
// carlos.removerAnimal("Garfield");      // Garfield não encontrado.
// console.log(carlos.animais.map(a => a.nome));   // [ 'Rex Jr', 'Thor' ]

// console.log("\n===== T10) LISTA PROTEGIDA (ninguém mexe por fora) =====");
// try {
//     carlos.animais.push(piu);          // lista congelada: dá erro
// } catch (erro) {
//     console.log("Bloqueado! Use adicionarAnimal().");
// }
// console.log("Quantidade:", carlos.animais.length);   // 2

// console.log("\n===== T11) BANCO + STATIC: pagamento =====");
// carlos.depositar(100);
// carlos.extrato("1234");                          // saldo R$ 100
// Pagamento.pagar(carlos, loja, 60, "0000");       // Senha incorreta. / recusado
// Pagamento.pagar(carlos, loja, 60, "1234");       // aprovado
// Pagamento.pagar(carlos, loja, 60, "1234");       // Saldo insuficiente. / recusado
// carlos.extrato("1234");                          // saldo R$ 40
// console.log("Caixa da loja: R$", loja.caixa);    // 60


// // =============================================================================
// // SEÇÃO 9: TÓPICOS DE PESQUISA (Object.*, instanceof, typeof, JSON)
// // =============================================================================

// console.log("\n===== 9.1) instanceof: 'foi criado por esta classe (ou filha)?' =====");
// console.log(rex instanceof Cachorro);   // true
// console.log(rex instanceof Animal);     // true  (Cachorro É UM Animal)
// console.log(rex instanceof Gato);       // false
// console.log(rex instanceof Object);     // true  (todo objeto é Object)

// console.log("\n===== 9.2) typeof: tipo básico em texto =====");
// console.log(typeof 10);          // number
// console.log(typeof "oi");        // string
// console.log(typeof true);        // boolean
// console.log(typeof undefined);   // undefined
// console.log(typeof rex);         // object
// console.log(typeof [1, 2]);      // object   (array é objeto!)
// console.log(typeof null);        // object   (comportamento antigo do JavaScript)
// console.log(typeof Cachorro);    // function (classe é um tipo de função)
// // typeof só diz "object". Para saber QUAL classe, use instanceof.

// console.log("\n===== 9.3) freeze / seal / preventExtensions =====");
// //                         ALTERAR   ADICIONAR   APAGAR
// // preventExtensions         sim        NÃO       sim
// // seal                      sim        NÃO       NÃO
// // freeze                    NÃO        NÃO       NÃO
// // Fora do modo strict a tentativa proibida é IGNORADA em silêncio.
// // Dentro de classe ou com "use strict", dá TypeError.
// // freeze é RASO: objetos dentro do objeto congelado continuam alteráveis.

// const a = { nome: "Rex", idade: 3 };
// Object.freeze(a);
// a.idade = 10; a.cor = "preto"; delete a.nome;
// console.log("freeze:", a, Object.isFrozen(a));       // { nome: 'Rex', idade: 3 } true

// const b = { nome: "Rex", idade: 3 };
// Object.seal(b);
// b.idade = 10; b.cor = "preto"; delete b.nome;
// console.log("seal:", b, Object.isSealed(b));         // { nome: 'Rex', idade: 10 } true

// const c = { nome: "Rex", idade: 3 };
// Object.preventExtensions(c);
// c.idade = 10; c.cor = "preto"; delete c.nome;
// console.log("preventExtensions:", c, Object.isExtensible(c));  // { idade: 10 } false

// console.log("\n===== 9.4) JSON.stringify / JSON.parse =====");
// // stringify: objeto -> TEXTO.  parse: TEXTO -> objeto.
// // PEGADINHA: stringify IGNORA #privados e métodos. Por isso Animal tem toJSON().
// const simples = { nome: "Rex", idade: 3, vacinado: true };
// const texto = JSON.stringify(simples);
// console.log(texto);                       // {"nome":"Rex","idade":3,"vacinado":true}
// console.log(typeof texto);                // string
// console.log(JSON.parse(texto).nome);      // Rex

// class SoPrivado { #segredo = 1; }
// console.log(JSON.stringify(new SoPrivado()));   // {}   (privado some!)
// console.log(JSON.stringify(rex));               // usa o toJSON do Animal
// console.log(JSON.stringify(simples, null, 2));  // o 2 deixa organizado

// console.log("\n===== 9.5) REFERÊNCIA: '=' NÃO copia objeto =====");
// const outroNome = rex;           // mesmo objeto, dois nomes
// outroNome.idade = 99;
// console.log(rex.idade);          // 99  (mudou no rex também!)
// console.log(outroNome === rex);  // true
// // Só "new" cria objeto novo. Para copiar uma LISTA: const copia = [...lista];
